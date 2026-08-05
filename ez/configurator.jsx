/* ============================================================
   iONE EnergieZentrale — step-by-step configurator.

   UI only. Every number on screen comes from ez/model.js, which
   knows nothing about React. Nothing is sent anywhere until the
   customer has seen the result and pressed "Save my configuration".
   ============================================================ */

/* global React */

const EZC = {
  Button: window.IONEDesignSystem_ec7bc5.Button,
  Input: window.IONEDesignSystem_ec7bc5.Input,
  Alert: window.IONEDesignSystem_ec7bc5.Alert,
  Icons: window.EZIcons,
};

/** Which control each step renders. Values map 1:1 onto ConfigInput. */
const STEP_KIND = {
  postcode: 'text',
  houseType: 'choice',
  floorArea: 'number',
  constructionEra: 'choice',
  insulation: 'choice',
  currentHeating: 'choice',
  solarPv: 'choice',
  currentMonthlySpend: 'number',
  existingEmitters: 'choice',
  emitterPlan: 'choice',
  roofShape: 'choice',
  roofAspect: 'choice',
  roofPitch: 'choice',
  buildingSize: 'dimensions',
  panelCount: 'number',
  installationIncluded: 'boolean',
  ownerOccupied: 'boolean',
  incomeUnder40k: 'choice',
};

/** A range collapses to a single figure once both ends agree — which is what
    catalogue pricing produces, since the installation lines are exact. */
function EZRange({ range, euro }) {
  if (Math.round(range.low) === Math.round(range.high)) return <span>{euro(range.low)}</span>;
  return (
    <span>
      {euro(range.low)} – {euro(range.high)}
    </span>
  );
}

