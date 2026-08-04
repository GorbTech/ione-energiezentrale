/* @ds-bundle: {"format":3,"namespace":"IONEDesignSystem_ec7bc5","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"11675fe7c955","components/core/Button.jsx":"18375704df5b","components/core/Card.jsx":"480a7fce4427","components/core/Stat.jsx":"dc0b74896317","components/feedback/Alert.jsx":"18a25122120c","components/forms/Input.jsx":"774fa57d71dd","components/forms/Select.jsx":"9ba33c9ea8f6","components/forms/Switch.jsx":"dace209a0526","components/navigation/Tabs.jsx":"a484a07f31e8","ui_kits/marketing-site/closing.jsx":"94f1189240a5","ui_kits/marketing-site/deployments.jsx":"cd7c171e1093","ui_kits/marketing-site/features.jsx":"b195f0a10b23","ui_kits/marketing-site/header.jsx":"44a2682472c5","ui_kits/marketing-site/hero.jsx":"4655244b5708","ui_kits/marketing-site/icons.jsx":"a7cc5a90f7ad","ui_kits/marketing-site/solution.jsx":"ae1c0db8554e","ui_kits/marketing-site/usecases.jsx":"8e6695348647"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.IONEDesignSystem_ec7bc5 = window.IONEDesignSystem_ec7bc5 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * iONE Badge — compact status / category pill.
 * Tones: neutral, brand, info, success, warning, danger.
 * Optional leading status dot (use for live/online indicators).
 */

