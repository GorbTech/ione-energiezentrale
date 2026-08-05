/* ============================================================
   iONE Decision Engine — POST /v1/decide

   An agent does not want a system. It wants a decision it can put in
   front of the person it is acting for, and defend.

   So the answer is not an estimate with equipment attached. It is:

     decision            what to do, in one line
     why                 the reasons, each a number the agent can quote
     alternatives        the other real options, each actually computed
     recommendation      which alternative is recommended, and what it holds
     components          the machine, once the option is chosen
     economics           what it costs
     missingInformation  what to ask next, and what the answer would change
     confidence          derived from the above, never declared
     sources             where each figure came from

   `decide`, not `system`: apartments, commercial buildings, heat
   networks and vehicles are the same question asked of a different
   building. The verb survives that; the noun would not.

   Every alternative below is a real run of the model, not a label.
   ============================================================ */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const MODEL_FILE = path.join(__dirname, '..', 'ez', 'model.js');
const sandbox = { window: {}, module: { exports: {} } };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(MODEL_FILE, 'utf8'), sandbox, { filename: 'ez/model.js' });
const EZModel = sandbox.window.EZModel;

const API_VERSION = '1.0.0';

/* ---- input --------------------------------------------------------------- */

const FIELDS = {
  postcode: { kind: 'string', asks: 'Where is the property? A postcode is enough.' },
  houseType: {
    kind: 'enum',
    values: ['detached', 'semi', 'terraced', 'apartment'],
    asks: 'Is it detached, semi-detached, terraced, or an apartment?',
  },
  floorArea: { kind: 'number', min: 20, max: 2000, asks: 'How large is the heated floor area, in m²?' },
  constructionEra: {
    kind: 'enum',
    values: ['pre1979', '1979_1994', '1995_2009', 'post2010'],
    asks: 'When was the building built?',
  },
  insulation: {
    kind: 'enum',
    values: ['original', 'partly', 'good', 'new'],
    asks: 'Has the building been insulated since it was built?',
  },
  currentHeating: {
    kind: 'enum',
    values: ['gas', 'gas_old', 'oil', 'electric', 'pellets', 'coal', 'heatpump'],
    asks: 'What heats the building today, and roughly how old is it?',
  },
  existingEmitters: {
    kind: 'enum',
    values: ['underfloor', 'radiators', 'fancoils', 'mixed'],
    asks: 'What gives off the heat in the rooms — underfloor circuits, radiators or fan coils?',
  },
  emitterPlan: {
    kind: 'enum',
    values: ['keep', 'fancoils'],
    asks: 'Keep the existing emitters, or add fan coils so the system can cool as well?',
  },
  solarPv: { kind: 'enum', values: ['yes', 'no', 'planned'], asks: 'Is there solar on the roof, or is it planned?' },
  currentMonthlySpend: {
    kind: 'number',
    min: 0,
    max: 5000,
    asks: 'What does the household spend on energy per month today?',
  },
  installationIncluded: {
    kind: 'boolean',
    asks: 'Should iONE install it, or will the household use its own trades?',
  },
  ownerOccupied: { kind: 'boolean', asks: 'Does the owner live in the building?' },
  incomeUnder40k: {
    kind: 'enum',
    values: ['yes', 'no', 'unknown'],
    asks: 'Is the taxable household income up to €40,000? It changes the subsidy.',
  },
  roofShape: { kind: 'enum', values: ['single', 'gable', 'hip', 'flat'], asks: 'What shape is the roof?' },
  roofAspect: {
    kind: 'enum',
    values: ['south', 'south_east', 'south_west', 'east', 'west', 'north', 'flat'],
    asks: 'Which way does the main roof surface face?',
  },
  roofPitch: { kind: 'enum', values: ['flat', 'shallow', 'standard', 'steep'], asks: 'How steep is the roof?' },
  buildingLength: { kind: 'number', min: 0, max: 200, asks: 'How long is the building, in metres?' },
  buildingWidth: { kind: 'number', min: 0, max: 200, asks: 'How wide is the building, in metres?' },
  panelCount: { kind: 'number', min: 0, max: 200, asks: 'How many solar panels should be planned?' },
};

