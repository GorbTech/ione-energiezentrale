/* ============================================================
   The consultant, on the page.

   A launcher in the corner and a panel. Deliberately small: the
   configurator is the tool, this is for the question someone has
   before they are willing to answer thirteen of ours.

   Nothing is stored. The conversation lives in component state and
   is gone when the tab closes; the server keeps a hashed address for
   rate limiting and nothing else.
   ============================================================ */

/* global React */

const Glyph = window.EZIcons;

function EZConsultant({ t }) {
  const c = t.chat;
  const [open, setOpen] = React.useState(false);
  const [turns, setTurns] = React.useState([]);
  const [draft, setDraft] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [failed, setFailed] = React.useState('');
  const panelRef = React.useRef(null);
  const inputRef = React.useRef(null);
  const endRef = React.useRef(null);

  React.useEffect(() => {
    if (!open) return undefined;
    if (inputRef.current) inputRef.current.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  React.useEffect(() => {
    if (endRef.current) endRef.current.scrollIntoView({ block: 'end' });
  }, [turns, busy]);

  const ask = (event) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question || busy) return;

    const history = turns.map((turn) => ({ role: turn.role, content: turn.content }));
    setTurns(turns.concat([{ role: 'user', content: question }]));
    setDraft('');
    setBusy(true);
    setFailed('');

    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: question, history: history }),
    })
      .then((response) => response.json().then((body) => ({ ok: response.ok, body: body })))
      .then(({ ok, body }) => {
        if (!ok || !body.answer) {
          setFailed(c.errors[body.error] || c.errors.generic);
          return;
        }
        setTurns((previous) =>
          previous.concat([{ role: 'assistant', content: body.answer, computed: body.usedEngine }])
        );
      })
      .catch(() => setFailed(c.errors.generic))
      .finally(() => setBusy(false));
  };

  return (
    <React.Fragment>
      {/* The same figure that presents on gtlab.org, cropped to the head.
          Icon only: the words live in the label, so a screen reader announces
          it and a hover still shows it. */}
      <button
        type="button"
        className={`ez-ask${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="ez-consultant"
        aria-label={open ? c.close : c.launcher}
        title={open ? c.close : c.launcher}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">
          {open ? (
            <Glyph.Close size={22} />
          ) : (
            <picture>
              <source srcSet="/assets/img/robopitch-head.webp" type="image/webp" />
              <img src="/assets/img/robopitch-head.png" alt="" width="160" height="160" />
            </picture>
          )}
        </span>
      </button>

      {open && (
        <div
          className="ez-consultant"
          id="ez-consultant"
          role="dialog"
          aria-modal="false"
          aria-labelledby="ez-consultant-title"
          ref={panelRef}
        >
          <div className="ez-consultant__head">
            <h2 id="ez-consultant-title">{c.title}</h2>
            <p>{c.intro}</p>
          </div>

          <div className="ez-consultant__log" aria-live="polite">
            {turns.length === 0 && (
              <ul className="ez-consultant__seeds">
                {c.examples.map((example) => (
                  <li key={example}>
                    <button type="button" onClick={() => setDraft(example)}>
                      {example}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {turns.map((turn, index) => (
              <div key={index} className={`ez-turn ez-turn--${turn.role}`}>
                {turn.content.split('\n').map((line, at) =>
                  line.trim() ? (
                    <p key={at} dangerouslySetInnerHTML={{ __html: bold(line) }} />
                  ) : null
                )}
                {turn.computed && <span className="ez-turn__computed">{c.computed}</span>}
              </div>
            ))}
            {busy && <p className="ez-consultant__busy">{c.thinking}</p>}
            {failed && <p className="ez-consultant__failed">{failed}</p>}
            <div ref={endRef} />
          </div>

          <form className="ez-consultant__ask" onSubmit={ask}>
            <label className="ez-sr" htmlFor="ez-consultant-input">
              {c.inputLabel}
            </label>
            <input
              id="ez-consultant-input"
              ref={inputRef}
              type="text"
              value={draft}
              maxLength={2000}
              placeholder={c.placeholder}
              onChange={(event) => setDraft(event.target.value)}
              disabled={busy}
            />
            <button type="submit" disabled={busy || !draft.trim()}>
              {c.send}
            </button>
          </form>

          <p className="ez-consultant__note">{c.note}</p>
        </div>
      )}
    </React.Fragment>
  );
}

/** The model marks emphasis with **…**; nothing else is interpreted. */
function bold(line) {
  const safe = line
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

window.EZConsultant = EZConsultant;
