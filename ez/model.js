/* ============================================================
   iONE EnergieZentrale — demonstration sizing & cost model.

   PURE FUNCTIONS ONLY. No DOM, no network, no framework.
   Every constant lives in ASSUMPTIONS so it can be read, argued
   with, and replaced. This is a local demonstration model:
   it produces estimates, never quotations.

   Replace-with-an-API points are marked  @api  in the comments.
   ============================================================ */

/** @typedef {import('./model').ConfigInput} ConfigInput */
/** @typedef {import('./model').Estimate} Estimate */
/** @typedef {import('./model').SystemSpec} SystemSpec */
/** @typedef {import('./model').EnergyBalance} EnergyBalance */
/** @typedef {import('./model').CostEstimate} CostEstimate */
/** @typedef {import('./model').AssumptionNote} AssumptionNote */
/** @typedef {import('./model').Range} Range */

(function () {
  'use strict';

  var ASSUMPTIONS = {
    /* --- Heat demand ------------------------------------------------ */
    /** Specific space-heat demand by insulation level, kWh/m²·a.
     *  @api replace with a building-physics / climate database. */
    specificDemand: { original: 175, partly: 128, good: 88, new: 55 },
    /** Construction era correction on that demand. */
    eraFactor: { pre1979: 1.06, '1979_1994': 1.0, '1995_2009': 0.94, post2010: 0.88 },
    /** Heat-loss surface correction by building form. */
    formFactor: { detached: 1.0, semi: 0.9, terraced: 0.82, apartment: 0.72 },
    /** Domestic hot water, kWh/m²·a, bounded. */
    hotWaterPerM2: 12,
    hotWaterBounds: { low: 1200, high: 3200 },
    /** Full-load hours used to turn annual heat into a design load, h/a.
     *  @api replace with a location-specific degree-day lookup. */
    fullLoadHours: 2100,
    /** Cooling demand when active cooling is requested, kWh/m²·a. */
    coolingPerM2: 11,
    seerCooling: 4.4,

    /* --- Equipment behaviour ---------------------------------------- */
    /** Design flow temperature of the emitter circuit, °C. */
    flowTemp: { underfloor: 35, fancoils: 40, mixed: 45, radiators: 52 },
    /** SCOP at 35 °C flow, degraded 0.055 per K above it. */
    scopAt35: 4.9,
    scopPerKelvin: 0.055,
    /** Insulation nudges the SCOP (steadier, lower-power operation). */
    scopInsulationBonus: { original: -0.2, partly: -0.05, good: 0.05, new: 0.15 },
    /** Hot-water production runs at a fixed, higher temperature. */
    scopHotWater: 2.9,
    /** Catalogue sizes, kW / litres / kWh. */
    heatPumpClasses: [5, 7, 9, 12, 16, 20],
    storageClasses: [200, 300, 400, 500, 750],
    batteryClasses: [5, 10, 15, 20],
    /** One fan coil serves roughly this floor area, m². */
    areaPerFanCoil: 26,
    /** Panel size used only until a panel is entered in the catalogue, kWp. */
    defaultPanelKw: 0.72,
    /** Footprint of one panel including its frame and gaps, m². */
    panelAreaM2: 2.2,
    /** An array is recommended up to the point where this much of its output
     *  would be throttled — beyond it, panels stop paying for themselves. */
    recommendCurtailment: 0.15,
    maxRecommendedPanels: 40,

    /* --- Household electricity, kWh/a ------------------------------- */
    householdElectricity: { detached: 3500, semi: 3100, terraced: 2800, apartment: 2200 },

    /* --- Prices --------------------------------------------------------
       ALL PRICES ARE GROSS, including VAT: the page is read by consumers.
       These constants are only used when the admin catalogue has no matching
       item — see pickFromCatalog() below. */
    /** Equipment, € gross (indicative European integration cost). */
    price: {
      heatPumpBase: 4800,
      heatPumpPerKw: 690,
      storageBase: 600,
      storagePerLitre: 1.55,
      batteryBase: 1200,
      batteryPerKwh: 470,
      /** Control electronics, part of the battery unit rather than a line of its own. */
      intelligence: 1900,
      fanCoil: 850,
    },
    /** §12 Abs. 3 UStG: delivery and installation of a PV system and its
     *  storage for a residential building are taxed at 0 %. Catalogue prices
     *  are gross at the item's own rate, so the tax comes back out when the
     *  home has PV or is planning it. */
    pvZeroVat: true,
    /** Charged when the household installs with its own trades: our engineer
     *  travels out, inspects the installation and commissions the system, so
     *  the warranty holds. Used only if the catalogue has no commissioning item. */
    acceptanceVisit: 1000,
    /** Installation as a share of equipment cost, plus hydraulic rework. */
    installationShare: { low: 0.26, high: 0.4 },
    hydraulicRework: { radiators: 1800, mixed: 1200, fancoils: 900, underfloor: 0 },

    /* --- Support, financing, tariffs --------------------------------
       BEG Einzelmaßnahmen / Heizungsförderung (KfW 458), rates as they
       stand for residential buildings. Rates add up, the total is capped,
       and they apply to eligible cost that is itself capped.
       @api the amounts change by decree — keep this block reviewed. */
    beg: {
      /** Grundförderung for a heat pump replacing an eligible heating system. */
      base: 0.3,
      /** Effizienzbonus: natural refrigerant (R290 and the like) or brine/water source. */
      naturalRefrigerant: 0.05,
      /** Klimageschwindigkeitsbonus: self-occupied owner replacing an old fossil system. */
      climateSpeed: 0.2,
      /** Einkommensbonus: self-occupied owner, taxable household income up to €40,000. */
      income: 0.3,
      /** No project is funded above this share. */
      maxShare: 0.7,
      /** Eligible cost ceiling for the first residential unit, €. */
      eligibleCap: 30000,
      /** Refrigerants that earn the efficiency bonus. */
      naturalRefrigerants: ['R290', 'R744', 'R717', 'R1270', 'R600A'],
      /** Systems whose replacement earns the speed bonus. */
      speedBonusFrom: ['gas_old', 'oil', 'coal', 'electric'],
    },
    /** @api replace with the financing partner's scoring API. */
    financingMonths: 180,
    financingNominalRate: 0.059,
    /** Average electricity price under a dynamic tariff, €/kWh.
     *  @api replace with a live day-ahead tariff feed. */
    electricityPrice: 0.29,
    /** Share of the electricity bill removed by load shifting. */
    optimizationSaving: 0.12,
    /** Fallback when no yield has been measured for the location: share of grid
     *  import covered by an on-site PV system paired with the battery. */
    pvSelfConsumption: { yes: 0.32, planned: 0.32, no: 0 },
    /** The system does not feed the grid. Production goes to the house, then
     *  to the battery, and the inverter throttles once the battery is full —
     *  so surplus is not sold, it is simply not harvested. Above this share of
     *  curtailment the array has stopped paying for itself. */
    curtailmentWarnShare: 0.25,
    /** With a measured yield the balance is built month by month instead of
     *  assumed. Summer surplus cannot be carried into winter, which is exactly
     *  what an annual figure hides.
     *  @api replace with an hourly simulation once the load profile is real. */
    pv: {
      /** Share of a month's production used in the house as it is generated. */
      directShare: 0.3,
      /** The battery can absorb at most one cycle a day. */
      cyclesPerDay: 1,
      /** Round-trip efficiency of the battery. */
      roundTrip: 0.9,
    },
    daysInMonth: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
    /** How the year splits, per demand type. Each array sums to 1.
     *  @api replace with degree days for the location. */
    monthlyShares: {
      heating: [0.175, 0.15, 0.12, 0.07, 0.025, 0.005, 0.005, 0.005, 0.025, 0.075, 0.13, 0.215],
      cooling: [0, 0, 0, 0, 0.05, 0.2, 0.32, 0.28, 0.13, 0.02, 0, 0],
      flat: [
        0.0849, 0.0767, 0.0849, 0.0822, 0.0849, 0.0822,
        0.0849, 0.0849, 0.0822, 0.0849, 0.0822, 0.0849,
      ],
    },
    /** Today's fuel prices, €/kWh, and boiler/system efficiency. */
    currentFuel: {
      gas: { price: 0.12, efficiency: 0.85 },
      gas_old: { price: 0.12, efficiency: 0.78 },
      oil: { price: 0.115, efficiency: 0.82 },
      electric: { price: 0.34, efficiency: 1.0 },
      pellets: { price: 0.09, efficiency: 0.8 },
      coal: { price: 0.085, efficiency: 0.68 },
      heatpump: { price: 0.34, efficiency: 3.0 },
    },
    currentElectricityPrice: 0.34,
    /** Servicing, chimney sweep, unplanned repairs on a legacy system, €/month. */
    currentMaintenanceMonthly: 22,
  };

  /** PVGIS azimuth convention: 0 = south, negative = east, positive = west. */
  var ROOF_ASPECT_DEG = {
    south: 0,
    south_east: -45,
    south_west: 45,
    east: -90,
    west: 90,
    north: 180,
    flat: 0,
  };

  /** Representative pitch per answer, degrees. */
  var ROOF_PITCH_DEG = {
    flat: 10,
    shallow: 20,
    standard: 35,
    steep: 45,
  };

  /**
   * The surfaces a roof shape actually offers, as offsets from the main slope
   * and their share of the roof area.
   *   single — one pitched surface
   *   gable  — two, facing opposite ways
   *   hip    — four; the two main slopes carry most of the area
   *   flat   — one field, panels tilted south in rows
   */
  var ROOF_SHAPES = {
    single: [{ offset: 0, share: 1 }],
    gable: [
      { offset: 0, share: 0.5 },
      { offset: 180, share: 0.5 },
    ],
    hip: [
      { offset: 0, share: 0.35 },
      { offset: 180, share: 0.35 },
      { offset: 90, share: 0.15 },
      { offset: -90, share: 0.15 },
    ],
    flat: [{ offset: 0, share: 1 }],
  };

  /** Azimuth normalised into the −180…180 PVGIS range. */
  function normaliseAspect(deg) {
    var a = ((deg + 180) % 360 + 360) % 360 - 180;
    return a === -180 ? 180 : a;
  }

  /**
   * Surfaces of the described roof, with the area each one offers.
   * @param {ConfigInput} input
   * @param {number} panelArea m² one panel occupies
   * @returns {Array<{aspect: number, area: number, maxPanels: number}>}
   */
  function roofSurfaces(input, panelArea) {
    var shape = ROOF_SHAPES[input.roofShape] || ROOF_SHAPES.gable;
    var pitchDeg = input.roofShape === 'flat' ? ROOF_PITCH_DEG.flat : ROOF_PITCH_DEG[input.roofPitch];
    var mainAspect = ROOF_ASPECT_DEG[input.roofAspect];
    var footprint = Math.max(0, (input.buildingLength || 0) * (input.buildingWidth || 0));
    /* A pitched surface is longer than its footprint by 1/cos(pitch). */
    var roofArea = footprint / Math.cos((pitchDeg * Math.PI) / 180);
    /* Flat roofs lose more to row spacing than pitched roofs lose to edges,
       chimneys, windows and walkways. */
    var usable = input.roofShape === 'flat' ? 0.45 : 0.7;
    return shape.map(function (surface) {
      var area = roofArea * surface.share * usable;
      return {
        aspect: normaliseAspect(mainAspect + surface.offset),
        area: Math.round(area),
        maxPanels: panelArea > 0 ? Math.floor(area / panelArea) : 0,
      };
    });
  }

  /**
   * @param {number} value
   * @param {number} low
   * @param {number} high
   * @returns {number}
   */
  function clamp(value, low, high) {
    return Math.min(high, Math.max(low, value));
  }

  /**
   * Smallest catalogue size that covers `value`; the largest class if none does.
   * @param {number[]} classes
   * @param {number} value
   * @returns {number}
   */
  function pickClass(classes, value) {
    for (var i = 0; i < classes.length; i++) {
      if (classes[i] >= value) return classes[i];
    }
    return classes[classes.length - 1];
  }

  /**
   * Monthly annuity for an instalment loan.
   * @param {number} principal
   * @param {number} annualRate
   * @param {number} months
   * @returns {number}
   */
  function annuity(principal, annualRate, months) {
    if (principal <= 0) return 0;
    var i = annualRate / 12;
    return (principal * i) / (1 - Math.pow(1 + i, -months));
  }

  /**
   * @param {number} value
   * @param {number} step
   * @returns {number}
   */
  function roundTo(value, step) {
    return Math.round(value / step) * step;
  }

  /**
   * Smallest catalogue item of `kind` that covers `required`; the largest one
   * if nothing covers it (flagged as capped), or null if the kind is absent.
   * @param {any[]} items
   * @param {string} kind
   * @param {number} required
   */
  function pickFromCatalog(items, kind, required) {
    var list = items
      .filter(function (i) { return i.kind === kind && typeof i.capacity === 'number' && i.capacity > 0; })
      .sort(function (a, b) { return a.capacity - b.capacity; });
    if (!list.length) return null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].capacity >= required) return { item: list[i], capped: false };
    }
    return { item: list[list.length - 1], capped: true };
  }

  /** First catalogue item of a kind that has no size (controller, fan coil). */
  function firstOfKind(items, kind) {
    for (var i = 0; i < items.length; i++) {
      if (items[i].kind === kind) return items[i];
    }
    return null;
  }

  function grossOf(item) {
    return {
      equipment: Number(item.price_gross) || 0,
      installation: (Number(item.install_gross) || 0) + (Number(item.connection_gross) || 0),
    };
  }

  /**
   * Size the system and price it.
   * @param {ConfigInput} input
   * @param {{items?: any[]}} [catalog] priced items from the admin panel
   * @param {{yieldPerKwp?: number, place?: string, slope?: number}} [solar]
   *        measured yield for the location, from PVGIS
   * @returns {Estimate}
   */
  function estimate(input, catalog, solar) {
    var A = ASSUMPTIONS;
    var area = clamp(input.floorArea || 0, 20, 1000);

    /* ---- 1. Heat, hot water, cooling --------------------------------- */
    var specific =
      A.specificDemand[input.insulation] *
      A.eraFactor[input.constructionEra] *
      A.formFactor[input.houseType];
    var spaceHeat = Math.round(specific * area);
    var hotWater = Math.round(
      clamp(area * A.hotWaterPerM2, A.hotWaterBounds.low, A.hotWaterBounds.high)
    );
    var cooling = coolingPossible ? Math.round(area * A.coolingPerM2) : 0;

    /* ---- 2. Emitter circuit -------------------------------------------
       What the rooms are heated by is not asked directly: the household says
       what it has, and whether we connect to it or add fan coils. Fan coils
       are the only emitter we supply — floors and radiators we do not build. */
    var existing = input.existingEmitters;
    var addingFanCoils = input.emitterPlan === 'fancoils' && existing !== 'fancoils';
    var distribution = existing === 'fancoils' || addingFanCoils ? 'fancoils' : existing;
    /* Cooling follows the emitters rather than a separate question: a floor
       circuit cools gently, fan coils cool properly, radiators cannot cool. */
    var coolingPossible = distribution !== 'radiators';
    var flowTempC = A.flowTemp[distribution];

    /* ---- 3. What the building needs ----------------------------------- */
    var designHeatLoadKw = Math.round((spaceHeat / A.fullLoadHours) * 10) / 10;
    var requiredHeatPumpKw = designHeatLoadKw * 1.1;

    var items = (catalog && catalog.items) || [];
    var picked = {
      heat_pump: pickFromCatalog(items, 'heat_pump', requiredHeatPumpKw),
    };
    var heatPumpKw = picked.heat_pump
      ? picked.heat_pump.item.capacity
      : pickClass(A.heatPumpClasses, requiredHeatPumpKw);

    /* Efficiency: the datasheet SCOP of the selected unit, interpolated
       between its 35 °C and 55 °C figures for the emitter circuit at hand.
       Without a datasheet the demonstration formula applies instead. */
    var hpUnit = picked.heat_pump ? picked.heat_pump.item : null;
    var scopFromDatasheet =
      hpUnit && hpUnit.scop_35 > 0 && hpUnit.scop_55 > 0
        ? hpUnit.scop_35 +
          ((hpUnit.scop_55 - hpUnit.scop_35) * (clamp(flowTempC, 35, 55) - 35)) / 20
        : null;
    var scopHeating =
      Math.round(
        (scopFromDatasheet !== null
          ? scopFromDatasheet
          : A.scopAt35 -
            A.scopPerKelvin * (flowTempC - 35) +
            A.scopInsulationBonus[input.insulation]) * 10
      ) / 10;
    var seer = hpUnit && hpUnit.eer > 0 ? hpUnit.eer : A.seerCooling;

    /* Litres per kW of heat-pump output. This is a decoupling buffer that
       stops the compressor short-cycling, not a heat store carrying the house
       for hours, so it sizes at the decoupling rule rather than the storage
       one. @api revisit when the buffer range is decided. */
    picked.thermal_storage = pickFromCatalog(items, 'thermal_storage', heatPumpKw * 15);
    var thermalStorageLitres = picked.thermal_storage
      ? picked.thermal_storage.item.capacity
      : pickClass(A.storageClasses, heatPumpKw * 15);

    var heatPumpElectricity = Math.round(
      spaceHeat / scopHeating + hotWater / A.scopHotWater + cooling / seer
    );
    var householdElectricity = A.householdElectricity[input.houseType];
    var totalElectricity = heatPumpElectricity + householdElectricity;

    /* Battery covers roughly half a day of average consumption. */
    var requiredBatteryKwh = (totalElectricity / 365) * 0.55;
    picked.battery = pickFromCatalog(items, 'battery', requiredBatteryKwh);
    var batteryKwh = picked.battery
      ? picked.battery.item.capacity
      : pickClass(A.batteryClasses, requiredBatteryKwh);

    /* Panels are only ours to supply when the household is still planning PV.
       The array size decides the MPPT, and it also drives the whole electricity
       balance below, so it has to be known first. */
    var panelItem = firstOfKind(items, 'solar_panel');
    var panelCount = input.solarPv === 'planned' ? Math.max(0, Math.round(input.panelCount || 0)) : 0;
    var panelKw = panelItem && panelItem.capacity ? panelItem.capacity : A.defaultPanelKw;
    /* Where the panels physically go. Surfaces are ranked by yield, and each
       takes as many panels as its area allows. */
    var surfaces = roofSurfaces(input, A.panelAreaM2);
    var surfaceYields = (solar && solar.surfaces) || [];
    var ranked = surfaces
      .map(function (surface) {
        var match = null;
        for (var i = 0; i < surfaceYields.length; i++) {
          if (Math.abs(surfaceYields[i].aspect - surface.aspect) < 1) match = surfaceYields[i];
        }
        return {
          aspect: surface.aspect,
          area: surface.area,
          maxPanels: surface.maxPanels,
          yieldPerKwp: match ? match.yieldPerKwp : (solar && solar.yieldPerKwp) || 0,
          monthlyPerKwp: match ? match.monthlyPerKwp : null,
          panels: 0,
        };
      })
      .sort(function (a, b) { return b.yieldPerKwp - a.yieldPerKwp; });

    var roofCapacity = ranked.reduce(function (sum, surface) { return sum + surface.maxPanels; }, 0);
    var requested = panelCount;
    var remaining = Math.min(requested, roofCapacity > 0 ? roofCapacity : requested);

    /* Surfaces within a tenth of the best yield are filled evenly rather than
       one after the other: on an east-west roof both sides get panels, which is
       what an installer does — production spreads across the day instead of
       spiking at noon. Weaker surfaces are only used once those are full. */
    var allocation = ranked.map(function (surface) {
      return Object.assign({}, surface, { panels: 0 });
    });
    var bestYield = allocation.length ? allocation[0].yieldPerKwp : 0;
    var preferred = allocation.filter(function (line) {
      return bestYield > 0 && line.yieldPerKwp >= bestYield * 0.9;
    });
    var groups = [preferred, allocation.filter(function (line) { return preferred.indexOf(line) < 0; })];
    groups.forEach(function (group) {
      var open = group.slice();
      while (remaining > 0 && open.length) {
        var placedThisRound = 0;
        for (var i = 0; i < open.length && remaining > 0; i++) {
          var line = open[i];
          if (line.maxPanels > 0 && line.panels >= line.maxPanels) continue;
          line.panels += 1;
          remaining -= 1;
          placedThisRound += 1;
        }
        if (placedThisRound === 0) break;
        open = open.filter(function (line) {
          return line.maxPanels === 0 || line.panels < line.maxPanels;
        });
      }
    });
    panelCount = allocation.reduce(function (sum, line) { return sum + line.panels; }, 0);

    var arrayKw = Math.round(panelCount * panelKw * 100) / 100;
    var mpptHit = arrayKw > 0 ? pickFromCatalog(items, 'mppt', arrayKw) : null;

    /* Electricity balance. With a PVGIS yield for the postcode the production
       is built from the array we would actually install; without it the old
       flat share stands in. */
    var pvYieldPerKwp = solar && solar.yieldPerKwp > 0 ? solar.yieldPerKwp : 0;
    var pvProduction = 0;
    var pvSelfUsed = 0;
    var pvCurtailed = 0;
    var gridElectricity;

    if (pvYieldPerKwp > 0 && arrayKw > 0) {
      /* Split each demand over the year by its own shape, then match it against
         production month by month. */
      var heatElec = spaceHeat / scopHeating;
      var dhwElec = hotWater / A.scopHotWater;
      var coolElec = cooling / seer;
      /* Panels go on the best surface first, then the next: production is the
         sum over the surfaces they actually occupy, not the array times one
         yield. On a gable roof facing east and west that is the whole point. */
      var monthlyProduction = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      var placed = allocation.reduce(function (sum, line) { return sum + line.panels; }, 0);
      allocation.forEach(function (line) {
        var monthly =
          line.monthlyPerKwp && line.monthlyPerKwp.length === 12
            ? line.monthlyPerKwp
            : A.monthlyShares.flat.map(function (share) { return line.yieldPerKwp * share; });
        for (var m = 0; m < 12; m++) {
          monthlyProduction[m] += line.panels * panelKw * monthly[m];
        }
      });
      if (placed === 0) {
        var fallbackMonthly =
          solar.monthlyPerKwp && solar.monthlyPerKwp.length === 12
            ? solar.monthlyPerKwp
            : A.monthlyShares.flat.map(function (share) { return pvYieldPerKwp * share; });
        for (var fm = 0; fm < 12; fm++) monthlyProduction[fm] = arrayKw * fallbackMonthly[fm];
      }

      for (var month = 0; month < 12; month++) {
        var consumptionM =
          heatElec * A.monthlyShares.heating[month] +
          coolElec * A.monthlyShares.cooling[month] +
          (dhwElec + householdElectricity) * A.monthlyShares.flat[month];
        var productionM = monthlyProduction[month];
        var directM = Math.min(productionM * A.pv.directShare, consumptionM);
        var storableM = Math.min(
          productionM - directM,
          consumptionM - directM,
          batteryKwh * A.daysInMonth[month] * A.pv.cyclesPerDay * A.pv.roundTrip
        );
        var selfM = directM + Math.max(0, storableM);
        pvProduction += productionM;
        pvSelfUsed += selfM;
        /* Nothing leaves the house: what the battery cannot take is throttled. */
        pvCurtailed += productionM - selfM;
      }
      pvProduction = Math.round(pvProduction);
      pvSelfUsed = Math.round(pvSelfUsed);
      pvCurtailed = Math.round(pvCurtailed);
      gridElectricity = Math.max(0, totalElectricity - pvSelfUsed);
    } else {
      gridElectricity = Math.round(totalElectricity * (1 - A.pvSelfConsumption[input.solarPv]));
    }

    /* Only the fan coils we actually supply are counted: an existing fan-coil
       system is connected to, not bought again. */
    var fanCoils = addingFanCoils ? clamp(Math.round(area / A.areaPerFanCoil), 2, 12) : 0;

    /* ---- 4. Prices, gross ---------------------------------------------
       Catalogue first: item price + its mounting + its connection, exactly as
       entered in the admin panel. Anything the catalogue does not carry falls
       back to the demonstration constants and is reported in `fallbacks`. */
    var P = A.price;
    var fanCoilItem = firstOfKind(items, 'fan_coil');

    var equipment = 0;
    var installFromCatalog = 0;
    var fallbacks = [];
    /** Kinds the customer has chosen that nobody has priced yet. */
    var notPriced = [];
    /** @type {import('./model').SelectedItem[]} */
    var selection = [];
    var sizeCapped = false;

    /**
     * @param {string} kind
     * @param {{item: any, capped?: boolean}|null} hit
     * @param {number} quantity
     * @param {number} demoPrice used when the catalogue has no such item
     * @param {number} demoCapacity
     */
    function take(kind, hit, quantity, demoPrice, demoCapacity) {
      if (quantity <= 0) return;
      if (hit && hit.item) {
        var cost = grossOf(hit.item);
        /* A catalogue item may be specified before it is priced. Then the unit
           still defines the system — its size, its name, its datasheet — and
           only the money falls back to the demonstration constant. */
        var priced = cost.equipment > 0;
        if (!priced) {
          cost.equipment = demoPrice;
          fallbacks.push(kind);
        }
        equipment += cost.equipment * quantity;
        installFromCatalog += cost.installation * quantity;
        /* Only an undersized heat pump is a real problem: the manufacturer
           declares one hydronic tank for the whole pump range, so a tank
           smaller than the litres-per-kW rule of thumb is not a fault. */
        if (hit.capped && kind === 'heat_pump') sizeCapped = true;
        selection.push({
          kind: kind,
          name: hit.item.name,
          manufacturer: hit.item.manufacturer || '',
          capacity: hit.item.capacity == null ? demoCapacity : hit.item.capacity,
          unit: hit.item.capacity_unit || '',
          quantity: quantity,
          equipment: Math.round(cost.equipment * quantity),
          installation: Math.round(cost.installation * quantity),
          fromCatalog: true,
          priced: priced,
        });
      } else if (demoPrice <= 0) {
        /* No catalogue row and no demonstration price: name it, price nothing. */
        notPriced.push(kind);
        selection.push({
          kind: kind,
          name: '',
          manufacturer: '',
          capacity: demoCapacity,
          unit: '',
          quantity: quantity,
          equipment: 0,
          installation: 0,
          fromCatalog: false,
          priced: false,
        });
      } else {
        equipment += demoPrice * quantity;
        fallbacks.push(kind);
        selection.push({
          kind: kind,
          name: '',
          manufacturer: '',
          capacity: demoCapacity,
          unit: '',
          quantity: quantity,
          equipment: Math.round(demoPrice * quantity),
          installation: 0,
          fromCatalog: false,
          priced: false,
        });
      }
    }

    take('heat_pump', picked.heat_pump, 1, P.heatPumpBase + P.heatPumpPerKw * heatPumpKw, heatPumpKw);
    take('thermal_storage', picked.thermal_storage, 1,
      P.storageBase + P.storagePerLitre * thermalStorageLitres, thermalStorageLitres);
    /* Control electronics sit inside the battery unit, so they are not a
       separate line: the demonstration price for the battery carries them. */
    take('battery', picked.battery, 1,
      P.batteryBase + P.batteryPerKwh * batteryKwh + P.intelligence, batteryKwh);
    take('fan_coil', fanCoilItem ? { item: fanCoilItem } : null, fanCoils, P.fanCoil, fanCoils);
    take('solar_panel', panelItem ? { item: panelItem } : null, panelCount, 0, panelKw);
    take('mppt', mpptHit, panelCount > 0 ? 1 : 0, 0, arrayKw);

    equipment = Math.round(equipment);
    var usingCatalog = selection.some(function (line) { return line.fromCatalog; });

    var rework = A.hydraulicRework[distribution];
    /* With catalogue prices the installation is a figure, not a range: it is
       the sum of the mounting and connection lines, plus hydraulic rework. */
    var installationPriced = usingCatalog && installFromCatalog > 0;
    var installation;
    var commissioning = 0;
    if (input.installationIncluded === false) {
      /* New build or the household's own trades: equipment only, plus the
         acceptance visit that keeps the warranty valid. */
      installation = { low: 0, high: 0 };
      var visitItem = firstOfKind(items, 'commissioning');
      commissioning = visitItem
        ? Math.round(grossOf(visitItem).equipment + grossOf(visitItem).installation)
        : A.acceptanceVisit;
    } else {
      if (usingCatalog && !installationPriced) fallbacks.push('installation');
      /* Once the catalogue prices the labour, it is the only source: mixing in
         the demonstration hydraulic-rework constant would silently blend a
         real figure with a guess. Rework belongs in the catalogue as its own
         item when it needs pricing. */
      installation = installationPriced
        ? { low: roundTo(installFromCatalog, 10), high: roundTo(installFromCatalog, 10) }
        : {
            low: roundTo(equipment * A.installationShare.low + rework, 100),
            high: roundTo(equipment * A.installationShare.high + rework, 100),
          };
    }

    /* BEG funds the heating measure. Electricity storage is not part of it,
       so the battery and its inverter drop out of the eligible cost. */
    /* The battery leaves the eligible base for BEG, and — with PV — leaves VAT
       behind as well. Both facts are about the same line, so they sit together. */
    var PV_KINDS = ['battery', 'solar_panel', 'mppt'];
    var batteryLines = selection.filter(function (line) { return line.kind === 'battery'; });
    var pvLines = selection.filter(function (line) { return PV_KINDS.indexOf(line.kind) >= 0; });
    var batteryVatRate = picked.battery && picked.battery.item.vat_rate != null
      ? Number(picked.battery.item.vat_rate)
      : 19;
    var vatRelief = 0;
    if (A.pvZeroVat && input.solarPv !== 'no' && batteryVatRate > 0) {
      var pvGross = pvLines.reduce(function (sum, line) {
        return sum + line.equipment + line.installation;
      }, 0);
      vatRelief = Math.round(pvGross - pvGross / (1 + batteryVatRate / 100));
      equipment = Math.max(0, equipment - vatRelief);
    }
    var batteryCost = batteryLines.reduce(function (sum, line) {
      return sum + line.equipment + line.installation;
    }, 0);
    var totalProject = equipment + (installation.low + installation.high) / 2 + commissioning;
    var eligible = Math.max(0, totalProject - batteryCost);
    var cappedEligible = Math.min(eligible, A.beg.eligibleCap);

    /* Rates add up and are then capped. */
    var refrigerant = hpUnit && hpUnit.refrigerant ? String(hpUnit.refrigerant).toUpperCase() : '';
    var begLines = [{ label: 'Grundförderung', share: A.beg.base }];
    if (A.beg.naturalRefrigerants.indexOf(refrigerant) >= 0) {
      begLines.push({ label: 'Effizienzbonus (natural refrigerant)', share: A.beg.naturalRefrigerant });
    }
    var selfOccupied = input.ownerOccupied !== false;
    if (selfOccupied && A.beg.speedBonusFrom.indexOf(input.currentHeating) >= 0) {
      begLines.push({ label: 'Klimageschwindigkeitsbonus', share: A.beg.climateSpeed });
    }
    if (selfOccupied && input.incomeUnder40k === 'yes') {
      begLines.push({ label: 'Einkommensbonus', share: A.beg.income });
    }
    var begShare = Math.min(
      A.beg.maxShare,
      begLines.reduce(function (sum, line) { return sum + line.share; }, 0)
    );
    var supportAmount = roundTo(cappedEligible * begShare, 10);
    var publicSupport = { low: supportAmount, high: supportAmount };
    /* Two commercial models. When we install, this is an energy service: we
       run the support application and finance the net amount. When the
       household installs, it is an equipment sale — they finance the full
       price and claim the support themselves, so nothing is deducted here. */
    var subsidyDeducted = input.installationIncluded !== false;
    var financedAmount = Math.max(
      0,
      Math.round(subsidyDeducted ? totalProject - supportAmount : totalProject)
    );
    var monthlyFinancing = Math.round(
      annuity(financedAmount, A.financingNominalRate, A.financingMonths)
    );

    /* ---- 5. Running cost, and today's bill for comparison ------------- */
    var monthlyEnergy = Math.round(
      (gridElectricity * A.electricityPrice * (1 - A.optimizationSaving)) / 12
    );
    /* The headline figure follows the model: an energy budget when we run the
       system, the instalment alone when we only sell the equipment. */
    var monthlyTotal = subsidyDeducted
      ? roundTo(monthlyFinancing + monthlyEnergy, 5)
      : roundTo(monthlyFinancing, 5);

    var fuel = A.currentFuel[input.currentHeating];
    var modelledCurrent = Math.round(
      (((spaceHeat + hotWater) / fuel.efficiency) * fuel.price +
        householdElectricity * A.currentElectricityPrice) /
        12 +
        A.currentMaintenanceMonthly
    );
    /* The customer's own figure wins when they gave one. */
    var monthlyCurrent = input.currentMonthlySpend > 0
      ? Math.round(input.currentMonthlySpend)
      : modelledCurrent;

    /** @type {AssumptionNote[]} */
    var assumptions = [
      pvYieldPerKwp > 0
        ? {
            label: 'Solar yield at this postcode',
            value: pvYieldPerKwp + ' kWh/kWp·a — PVGIS' + (solar.place ? ', ' + solar.place : ''),
          }
        : null,
      { label: 'Specific heat demand', value: Math.round(specific) + ' kWh/m²·a' },
      { label: 'Design flow temperature', value: flowTempC + ' °C' },
      {
        label: 'Seasonal performance factor',
        value:
          scopHeating.toFixed(1) +
          (scopFromDatasheet !== null ? ' — from the unit datasheet' : ' — modelled'),
      },
      { label: 'Electricity price assumed', value: A.electricityPrice.toFixed(2) + ' €/kWh' },
      { label: 'Optimization saving assumed', value: Math.round(A.optimizationSaving * 100) + ' %' },
      {
        label: 'Public support assumed',
        value:
          'BEG ' + Math.round(begShare * 100) + ' % of eligible cost' +
          (eligible > A.beg.eligibleCap ? ', capped at €30,000' : ''),
      },
      {
        label: 'Financing assumed',
        value:
          A.financingMonths / 12 +
          ' years at ' +
          (A.financingNominalRate * 100).toFixed(1) +
          ' % nominal',
      },
    ];

    assumptions = assumptions.filter(Boolean);

    return {
      source: usingCatalog ? 'catalog' : 'demo',
      solar: pvYieldPerKwp > 0 ? solar : null,
      installationIncluded: input.installationIncluded !== false,
      fallbacks: fallbacks,
      notPriced: notPriced,
      sizeCapped: sizeCapped,
      selection: selection,
      system: {
        heatPumpKw: heatPumpKw,
        designHeatLoadKw: designHeatLoadKw,
        thermalStorageLitres: thermalStorageLitres,
        batteryKwh: batteryKwh,
        fanCoils: fanCoils,
        solarPanels: panelCount,
        arrayKw: arrayKw,
        panelKw: panelKw,
        roofCapacity: roofCapacity,
        roofLimited: requested > roofCapacity && roofCapacity > 0,
        surfaces: allocation.map(function (line) {
          return {
            aspect: line.aspect,
            area: line.area,
            maxPanels: line.maxPanels,
            panels: line.panels,
            yieldPerKwp: line.yieldPerKwp,
          };
        }),
        panelFromCatalog: Boolean(panelItem),
        mpptKw: mpptHit ? mpptHit.item.capacity : 0,
        flowTempC: flowTempC,
        scopHeating: scopHeating,
        distribution: distribution,
        coolingIncluded: coolingPossible,
        fanCoilsSupplied: addingFanCoils,
      },
      energy: {
        spaceHeatDemand: spaceHeat,
        hotWaterDemand: hotWater,
        coolingDemand: cooling,
        heatPumpElectricity: heatPumpElectricity,
        householdElectricity: householdElectricity,
        totalElectricity: totalElectricity,
        gridElectricity: gridElectricity,
        pvProduction: pvProduction,
        pvSelfUsed: pvSelfUsed,
        pvCurtailed: pvCurtailed,
        pvCurtailedShare: pvProduction > 0 ? pvCurtailed / pvProduction : 0,
        pvOversized: pvProduction > 0 && pvCurtailed / pvProduction > A.curtailmentWarnShare,
        pvYieldPerKwp: pvYieldPerKwp,
      },
      cost: {
        equipment: equipment,
        installation: installation,
        publicSupport: publicSupport,
        financedAmount: financedAmount,
        financingMonths: A.financingMonths,
        monthlyFinancing: monthlyFinancing,
        monthlyEnergy: monthlyEnergy,
        commissioning: commissioning,
        vatRelief: vatRelief,
        subsidyDeducted: subsidyDeducted,
        support: {
          share: begShare,
          amount: supportAmount,
          eligible: Math.round(eligible),
          cappedEligible: Math.round(cappedEligible),
          capped: eligible > A.beg.eligibleCap,
          excluded: Math.round(batteryCost),
          lines: begLines,
        },
        monthlyTotal: monthlyTotal,
        monthlyCurrent: monthlyCurrent,
      },
      assumptions: assumptions,
    };
  }

  /** The house the configurator opens with — a mid-size German single-family home. */
  /** @type {ConfigInput} */
  var DEFAULT_INPUT = {
    postcode: '',
    houseType: 'detached',
    floorArea: 150,
    constructionEra: '1979_1994',
    insulation: 'partly',
    currentHeating: 'gas',
    existingEmitters: 'radiators',
    emitterPlan: 'keep',
    solarPv: 'no',
    currentMonthlySpend: 0,
    installationIncluded: true,
    ownerOccupied: true,
    incomeUnder40k: 'unknown',
    roofShape: 'gable',
    roofAspect: 'south',
    roofPitch: 'standard',
    buildingLength: 0,
    buildingWidth: 0,
    panelCount: 0,
  };

  /** The illustrative case quoted in the monthly-economics section. */
  /** @type {ConfigInput} */
  var EXAMPLE_INPUT = {
    postcode: '10999',
    houseType: 'semi',
    floorArea: 120,
    constructionEra: '1995_2009',
    insulation: 'good',
    currentHeating: 'gas',
    existingEmitters: 'underfloor',
    emitterPlan: 'keep',
    solarPv: 'yes',
    currentMonthlySpend: 0,
    installationIncluded: true,
    ownerOccupied: true,
    incomeUnder40k: 'unknown',
    roofShape: 'gable',
    roofAspect: 'south',
    roofPitch: 'standard',
    buildingLength: 0,
    buildingWidth: 0,
    panelCount: 0,
  };

  /**
   * The largest array whose output the house can still absorb.
   * @param {ConfigInput} input
   * @param {any} catalog
   * @param {any} solar
   * @returns {number} panels
   */
  function recommendPanels(input, catalog, solar) {
    if (!solar || !solar.yieldPerKwp) return 0;
    var fits = roofSurfaces(input, ASSUMPTIONS.panelAreaM2).reduce(function (sum, surface) {
      return sum + surface.maxPanels;
    }, 0);
    var ceiling = fits > 0 ? Math.min(fits, ASSUMPTIONS.maxRecommendedPanels) : ASSUMPTIONS.maxRecommendedPanels;
    var best = 0;
    for (var n = 1; n <= ceiling; n++) {
      var trial = Object.assign({}, input, { solarPv: 'planned', panelCount: n });
      var energy = estimate(trial, catalog, solar).energy;
      if (energy.pvCurtailedShare > ASSUMPTIONS.recommendCurtailment) break;
      best = n;
    }
    return best;
  }

  var api = {
    ASSUMPTIONS: ASSUMPTIONS,
    ROOF_ASPECT_DEG: ROOF_ASPECT_DEG,
    ROOF_PITCH_DEG: ROOF_PITCH_DEG,
    ROOF_SHAPES: ROOF_SHAPES,
    roofSurfaces: roofSurfaces,
    recommendPanels: recommendPanels,
    estimate: estimate,
    DEFAULT_INPUT: DEFAULT_INPUT,
    EXAMPLE_INPUT: EXAMPLE_INPUT,
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.EZModel = api;
})();