/* ---- the live panel ------------------------------------------------ */
function EZResultPanel({ t, estimate, euro }) {
  const L = t.configurator.result.labels;
  const { system, cost, energy } = estimate;
  const peak = Math.max(cost.monthlyCurrent, cost.monthlyTotal, 1);
  const delta = cost.monthlyCurrent - cost.monthlyTotal;

  const row = (label, value) => (
    <div className="ez-panel__row" key={label}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );

  return (
    <div className="ez-panel">
      <div className="ez-panel__head">
        <span className="mk-kicker">{t.configurator.panelTitle}</span>
        <span className="ez-panel__tag">{t.configurator.estimateTag}</span>
      </div>

      {/* Across the full width the readout reads as two columns: what the
          system is, and what it costs. */}
      <div className="ez-panel__cols">
        <div>
          <h3 className="ez-panel__heading">{t.configurator.result.systemHeading}</h3>
          <dl className="ez-panel__list">
            {row(L.heatPump, `${system.heatPumpKw} kW`)}
            {row(L.designLoad, `${system.designHeatLoadKw.toFixed(1)} kW`)}
            {row(L.thermalStorage, `${system.thermalStorageLitres} l`)}
            {row(L.battery, `${system.batteryKwh} kWh`)}
            {system.fanCoils > 0 ? row(L.fanCoils, `${system.fanCoils} ×`) : null}
            {system.solarPanels > 0 ? row(L.solarPanels, `${system.solarPanels} ×`) : null}
            {system.arrayKw > 0 ? row(L.arrayKw, `${system.arrayKw} kW`) : null}
            {system.roofCapacity > 0 ? row(L.roofFits, `${system.roofCapacity} ×`) : null}
            {system.surfaces && system.surfaces.some((surface) => surface.panels > 0)
              ? row(
                  L.roofSurfaces,
                  system.surfaces
                    .filter((surface) => surface.panels > 0)
                    .map(
                      (surface) =>
                        `${surface.panels} × ${
                          L.aspectNames[String(surface.aspect)] || surface.aspect + '°'
                        }`
                    )
                    .join(', ')
                )
              : null}
            {system.solarPanels > 0
              ? row(L.mppt, system.mpptKw > 0 ? `${system.mpptKw} kW` : L.mpptPending)
              : null}
            {system.solarPanels > 0 && !system.panelFromCatalog
              ? row(L.panelSize, `${system.panelKw} kWp`)
              : null}
            {energy.pvYieldPerKwp > 0 ? row(L.solarYield, `${energy.pvYieldPerKwp} kWh/kWp·a`) : null}
            {energy.pvProduction > 0
              ? row(L.pvProduction, `${energy.pvProduction.toLocaleString('en-IE')} kWh/a`)
              : null}
            {energy.pvProduction > 0
              ? row(
                  L.pvSelfUsed,
                  `${energy.pvSelfUsed.toLocaleString('en-IE')} kWh/a · ${Math.round(
                    (energy.pvSelfUsed / energy.pvProduction) * 100
                  )} %`
                )
              : null}
            {energy.pvCurtailed > 0
              ? row(
                  L.pvCurtailed,
                  `${energy.pvCurtailed.toLocaleString('en-IE')} kWh/a · ${Math.round(
                    energy.pvCurtailedShare * 100
                  )} %`
                )
              : null}
            {row(L.flowTemp, `${system.flowTempC} °C`)}
            {row(L.scop, system.scopHeating.toFixed(1))}
          </dl>

          {energy.pvProduction > 0 && <p className="ez-panel__aside">{L.pvNoExport}</p>}
          {energy.pvOversized && <p className="ez-panel__warn">{L.pvOversized}</p>}
          {system.roofLimited && <p className="ez-panel__warn">{L.roofLimited}</p>}
          {estimate.solar && estimate.solar.place && (
            <p className="ez-panel__aside">
              {L.pvSource} {estimate.solar.place}
              {estimate.solar.slope ? `, ${L.pvMounting} ${estimate.solar.slope}°` : ''}.
            </p>
          )}
        </div>

        <div>
          <h3 className="ez-panel__heading">{t.configurator.result.costHeading}</h3>
          <dl className="ez-panel__list">
            {row(L.equipment, euro(cost.equipment))}
            {estimate.installationIncluded
              ? row(L.installation, <EZRange range={cost.installation} euro={euro} />)
              : row(L.commissioning, euro(cost.commissioning))}
            {row(
              `${cost.subsidyDeducted ? L.publicSupport : L.supportSelfClaim} (${Math.round(
                cost.support.share * 100
              )} %)`,
              <EZRange range={cost.publicSupport} euro={euro} />
            )}
            {cost.vatRelief > 0 ? row(L.vatRelief, `−${euro(cost.vatRelief)}`) : null}
            {row(L.financing, `${euro(cost.monthlyFinancing)} ${L.perMonth}`)}
            {row(L.energy, `${euro(cost.monthlyEnergy)} ${L.perMonth}`)}
          </dl>

          <p className="ez-panel__vat">
            {L.vatNote}{' '}
            <span
              className={estimate.source === 'catalog' ? 'ez-panel__src' : 'ez-panel__src is-demo'}
            >
              {estimate.source === 'catalog' ? L.catalogPrices : L.demoPrices}
            </span>
          </p>
          {(() => {
            const missing = estimate.fallbacks.filter((kind) => kind !== 'installation');
            if (!missing.length || estimate.source !== 'catalog') return null;
            return (
              <p className="ez-panel__warn">
                {L.partialCatalog} {missing.map((kind) => L.kindNames[kind] || kind).join(', ')}.
              </p>
            );
          })()}
          {estimate.notPriced.length > 0 && (
            <p className="ez-panel__warn">
              {L.notPriced}{' '}
              {estimate.notPriced.map((kind) => L.kindNames[kind] || kind).join(', ')}.
            </p>
          )}
          {estimate.fallbacks.indexOf('installation') >= 0 && (
            <p className="ez-panel__warn">{L.installEstimated}</p>
          )}
          {estimate.installationIncluded === false ? (
            <p className="ez-panel__warn">{L.saleNote}</p>
          ) : (
            <p className="ez-panel__warn">{L.installSurvey}</p>
          )}
          {estimate.sizeCapped && <p className="ez-panel__warn">{L.sizeCapped}</p>}
        </div>
      </div>

      <div className="ez-panel__cols ez-panel__cols--balance">
        <div className="ez-panel__total">
          <span className="ez-panel__total-label">
            {cost.subsidyDeducted ? L.monthlyTotal : L.monthlyInstalment}
          </span>
          <span className="ez-panel__total-value">{euro(cost.monthlyTotal)}</span>
          <span className="ez-panel__total-unit">{L.perMonth}</span>
        </div>

        <div>
          {!cost.subsidyDeducted && (
            <p className="ez-panel__aside">
              {L.electricityAside} {euro(cost.monthlyEnergy)} {L.perMonth}; {L.todayAside}{' '}
              {euro(cost.monthlyCurrent)} {L.perMonth}.
            </p>
          )}

          {cost.subsidyDeducted && (
            <React.Fragment>
              <h3 className="ez-panel__heading">{t.configurator.result.comparisonHeading}</h3>
              <div className="ez-panel__compare">
                <div className="ez-panel__bar">
                  <span className="ez-panel__bar-label">{L.current}</span>
                  <span className="ez-panel__bar-track">
                    <span
                      className="ez-panel__bar-fill ez-panel__bar-fill--current"
                      style={{ width: `${(cost.monthlyCurrent / peak) * 100}%` }}
                    />
                  </span>
                  <span className="ez-panel__bar-value">{euro(cost.monthlyCurrent)}</span>
                </div>
                <div className="ez-panel__bar">
                  <span className="ez-panel__bar-label">{L.withIone}</span>
                  <span className="ez-panel__bar-track">
                    <span
                      className="ez-panel__bar-fill ez-panel__bar-fill--ione"
                      style={{ width: `${(cost.monthlyTotal / peak) * 100}%` }}
                    />
                  </span>
                  <span className="ez-panel__bar-value">{euro(cost.monthlyTotal)}</span>
                </div>
                <p className="ez-panel__delta">
                  {delta >= 0 ? L.saving : L.increase}: {euro(Math.abs(delta))} {L.perMonth}
                </p>
              </div>
            </React.Fragment>
          )}
        </div>
      </div>

      <details className="ez-assumptions">
        <summary>{t.configurator.result.assumptionsToggle}</summary>
        <dl>
          {estimate.assumptions.map((note) => (
            <div key={note.label}>
              <dt>{note.label}</dt>
              <dd>{note.value}</dd>
            </div>
          ))}
        </dl>
        <h4 className="ez-assumptions__sub">{L.supportBreakdown}</h4>
        <dl>
          {cost.support.lines.map((line) => (
            <div key={line.label}>
              <dt>{line.label}</dt>
              <dd>{Math.round(line.share * 100)} %</dd>
            </div>
          ))}
          <div>
            <dt>{L.supportEligible}</dt>
            <dd>{euro(cost.support.cappedEligible)}</dd>
          </div>
          <div>
            <dt>{L.supportExcluded}</dt>
            <dd>−{euro(cost.support.excluded)}</dd>
          </div>
        </dl>
        {cost.support.capped && <p>{L.supportCapped}</p>}
        <p>{L.supportScheme}</p>
        <p>{t.configurator.result.modelNote}</p>
      </details>

      <p className="ez-footnote">{t.legal.indicative}</p>
    </div>
  );
}

