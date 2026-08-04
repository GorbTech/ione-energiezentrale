# iONE EnergieZentrale — product page

The customer-facing page for **iONE EnergieZentrale**, the home energy center:
heating, cooling, hot water, heat pump, thermal storage, battery, intelligent
control, dynamic tariffs, financing and remote monitoring, presented as one
system with one monthly energy budget.

Built on the existing **iONE design system** (tokens + components copied from
`/home/ubuntu/ione-energy-site`), re-skinned to the **gtlab.org** visual
language through one token layer — see *Theme* below. No new UI kit, no
package manager, no `node_modules`.

Status: **runs on a free port, not attached to a domain.** nginx and DNS are
untouched — that decision is the owner's, see *Going live* below.

---

## Run

```bash
node build.js     # transpiles ez/*.jsx -> dist/*.js (uses the vendored Babel)
node serve.js     # serves the site (serve.js runs build.js on boot anyway)
```

Under pm2 (already started):

```bash
pm2 restart ione-energiezentrale
pm2 logs ione-energiezentrale
```

Runs on `PORT=8110`, `HOST=0.0.0.0` → `http://51.75.241.106:8110/`.
8110 was chosen because it is already open in ufw and unused; 8107 (the file
default) is blocked by the firewall from outside. Nothing in ufw was changed.
To keep it private: `HOST=127.0.0.1 pm2 restart ione-energiezentrale --update-env`.
The process is **not** in `pm2 save`, so it does not survive a reboot until you run `pm2 save`.

## Checks

```bash
node build.js                                # production build
npx -p typescript@5.6 tsc --noEmit           # typecheck (JSDoc + ez/model.d.ts)
npx -p oxlint@0.15 oxlint ez/ build.js serve.js   # lint
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8107/
```

---

## Layout

```
index.html                 page shell: meta, JSON-LD, script order
styles.css                 design-system entry point (imports tokens/)
tokens/                    141 DS custom properties; fonts.css is self-hosted
  theme-gtlab.css          THE SKIN: redefines those tokens for gtlab.org
assets/fonts/              woff2 files — no Google Fonts request at runtime
vendor/
  react*.production.min.js React 18.3.1, self-hosted
  ione-ds.js               iONE components: Button, Badge, Card, Stat, Alert,
                           Input, Select, Switch, Tabs  (window.IONEDesignSystem_ec7bc5)
  marketing-kit.css        the brand marketing layout kit (.mk-*), unmodified copy
  babel-standalone.js      build-time only; the browser never loads it
ez/
  content/en.js            ALL page copy. Add de.js beside it for German.
  i18n.js                  locale resolution (?lang=, <html lang>, default en)
  model.js                 the sizing + cost model. Pure functions, no DOM.
  model.d.ts               types for every configurator input and result
  globals.d.ts             ambient declarations so tsc can check the JSX
  icons.jsx                line icons, 2px stroke, 24×24
  sections.jsx             page sections 1–5, 7–14
  configurator.jsx         section 6, the step-by-step configurator
  app.jsx                  composition, scroll reveal, installer dialog
  energiezentrale.css      page styles — structure only, every value is a token
build.js                   zero-dependency production build
serve.js                   zero-dependency static server + POST /api/lead
privacy.html, imprint.html copies of the ione.energy legal pages — see note below
data/leads.jsonl           saved configurations and installer enquiries (created on first save)
```

`dist/` is generated. Edit `ez/*.jsx`, never `dist/*.js`.

---

## Theme

`tokens/theme-gtlab.css` is loaded after the design-system tokens and
redefines their values, so every component — including the compiled DS bundle
— follows without being rewritten. It encodes what gtlab.org actually does
(read from the live site and from
`/home/ubuntu/pitchdeck-ione/{app/globals.css,tailwind.config.ts}`):

| | |
|---|---|
| Type | Helvetica Neue only. Light 300 for the big statements, poster-bold 700 / −0.02em for section titles, 700 uppercase 0.15em for labels. No webfont is requested — same system stack gtlab.org uses. |
| Colour | Monochrome zinc: white page, `#18181B` tiles, `#52525B`/`#71717A`/`#A1A1AA` text. |
| Accent | Cyan `#22D3EE`, and only on hover, active, focus and live states. Never decoration. |
| Shape | Pill buttons, 8–32 px radii, diffuse shadows, no cool-cast hairlines. |