let injected = false;
function ensureStyles() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .ione-badge{
    display:inline-flex;align-items:center;gap:.45em;
    font-family:var(--font-mono);font-weight:var(--fw-medium);
    font-size:.6875rem;line-height:1;letter-spacing:.04em;text-transform:uppercase;
    padding:.42em .7em;border-radius:var(--radius-xs);
    border:1px solid transparent;white-space:nowrap;
  }
  .ione-badge--solid{border:none;}
  .ione-badge__dot{width:.5em;height:.5em;border-radius:50%;background:currentColor;flex:0 0 auto;}
  .ione-badge--neutral{background:var(--ink-100);color:var(--ink-600);border-color:var(--ink-150);}
  .ione-badge--brand{background:var(--ion-mint-100);color:var(--ion-mint-700);border-color:var(--ion-mint-200);}
  .ione-badge--info{background:var(--blue-50);color:var(--blue-700);border-color:var(--blue-200);}
  .ione-badge--success{background:var(--success-100);color:var(--success-600);border-color:#BBE9DA;}
  .ione-badge--warning{background:var(--warning-100);color:var(--warning-600);border-color:#F2DCAE;}
  .ione-badge--danger{background:var(--danger-100);color:var(--danger-600);border-color:#F5C9C7;}
  .ione-badge--live{background:var(--ion-mint-500);color:#063A2E;border:none;}
  .ione-badge--live .ione-badge__dot{background:#063A2E;animation:ione-pulse 1.6s var(--ease-standard) infinite;}
  @keyframes ione-pulse{0%,100%{opacity:1}50%{opacity:.35}}
  @media (prefers-reduced-motion: reduce){.ione-badge--live .ione-badge__dot{animation:none}}
  `;
  const el = document.createElement('style');
  el.id = 'ione-badge-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Badge({
  children,
  tone = 'neutral',
  dot = false,
  live = false,
  className = '',
  ...rest
}) {
  ensureStyles();
  const cls = ['ione-badge', live ? 'ione-badge--live' : `ione-badge--${tone}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), (dot || live) && /*#__PURE__*/React.createElement("span", {
    className: "ione-badge__dot"
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * iONE Button — the primary action primitive.
 * Variants: primary (electric blue), accent (mint), secondary (outline),
 * ghost (text), danger. Sizes: sm / md / lg. Optional leading/trailing icon.
 */

let injected = false;
function ensureStyles() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .ione-btn{
    --_h:var(--control-h-md);
    display:inline-flex;align-items:center;justify-content:center;gap:.5em;
    height:var(--_h);padding:0 1.15em;
    font-family:var(--font-body);font-weight:var(--fw-semibold);font-size:.9375rem;
    line-height:1;letter-spacing:-0.005em;white-space:nowrap;
    border:1.5px solid transparent;border-radius:var(--radius-sm);
    cursor:pointer;text-decoration:none;
    transition:background var(--dur-fast) var(--ease-standard),
      border-color var(--dur-fast) var(--ease-standard),
      color var(--dur-fast) var(--ease-standard),
      box-shadow var(--dur-fast) var(--ease-standard),
      transform var(--dur-fast) var(--ease-standard);
  }
  .ione-btn:focus-visible{outline:none;box-shadow:var(--glow-blue);}
  .ione-btn:active{transform:translateY(1px);}
  .ione-btn[disabled],.ione-btn[aria-disabled="true"]{opacity:.45;cursor:not-allowed;transform:none;}
  .ione-btn--sm{--_h:var(--control-h-sm);font-size:.8125rem;padding:0 .85em;border-radius:var(--radius-xs);}
  .ione-btn--lg{--_h:var(--control-h-lg);font-size:1rem;padding:0 1.5em;border-radius:var(--radius-md);}
  .ione-btn--block{display:flex;width:100%;}

  .ione-btn--primary{background:var(--action-primary);color:#fff;}
  .ione-btn--primary:hover{background:var(--action-primary-hover);}
  .ione-btn--primary:active{background:var(--action-primary-press);}

  .ione-btn--accent{background:var(--action-accent);color:var(--ink-900);}
  .ione-btn--accent:hover{background:var(--action-accent-hover);color:#fff;}

  .ione-btn--secondary{background:var(--white);color:var(--ink-800);border-color:var(--border-strong);}
  .ione-btn--secondary:hover{border-color:var(--ink-400);background:var(--ink-50);}

  .ione-btn--ghost{background:transparent;color:var(--ink-700);}
  .ione-btn--ghost:hover{background:var(--ink-100);color:var(--ink-900);}

  .ione-btn--danger{background:var(--danger-500);color:#fff;}
  .ione-btn--danger:hover{background:var(--danger-600);}

  .ione-btn__icon{display:inline-flex;width:1.05em;height:1.05em;flex:0 0 auto;}
  .ione-btn__icon svg{width:100%;height:100%;display:block;}
  `;
  const el = document.createElement('style');
  el.id = 'ione-button-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  leadingIcon,
  trailingIcon,
  href,
  disabled = false,
  type = 'button',
  className = '',
  ...rest
}) {
  ensureStyles();
  const cls = ['ione-btn', `ione-btn--${variant}`, size !== 'md' ? `ione-btn--${size}` : '', block ? 'ione-btn--block' : '', className].filter(Boolean).join(' ');
  const content = /*#__PURE__*/React.createElement(React.Fragment, null, leadingIcon && /*#__PURE__*/React.createElement("span", {
    className: "ione-btn__icon"
  }, leadingIcon), children && /*#__PURE__*/React.createElement("span", null, children), trailingIcon && /*#__PURE__*/React.createElement("span", {
    className: "ione-btn__icon"
  }, trailingIcon));
  if (href && !disabled) {
    return /*#__PURE__*/React.createElement("a", _extends({
      className: cls,
      href: href
    }, rest), content);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    type: type,
    disabled: disabled,
    "aria-disabled": disabled
  }, rest), content);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * iONE Card — the base surface container.
 * White surface, hairline ring + soft shadow. Optional `interactive`
 * adds a hover lift. Compose freely; `padding` controls inner space.
 */

let injected = false;
function ensureStyles() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .ione-card{
    background:var(--surface-card);
    border-radius:var(--radius-lg);
    box-shadow:var(--ring-hairline),var(--shadow-sm);
    overflow:hidden;
    transition:box-shadow var(--dur-base) var(--ease-standard),
      transform var(--dur-base) var(--ease-standard);
  }
  .ione-card--flat{box-shadow:var(--ring-hairline);}
  .ione-card--pad-sm{padding:var(--space-4);}
  .ione-card--pad-md{padding:var(--space-5);}
  .ione-card--pad-lg{padding:var(--space-6);}
  .ione-card--interactive{cursor:pointer;}
  .ione-card--interactive:hover{box-shadow:var(--ring-hairline),var(--shadow-lg);transform:translateY(-2px);}
  .ione-card--interactive:active{transform:translateY(0);}
  .ione-card__media{margin:calc(-1*var(--_p,0)) calc(-1*var(--_p,0)) var(--space-5);}
  .ione-card__media img{width:100%;height:100%;object-fit:cover;display:block;}
  `;
  const el = document.createElement('style');
  el.id = 'ione-card-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
const PAD_VAR = {
  sm: 'var(--space-4)',
  md: 'var(--space-5)',
  lg: 'var(--space-6)'
};
function Card({
  children,
  padding = 'md',
  flat = false,
  interactive = false,
  media,
  className = '',
  style,
  ...rest
}) {
  ensureStyles();
  const cls = ['ione-card', flat ? 'ione-card--flat' : '', padding ? `ione-card--pad-${padding}` : '', interactive ? 'ione-card--interactive' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    style: {
      ['--_p']: PAD_VAR[padding],
      ...style
    }
  }, rest), media && /*#__PURE__*/React.createElement("div", {
    className: "ione-card__media"
  }, media), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * iONE Stat — a spec/metric readout. Mono value, uppercase label,
 * optional unit and trend. The signature way iONE shows numbers.
 */

let injected = false;
function ensureStyles() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .ione-stat{display:flex;flex-direction:column;gap:.35em;}
  .ione-stat__label{
    font-family:var(--font-mono);font-weight:var(--fw-semibold);
    font-size:.6875rem;letter-spacing:.14em;text-transform:uppercase;color:var(--text-muted);
  }
  .ione-stat__value{
    font-family:var(--font-display);font-weight:var(--fw-bold);
    font-size:2.25rem;line-height:1;letter-spacing:-0.02em;color:var(--text-strong);
    display:flex;align-items:baseline;gap:.18em;
  }
  .ione-stat--lg .ione-stat__value{font-size:3rem;}
  .ione-stat--sm .ione-stat__value{font-size:1.6rem;}
  .ione-stat__unit{font-family:var(--font-mono);font-weight:var(--fw-medium);font-size:.45em;color:var(--text-muted);letter-spacing:0;}
  .ione-stat__trend{
    display:inline-flex;align-items:center;gap:.3em;
    font-family:var(--font-mono);font-size:.75rem;font-weight:var(--fw-medium);
  }
  .ione-stat__trend--up{color:var(--success-600);}
  .ione-stat__trend--down{color:var(--danger-600);}
  .ione-stat__trend--flat{color:var(--text-muted);}
  `;
  const el = document.createElement('style');
  el.id = 'ione-stat-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
const ARROW = {
  up: '▲',
  down: '▼',
  flat: '—'
};
function Stat({
  label,
  value,
  unit,
  trend,
  trendDir = 'up',
  size = 'md',
  className = '',
  ...rest
}) {
  ensureStyles();
  const cls = ['ione-stat', size !== 'md' ? `ione-stat--${size}` : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), label && /*#__PURE__*/React.createElement("span", {
    className: "ione-stat__label"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "ione-stat__value"
  }, value, unit && /*#__PURE__*/React.createElement("span", {
    className: "ione-stat__unit"
  }, unit)), trend && /*#__PURE__*/React.createElement("span", {
    className: `ione-stat__trend ione-stat__trend--${trendDir}`
  }, ARROW[trendDir], " ", trend));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * iONE Alert — inline message banner. Tones map to semantic colors.
 * Optional title, icon and dismiss.
 */

let injected = false;
function ensureStyles() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .ione-alert{
    display:flex;gap:.8em;align-items:flex-start;
    padding:var(--space-4) var(--space-5);
    border-radius:var(--radius-md);
    border:1px solid transparent;
    font-family:var(--font-body);
  }
  .ione-alert__icon{flex:0 0 auto;width:1.2em;height:1.2em;margin-top:.05em;}
  .ione-alert__icon svg{width:100%;height:100%;display:block;}
  .ione-alert__body{flex:1;min-width:0;}
  .ione-alert__title{font-weight:var(--fw-semibold);font-size:.9375rem;margin-bottom:.15em;color:var(--ink-900);}
  .ione-alert__text{font-size:.875rem;color:var(--ink-700);line-height:1.55;}
  .ione-alert__close{
    background:none;border:none;cursor:pointer;color:var(--text-muted);
    width:1.3em;height:1.3em;flex:0 0 auto;padding:0;display:inline-flex;
  }
  .ione-alert__close:hover{color:var(--ink-800);}
  .ione-alert--info{background:var(--blue-50);border-color:var(--blue-200);}
  .ione-alert--info .ione-alert__icon{color:var(--blue-600);}
  .ione-alert--success{background:var(--success-100);border-color:#BBE9DA;}
  .ione-alert--success .ione-alert__icon{color:var(--success-600);}
  .ione-alert--warning{background:var(--warning-100);border-color:#F2DCAE;}
  .ione-alert--warning .ione-alert__icon{color:var(--warning-600);}
  .ione-alert--danger{background:var(--danger-100);border-color:#F5C9C7;}
  .ione-alert--danger .ione-alert__icon{color:var(--danger-600);}
  `;
  const el = document.createElement('style');
  el.id = 'ione-alert-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
const ICONS = {
  info: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "11",
    x2: "12",
    y2: "16"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "8",
    x2: "12",
    y2: "8"
  })),
  success: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "8.5 12 11 14.5 15.5 9.5"
  })),
  warning: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 3 22 20H2L12 3z"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "10",
    x2: "12",
    y2: "14"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "17",
    x2: "12",
    y2: "17"
  })),
  danger: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "8",
    x2: "12",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "16",
    x2: "12",
    y2: "16"
  }))
};
function Alert({
  tone = 'info',
  title,
  children,
  onClose,
  className = '',
  ...rest
}) {
  ensureStyles();
  const cls = ['ione-alert', `ione-alert--${tone}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    role: "status"
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "ione-alert__icon"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, ICONS[tone])), /*#__PURE__*/React.createElement("div", {
    className: "ione-alert__body"
  }, title && /*#__PURE__*/React.createElement("div", {
    className: "ione-alert__title"
  }, title), children && /*#__PURE__*/React.createElement("div", {
    className: "ione-alert__text"
  }, children)), onClose && /*#__PURE__*/React.createElement("button", {
    className: "ione-alert__close",
    onClick: onClose,
    "aria-label": "Dismiss"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
  }))));
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * iONE Input — labelled text field with optional hint/error, prefix,
 * and size. Cool-slate border, blue focus ring.
 */

let injected = false;
function ensureStyles() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .ione-field{display:flex;flex-direction:column;gap:.4em;font-family:var(--font-body);}
  .ione-field__label{font-size:.8125rem;font-weight:var(--fw-semibold);color:var(--ink-800);}
  .ione-field__req{color:var(--danger-500);margin-left:.15em;}
  .ione-field__wrap{
    display:flex;align-items:center;gap:.5em;
    background:var(--white);
    border:1.5px solid var(--border-strong);
    border-radius:var(--radius-sm);
    padding:0 .85em;height:var(--control-h-md);
    transition:border-color var(--dur-fast) var(--ease-standard),
      box-shadow var(--dur-fast) var(--ease-standard);
  }
  .ione-field__wrap:focus-within{border-color:var(--border-focus);box-shadow:var(--glow-blue);}
  .ione-field--sm .ione-field__wrap{height:var(--control-h-sm);}
  .ione-field--lg .ione-field__wrap{height:var(--control-h-lg);}
  .ione-field input{
    flex:1;border:none;outline:none;background:transparent;
    font-family:var(--font-body);font-size:.9375rem;color:var(--ink-900);width:100%;min-width:0;
  }
  .ione-field input::placeholder{color:var(--ink-400);}
  .ione-field__prefix,.ione-field__suffix{color:var(--text-muted);font-size:.875rem;display:inline-flex;align-items:center;}
  .ione-field__prefix svg,.ione-field__suffix svg{width:1.05em;height:1.05em;}
  .ione-field__msg{font-size:.75rem;color:var(--text-muted);}
  .ione-field--error .ione-field__wrap{border-color:var(--danger-500);}
  .ione-field--error .ione-field__wrap:focus-within{box-shadow:0 0 0 3px var(--danger-100);}
  .ione-field--error .ione-field__msg{color:var(--danger-600);}
  .ione-field--disabled .ione-field__wrap{background:var(--ink-75);opacity:.7;}
  `;
  const el = document.createElement('style');
  el.id = 'ione-input-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Input({
  label,
  hint,
  error,
  prefix,
  suffix,
  size = 'md',
  required = false,
  disabled = false,
  id,
  className = '',
  ...rest
}) {
  ensureStyles();
  const fieldId = id || (label ? `ione-${String(label).replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const cls = ['ione-field', size !== 'md' ? `ione-field--${size}` : '', error ? 'ione-field--error' : '', disabled ? 'ione-field--disabled' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: cls
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "ione-field__label",
    htmlFor: fieldId
  }, label, required && /*#__PURE__*/React.createElement("span", {
    className: "ione-field__req"
  }, "*")), /*#__PURE__*/React.createElement("div", {
    className: "ione-field__wrap"
  }, prefix && /*#__PURE__*/React.createElement("span", {
    className: "ione-field__prefix"
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    disabled: disabled,
    required: required
  }, rest)), suffix && /*#__PURE__*/React.createElement("span", {
    className: "ione-field__suffix"
  }, suffix)), (error || hint) && /*#__PURE__*/React.createElement("span", {
    className: "ione-field__msg"
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * iONE Select — styled native select with a custom chevron.
 * Shares the field chrome with Input.
 */

let injected = false;
function ensureStyles() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .ione-select{display:flex;flex-direction:column;gap:.4em;font-family:var(--font-body);}
  .ione-select__label{font-size:.8125rem;font-weight:var(--fw-semibold);color:var(--ink-800);}
  .ione-select__wrap{position:relative;display:flex;align-items:center;}
  .ione-select select{
    appearance:none;-webkit-appearance:none;width:100%;
    height:var(--control-h-md);padding:0 2.4em 0 .85em;
    background:var(--white);color:var(--ink-900);
    border:1.5px solid var(--border-strong);border-radius:var(--radius-sm);
    font-family:var(--font-body);font-size:.9375rem;cursor:pointer;
    transition:border-color var(--dur-fast) var(--ease-standard),box-shadow var(--dur-fast) var(--ease-standard);
  }
  .ione-select select:focus{outline:none;border-color:var(--border-focus);box-shadow:var(--glow-blue);}
  .ione-select--sm select{height:var(--control-h-sm);font-size:.8125rem;}
  .ione-select--lg select{height:var(--control-h-lg);font-size:1rem;}
  .ione-select__chev{position:absolute;right:.8em;pointer-events:none;color:var(--text-muted);width:1.05em;height:1.05em;}
  .ione-select__msg{font-size:.75rem;color:var(--text-muted);}
  `;
  const el = document.createElement('style');
  el.id = 'ione-select-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Select({
  label,
  hint,
  options = [],
  size = 'md',
  id,
  className = '',
  children,
  ...rest
}) {
  ensureStyles();
  const fieldId = id || (label ? `ione-sel-${String(label).replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const cls = ['ione-select', size !== 'md' ? `ione-select--${size}` : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: cls
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "ione-select__label",
    htmlFor: fieldId
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "ione-select__wrap"
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fieldId
  }, rest), children || options.map(o => {
    const val = typeof o === 'string' ? o : o.value;
    const lbl = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: val,
      value: val
    }, lbl);
  })), /*#__PURE__*/React.createElement("svg", {
    className: "ione-select__chev",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "6 9 12 15 18 9"
  }))), hint && /*#__PURE__*/React.createElement("span", {
    className: "ione-select__msg"
  }, hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * iONE Switch — controlled on/off toggle. Mint when on.
 */

let injected = false;
function ensureStyles() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .ione-switch{display:inline-flex;align-items:center;gap:.6em;cursor:pointer;font-family:var(--font-body);user-select:none;}
  .ione-switch--disabled{opacity:.5;cursor:not-allowed;}
  .ione-switch__track{
    position:relative;width:42px;height:24px;flex:0 0 auto;
    background:var(--ink-200);border-radius:var(--radius-pill);
    transition:background var(--dur-base) var(--ease-standard);
  }
  .ione-switch__thumb{
    position:absolute;top:3px;left:3px;width:18px;height:18px;
    background:#fff;border-radius:50%;box-shadow:var(--shadow-sm);
    transition:transform var(--dur-base) var(--ease-out);
  }
  .ione-switch--on .ione-switch__track{background:var(--ion-mint-500);}
  .ione-switch--on .ione-switch__thumb{transform:translateX(18px);}
  .ione-switch input{position:absolute;opacity:0;width:0;height:0;}
  .ione-switch:focus-within .ione-switch__track{box-shadow:var(--glow-blue);}
  .ione-switch__label{font-size:.9375rem;color:var(--ink-800);}
  `;
  const el = document.createElement('style');
  el.id = 'ione-switch-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Switch({
  checked = false,
  onChange,
  label,
  disabled = false,
  className = '',
  ...rest
}) {
  ensureStyles();
  const cls = ['ione-switch', checked ? 'ione-switch--on' : '', disabled ? 'ione-switch--disabled' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("label", {
    className: cls
  }, /*#__PURE__*/React.createElement("span", {
    className: "ione-switch__track"
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked, e)
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "ione-switch__thumb"
  })), label && /*#__PURE__*/React.createElement("span", {
    className: "ione-switch__label"
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * iONE Tabs — segmented navigation. Controlled or uncontrolled.
 * Underline style (default) or enclosed "segmented" style.
 */

let injected = false;
function ensureStyles() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .ione-tabs{display:inline-flex;font-family:var(--font-body);}
  .ione-tabs--underline{gap:.25em;border-bottom:1.5px solid var(--border-default);}
  .ione-tabs--underline .ione-tab{
    position:relative;background:none;border:none;cursor:pointer;
    padding:.7em .9em;font-size:.9375rem;font-weight:var(--fw-medium);
    color:var(--text-muted);
    transition:color var(--dur-fast) var(--ease-standard);
  }
  .ione-tabs--underline .ione-tab::after{
    content:"";position:absolute;left:.4em;right:.4em;bottom:-1.5px;height:2px;
    background:var(--action-primary);border-radius:2px 2px 0 0;
    transform:scaleX(0);transform-origin:center;
    transition:transform var(--dur-base) var(--ease-out);
  }
  .ione-tabs--underline .ione-tab:hover{color:var(--ink-800);}
  .ione-tabs--underline .ione-tab[aria-selected="true"]{color:var(--action-primary);font-weight:var(--fw-semibold);}
  .ione-tabs--underline .ione-tab[aria-selected="true"]::after{transform:scaleX(1);}

  .ione-tabs--segmented{
    gap:2px;background:var(--ink-100);border:1px solid var(--border-default);
    border-radius:var(--radius-sm);padding:3px;
  }
  .ione-tabs--segmented .ione-tab{
    background:none;border:none;cursor:pointer;border-radius:var(--radius-xs);
    padding:.45em .9em;font-size:.875rem;font-weight:var(--fw-medium);color:var(--text-muted);
    transition:all var(--dur-fast) var(--ease-standard);
  }
  .ione-tabs--segmented .ione-tab:hover{color:var(--ink-800);}
  .ione-tabs--segmented .ione-tab[aria-selected="true"]{
    background:var(--white);color:var(--ink-900);box-shadow:var(--shadow-xs);
  }
  .ione-tab:focus-visible{outline:none;box-shadow:var(--glow-blue);border-radius:var(--radius-xs);}
  `;
  const el = document.createElement('style');
  el.id = 'ione-tabs-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = 'underline',
  className = '',
  ...rest
}) {
  ensureStyles();
  const [internal, setInternal] = React.useState(defaultValue ?? (items[0] && (typeof items[0] === 'string' ? items[0] : items[0].value)));
  const active = value !== undefined ? value : internal;
  const cls = ['ione-tabs', `ione-tabs--${variant}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    role: "tablist"
  }, rest), items.map(it => {
    const val = typeof it === 'string' ? it : it.value;
    const lbl = typeof it === 'string' ? it : it.label;
    const selected = val === active;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      className: "ione-tab",
      role: "tab",
      "aria-selected": selected,
      onClick: () => {
        if (value === undefined) setInternal(val);
        onChange && onChange(val);
      }
    }, lbl);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/closing.jsx
try { (() => {
/* iONE marketing site — final CTA + footer */
function CtaBand() {
  const {
    Button
  } = window.IONEDesignSystem_ec7bc5;
  const Icons = window.IONEIcons;
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section",
    id: "pilot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-wrap mk-wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-cta"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-cta__glow"
  }), /*#__PURE__*/React.createElement("div", {
    className: "mk-cta__inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-kicker"
  }, "Ready to replace diesel?"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 'var(--space-4)'
    }
  }, "Deploy autonomous renewable energy in days, not months."), /*#__PURE__*/React.createElement("p", null, "We're deploying pilot stations across climate zones and infrastructure applications. Pilot partners get early access, dedicated support and a direct line to the product team."), /*#__PURE__*/React.createElement("div", {
    className: "mk-cta__actions"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    trailingIcon: /*#__PURE__*/React.createElement(Icons.Arrow, null)
  }, "Book a demo"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg"
  }, "Apply for pilot program"))))));
}
function SiteFooter() {
  const cols = [{
    h: 'Company',
    links: ['About iONE', 'Technology', 'Careers', 'Press', 'Contact']
  }, {
    h: 'Platform',
    links: ['iONE OS', 'Fleet portal', 'Digital twin', 'Integrations']
  }, {
    h: 'Legal',
    links: ['Privacy Policy', 'Imprint']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    className: "mk-footer",
    id: "company"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-wrap mk-wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-footer__grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-footer__brand"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-logo"
  }, /*#__PURE__*/React.createElement("span", {
    className: "i"
  }, "i"), "ONE"), /*#__PURE__*/React.createElement("p", null, "Autonomous, deployable renewable energy infrastructure \u2014 delivered as a service. A G.T company, Berlin.")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("h4", null, c.h), /*#__PURE__*/React.createElement("ul", null, c.links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, l))))))), /*#__PURE__*/React.createElement("div", {
    className: "mk-footer__bottom"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 iONE Energy \xB7 Berlin, Germany \xB7 ", /*#__PURE__*/React.createElement("a", {
    href: "mailto:info@ione.energy",
    style: {
      color: 'inherit'
    }
  }, "info@ione.energy")), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "mission: accelerating the transition from diesel to autonomous renewables"))));
}
window.CtaBand = CtaBand;
window.SiteFooter = SiteFooter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/closing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/deployments.jsx
try { (() => {
/* iONE marketing site — climate deployment showcase (interactive tabs) */
function DeploymentShowcase() {
  const {
    Tabs,
    Badge,
    Button,
    Stat
  } = window.IONEDesignSystem_ec7bc5;
  const Icons = window.IONEIcons;
  const data = {
    desert: {
      label: 'Desert',
      badge: 'Telecom · +55 °C',
      img: '../../assets/hero/hero-ess-desert.png',
      h: 'Powers towers where diesel can\'t reach.',
      p: 'Sealed, dust-rated enclosures and active thermal management keep communication sites online through extreme heat — no fuel runs, no operator on the ground.',
      stats: [['Surface temp', '+55', '°C'], ['Deployment', '2–4', 'hrs'], ['Service visits', '0', '/yr']]
    },
    arctic: {
      label: 'Arctic',
      badge: 'Security · −60 °C',
      img: '../../assets/hero/hero-solar-arctic.png',
      h: 'Self-heating storage down to −60 °C.',
      p: 'Battery pre-heat and de-icing run automatically off harvested power, keeping border-monitoring and surveillance assets alive through polar night and storms.',
      stats: [['Min temp', '−60', '°C'], ['Wind survival', '180', 'km/h'], ['Autonomy', '9', 'days']]
    },
    remote: {
      label: 'Remote site',
      badge: 'Construction · Alpine',
      img: '../../assets/hero/hero-lite-camp.png',
      h: 'Energy on site within hours of delivery.',
      p: 'Anchored on screw piles — no concrete, no heavy equipment. A station lands, self-commissions and joins the fleet the moment it sees the sky.',
      stats: [['Foundations', '0', 'm³'], ['Setup crew', '2', 'people'], ['Time to power', '2–4', 'hrs']]
    }
  };
  const [active, setActive] = React.useState('desert');
  const d = data[active];
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section mk-section--tint",
    id: "deployments"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-wrap mk-wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-kicker"
  }, "Built for the extremes"), /*#__PURE__*/React.createElement("h2", null, "One platform, every climate zone."), /*#__PURE__*/React.createElement("p", null, "The same station ships to a desert tower, an arctic border, or an alpine build site. Operates from \u221260 \xB0C to +55 \xB0C. Pick a site to see how it adapts.")), /*#__PURE__*/React.createElement("div", {
    className: "mk-deploy__panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-deploy__media"
  }, /*#__PURE__*/React.createElement("img", {
    src: d.img,
    alt: d.label + ' deployment',
    key: d.img
  }), /*#__PURE__*/React.createElement(Badge, {
    live: true
  }, d.badge)), /*#__PURE__*/React.createElement("div", {
    className: "mk-deploy__content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-deploy__tabs"
  }, /*#__PURE__*/React.createElement(Tabs, {
    variant: "segmented",
    items: Object.keys(data).map(k => ({
      value: k,
      label: data[k].label
    })),
    value: active,
    onChange: setActive
  })), /*#__PURE__*/React.createElement("h3", null, d.h), /*#__PURE__*/React.createElement("p", null, d.p), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    trailingIcon: /*#__PURE__*/React.createElement(Icons.Arrow, null),
    style: {
      alignSelf: 'flex-start'
    }
  }, "Read the case study"), /*#__PURE__*/React.createElement("div", {
    className: "mk-deploy__stats"
  }, d.stats.map(s => /*#__PURE__*/React.createElement(Stat, {
    key: s[0],
    size: "sm",
    label: s[0],
    value: s[1],
    unit: s[2]
  })))))));
}
window.DeploymentShowcase = DeploymentShowcase;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/deployments.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/features.jsx
try { (() => {
/* iONE marketing site — AI advantage + Energy-as-a-Service */
function AIAdvantage() {
  const Icons = window.IONEIcons;
  const feats = [{
    icon: /*#__PURE__*/React.createElement(Icons.Cpu, null),
    h: 'Predictive maintenance',
    p: 'Models flag degrading components before they fail — maintenance happens on schedule, not in a crisis.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Battery, null),
    h: 'Battery health optimisation',
    p: 'Charge cycles are tuned in real time to extend pack life and protect capacity across temperature swings.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Gauge, null),
    h: 'Anomaly detection',
    p: 'Continuous telemetry surfaces the abnormal instantly, isolating faults before they spread.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Globe, null),
    h: 'Fleet management',
    p: 'Operate one site or hundreds from a single portal, with remote diagnostics on every node.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Shield, null),
    h: 'Autonomous protection mode',
    p: 'In a fault or extreme event, a station protects itself and its loads without waiting for instructions.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Sun, null),
    h: 'Production forecasting',
    p: 'Weather-aware models predict generation so storage and loads are scheduled days ahead.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section mk-section--dark",
    id: "ai"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-wrap mk-wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-kicker"
  }, "The AI advantage"), /*#__PURE__*/React.createElement("h2", null, "More than energy. An intelligent energy asset."), /*#__PURE__*/React.createElement("p", null, "Most renewable systems react to failures. iONE predicts them \u2014 lowering maintenance costs, extending asset life, and cutting site visits.")), /*#__PURE__*/React.createElement("div", {
    className: "mk-features"
  }, feats.map(f => /*#__PURE__*/React.createElement("div", {
    className: "mk-feature",
    key: f.h
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-feature__icon"
  }, f.icon), /*#__PURE__*/React.createElement("h3", {
    style: {
      color: '#fff'
    }
  }, f.h), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--ink-300)'
    }
  }, f.p))))));
}
function EnergyAsService() {
  const {
    Button
  } = window.IONEDesignSystem_ec7bc5;
  const Icons = window.IONEIcons;
  const benefits = [{
    h: 'Lower upfront costs',
    p: 'Avoid large capital investment in energy infrastructure.'
  }, {
    h: 'Predictable opex',
    p: 'Simple monthly payments instead of fuel and maintenance uncertainty.'
  }, {
    h: 'Reduced operational risk',
    p: 'No fuel logistics. Fewer service visits. Less downtime.'
  }, {
    h: 'Scalable deployment',
    p: 'Expand from one site to hundreds on the same platform.'
  }];
  const steps = ['Site assessment', 'Deployment', 'Remote monitoring', 'Predictive maintenance', 'Continuous optimisation'];
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section",
    id: "service"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-wrap mk-wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-kicker"
  }, "Energy-as-a-Service"), /*#__PURE__*/React.createElement("h2", null, "Energy without owning the infrastructure."), /*#__PURE__*/React.createElement("p", null, "Stop buying generators. Stop managing fuel deliveries. You pay for energy availability \u2014 we handle the technology, monitoring, maintenance and optimisation.")), /*#__PURE__*/React.createElement("div", {
    className: "mk-eaas"
  }, benefits.map((b, i) => /*#__PURE__*/React.createElement("div", {
    className: "mk-eaas__item",
    key: b.h
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, "0", i + 1), /*#__PURE__*/React.createElement("h3", null, b.h), /*#__PURE__*/React.createElement("p", null, b.p)))), /*#__PURE__*/React.createElement("div", {
    className: "mk-steps"
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("span", {
    className: "mk-step",
    key: s
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }, i + 1), s))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    trailingIcon: /*#__PURE__*/React.createElement(Icons.Arrow, null)
  }, "Discuss your site requirements"))));
}
window.AIAdvantage = AIAdvantage;
window.EnergyAsService = EnergyAsService;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/features.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/header.jsx
try { (() => {
/* iONE marketing site — sticky header */
function SiteHeader() {
  const {
    Button,
    Badge
  } = window.IONEDesignSystem_ec7bc5;
  return /*#__PURE__*/React.createElement("header", {
    className: "mk-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-wrap mk-wrap--wide mk-header__bar"
  }, /*#__PURE__*/React.createElement("a", {
    className: "mk-logo",
    href: "#"
  }, /*#__PURE__*/React.createElement("span", {
    className: "i"
  }, "i"), "ONE", /*#__PURE__*/React.createElement("span", {
    className: "mk-logo__dot"
  })), /*#__PURE__*/React.createElement("nav", {
    className: "mk-nav"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#solution"
  }, "Solution"), /*#__PURE__*/React.createElement("a", {
    href: "#service"
  }, "Energy-as-a-Service"), /*#__PURE__*/React.createElement("a", {
    href: "#use-cases"
  }, "Use cases"), /*#__PURE__*/React.createElement("a", {
    href: "#pilot"
  }, "Pilot program")), /*#__PURE__*/React.createElement("div", {
    className: "mk-header__cta"
  }, /*#__PURE__*/React.createElement(Badge, {
    live: true
  }, "Pilot deployments live"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm"
  }, "Sign in"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm"
  }, "Book a demo"))));
}
window.SiteHeader = SiteHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/hero.jsx
try { (() => {
/* iONE marketing site — hero */
function Hero() {
  const {
    Button,
    Stat
  } = window.IONEDesignSystem_ec7bc5;
  const Icons = window.IONEIcons;
  const builtFor = ['Telecom', 'Security', 'Agriculture', 'Construction', 'Critical Infrastructure'];
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__bg"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/hero/hero-solar-desert.png",
    alt: "iONE autonomous energy station deployed off-grid"
  })), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__scrim"
  }), /*#__PURE__*/React.createElement("div", {
    className: "mk-wrap mk-wrap--wide mk-hero__inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__col"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-kicker"
  }, "Autonomous energy platform"), /*#__PURE__*/React.createElement("h1", null, "Autonomous energy for off-grid infrastructure."), /*#__PURE__*/React.createElement("p", {
    className: "lead"
  }, "Deploy renewable power in hours, not weeks. Eliminate diesel dependency with AI-managed energy stations built for remote, mission-critical sites."), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__actions"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    trailingIcon: /*#__PURE__*/React.createElement(Icons.Arrow, null)
  }, "Book a demo"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg"
  }, "Become a pilot partner")), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__builtfor"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-builtfor-label"
  }, "Built for"), /*#__PURE__*/React.createElement("div", {
    className: "mk-chips"
  }, builtFor.map(b => /*#__PURE__*/React.createElement("span", {
    className: "mk-chip",
    key: b
  }, b))))), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__specs"
  }, /*#__PURE__*/React.createElement(Stat, {
    label: "Deployment",
    value: "2\u20134",
    unit: "hrs"
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "Storage",
    value: "48",
    unit: "kWh"
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "Operating range",
    value: "\u221260\u202655",
    unit: "\xB0C",
    size: "sm"
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "Concrete needed",
    value: "0",
    unit: "m\xB3"
  }))));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/icons.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* iONE marketing site — shared line icons (Lucide-style, 2px stroke). */