/* ---- the contact step, shown only after the result ------------------- */
function EZSaveForm({ t, onCancel, payload }) {
  const c = t.configurator.contact;
  const [state, setState] = React.useState('idle');
  const [fields, setFields] = React.useState({ name: '', email: '', phone: '' });

  const submit = (event) => {
    event.preventDefault();
    setState('sending');
    /* @api replace with the CRM endpoint. Today this is our own server. */
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'customer', contact: fields, configuration: payload }),
    })
      .then((response) => setState(response.ok ? 'done' : 'error'))
      .catch(() => setState('error'));
  };

  if (state === 'done') {
    return (
      <EZC.Alert tone="success" title={c.success}>
        {t.legal.dataPromise}
      </EZC.Alert>
    );
  }

  return (
    <form className="ez-saveform" onSubmit={submit}>
      <h3>{c.heading}</h3>
      <p>{c.body}</p>
      <div className="ez-saveform__fields">
        <EZC.Input
          label={c.fields.name}
          required
          value={fields.name}
          onChange={(e) => setFields({ ...fields, name: e.target.value })}
        />
        <EZC.Input
          label={c.fields.email}
          type="email"
          required
          value={fields.email}
          onChange={(e) => setFields({ ...fields, email: e.target.value })}
        />
        <EZC.Input
          label={c.fields.phone}
          type="tel"
          value={fields.phone}
          onChange={(e) => setFields({ ...fields, phone: e.target.value })}
        />
      </div>
      {state === 'error' && <EZC.Alert tone="danger">{c.error}</EZC.Alert>}
      <div className="ez-saveform__actions">
        <EZC.Button type="submit" variant="primary" disabled={state === 'sending'}>
          {c.submit}
        </EZC.Button>
        <EZC.Button type="button" variant="ghost" onClick={onCancel}>
          {c.cancel}
        </EZC.Button>
      </div>
      <p className="ez-promise">{t.legal.dataPromise}</p>
    </form>
  );
}

