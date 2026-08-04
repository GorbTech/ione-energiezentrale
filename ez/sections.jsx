/* ============================================================
   iONE EnergieZentrale — page sections.
   Layout classes come from the brand marketing kit (`mk-*`);
   only genuinely new structures carry the `ez-*` prefix.
   All prose is read from the content tree — never inlined here.
   ============================================================ */

/* global React */

const { Button } = window.IONEDesignSystem_ec7bc5;
const EZI = window.EZIcons;

/* ---------------------------------------------------------------
   1. Header — minimal, transparent over the hero, solid on scroll
   --------------------------------------------------------------- */
function EZHeader({ t, onConfigure }) {
  const [solid, setSolid] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (event, href) => {
    event.preventDefault();
    setOpen(false);
    if (href === '#configure' && onConfigure) return onConfigure();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={`mk-header ez-header${solid ? ' is-solid' : ''}`}>
      <div className="mk-wrap mk-wrap--wide mk-header__bar">
        <a className="mk-logo ez-logo" href="#top">
          <span className="ez-logo__mark">
            <span className="i">i</span>ONE
          </span>
          <span className="ez-logo__product">{t.brand.product}</span>
        </a>

        <nav className="mk-nav ez-nav" aria-label={t.nav.label}>
          {t.nav.links.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => go(e, link.href)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mk-header__cta">
          <Button
            variant="primary"
            size="sm"
            className="ez-header__cta-btn"
            onClick={(e) => go(e, '#configure')}
            href="#configure"
          >
            {t.nav.cta}
          </Button>
          <button
            type="button"
            className="ez-burger"
            aria-expanded={open}
            aria-controls="ez-mobile-nav"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="ez-mobile-nav" className={`ez-mobilenav${open ? ' is-open' : ''}`} hidden={!open}>
        <div className="mk-wrap">
          {t.nav.links.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => go(e, link.href)}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------
   2. Hero — the promise, plus an orthogonal energy-flow schematic
   --------------------------------------------------------------- */
function EZFlowDiagram({ t }) {
  const d = t.hero.diagram;
  const node = (x, y, w, h, label, sub, subClass) => (
    <g key={label} transform={`translate(${x} ${y})`}>
      <rect className="ez-dg__node" width={w} height={h} rx="5" />
      <text className="ez-dg__label" x={w / 2} y={sub ? h / 2 - 2 : h / 2 + 4}>
        {label}
      </text>
      {sub && (
        <text className={subClass ? `ez-dg__sub ${subClass}` : 'ez-dg__sub'} x={w / 2} y={h / 2 + 14}>
          {sub}
        </text>
      )}
    </g>
  );

  return (
    <figure className="ez-hero__visual">
      <svg viewBox="0 -24 600 394" role="img" aria-label={d.caption} className="ez-dg">
        {/* data links — read and command, in both directions */}
        <g className="ez-dg__control">
          <path d="M290 132 V176 H231 V220" />
          <path d="M400 132 V142 H468 V252 H448" />
          <path d="M425 132 V136 H548 V140" />
          <path d="M150 84 H205" />
          <path d="M455 84 H506" />
          <path d="M330 28 V46" />
        </g>

        {/* electricity: grid and solar charge the battery, the battery runs the pump */}
        <g className="ez-dg__flow ez-dg__flow--electric">
          <path d="M138 208 H152 V236 H164" />
          <path d="M138 288 H152 V268 H164" />
          <path d="M298 252 H330" />
        </g>

        {/* heat: the pump sits between the vessels and charges one upward, the
            other downward; each vessel then serves its own side of the house */}
        <g className="ez-dg__flow ez-dg__flow--thermal">
          <path d="M389 226 V202" />
          <path d="M389 278 V300" />
          <path d="M448 176 H478 V195 H506" />
          <path d="M448 326 H506" />
        </g>

        {/* nodes */}
        {node(20, 62, 130, 44, d.nodes.api, d.nodes.apiSub, 'ez-dg__sub--sm')}
        {node(506, 62, 84, 44, d.nodes.app, d.nodes.appSub, 'ez-dg__sub--sm')}
        {node(245, -16, 170, 44, d.nodes.service, d.nodes.serviceSub, 'ez-dg__sub--sm')}
        {node(20, 180, 118, 56, d.nodes.grid)}
        {node(20, 260, 118, 56, d.nodes.pv)}
        {node(164, 220, 134, 64, d.nodes.battery, d.batterySub, 'ez-dg__sub--sm')}
        {node(330, 150, 118, 52, d.nodes.thermal, d.thermalTemp)}
        {node(330, 226, 118, 52, d.nodes.heatpump)}
        {node(330, 300, 118, 52, d.nodes.dhw, d.dhwTemp)}

        {/* rooms — a set-point per room, not one number for the whole house */}
        <g transform="translate(506 140)">
          <rect className="ez-dg__node ez-dg__node--rooms" width="84" height="110" rx="5" />
          <path className="ez-dg__roomline" d="M0 37 H84 M0 74 H84" />
          <text className="ez-dg__label" x="42" y="-10">
            {d.nodes.rooms}
          </text>
          {d.rooms.map((room, index) => (
            <text key={room.label} className="ez-dg__temp" x="42" y={24 + index * 37}>
              {room.winter} °C
            </text>
          ))}
        </g>

        {/* the taps */}
        {node(506, 290, 84, 52, d.nodes.water, d.waterTemp)}

        {/* the cloud — the operating layer runs off-premises, not in the house */}
        <g>
          <path
            className="ez-dg__brain"
            d="M222 132 A27 27 0 0 1 232.4 80.1 A37 37 0 0 1 295 64.7 A42 42 0 0 1 366.6 67.5
               A36 36 0 0 1 425.9 80.9 A27 27 0 0 1 438 132 Z"
          />
          {/* dot + label read as one block, centred on the cloud at x=330;
              246 is where that block starts for a 152.6-unit label */}
          <circle className="ez-dg__live" cx="250" cy="99" r="4" />
          <text className="ez-dg__brainlabel" x="262" y="104">
            {d.nodes.controller}
          </text>
          <text className="ez-dg__brainsub" x="330" y="122" textAnchor="middle">
            forecast · consumption · price
          </text>
        </g>
      </svg>
      <figcaption className="ez-hero__legend">
        {d.legend.map((item) => (
          <span key={item.key} className={`ez-legend ez-legend--${item.key}`}>
            {item.label}
          </span>
        ))}
      </figcaption>
      <p className="ez-hero__rooms">
        {d.nodes.rooms}: {d.rooms.map((room) => `${room.label} ${room.winter} °C`).join(' · ')} —{' '}
        {d.roomsNote}
      </p>
    </figure>
  );
}

/** Renders `text` with `phrase` in bold. Falls back to plain text. */
function EZEmphasis({ text, phrase }) {
  const at = phrase ? text.indexOf(phrase) : -1;
  if (at < 0) return <React.Fragment>{text}</React.Fragment>;
  return (
    <React.Fragment>
      {text.slice(0, at)}
      <strong>{phrase}</strong>
      {text.slice(at + phrase.length)}
    </React.Fragment>
  );
}

function EZHero({ t }) {
  return (
    <section className="ez-hero" id="top">
      <div className="mk-wrap mk-wrap--wide ez-hero__inner">
        <div className="ez-hero__col">
          <span className="mk-kicker">{t.hero.kicker}</span>
          <h1 className="ez-hero__title">
            {t.hero.titleLines.map((line, index) => (
              <span key={line}>
                {index > 0 ? ' ' : ''}
                {line}
              </span>
            ))}
          </h1>
          <p className="ez-hero__lead">
            <EZEmphasis text={t.hero.lead} phrase={t.hero.leadEmphasis} />
          </p>
          <p className="ez-hero__support">{t.hero.support}</p>

        </div>

        <EZFlowDiagram t={t} />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   3. Category shift
   --------------------------------------------------------------- */
function EZCategory({ t }) {
  const c = t.category;
  return (
    <section className="mk-section mk-section--tint" id="how-it-works" aria-labelledby="ez-category-kicker">
      <div className="mk-wrap mk-wrap--wide">
        <div className="mk-section__head ez-category__head" data-reveal>
          <span className="mk-kicker" id="ez-category-kicker">
            {c.kicker}
          </span>
          <p>{c.body}</p>
        </div>

        <div className="ez-compare" data-reveal>
          {c.columns.map((col) => (
            <div key={col.variant} className={`ez-compare__col ez-compare__col--${col.variant}`}>
              <h2 className="ez-compare__label">{col.label}</h2>
              <ul>
                {col.items.map((item) => (
                  <li key={item}>
                    <span className="ez-compare__icon" aria-hidden="true">
                      {col.variant === 'ione' ? <EZI.Check size={18} /> : <EZI.Minus size={18} />}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   4. The system — radial architecture, one layer explained at a time
   --------------------------------------------------------------- */
const NODE_ICONS = {
  grid: 'Grid',
  solar: 'Solar',
  core: 'Battery',
  heatpump: 'HeatPump',
  hydronic: 'Hydronic',
  thermal: 'Thermal',
  dhw: 'Water',
  climate: 'Climate',
  tariff: 'Tariff',
  app: 'Phone',
  service: 'Monitor',
};

function EZSystem({ t }) {
  const s = t.system;
  const [activeId, setActiveId] = React.useState(s.center.id);
  const items = [s.center].concat(s.nodes);
  const active = items.find((item) => item.id === activeId) || s.center;

  return (
    <section className="mk-section ez-system" id="system" aria-labelledby="ez-system-title">
      <div className="mk-wrap mk-wrap--wide">
        <div className="mk-section__head" data-reveal>
          <span className="mk-kicker">{s.kicker}</span>
          <h2 id="ez-system-title">{s.title}</h2>
          <p>{s.lead}</p>
        </div>

        <figure className="ez-system__figure" data-reveal>
          <picture>
            <source srcSet={s.image.webp} type="image/webp" />
            <img src={s.image.fallback} alt={s.image.alt} width="1600" height="800" loading="lazy" />
          </picture>
        </figure>

        <div className="ez-orbit" data-reveal>
          <div className="ez-layers">
            <button
              type="button"
              className={`ez-layer ez-layer--core${activeId === s.center.id ? ' is-active' : ''}`}
              aria-pressed={activeId === s.center.id}
              aria-controls="ez-orbit-detail"
              onClick={() => setActiveId(s.center.id)}
            >
              <span className="ez-layer__icon" aria-hidden="true">
                <EZI.Intelligence size={20} />
              </span>
              <span className="ez-layer__name">{s.center.name}</span>
            </button>

            {s.nodes.map((node) => {
              const Icon = EZI[NODE_ICONS[node.id]];
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`ez-layer${activeId === node.id ? ' is-active' : ''}`}
                  aria-pressed={activeId === node.id}
                  aria-controls="ez-orbit-detail"
                  onClick={() => setActiveId(node.id)}
                >
                  <span className="ez-layer__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="ez-layer__name">{node.name}</span>
                </button>
              );
            })}
          </div>

          <div className="ez-orbit__detail" id="ez-orbit-detail" role="region" aria-live="polite">
            <span className="ez-orbit__detail-kicker">{active.short}</span>
            <h3>{active.name}</h3>
            {active.claim && <p className="ez-orbit__claim">{active.claim}</p>}
            <p>{active.body}</p>
            {active.specs && (
              <React.Fragment>
                <span className="ez-orbit__specs-label">
                  {active.specsLabel || s.specsLabel}
                </span>
                <ul className="ez-orbit__inputs">
                  {active.specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              </React.Fragment>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   5. Monthly economics — the illustrative case, from the same model
   --------------------------------------------------------------- */
function EZEconomics({ t, euro, catalog }) {
  const e = t.economics;
  const [view, setView] = React.useState('ione');
  const result = window.EZModel.estimate(window.EZModel.EXAMPLE_INPUT, catalog);
  const current = result.cost.monthlyCurrent;
  const ione = result.cost.monthlyTotal;
  const peak = Math.max(current, ione);

  const bars = {
    current: [{ label: e.current.label, value: current, tone: 'current' }],
    ione: [
      { label: t.configurator.result.labels.financing, value: result.cost.monthlyFinancing, tone: 'fin' },
      { label: t.configurator.result.labels.energy, value: result.cost.monthlyEnergy, tone: 'energy' },
    ],
  };

  return (
    <section className="mk-section mk-section--tint" aria-labelledby="ez-econ-title">
      <div className="mk-wrap mk-wrap--wide">
        <div className="mk-section__head" data-reveal>
          <span className="mk-kicker">{e.kicker}</span>
          <h2 id="ez-econ-title">{e.title}</h2>
          <p>{e.lead}</p>
        </div>

        <div className="ez-econ" data-reveal>
          <div className="ez-econ__switch" role="group" aria-label={e.title}>
            {['current', 'ione'].map((key) => (
              <button
                key={key}
                type="button"
                className={`ez-switchbtn${view === key ? ' is-active' : ''}`}
                aria-pressed={view === key}
                onClick={() => setView(key)}
              >
                {e.toggle[key]}
              </button>
            ))}
          </div>

          <div className="ez-econ__panel">
            <div className="ez-econ__chart">
              {['current', 'ione'].map((key) => {
                const total = key === 'current' ? current : ione;
                return (
                  <div key={key} className={`ez-econ__column${view === key ? ' is-active' : ''}`}>
                    <div className="ez-econ__stack" style={{ height: `${(total / peak) * 100}%` }}>
                      {bars[key].map((bar) => (
                        <div
                          key={bar.label}
                          className={`ez-econ__bar ez-econ__bar--${bar.tone}`}
                          style={{ flexGrow: bar.value }}
                          title={`${bar.label}: ${euro(bar.value)}`}
                        >
                          <span>{bar.label}</span>
                        </div>
                      ))}
                    </div>
                    <span className="ez-econ__total">{euro(total)}</span>
                    <span className="ez-econ__caption">{e.toggle[key]}</span>
                  </div>
                );
              })}
            </div>

            <div className="ez-econ__detail">
              <ul className="ez-ticklist">
                {(view === 'current' ? e.current.items : e.ione.items).map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">
                      <EZI.Check size={16} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="ez-econ__headline">
                {e.resultPrefix} <strong>{euro(ione)}</strong>
                {e.resultSuffix}
              </p>
              <p className="ez-footnote">{t.legal.indicative}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   6. Delivery and partners
   --------------------------------------------------------------- */
function EZInstallers({ t, onOpen }) {
  const i = t.installers;
  return (
    <section className="mk-section" id="installers" aria-labelledby="ez-installers-title">
      <div className="mk-wrap mk-wrap--wide">
        <div className="mk-section__head" data-reveal>
          <span className="mk-kicker">{i.kicker}</span>
          <h2 id="ez-installers-title">{i.title}</h2>
          <p>{i.body}</p>
        </div>

        <ol className="ez-process" data-reveal>
          {i.steps.map((step, index) => (
            <li key={step} className="ez-process__step">
              <span className="ez-process__num">{String(index + 1).padStart(2, '0')}</span>
              <span className="ez-process__label">{step}</span>
            </li>
          ))}
        </ol>

        <div className="ez-installers" data-reveal>
          <div className="ez-installers__intro">
            <span className="mk-kicker">{i.partnersKicker}</span>
            <h3>{i.partnersTitle}</h3>
            <p>{i.partnersBody}</p>
            <Button variant="secondary" size="lg" trailingIcon={<EZI.Arrow />} onClick={onOpen}>
              {i.cta}
            </Button>
          </div>
          <ul className="ez-installers__list">
            {i.items.map((item) => (
              <li key={item}>
                <span aria-hidden="true">
                  <EZI.Wrench size={18} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="ez-note" data-reveal>
          {i.note}
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   7. Technology and sourcing
   --------------------------------------------------------------- */
function EZTechnology({ t }) {
  const tech = t.technology;
  return (
    <section className="mk-section mk-section--tint" id="technology" aria-labelledby="ez-tech-title">
      <div className="mk-wrap mk-wrap--wide">
        <div className="mk-section__head" data-reveal>
          <span className="mk-kicker">{tech.kicker}</span>
          <h2 id="ez-tech-title">{tech.title}</h2>
          <p>{tech.body}</p>
        </div>

        <div className="ez-tech" data-reveal>
          <figure className="ez-tech__globe">
            <svg viewBox="0 0 320 320" role="img" aria-label={tech.title}>
              <circle cx="160" cy="160" r="130" className="ez-globe__sphere" />
              <g className="ez-globe__grid">
                <ellipse cx="160" cy="160" rx="130" ry="46" />
                <ellipse cx="160" cy="160" rx="130" ry="92" />
                <ellipse cx="160" cy="160" rx="46" ry="130" />
                <ellipse cx="160" cy="160" rx="92" ry="130" />
                <line x1="30" y1="160" x2="290" y2="160" />
                <line x1="160" y1="30" x2="160" y2="290" />
              </g>
              {/* manufacturing nodes — deliberately unnamed */}
              <g className="ez-globe__node">
                <circle cx="96" cy="112" r="5" />
                <circle cx="228" cy="120" r="5" />
                <circle cx="243" cy="186" r="5" />
                <circle cx="118" cy="228" r="5" />
                <circle cx="196" cy="238" r="5" />
              </g>
              {/* the European integration layer */}
              <circle cx="150" cy="118" r="30" className="ez-globe__eu" />
              <g className="ez-globe__route">
                <path d="M96 112 Q124 96 150 118" />
                <path d="M228 120 Q190 100 150 118" />
                <path d="M243 186 Q196 150 150 118" />
                <path d="M118 228 Q124 172 150 118" />
                <path d="M196 238 Q172 178 150 118" />
              </g>
              <text x="150" y="122" className="ez-globe__eulabel">
                EU
              </text>
            </svg>
          </figure>

          <ol className="ez-tech__layers">
            {tech.layers.map((layer, index) => (
              <li key={layer.id} className={`ez-tech__layer ez-tech__layer--${layer.id}`}>
                <span className="ez-tech__idx">{String(index + 1).padStart(2, '0')}</span>
                <span className="ez-tech__body">
                  <strong>{layer.label}</strong>
                  <span>{layer.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="ez-tech__notes" data-reveal>
          <p className="ez-tech__criteria">{tech.criteria}</p>
          <p className="ez-footnote">{tech.evaluation}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   8. Final CTA
   --------------------------------------------------------------- */
function EZFinalCta({ t, onConfigure }) {
  const c = t.finalCta;
  return (
    <section className="mk-section ez-finalsection">
      <div className="mk-wrap mk-wrap--wide">
        <div className="mk-cta ez-final" data-reveal>
          <div className="mk-cta__glow" aria-hidden="true" />
          <div className="mk-cta__inner">
            <h2>
              {c.titleLines.map((line) => (
                <span key={line} className="ez-final__line">
                  {line}
                </span>
              ))}
            </h2>
            <div className="mk-cta__actions">
              <Button variant="accent" size="lg" trailingIcon={<EZI.Arrow />} onClick={onConfigure}>
                {c.cta}
              </Button>
            </div>
            <p className="ez-final__note">{c.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   9. Footer
   --------------------------------------------------------------- */
function EZFooter({ t }) {
  const f = t.footer;
  return (
    <footer className="mk-footer">
      <div className="mk-wrap mk-wrap--wide">
        <div className="mk-footer__grid">
          <div className="mk-footer__brand">
            <span className="mk-logo ez-logo">
              <span className="ez-logo__mark">
                <span className="i">i</span>ONE
              </span>
              <span className="ez-logo__product">{t.brand.product}</span>
            </span>
            <p>{f.tagline}</p>
            <p className="ez-footer__domain">{f.domain}</p>
          </div>
          {f.columns.map((col) => (
            <div key={col.heading}>
              <h4>{col.heading}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mk-footer__bottom">
          <span>{f.legal}</span>
          <span className="mono">{f.domain}</span>
        </div>
      </div>
    </footer>
  );
}

window.EZSections = {
  EZHeader,
  EZHero,
  EZCategory,
  EZSystem,
  EZEconomics,
  EZInstallers,
  EZTechnology,
  EZFinalCta,
  EZFooter,
};