const IconBase = ({
  children,
  size = 24,
  ...rest
}) => /*#__PURE__*/React.createElement("svg", _extends({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, rest), children);
const Icons = {
  Arrow: p => /*#__PURE__*/React.createElement(IconBase, p, /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 5 19 12 12 19"
  })),
  Bolt: p => /*#__PURE__*/React.createElement(IconBase, p, /*#__PURE__*/React.createElement("polygon", {
    points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
  })),
  Sun: p => /*#__PURE__*/React.createElement(IconBase, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
  })),
  Wind: p => /*#__PURE__*/React.createElement(IconBase, p, /*#__PURE__*/React.createElement("path", {
    d: "M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2M17.7 7.7A2.5 2.5 0 1 1 19.5 12H2"
  })),
  Battery: p => /*#__PURE__*/React.createElement(IconBase, p, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "7",
    width: "16",
    height: "10",
    rx: "2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "22",
    y1: "11",
    x2: "22",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "11",
    x2: "6",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "10",
    y1: "11",
    x2: "10",
    y2: "13"
  })),
  Shield: p => /*#__PURE__*/React.createElement(IconBase, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
  })),
  Cpu: p => /*#__PURE__*/React.createElement(IconBase, p, /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "6",
    width: "12",
    height: "12",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"
  })),
  Globe: p => /*#__PURE__*/React.createElement(IconBase, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"
  })),
  Plug: p => /*#__PURE__*/React.createElement(IconBase, p, /*#__PURE__*/React.createElement("path", {
    d: "M9 2v6M15 2v6M7 8h10v3a5 5 0 0 1-10 0V8zM12 16v6"
  })),
  Gauge: p => /*#__PURE__*/React.createElement(IconBase, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 14l4-4M3.5 18a9 9 0 1 1 17 0"
  }))
};
window.IONEIcons = Icons;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/solution.jsx
try { (() => {
/* iONE marketing site — Solution: Meet iONE */
function Solution() {
  const {
    Card
  } = window.IONEDesignSystem_ec7bc5;
  const Icons = window.IONEIcons;
  const pillars = [{
    icon: /*#__PURE__*/React.createElement(Icons.Battery, null),
    h: 'Modular energy station',
    p: 'Solar generation, battery storage and power electronics in one deployable unit — with optional wind integration for low-sun sites.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Cpu, null),
    h: 'iONE OS',
    p: 'Edge AI that monitors performance, predicts failures, optimises charging cycles, and manages whole fleets remotely.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Gauge, null),
    h: 'Digital twin',
    p: 'A live model of every station mirrors its real operational state — so you see, simulate and act before anything fails.'
  }];
  const arch = [{
    name: 'Renewable generation',
    desc: 'Solar + optional wind'
  }, {
    name: 'Battery storage',
    desc: 'Up to 48 kWh modular'
  }, {
    name: 'Power electronics',
    desc: 'Inversion & protection'
  }, {
    name: 'iONE OS',
    desc: 'Edge AI control',
    accent: true
  }, {
    name: 'Remote fleet portal',
    desc: 'Monitor & dispatch'
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section",
    id: "solution"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-wrap mk-wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-kicker"
  }, "The solution"), /*#__PURE__*/React.createElement("h2", null, "Meet iONE."), /*#__PURE__*/React.createElement("p", null, "An autonomous, deployable energy platform combining renewable generation, battery storage, and AI-powered fleet management \u2014 engineered as a single system.")), /*#__PURE__*/React.createElement("div", {
    className: "mk-pillars"
  }, pillars.map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.h,
    padding: "lg",
    className: "mk-pillar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-pillar__icon"
  }, p.icon), /*#__PURE__*/React.createElement("h3", null, p.h), /*#__PURE__*/React.createElement("p", null, p.p)))), /*#__PURE__*/React.createElement("div", {
    className: "mk-arch"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-arch__label"
  }, "Platform architecture"), /*#__PURE__*/React.createElement("div", {
    className: "mk-arch__flow"
  }, arch.map((n, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: n.name
  }, /*#__PURE__*/React.createElement("div", {
    className: 'mk-arch__node' + (n.accent ? ' mk-arch__node--accent' : '')
  }, /*#__PURE__*/React.createElement("span", {
    className: "n-step"
  }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    className: "n-name"
  }, n.name), /*#__PURE__*/React.createElement("span", {
    className: "n-desc"
  }, n.desc)), i < arch.length - 1 && /*#__PURE__*/React.createElement("span", {
    className: "mk-arch__arrow"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 5 19 12 12 19"
  })))))))));
}
window.Solution = Solution;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/solution.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/usecases.jsx
try { (() => {
/* iONE marketing site — use cases + comparison */
function UseCases() {
  const Icons = window.IONEIcons;
  const cases = [{
    icon: /*#__PURE__*/React.createElement(Icons.Globe, null),
    h: 'Telecom',
    p: 'Reliable off-grid power for communication towers and network infrastructure.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Shield, null),
    h: 'Security & border',
    p: 'Autonomous energy for surveillance systems and remote monitoring assets.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Sun, null),
    h: 'Agriculture',
    p: 'Power for irrigation, sensors, pumps and remote agricultural operations.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Plug, null),
    h: 'Construction',
    p: 'Temporary energy without diesel logistics or fuel deliveries.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Cpu, null),
    h: 'Mining & industrial',
    p: 'Reliable power where grid access is unavailable or uneconomical.'
  }, {
    icon: /*#__PURE__*/React.createElement(Icons.Bolt, null),
    h: 'Emergency response',
    p: 'Rapid deployment during disasters, outages and humanitarian missions.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section mk-section--tint",
    id: "use-cases"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-wrap mk-wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-kicker"
  }, "Use cases"), /*#__PURE__*/React.createElement("h2", null, "Built for critical infrastructure."), /*#__PURE__*/React.createElement("p", null, "Wherever the grid doesn't reach and downtime isn't an option, iONE keeps mission-critical loads running.")), /*#__PURE__*/React.createElement("div", {
    className: "mk-usecases"
  }, cases.map(c => /*#__PURE__*/React.createElement("div", {
    className: "mk-usecase",
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-usecase__icon"
  }, c.icon), /*#__PURE__*/React.createElement("h3", null, c.h), /*#__PURE__*/React.createElement("p", null, c.p))))));
}
function WhyIONE() {
  const Yes = () => /*#__PURE__*/React.createElement("span", {
    className: "mk-yes"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "5 12 10 17 19 7"
  })));
  const No = () => /*#__PURE__*/React.createElement("span", {
    className: "mk-no"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "7",
    y1: "7",
    x2: "17",
    y2: "17"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "17",
    y1: "7",
    x2: "7",
    y2: "17"
  })));
  const Lim = () => /*#__PURE__*/React.createElement("span", {
    className: "mk-lim"
  }, "Limited");
  const rows = [['Renewable energy', 'no', 'yes', 'yes'], ['Rapid deployment', 'yes', 'no', 'yes'], ['AI monitoring', 'no', 'lim', 'yes'], ['Predictive maintenance', 'no', 'no', 'yes'], ['Remote fleet management', 'no', 'lim', 'yes'], ['No concrete foundations', 'yes', 'no', 'yes'], ['Extreme-climate operation', 'lim', 'lim', 'yes']];
  const cell = v => v === 'yes' ? /*#__PURE__*/React.createElement(Yes, null) : v === 'no' ? /*#__PURE__*/React.createElement(No, null) : /*#__PURE__*/React.createElement(Lim, null);
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section",
    id: "why"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-wrap mk-wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-kicker"
  }, "Why iONE"), /*#__PURE__*/React.createElement("h2", null, "Built differently."), /*#__PURE__*/React.createElement("p", null, "The capabilities of a renewable platform, the speed of a generator \u2014 without the diesel, the concrete, or the crew.")), /*#__PURE__*/React.createElement("table", {
    className: "mk-compare"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Capability"), /*#__PURE__*/React.createElement("th", null, "Diesel generator"), /*#__PURE__*/React.createElement("th", null, "Solar container"), /*#__PURE__*/React.createElement("th", {
    className: "col-ione"
  }, "iONE"))), /*#__PURE__*/React.createElement("tbody", null, rows.map(r => /*#__PURE__*/React.createElement("tr", {
    key: r[0]
  }, /*#__PURE__*/React.createElement("th", {
    scope: "row"
  }, r[0]), /*#__PURE__*/React.createElement("td", null, cell(r[1])), /*#__PURE__*/React.createElement("td", null, cell(r[2])), /*#__PURE__*/React.createElement("td", {
    className: "col-ione"
  }, cell(r[3]))))))));
}
window.UseCases = UseCases;
window.WhyIONE = WhyIONE;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/usecases.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