/** How an answer reads in the list of given answers. */
function answerText(step, input, notAnswered) {
  if (step.fields) {
    const parts = step.fields.map((field) => input[field.id]).filter(Boolean);
    return parts.length === step.fields.length ? parts.join(' × ') + ' m' : notAnswered;
  }
  const value = input[step.id];
  if (step.options) {
    const match = step.options.filter(
      (option) =>
        String(option.value) === String(value) ||
        (typeof value === 'boolean' && option.value === (value ? 'yes' : 'no'))
    )[0];
    return match ? match.label : notAnswered;
  }
  if (value === '' || value === 0 || value === undefined || value === null) return notAnswered;
  return step.unit ? value + ' ' + step.unit : String(value);
}

/** The answers given so far, each one changeable and clearable. */
function EZAnswers({ conf, steps, input, defaults, current, onGo, onClear }) {
  const answered = steps.filter((step, index) => index < current);
  if (!answered.length) return null;
  return (
    <div className="ez-answers">
      <h3 className="ez-answers__title">{conf.answersTitle}</h3>
      <ul>
        {answered.map((step) => {
          const index = steps.indexOf(step);
          const isDefault = step.fields
            ? step.fields.every((field) => input[field.id] === defaults[field.id])
            : input[step.id] === defaults[step.id];
          return (
            <li key={step.id}>
              <span className="ez-answers__label">{step.short || step.question}</span>
              <span className="ez-answers__value">
                {answerText(step, input, conf.notAnswered)}
              </span>
              <button type="button" onClick={() => onGo(index)}>
                {conf.change}
              </button>
              <button type="button" onClick={() => onClear(step)} disabled={isDefault}>
                {conf.clear}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---- the configurator ------------------------------------------------ */
function EZConfigurator({ t, euro, catalog }) {
  const conf = t.configurator;
  /* Measured solar yield for the postcode. Fetched once per postcode, server
     side, so the browser never talks to PVGIS itself. */
  const [solar, setSolar] = React.useState(null);
  const [input, setInput] = React.useState(window.EZModel.DEFAULT_INPUT);
  /* DEFAULT_INPUT is a whole house, so the model returns a whole system and a
     monthly figure from the first paint — a number nobody asked for, identical
     on every reload, which reads as a stale result. The panel waits for a real
     answer instead. */
  const [answered, setAnswered] = React.useState(false);
  /* A step can depend on an earlier answer — the panel count only exists once
     the household says PV is planned. */
  const steps = conf.steps.filter((step) =>
    !step.showIf
      ? true
      : step.showIf.every((rule) => rule.in.indexOf(String(input[rule.field])) >= 0)
  );
  const [step, setStep] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const headingRef = React.useRef(null);

  const estimate = React.useMemo(
    () => window.EZModel.estimate(input, catalog, solar),
    [input, catalog, solar]
  );

  React.useEffect(() => {
    const postcode = String(input.postcode || '').trim();
    if (!/^\d{4,5}$/.test(postcode)) {
      setSolar(null);
      return undefined;
    }
    let live = true;
    const surfaces = window.EZModel.roofSurfaces(input, 2.2);
    const slope =
      input.roofShape === 'flat'
        ? window.EZModel.ROOF_PITCH_DEG.flat
        : window.EZModel.ROOF_PITCH_DEG[input.roofPitch];
    const roof =
      input.solarPv === 'planned'
        ? '&slope=' + slope + '&aspects=' + surfaces.map((s) => s.aspect).join(',')
        : '';
    const timer = setTimeout(() => {
      fetch('/api/solar?postcode=' + encodeURIComponent(postcode) + roof)
        .then((response) => (response.ok ? response.json() : null))
        .then((data) => {
          if (live) setSolar(data && data.ok ? data : null);
        })
        .catch(() => {});
    }, 400);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [input.postcode, input.solarPv, input.roofShape, input.roofPitch, input.roofAspect]);

  /* Once the yield is known the array can be recommended rather than guessed. */
  const recommendedPanels = React.useMemo(
    () => (solar ? window.EZModel.recommendPanels(input, catalog, solar) : 0),
    [
      solar,
      catalog,
      input.roofShape,
      input.roofAspect,
      input.roofPitch,
      input.buildingLength,
      input.buildingWidth,
      input.floorArea,
      input.houseType,
    ]
  );

  React.useEffect(() => {
    if (recommendedPanels > 0 && !input.panelCount) {
      setInput((prev) => (prev.panelCount ? prev : Object.assign({}, prev, { panelCount: recommendedPanels })));
    }
  }, [recommendedPanels, input.panelCount]);
  /* Answering an earlier question can remove a later one, so never index past
     the end of the list that is live right now. */
  const stepIndex = Math.min(step, steps.length - 1);
  const current = steps[stepIndex];
  const kind = STEP_KIND[current.id];

  const set = (id, value) => {
    setAnswered(true);
    setInput((prev) => Object.assign({}, prev, { [id]: value }));
  };

  const move = (delta) => {
    const next = stepIndex + delta;
    if (next < 0) return;
    if (next >= steps.length) {
      setDone(true);
      return;
    }
    setStep(next);
  };

  React.useEffect(() => {
    if (headingRef.current && (step > 0 || done)) headingRef.current.focus();
  }, [step, done]);

  const restart = () => {
    setDone(false);
    setSaving(false);
    setStep(0);
  };

  /* Clearing puts a field back to what it was before the household touched it,
     which also collapses any question that depended on the answer. */
  const clearAnswer = (target) => {
    const defaults = window.EZModel.DEFAULT_INPUT;
    setInput((prev) => {
      const next = Object.assign({}, prev);
      if (target.fields) target.fields.forEach((field) => (next[field.id] = defaults[field.id]));
      else next[target.id] = defaults[target.id];
      return next;
    });
  };

  /* ---- the question ------------------------------------------------- */
  const renderControl = () => {
    if (kind === 'text') {
      return (
        <EZC.Input
          label={current.inputLabel}
          placeholder={current.placeholder}
          inputMode="numeric"
          value={input.postcode}
          onChange={(e) => set('postcode', e.target.value)}
        />
      );
    }

    if (kind === 'dimensions') {
      return (
        <div className="ez-dimensions">
          {current.fields.map((field) => (
            <EZC.Input
              key={field.id}
              label={field.label}
              type="number"
              min="0"
              step="0.5"
              value={input[field.id] ? String(input[field.id]) : ''}
              onChange={(e) => set(field.id, Number(e.target.value) || 0)}
            />
          ))}
        </div>
      );
    }

    if (kind === 'number') {
      const value = input[current.id];
      return (
        <EZC.Input
          label={current.inputLabel}
          type="number"
          min="0"
          suffix={current.unit}
          value={value === 0 && current.id === 'currentMonthlySpend' ? '' : String(value)}
          onChange={(e) => set(current.id, Number(e.target.value) || 0)}
        />
      );
    }

    const options = current.options.map((option) => ({
      ...option,
      checked:
        kind === 'boolean'
          ? input[current.id] === (option.value === 'yes')
          : input[current.id] === option.value,
    }));

    return (
      <div className="ez-options" role="radiogroup" aria-labelledby={`ez-q-${current.id}`}>
        {options.map((option) => (
          <label key={option.value} className={`ez-option${option.checked ? ' is-checked' : ''}`}>
            <input
              type="radio"
              name={current.id}
              value={option.value}
              checked={option.checked}
              onChange={() =>
                set(current.id, kind === 'boolean' ? option.value === 'yes' : option.value)
              }
            />
            <span className="ez-option__box" aria-hidden="true" />
            <span className="ez-option__label">{option.label}</span>
            {option.info && (
              <span className="ez-option__mark" aria-hidden="true">
                i
              </span>
            )}
          </label>
        ))}
        {options
          .filter((option) => option.checked && option.info)
          .map((option) => (
            <div className="ez-note-card" key={option.value}>
              <span className="ez-note-card__mark" aria-hidden="true">
                i
              </span>
              <div>
                <strong>{option.info.title}</strong>
                <p>{option.info.body}</p>
                {option.info.body2 && <p>{option.info.body2}</p>}
              </div>
            </div>
          ))}
      </div>
    );
  };

  return (
    <section className="mk-section mk-section--tint ez-configurator" data-ez-nofit id="configure" aria-labelledby="ez-conf-title">
      <div className="mk-wrap mk-wrap--wide">
        <div className="mk-section__head" data-reveal>
          <span className="mk-kicker">{conf.kicker}</span>
          <h2 id="ez-conf-title">{conf.title}</h2>
          <p data-fit-line="">{conf.lead}</p>
        </div>

        <div className="ez-conf" data-reveal>
          <div className="ez-conf__stage">
            {!done && (
              <React.Fragment>
                <div className="ez-conf__progress">
                  <span className="ez-conf__step-label">
                    {conf.stepLabel} {stepIndex + 1} {conf.of} {steps.length}
                  </span>
                  <span
                    className="ez-conf__bar"
                    role="progressbar"
                    aria-valuemin={1}
                    aria-valuemax={steps.length}
                    aria-valuenow={stepIndex + 1}
                    aria-label={conf.title}
                  >
                    <span style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} />
                  </span>
                </div>

                <fieldset className="ez-conf__question">
                  <legend id={`ez-q-${current.id}`} tabIndex={-1} ref={headingRef}>
                    {current.question}
                  </legend>
                  {current.help && <p className="ez-conf__help">{current.help}</p>}
                  {renderControl()}
                  {current.id === 'panelCount' && recommendedPanels > 0 && (
                    <p className="ez-conf__hint">
                      <strong>
                        {conf.result.labels.recommend} {recommendedPanels}{' '}
                        {conf.result.labels.recommendUnit}
                      </strong>{' '}
                      — {conf.result.labels.recommendWhy}
                    </p>
                  )}
                </fieldset>

                <div className="ez-conf__nav">
                  <EZC.Button variant="ghost" onClick={() => move(-1)} disabled={stepIndex === 0}>
                    {conf.back}
                  </EZC.Button>
                  <EZC.Button
                    variant="primary"
                    trailingIcon={<EZC.Icons.Arrow />}
                    onClick={() => move(1)}
                  >
                    {stepIndex === steps.length - 1 ? conf.finish : conf.next}
                  </EZC.Button>
                </div>
                <EZAnswers
                  conf={conf}
                  steps={steps}
                  input={input}
                  defaults={window.EZModel.DEFAULT_INPUT}
                  current={stepIndex}
                  onGo={setStep}
                  onClear={clearAnswer}
                />
              </React.Fragment>
            )}

            {done && (
              <div className="ez-conf__result">
                <h3 tabIndex={-1} ref={headingRef}>
                  {conf.result.systemHeading}
                </h3>
                <p className="ez-conf__result-lead">{conf.result.modelNote}</p>
                {!saving && (
                  <div className="ez-conf__nav">
                    <EZC.Button
                      variant="primary"
                      trailingIcon={<EZC.Icons.Arrow />}
                      onClick={() => setSaving(true)}
                    >
                      {conf.result.save}
                    </EZC.Button>
                    <EZC.Button variant="ghost" onClick={restart}>
                      {conf.restart}
                    </EZC.Button>
                  </div>
                )}
                {saving && (
                  <EZSaveForm
                    t={t}
                    payload={{ input: input, estimate: estimate }}
                    onCancel={() => setSaving(false)}
                  />
                )}
              </div>
            )}
          </div>

          {/* A region, not an aside: it belongs to the question above it,
              and a complementary landmark nested inside <main> is an error. */}
          <div className="ez-conf__panel" role="region" aria-label={conf.panelTitle}>
            <p className="ez-conf__panel-hint">{conf.panelHint}</p>
            {answered ? (
              <EZResultPanel t={t} estimate={estimate} euro={euro} />
            ) : (
              <p className="ez-conf__panel-empty">{conf.panelEmpty}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

window.EZConfigurator = EZConfigurator;
