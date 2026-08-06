/* iONE EnergieZentrale — line icons, 2px stroke, 24×24, round caps.
   Same Lucide-style idiom as the rest of the brand. Monochrome:
   every icon takes the contextual text color. */

const EZIconBase = ({ children, size = 24, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    {children}
  </svg>
);

window.EZIcons = {
  Arrow: (p) => (
    <EZIconBase {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </EZIconBase>
  ),
  Check: (p) => (
    <EZIconBase {...p}>
      <path d="M4 12.5l5 5L20 6.5" />
    </EZIconBase>
  ),
  Minus: (p) => (
    <EZIconBase {...p}>
      <path d="M5 12h14" />
    </EZIconBase>
  ),
  /* Heat pump — fan in a cabinet */
  HeatPump: (p) => (
    <EZIconBase {...p}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 4v4.8M12 15.2V20M3 12h5.8M15.2 12H21" />
    </EZIconBase>
  ),
  /* Thermal storage — buffer cylinder */
  Thermal: (p) => (
    <EZIconBase {...p}>
      <path d="M6 6a6 2.4 0 1 1 12 0v12a6 2.4 0 0 1-12 0z" />
      <path d="M6 6a6 2.4 0 0 0 12 0" />
      <path d="M9 12.5h6M9 16h6" />
    </EZIconBase>
  ),
  Battery: (p) => (
    <EZIconBase {...p}>
      <rect x="2" y="7" width="17" height="10" rx="2" />
      <path d="M22 10.5v3" />
      <path d="M6 10.5v3M10 10.5v3M14 10.5v3" />
    </EZIconBase>
  ),
  /* Heating and cooling — sun and snowflake */
  Climate: (p) => (
    <EZIconBase {...p}>
      <circle cx="7.5" cy="8" r="2.6" />
      <path d="M7.5 2.6v1.4M7.5 12v1.4M2.1 8h1.4M11.5 8h1.4M3.7 4.2l1 1M10.3 10.8l1 1M11.3 4.2l-1 1M4.7 10.8l-1 1" />
      <path d="M17 12.5v9M13.5 14.5l7 5M20.5 14.5l-7 5" />
    </EZIconBase>
  ),
  Water: (p) => (
    <EZIconBase {...p}>
      <path d="M12 3.5c3.4 4 5.5 6.7 5.5 9.5a5.5 5.5 0 0 1-11 0c0-2.8 2.1-5.5 5.5-9.5z" />
    </EZIconBase>
  ),
  /* Dynamic tariff — price curve */
  Tariff: (p) => (
    <EZIconBase {...p}>
      <path d="M3 19h18" />
      <path d="M4 15l4-6 4 3 4-7 4 5" />
    </EZIconBase>
  ),
  /* Remote monitoring — signal */
  Monitor: (p) => (
    <EZIconBase {...p}>
      <circle cx="12" cy="12" r="2" />
      <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 15.5a5 5 0 0 0 0-7" />
      <path d="M5.5 5.5a9 9 0 0 0 0 13M18.5 18.5a9 9 0 0 0 0-13" />
    </EZIconBase>
  ),
  /* The controller — an operating layer, deliberately not a robot */
  Intelligence: (p) => (
    <EZIconBase {...p}>
      <rect x="5" y="5" width="14" height="14" rx="2.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9 2.5V5M15 2.5V5M9 19v2.5M15 19v2.5M2.5 9H5M2.5 15H5M19 9h2.5M19 15h2.5" />
    </EZIconBase>
  ),
  Home: (p) => (
    <EZIconBase {...p}>
      <path d="M3.5 10.5L12 3.5l8.5 7" />
      <path d="M5.5 9.8V20h13V9.8" />
      <path d="M10 20v-5.5h4V20" />
    </EZIconBase>
  ),
  Euro: (p) => (
    <EZIconBase {...p}>
      <path d="M17.5 6.5A6.5 6.5 0 0 0 7 12a6.5 6.5 0 0 0 10.5 5.5" />
      <path d="M4.5 10.5h8M4.5 14h8" />
    </EZIconBase>
  ),
  Shield: (p) => (
    <EZIconBase {...p}>
      <path d="M12 3l7 2.6v5.6c0 4.2-2.8 7.9-7 9.3-4.2-1.4-7-5.1-7-9.3V5.6z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </EZIconBase>
  ),
  Globe: (p) => (
    <EZIconBase {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.6 2.6 4 5.6 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.6-4-9s1.4-6.4 4-9z" />
    </EZIconBase>
  ),
  Bot: (p) => (
    <EZIconBase {...p}>
      <path d="M12 2v3" />
      <circle cx="12" cy="2" r="1" />
      <rect x="4" y="5" width="16" height="13" rx="3" />
      <circle cx="9" cy="11" r="1.2" />
      <circle cx="15" cy="11" r="1.2" />
      <path d="M9.5 14.5h5" />
      <path d="M2 10v3M22 10v3" />
    </EZIconBase>
  ),
  Close: (p) => (
    <EZIconBase {...p}>
      <path d="M6 6l12 12M18 6L6 18" />
    </EZIconBase>
  ),
  Grid: (p) => (
    <EZIconBase {...p}>
      <path d="M12 3v18M7 21l5-18 5 18" />
      <path d="M8.6 9h6.8M7.6 14h8.8" />
    </EZIconBase>
  ),
  Hydronic: (p) => (
    <EZIconBase {...p}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 7h6M9 11h6" />
      <circle cx="12" cy="16.5" r="2" />
    </EZIconBase>
  ),
  Phone: (p) => (
    <EZIconBase {...p}>
      <rect x="7" y="2" width="10" height="20" rx="2.5" />
      <path d="M11 18.5h2" />
    </EZIconBase>
  ),
  Solar: (p) => (
    <EZIconBase {...p}>
      <rect x="3" y="4" width="18" height="12" rx="1" />
      <path d="M3 8h18M3 12h18M9 4v12M15 4v12" />
      <path d="M12 16v4" />
    </EZIconBase>
  ),
  Plug: (p) => (
    <EZIconBase {...p}>
      <path d="M9 3v6M15 3v6" />
      <path d="M6 9h12v2a6 6 0 0 1-12 0z" />
      <path d="M12 17v4" />
    </EZIconBase>
  ),
  Wrench: (p) => (
    <EZIconBase {...p}>
      <path d="M20 5.5a5 5 0 0 1-6.6 6.4L6 19.3a2.2 2.2 0 0 1-3.1-3.1l7.4-7.4A5 5 0 0 1 16.8 2.3l-3 3 1.4 3.5 3.5 1.4z" />
    </EZIconBase>
  ),
  Data: (p) => (
    <EZIconBase {...p}>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
      <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
    </EZIconBase>
  ),
};