The iONE mint and the electric blue are gone: `--ion-mint-*` now carries the
cyan ramp and the `--blue-*` ramp is mapped onto zinc, so no component can
reintroduce them. Reverting is a one-line change — remove the stylesheet link
in `index.html` — though `ez/energiezentrale.css` is now written for this skin.

The self-hosted Archivo/IBM Plex woff2 files stay in `assets/fonts/` and are
declared but never used, so the browser does not download them.

## The configurator model

`ez/model.js` is a **local demonstration model**. It produces estimates, never
quotations, and every constant is exposed in `ASSUMPTIONS` at the top of the
file. The page shows the applied assumptions in the "Assumptions used in this
estimate" disclosure so nothing is hidden behind a number.

How it works, in order:

1. **Heat demand** — a specific demand (kWh/m²·a) chosen by insulation level,
   corrected for construction era and building form, multiplied by floor area.
   Hot water is area-based and bounded; cooling is added only when requested.
2. **Emitter circuit** — the distribution type sets the design flow temperature
   (underfloor 35 °C → radiators 52 °C), which sets the seasonal performance
   factor (SCOP 4.9 at 35 °C, −0.055 per Kelvin above, nudged by insulation).
3. **Sizing** — design heat load = annual heat ÷ 2,100 full-load hours, rounded
   up to a catalogue heat-pump class (5–20 kW). Storage follows the heat-pump
   class (45 l/kW), the battery covers roughly half a day of average
   consumption, fan coils are counted only where cooling is delivered by air.
4. **Electricity** — heat pump + hot water + cooling + a household baseline by
   house type; PV self-consumption removes 32 % of grid import.
5. **Price** — equipment from per-unit rates, installation as a share of
   equipment plus hydraulic rework, public support as a 30–50 % range of
   eligible cost, financing as a 180-month annuity at 5.9 % nominal.
6. **Monthly budget** — financing annuity + optimized electricity, rounded to
   €5. Today's cost is modelled from the current fuel unless the customer
   entered their own figure, in which case theirs is used.

Calibration reference: `EXAMPLE_INPUT` (120 m² semi-detached, well insulated,
underfloor, with PV) yields **€190/month** against a modelled €232 today. That
is the illustrative case quoted in the monthly-economics section — it is
computed live from the same model, not hard-coded.

### Where real systems must replace the mock

Each seam is marked `@api` in the source.

| Seam | File | Today | Needs |
|---|---|---|---|
| Bank scoring, rate, term | `ez/model.js` → `financingMonths`, `financingNominalRate` | fixed 180 months @ 5.9 % | financing partner API, per-customer offer |
| Dynamic tariffs | `ez/model.js` → `electricityPrice`, `optimizationSaving` | flat €0.29/kWh, 12 % saving | day-ahead price feed, real load-shift simulation |
| Public support | `ez/model.js` → `ASSUMPTIONS.beg` | BEG rules implemented: base 30 %, +5 % natural refrigerant, +20 % Klimageschwindigkeit, +30 % income, capped at 70 %, eligible cost capped at €30,000, battery excluded | rates change by decree — review the block; regional top-ups not modelled |
| Climate by location | `ez/model.js` → `fullLoadHours`, `postcode` unused | one national assumption | degree-day / climate database keyed by postcode |
| ~~Equipment catalogue~~ | `routes/ez-catalog.js` in the admin panel | **connected** — see *Catalogue* below | — |
| CRM | `serve.js` → `POST /api/lead`, `ez/configurator.jsx`, `ez/app.jsx` | appends to `data/leads.jsonl` | CRM endpoint, consent record, deduplication |
| Saved configurations | same | one JSONL line | persistent store with a retrievable configuration ID |

---

## Solar yield — PVGIS

`GET /api/solar?postcode=10999` in `serve.js` returns the measured yield for
that postcode. It geocodes the postcode (Zippopotam, Nominatim as fallback),
then asks **PVGIS 5.2 (European Commission, JRC)** for a fixed roof array at
optimal tilt, 14 % system losses, 1 kWp — output is linear in peak power, so
one call serves any array size. Results are cached in `data/solar-cache.json`,
so a postcode is fetched once, ever.

Same source as the gtlab.org configurator (`pitchdeck-ione/app/api/pvgis`),
different mounting: that one asks for two-axis tracking (`trackingtype=2`) for
the deployable stations; a roof is fixed.

