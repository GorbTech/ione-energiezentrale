/* ============================================================
   iONE EnergieZentrale — page composition.
   Mounts the sections, owns the two cross-section behaviours
   (scroll reveal, installer dialog) and the € formatter.
   ============================================================ */

/* global React, ReactDOM */

const S = window.EZSections;
const ConfiguratorSection = window.EZConfigurator;
const Consultant = window.EZConsultant;
const DS = window.IONEDesignSystem_ec7bc5;

/** Reveal sections as they enter the viewport, unless motion is reduced. */
function useReveal(ready) {
  React.useEffect(() => {
    if (!ready) return undefined;
    const targets = document.querySelectorAll('[data-reveal]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ready]);
}

/* ---- installer dialog ------------------------------------------------ */
function EZInstallerDialog({ t, onClose }) {
  const m = t.installers.modal;
  const [state, setState] = React.useState('idle');
  const [fields, setFields] = React.useState({ company: '', name: '', email: '', region: '' });
  const dialogRef = React.useRef(null);

  React.useEffect(() => {
    const first = dialogRef.current.querySelector('input');
    if (first) first.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const submit = (event) => {
    event.preventDefault();
    setState('sending');
    /* @api replace with the partner CRM endpoint. */
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'installer', contact: fields }),
    })
      .then((response) => setState(response.ok ? 'done' : 'error'))
      .catch(() => setState('error'));
  };

  return (
    <div className="ez-modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="ez-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ez-modal-title"
        ref={dialogRef}
      >
        <button type="button" className="ez-modal__close" onClick={onClose} aria-label={m.cancel}>
          <span aria-hidden="true">×</span>
        </button>
        <h2 id="ez-modal-title">{m.heading}</h2>

        {state === 'done' ? (
          <DS.Alert tone="success" title={m.success}>
            {t.legal.dataPromise}
          </DS.Alert>
        ) : (
          <form onSubmit={submit}>
            <p>{m.body}</p>
            <div className="ez-modal__fields">
              {['company', 'name', 'email', 'region'].map((key) => (
                <DS.Input
                  key={key}
                  label={m.fields[key]}
                  type={key === 'email' ? 'email' : 'text'}
                  required={key !== 'region'}
                  value={fields[key]}
                  onChange={(e) => setFields(Object.assign({}, fields, { [key]: e.target.value }))}
                />
              ))}
            </div>
            {state === 'error' && <DS.Alert tone="danger">{m.error}</DS.Alert>}
            <div className="ez-modal__actions">
              <DS.Button type="submit" variant="primary" disabled={state === 'sending'}>
                {m.submit}
              </DS.Button>
              <DS.Button type="button" variant="ghost" onClick={onClose}>
                {m.cancel}
              </DS.Button>
            </div>
            <p className="ez-promise">{t.legal.dataPromise}</p>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---- page ------------------------------------------------------------ */
function EZPage() {
  const locale = window.EZI18n.detect();
  const t = window.EZI18n.content(locale);
  const [installerOpen, setInstallerOpen] = React.useState(false);
  /* Priced items maintained in the admin panel. Until they arrive — or if the
     catalogue is empty — the model prices from its demonstration constants. */
  const [catalog, setCatalog] = React.useState(null);

  React.useEffect(() => {
    let live = true;
    fetch('/api/catalog')
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (live && data && Array.isArray(data.items) && data.items.length) setCatalog(data);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const euro = React.useMemo(() => {
    const format = new Intl.NumberFormat(locale === 'de' ? 'de-DE' : 'en-IE', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    });
    return (value) => format.format(Math.round(value));
  }, [locale]);

  useReveal(true);

  const toConfigurator = React.useCallback(() => {
    const target = document.querySelector('#configure');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <React.Fragment>
      <a className="ez-skip" href="#main">
        Skip to content
      </a>
      <S.EZHeader t={t} onConfigure={toConfigurator} />
      <main id="main" className="ez-page">
        <S.EZHero t={t} />
        <S.EZCategory t={t} />
        <S.EZSystem t={t} />
        {/* Straight after the layers: the reader has just seen what the system
            is made of, and the next question is what it would cost them. */}
        <ConfiguratorSection t={t} euro={euro} catalog={catalog} />
        <S.EZInstallers t={t} onOpen={() => setInstallerOpen(true)} />
        <S.EZTechnology t={t} />
        <S.EZEconomics t={t} euro={euro} catalog={catalog} />
      </main>
      <S.EZFooter t={t} />
      <Consultant t={t} />
      {installerOpen && <EZInstallerDialog t={t} onClose={() => setInstallerOpen(false)} />}
    </React.Fragment>
  );
}

const content = window.EZI18n.content();
document.title = content.meta.title;
ReactDOM.createRoot(document.getElementById('app')).render(<EZPage />);