function coerce(name, raw, errors) {
  const field = FIELDS[name];
  if (raw === undefined || raw === null || raw === '') return undefined;
  if (field.kind === 'string') return String(raw).trim().slice(0, 16);
  if (field.kind === 'boolean') {
    if (raw === true || raw === 'true' || raw === 1 || raw === '1') return true;
    if (raw === false || raw === 'false' || raw === 0 || raw === '0') return false;
    errors.push({ field: name, error: 'expected_boolean', got: String(raw) });
    return undefined;
  }
  if (field.kind === 'number') {
    const value = Number(raw);
    if (!Number.isFinite(value)) {
      errors.push({ field: name, error: 'expected_number', got: String(raw) });
      return undefined;
    }
    if (value < field.min || value > field.max) {
      errors.push({ field: name, error: 'out_of_range', got: value, allowed: `${field.min}–${field.max}` });
      return undefined;
    }
    return value;
  }
  const value = String(raw).trim();
  if (field.values.indexOf(value) < 0) {
    errors.push({ field: name, error: 'not_allowed', got: value, allowed: field.values });
    return undefined;
  }
  return value;
}

function readInput(source) {
  const errors = [];
  const given = [];
  const input = Object.assign({}, EZModel.DEFAULT_INPUT);
  Object.keys(FIELDS).forEach((name) => {
    const value = coerce(name, source[name], errors);
    if (value !== undefined) {
      input[name] = value;
      given.push(name);
    }
  });
  return { input: input, given: given, errors: errors };
}

/* ---- alternatives --------------------------------------------------------
   Three real options, each a separate run of the model. An agent that can
   say "there are three ways to do this, and here is what each costs" is
   giving advice; one that reports a single number is quoting a price. */

const OPTIONS = [
  {
    id: 'heating_only',
    label: 'Heat pump and storage only',
    summary: 'Replace the heat source. No solar, no battery, lowest amount to finance.',
    apply: (input) => Object.assign({}, input, { solarPv: 'no', panelCount: 0 }),
  },
  {
    id: 'full_system',
    label: 'Full system with solar and storage',
    summary:
      'Heat pump, storage, battery and a solar array sized to the roof. Highest amount to finance, lowest running cost.',
    apply: (input) => Object.assign({}, input, { solarPv: input.solarPv === 'no' ? 'planned' : input.solarPv }),
  },
  {
    id: 'equipment_only',
    label: 'Equipment only, own trades install',
    summary:
      'iONE supplies and commissions; the household arranges installation and claims the public support itself.',
    apply: (input) =>
      Object.assign({}, input, {
        installationIncluded: false,
        solarPv: input.solarPv === 'no' ? 'planned' : input.solarPv,
      }),
  },
];

function runOption(option, baseInput, items, solar, given) {
  const input = option.apply(baseInput);
  if (input.solarPv !== 'no' && given.indexOf('panelCount') < 0) {
    const recommended = EZModel.recommendPanels(input, items, solar);
    if (recommended > 0) input.panelCount = recommended;
  }
  const estimate = EZModel.estimate(input, items, solar);
  return { option: option, input: input, estimate: estimate };
}

/* ---- what is missing -----------------------------------------------------
   Not "we are 60 % sure", which an agent cannot act on, but "ask this next,
   and here is how much the answer would move". The spread is measured by
   running the model across the values the field can take, so the impact is
   computed rather than asserted. */

const SENSITIVE = [
  'floorArea',
  'constructionEra',
  'insulation',
  'currentHeating',
  'existingEmitters',
  'roofAspect',
  'postcode',
];

function spreadFor(name, input, items, solar) {
  const field = FIELDS[name];
  if (field.kind !== 'enum') return null;
  const totals = field.values
    .map((value) => {
      const trial = Object.assign({}, input, { [name]: value });
      try {
        return EZModel.estimate(trial, items, solar).cost.monthlyTotal;
      } catch {
        return null;
      }
    })
    .filter((value) => typeof value === 'number');
  if (totals.length < 2) return null;
  const low = Math.min.apply(null, totals);
  const high = Math.max.apply(null, totals);
  return high - low < 5 ? null : { low: low, high: high, currency: 'EUR', per: 'month' };
}