The roof is described rather than assumed: shape (one slope, gable, hip, flat),
which way the main slope faces, pitch, and the building footprint. From those
the model derives every surface, its area and how many panels fit
(2.2 m² per panel; 70 % of a pitched roof is usable, 45 % of a flat one after
row spacing). Each surface gets its own PVGIS call, panels are spread evenly
over surfaces within a tenth of the best yield — an east-west gable is filled
on both sides, as an installer would — and weaker surfaces are used only once
those are full.

The model then builds the electricity balance **month by month**: heating,
cooling, hot water and household demand each get their own annual shape, PVGIS
supplies the monthly production, and self-consumption is matched inside each
month with the battery capped at one cycle a day. That is what stops the
summer surplus from silently paying for January. Without a yield — no postcode,
or PVGIS unreachable — the old flat share stands in and the panel says nothing
about a yield.

## Catalogue — where the prices come from

Prices are maintained in the **GT admin panel**, section **EnergieZentrale**
(`/energiezentrale`, table `ez_catalog` in `admin.db`). One row per purchasable
item — heat pump, buffer, battery, fan coil, controller — with three gross
(VAT-inclusive) prices: the item, its mounting, its connection. `capacity` is
what the configurator matches against: kW, kWh, litres, pcs.

Path: admin `/api/ez-catalog-public` → this project's `serve.js` fetches it
server-side every 5 minutes and re-serves it at `/api/catalog` on its own
origin (so the browser makes no cross-origin request) → `ez/app.jsx` loads it
once → `ez/model.js` prices the system from it.

Heat-pump efficiency comes from the catalogue too: `scop_35` / `scop_55` are
interpolated for the emitter circuit's flow temperature, and `eer` prices the
cooling season. Without those fields the model falls back to its own formula
and the assumptions list says "modelled" instead of "from the unit datasheet".

Selection rule: the smallest catalogued item whose capacity covers the
requirement; if none does, the largest one, and the estimate is flagged
`sizeCapped` and says so on the panel. Refine later with real product rules.

A row may be specified before it is priced: with `price_gross = 0` the unit
still defines the system — its size, its name, its datasheet — and only that
money line falls back to the demonstration constant. The panel names which
lines are still estimated, so "spec first, prices later" is a supported state
rather than a broken one.

If the catalogue is empty or the admin is unreachable, the model falls back to
its demonstration constants and the panel states that plainly — the page never
breaks on a missing catalogue. Override the source with
`CATALOG_URL=... pm2 restart ione-energiezentrale --update-env`.

**All prices on the page are gross, including VAT** — it is a consumer page.
The demonstration constants in `ez/model.js` are gross too.

## Legal pages — needs review

`privacy.html` and `imprint.html` are **verbatim copies** of the pages already
published on ione.energy (same company, same platform), with the hard-coded
canonical URL removed. The privacy policy therefore does **not** yet describe
this page's own processing: the configurator lead form (`POST /api/lead` →
`data/leads.jsonl`). Review and extend both before launch.

## Privacy behaviour (deliberate)

- No name, phone or email is requested before the result is on screen.
- The configurator computes entirely in the browser; nothing is transmitted
  while answering.
- Only pressing "Save my configuration" (or the installer form) sends anything,
  and only to this server.
- No analytics, no third-party forms, no external fonts, no CDN.

## Localisation (EN now, DE ready)

All prose is in `ez/content/en.js`. To add German: copy it to
`ez/content/de.js`, translate the values, keep the keys, load it in
`index.html` before `i18n.js`, and uncomment `de` in `ez/i18n.js`. `?lang=de`
then switches the page; `Intl.NumberFormat` already switches to `de-DE`.

## Accessibility

Semantic landmarks and heading order, skip link, real radio groups in the
configurator, `aria-pressed`/`aria-controls` on the system diagram, live region
for the diagram detail, visible focus rings from the design system, Escape and
backdrop close on the dialog, `prefers-reduced-motion` honoured for both the
scroll reveal and the animated flow lines.
Verified with axe-core (WCAG 2.0/2.1 A + AA): **0 violations**.

---

## Going live

Not done, and not to be done without an explicit decision:

1. Choose the domain or subdomain. Nothing here presumes one.
2. nginx server block + certbot, proxying to this port.
3. Phase 1 AI-visibility files that need the final URL: `robots.txt`,
   `sitemap.xml`, `llms.txt`, `llms-full.txt`, `/.well-known/ai-plugin.json`,
   canonical + `og:url` + `og:image`. The on-page JSON-LD (Organization +
   Product) and the meta/OG tags that do not need an absolute URL are already
   in `index.html`.
4. Fill in `AI_BRIEF.md` (Phase 0) and run its acceptance test.
