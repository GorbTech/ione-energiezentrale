/* ============================================================
   SPRSUN review — visual OEM ecosystem section.
   Loaded after sections.js and replaces only EZTechnology.
   ============================================================ */

/* global React */

(function () {
  const EZI = window.EZIcons;

  function FlowArrow() {
    return (
      <span className="ez-oem__arrow" aria-hidden="true">
        <EZI.Arrow size={18} />
      </span>
    );
  }

  function RoleCard({ role, index }) {
    const Icon = EZI[role.icon] || EZI.Check;
    return (
      <article className={`ez-oem__role ez-oem__role--${role.id}`}>
        <span className="ez-oem__role-index">{String(index + 1).padStart(2, '0')}</span>
        <span className="ez-oem__role-icon" aria-hidden="true">
          <Icon size={22} />
        </span>
        <h3>{role.label}</h3>
        <p>{role.note}</p>
        <ul>
          {role.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </article>
    );
  }

  function EZOemPlatform({ t }) {
    const tech = t.technology;
    const oem = tech.oem;

    return (
      <section className="mk-section mk-section--tint ez-oem" id="technology" aria-labelledby="ez-oem-title">
        <div className="mk-wrap mk-wrap--wide">
          <div className="mk-section__head ez-oem__head" data-reveal>
            <span className="mk-kicker">{tech.kicker}</span>
            <h2 id="ez-oem-title">{tech.title}</h2>
            <p>{tech.body}</p>
          </div>

          <div className="ez-oem__statement" data-reveal>
            <span className="ez-oem__statement-label">{oem.statementLabel}</span>
            <p>{oem.statement}</p>
          </div>

          <div className="ez-oem__chain" data-reveal aria-label={oem.chainLabel}>
            {oem.roles.map((role, index) => (
              <React.Fragment key={role.id}>
                <RoleCard role={role} index={index} />
                {index < oem.roles.length - 1 && <FlowArrow />}
              </React.Fragment>
            ))}
          </div>

          <div className="ez-oem__exchange" data-reveal>
            <div className="ez-oem__exchange-col ez-oem__exchange-col--partner">
              <span className="mk-kicker">{oem.partnerKicker}</span>
              <h3>{oem.partnerTitle}</h3>
              <ul>
                {oem.partnerKeeps.map((item) => (
                  <li key={item}>
                    <EZI.Check size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ez-oem__exchange-divider" aria-hidden="true">
              <span>+</span>
            </div>

            <div className="ez-oem__exchange-col ez-oem__exchange-col--ione">
              <span className="mk-kicker">{oem.ioneKicker}</span>
              <h3>{oem.ioneTitle}</h3>
              <ul>
                {oem.ioneBuilds.map((item) => (
                  <li key={item}>
                    <EZI.Check size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ez-oem__requirements" data-reveal>
            <div>
              <span className="mk-kicker">{oem.requirementsKicker}</span>
              <h3>{oem.requirementsTitle}</h3>
            </div>
            <ul>
              {oem.requirements.map((item) => (
                <li key={item}>
                  <span className="ez-oem__requirement-dot" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="ez-tech__notes ez-oem__notes" data-reveal>
            <p className="ez-tech__criteria">{tech.criteria}</p>
            <p className="ez-footnote">{tech.evaluation}</p>
          </div>
        </div>
      </section>
    );
  }

  if (window.EZSections) window.EZSections.EZTechnology = EZOemPlatform;
})();