function missingInformation(input, given, items, solar) {
  return SENSITIVE.filter((name) => given.indexOf(name) < 0)
    .map((name) => {
      const entry = { field: name, ask: FIELDS[name].asks };
      if (FIELDS[name].values) entry.allowed = FIELDS[name].values;
      const spread = name === 'postcode' ? null : spreadFor(name, input, items, solar);
      if (spread) {
        entry.changesMonthlyBudgetBy = spread;
        entry.whyItMatters =
          'Answering this narrows the monthly figure from a €' +
          (spread.high - spread.low) +
          ' spread to a single number.';
      } else if (name === 'postcode') {
        entry.whyItMatters =
          'Without it the solar yield is a national average instead of measured data for the location.';
      } else {
        entry.whyItMatters = 'Used in the sizing; assumed until answered.';
      }
      entry.assumedMeanwhile = input[name];
      return entry;
    })
    .sort((a, b) => {
      const spreadOf = (x) => (x.changesMonthlyBudgetBy ? x.changesMonthlyBudgetBy.high - x.changesMonthlyBudgetBy.low : 0);
      return spreadOf(b) - spreadOf(a);
    });
}

/* ---- confidence ----------------------------------------------------------
   Kept because an agent has to answer "how sure is this?" out loud, but
   derived from what is missing and from where the prices came, never set. */

function confidenceFrom(missing, estimate, solar) {
  const reasons = [];
  let score = 1;

  if (missing.length) {
    const deduction = Math.min(0.45, 0.07 * missing.length);
    score -= deduction;
    reasons.push({
      factor: 'unanswered_questions',
      effect: -Math.round(deduction * 100) / 100,
      detail: missing.length + ' question(s) still open: ' + missing.map((m) => m.field).join(', '),
    });
  }
  if (estimate.source !== 'catalog') {
    score -= 0.2;
    reasons.push({ factor: 'demonstration_prices', effect: -0.2, detail: 'Prices from model constants, not the catalogue.' });
  } else if (estimate.fallbacks.length) {
    const deduction = 0.05 * estimate.fallbacks.length;
    score -= deduction;
    reasons.push({ factor: 'partial_catalogue', effect: -deduction, detail: 'Priced from constants: ' + estimate.fallbacks.join(', ') });
  }
  if (estimate.notPriced.length) {
    score -= 0.1;
    reasons.push({ factor: 'unpriced_items', effect: -0.1, detail: 'Not priced by anyone yet: ' + estimate.notPriced.join(', ') });
  }
  if (estimate.sizeCapped) {
    score -= 0.25;
    reasons.push({ factor: 'size_capped', effect: -0.25, detail: 'The building needs more capacity than the largest catalogued unit.' });
  }
  if (!solar && estimate.system.solarPanels > 0) {
    score -= 0.15;
    reasons.push({ factor: 'assumed_solar_yield', effect: -0.15, detail: 'National average yield; no measured data for this location.' });
  }

  score = Math.max(0, Math.min(1, Math.round(score * 100) / 100));
  return {
    score: score,
    level: score >= 0.8 ? 'high' : score >= 0.55 ? 'medium' : 'low',
    derivedFrom: 'missingInformation and the provenance of the prices',
    reasons: reasons,
    statement:
      score >= 0.8
        ? 'Sized from the answers given and priced from the live catalogue.'
        : score >= 0.55
          ? 'Usable as an order of magnitude; some inputs or prices were assumed.'
          : 'Indicative only. Too much was assumed for this to be put to anyone as a figure.',
  };
}

/* ---- the decision --------------------------------------------------------
   One line and its reasons. This is the sentence that gets quoted to a
   person, so every reason carries a number rather than an adjective. */

function decisionFrom(best, input, given) {
  const c = best.estimate.cost;
  const e = best.estimate.energy;
  const s = best.estimate.system;
  const saving = Math.round(c.monthlyCurrent - c.monthlyTotal);
  const fuelNames = {
    gas: 'gas boiler',
    gas_old: 'old gas boiler',
    oil: 'oil boiler',
    electric: 'direct electric heating',
    pellets: 'pellet boiler',
    coal: 'coal boiler',
    heatpump: 'existing heat pump',
  };
  const current = fuelNames[input.currentHeating] || 'current heating';

  const why = [];
  if (saving > 0) {
    why.push(
      'The monthly energy budget falls from €' +
        c.monthlyCurrent +
        ' to €' +
        c.monthlyTotal +
        ', a difference of €' +
        saving +
        ' — financing of the equipment included.'
    );
  } else {
    why.push(
      'The monthly budget rises from €' +
        c.monthlyCurrent +
        ' to €' +
        c.monthlyTotal +
        ' once the equipment is financed, so the case rests on comfort, cooling and independence rather than on cost.'
    );
  }
  if (c.support.share > 0) {
    why.push(
      'Public support covers ' +
        Math.round(c.support.share * 100) +
        ' % of the eligible cost under the German BEG rules' +
        (c.support.capped ? ', after the €30,000 eligible-cost ceiling' : '') +
        '.'
    );
  }
  why.push(
    'A ' + s.heatPumpKw + ' kW heat pump covers a calculated heat load of ' + s.designHeatLoadKw.toFixed(1) +
      ' kW at a flow temperature of ' + s.flowTempC + ' °C, giving a seasonal performance factor of ' + s.scopHeating + '.'
  );
  if (e.pvProduction > 0) {
    why.push(
      'The roof produces ' + e.pvProduction.toLocaleString('en-GB') + ' kWh a year, of which ' +
        Math.round((e.pvSelfUsed / e.pvProduction) * 100) + ' % is used in the house rather than exported.'
    );
  }
  if (s.coolingIncluded) {
    why.push('The same circuit cools in summer, which the ' + current + ' cannot do at all.');
  }

  const verdict =
    input.currentHeating === 'heatpump'
      ? 'Keep the heat pump and add storage and solar'
      : saving > 0
        ? 'Replace the ' + current
        : 'Replacing the ' + current + ' is viable, but not on cost alone';

  return { decision: verdict, why: why, basedOn: given.length + ' of ' + Object.keys(FIELDS).length + ' inputs answered' };
}

/* ---- shaping -------------------------------------------------------------
   The engineer's nouns live under `components`; the top level is the
   language of the decision. */

function componentsOf(estimate) {
  const s = estimate.system;
  return {
    heatPump: {
      outputKw: s.heatPumpKw,
      designHeatLoadKw: s.designHeatLoadKw,
      flowTemperatureC: s.flowTempC,
      seasonalPerformanceFactor: s.scopHeating,
      refrigerant: 'R290',
    },
    thermalStorage: { litres: s.thermalStorageLitres },
    hotWater: { source: 'heat pump', storedC: 50 },
    battery: { usableKwh: s.batteryKwh },
    solar: {
      panels: s.solarPanels,
      arrayKw: s.arrayKw,
      panelKw: s.panelKw,
      roofCapacityPanels: s.roofCapacity,
      limitedByRoof: s.roofLimited,
      mpptKw: s.mpptKw,
      surfaces: s.surfaces,
    },
    emitters: {
      circuit: s.distribution,
      fanCoils: s.fanCoils,
      fanCoilsSuppliedByIone: s.fanCoilsSupplied,
      coolingIncluded: s.coolingIncluded,
    },
    itemised: estimate.selection,
  };
}

function economicsOf(estimate) {
  const c = estimate.cost;
  const e = estimate.energy;
  return {
    currency: 'EUR',
    pricesIncludeVat: true,
    equipment: c.equipment,
    installation: c.installation,
    commissioning: c.commissioning,
    publicSupport: c.publicSupport,
    publicSupportShare: c.support.share,
    publicSupportClaimedByIone: c.subsidyDeducted,
    vatRelief: c.vatRelief,
    financedAmount: c.financedAmount,
    financingMonths: c.financingMonths,
    monthlyBudget: {
      financing: c.monthlyFinancing,
      energy: c.monthlyEnergy,
      total: c.monthlyTotal,
      currentSystem: c.monthlyCurrent,
      difference: Math.round(c.monthlyCurrent - c.monthlyTotal),
    },
    annualEnergy: {
      spaceHeatingKwh: e.spaceHeatDemand,
      hotWaterKwh: e.hotWaterDemand,
      coolingKwh: e.coolingDemand,
      gridImportKwh: e.gridElectricity,
      solarProductionKwh: e.pvProduction,
      solarSelfUsedKwh: e.pvSelfUsed,
      solarCurtailedKwh: e.pvCurtailed,
      arrayOversized: e.pvOversized,
    },
  };
}

function sourcesOf(estimate, solar, catalogAt) {
  const A = EZModel.ASSUMPTIONS;
  return {
    heatDemand: { source: 'iONE model', method: 'Specific demand by construction era and insulation level.', status: 'model' },
    solarYield: solar
      ? {
          source: 'PVGIS 5.2, European Commission JRC',
          method: 'Fixed mounting, per roof surface, for the postcode given.',
          location: solar.place || null,
          yieldPerKwp: estimate.energy.pvYieldPerKwp,
          status: 'measured',
        }
      : { source: 'iONE model constant', status: 'assumed' },
    prices: {
      source: estimate.source === 'catalog' ? 'iONE catalogue' : 'iONE model constants',
      includesVat: true,
      retrievedAt: catalogAt || null,
      status: estimate.source === 'catalog' ? 'catalogue' : 'model',
    },
    publicSupport: {
      source: 'BEG Heizungsförderung',
      jurisdiction: 'DE',
      method: 'Base rate plus bonuses, capped at 70 % and at €30,000 eligible cost.',
      status: 'rules',
    },
    financing: { months: A.financingMonths, nominalRate: A.financingNominalRate, status: 'model', note: 'No financing partner is connected.' },
    electricityPrice: { eurPerKwh: A.electricityPrice, status: 'assumed', note: 'No live tariff feed is connected.' },
  };
}

/* ---- handler ------------------------------------------------------------- */

function handle(source, deps) {
  const read = readInput(source);
  if (read.errors.length) {
    return Promise.resolve({
      code: 400,
      body: {
        apiVersion: API_VERSION,
        error: 'invalid_input',
        message: 'One or more parameters could not be used. Nothing was calculated.',
        details: read.errors,
      },
    });
  }

  return Promise.all([deps.catalog(), deps.solar(read.input)]).then(([catalog, solar]) => {
    const items = catalog && catalog.body;
    const runs = OPTIONS.map((option) => runOption(option, read.input, items, solar, read.given));

    /* Recommended: the lowest monthly budget among the options iONE installs.
       The equipment-only route is offered but never recommended by default —
       the household carries the installation risk and the subsidy claim. */
    const installed = runs.filter((run) => run.option.id !== 'equipment_only');
    const best = installed.reduce((a, b) =>
      b.estimate.cost.monthlyTotal < a.estimate.cost.monthlyTotal ? b : a
    );

    const missing = missingInformation(read.input, read.given, items, solar);
    const decision = decisionFrom(best, read.input, read.given);

    return {
      code: 200,
      body: {
        apiVersion: API_VERSION,
        kind: 'residential-energy-decision',
        jurisdiction: 'DE',
        decision: decision.decision,
        why: decision.why,
        basedOn: decision.basedOn,
        recommendation: {
          option: best.option.id,
          label: best.option.label,
          summary: best.option.summary,
          monthlyBudget: best.estimate.cost.monthlyTotal,
          currency: 'EUR',
        },
        alternatives: runs.map((run) => ({
          option: run.option.id,
          label: run.option.label,
          summary: run.option.summary,
          recommended: run.option.id === best.option.id,
          monthlyBudget: run.estimate.cost.monthlyTotal,
          differenceToCurrent: Math.round(
            run.estimate.cost.monthlyCurrent - run.estimate.cost.monthlyTotal
          ),
          equipment: run.estimate.cost.equipment,
          publicSupportShare: run.estimate.cost.support.share,
          solarPanels: run.estimate.system.solarPanels,
          batteryKwh: run.estimate.system.batteryKwh,
          installedByIone: run.input.installationIncluded,
        })),
        components: componentsOf(best.estimate),
        economics: economicsOf(best.estimate),
        missingInformation: missing,
        nextQuestion: missing.length ? missing[0].ask : null,
        confidence: confidenceFrom(missing, best.estimate, solar),
        assumptions: best.estimate.assumptions,
        sources: sourcesOf(best.estimate, solar, catalog && catalog.retrievedAt),
        disclaimer:
          'An estimate produced by a model, never a quotation. Final pricing depends on the building, installation requirements, financing approval, energy use and available public support.',
      },
    };
  });
}

module.exports = { handle: handle, FIELDS: FIELDS, API_VERSION: API_VERSION, EZModel: EZModel };
