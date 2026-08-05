/* ============================================================
   Agent-readable output, generated from the same content tree the
   browser renders.

   Two problems this solves.

   One: without JavaScript the page was literally empty — GPTBot and
   most crawlers do not execute scripts, so every word on the site was
   invisible to exactly the readers who decide whether iONE appears in
   an answer at all. A static rendering of the copy is placed inside
   #app; React replaces it on mount, so a browser sees no difference
   and a crawler sees the text.

   Two: llms.txt, robots.txt and sitemap.xml need absolute URLs, and
   the domain is not assigned yet. They are generated from SITE_URL,
   so the day a domain exists the change is one environment variable
   rather than an edit in four files.

   Nothing here is written by hand twice. If the copy changes, this
   output changes with it.
   ============================================================ */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const SITE_URL = (process.env.SITE_URL || 'http://51.75.241.106:8110').replace(/\/$/, '');

/* Every locale the site ships. The default one owns `/`; the others get a
   path of their own, because a language that is only a query parameter is a
   language search engines and agents will not index separately. */
const LOCALES = ['en', 'de'];
const DEFAULT_LOCALE = 'en';
const localePath = (code) => (code === DEFAULT_LOCALE ? '' : '/' + code);

/** Load every content tree exactly as the browser gets it, merged the same way. */
function loadContent() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  ['ez/content/en.js', 'ez/content/de.js', 'ez/i18n.js'].forEach((file) => {
    vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), sandbox, { filename: file });
  });
  const trees = {};
  LOCALES.forEach((code) => (trees[code] = sandbox.window.EZI18n.content(code)));
  return trees;
}

/** <link rel="alternate" hreflang> for every locale, plus x-default. */
function hreflangs(current) {
  return LOCALES.map(
    (code) =>
      `<link rel="alternate" hreflang="${code}" href="${SITE_URL}${localePath(code)}/">`
  )
    .concat([`<link rel="alternate" hreflang="x-default" href="${SITE_URL}/">`])
    .concat([`<link rel="canonical" href="${SITE_URL}${localePath(current)}/">`])
    .join('\n');
}

/* The few words the static rendering adds of its own. Everything else comes
   from the content tree. */
const CHROME = {
  en: {
    components: 'System components',
    engine: 'The same calculation is available to software: ',
    docs: 'Interface description: ',
  },
  de: {
    components: 'Komponenten des Systems',
    engine: 'Dieselbe Berechnung steht auch Software offen: ',
    docs: 'Schnittstellenbeschreibung: ',
  },
};

const escape = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ---- 1. static rendering of the page copy -------------------------------- */

function staticHtml(t, locale) {
  const out = [];
  const p = (line) => out.push(line);

  p('<article class="ez-static">');
  p(`<h1>${escape(t.hero.titleLines.join(' '))}</h1>`);
  p(`<p>${escape(t.hero.kicker)}. ${escape(t.hero.lead)}</p>`);

  /* the schematic, as a list — an agent cannot read an SVG diagram */
  const d = t.hero.diagram;
  const chrome = CHROME[locale] || CHROME.en;
  p(`<section><h2>${escape(chrome.components)}</h2><ul>`);
  Object.keys(d.nodes).forEach((key) => {
    if (/Sub$/.test(key)) return;
    const sub = d.nodes[key + 'Sub'];
    p(`<li>${escape(d.nodes[key])}${sub ? ' — ' + escape(sub) : ''}</li>`);
  });
  p('</ul></section>');

  p(`<section><h2>${escape(t.category.kicker)}</h2><p>${escape(t.category.body)}</p>`);
  t.category.columns.forEach((column) => {
    p(`<h3>${escape(column.label)}</h3><ul>`);
    column.items.forEach((item) => p(`<li>${escape(item)}</li>`));
    p('</ul>');
  });
  p('</section>');

  p(`<section><h2>${escape(t.system.title)}</h2><p>${escape(t.system.lead)}</p>`);
  [t.system.center].concat(t.system.nodes).forEach((layer) => {
    p(`<h3>${escape(layer.name)}</h3>`);
    if (layer.claim) p(`<p><strong>${escape(layer.claim)}</strong></p>`);
    p(`<p>${escape(layer.body)}</p>`);
    if (layer.specs && layer.specs.length) {
      p(`<p>${escape(layer.specsLabel || t.system.specsLabel)}: `);
      p(escape(layer.specs.join(' · ')) + '</p>');
    }
  });
  p('</section>');

  p(`<section><h2>${escape(t.installers.title)}</h2><p>${escape(t.installers.body)}</p><ol>`);
  t.installers.steps.forEach((step) => p(`<li>${escape(step)}</li>`));
  p(`</ol><h3>${escape(t.installers.partnersTitle)}</h3><p>${escape(t.installers.partnersBody)}</p><ul>`);
  t.installers.items.forEach((item) => p(`<li>${escape(item)}</li>`));
  p(`</ul><p>${escape(t.installers.note)}</p></section>`);

  p(`<section><h2>${escape(t.technology.title)}</h2><p>${escape(t.technology.body)}</p><ul>`);
  t.technology.layers.forEach((layer) =>
    p(`<li>${escape(layer.label)} — ${escape(layer.note)}</li>`)
  );
  p(`</ul><p>${escape(t.technology.criteria)}</p><p>${escape(t.technology.evaluation)}</p></section>`);

  p(`<section><h2>${escape(t.economics.title)}</h2><p>${escape(t.economics.lead)}</p></section>`);

  p(`<section><h2>${escape(t.configurator.title)}</h2><p>${escape(t.configurator.lead)}</p>`);
  p(`<p>${escape(chrome.engine)}`);
  p(`<a href="${SITE_URL}/v1/decide?lang=${locale}">GET ${SITE_URL}/v1/decide</a>. `);
  p(`${escape(chrome.docs)}<a href="${SITE_URL}/openapi.json">/openapi.json</a>.</p>`);
  p(`<p>${escape(t.legal.indicative)}</p></section>`);

  p('</article>');
  return out.join('\n');
}

/* ---- 2. llms.txt --------------------------------------------------------- */

function llmsTxt(t, locale) {
  return `# iONE EnergieZentrale

> A home energy centre for European houses: heat pump, thermal storage,
> battery with integrated inverter and MPPT, solar, and the operating layer
> that runs them as one machine. iONE also publishes the decision engine that
> designs such a system, so the calculation can be made by software rather
> than read off a page.

## What this is

${t.category.body}

${t.hero.lead}

## Decision Engine

One model answers what a household should do about the heating of a building:
the decision, the reasons with their numbers, the alternatives that were each
actually computed, and the questions still worth asking. It is reachable
directly:

- [Decide (GET)](${SITE_URL}/v1/decide) — query parameters, citable result
- [Decide (POST)](${SITE_URL}/v1/decide) — canonical call, JSON body
- [Interface description](${SITE_URL}/openapi.json) — OpenAPI 3.1
- [AI integration](${SITE_URL}/ai) — what the engine returns and how to read it

Every answer carries \`why\`, \`alternatives\`, \`missingInformation\` and
\`sources\`: the reasons with their numbers, the other options that were run,
the questions that would narrow the answer, and where each figure came from.
An estimate is never a quotation.

## Pages

- [Home](${SITE_URL}${localePath(locale)}/) — the system, the layers, the configurator
- [AI integration](${SITE_URL}/ai) — the engine, for software
- [Privacy](${SITE_URL}/privacy)
- [Imprint](${SITE_URL}/imprint)

## Facts a model may quote

- Heat-pump refrigerant: R290 (propane), three-phase monoblock
- Storage: 32 kWh LFP with a 12 kW three-phase inverter and integrated MPPT
- Solar yield: computed per roof surface from PVGIS 5.2 (European Commission JRC)
- Public support: German BEG Heizungsförderung, capped at 70 % and at €30,000 eligible cost
- Prices: gross, including VAT
- The system does not export to the grid; surplus is stored, then curtailed

## Operator

G.T. GmbH, Klingsorstraße 105 b, 12203 Berlin, Germany. VAT DE365568840.
`;
}

/* The verbose card. Where llms.txt is the one-screen answer to "what is
   this", llms-full.txt is what a model reads when it has decided to quote
   figures: the layers, the numbers, the engine and what is not connected. */
function llmsFullTxt(t) {
  const layers = [t.system.center].concat(t.system.nodes);
  return `# iONE EnergieZentrale — full reference

> ${t.category.body}

Operator: G.T. GmbH, Klingsorstra\u00dfe 105 b, 12203 Berlin, Germany.
VAT DE365568840. Market served today: Germany.

## Executive summary

iONE supplies a home energy centre — heat pump, thermal storage, hot-water
store, battery with integrated inverter and MPPT, solar and the operating
layer that runs them as one machine — and finances it as a monthly budget
rather than a capital purchase. Installation is delivered by independent
certified companies through a standardised digital workflow.

The calculation behind all of it is public. ${SITE_URL}/v1/decide answers what
a household should do about the heating of a building: the decision, the
reasons with their numbers, three alternatives that were each actually
computed, and the questions still worth asking. The website is one client of
that engine.

## The layers

${layers
  .map(
    (layer) =>
      `### ${layer.name}\n${layer.claim ? layer.claim + '\n\n' : ''}${layer.body}` +
      (layer.specs && layer.specs.length ? '\n\n' + layer.specs.join(' · ') : '')
  )
  .join('\n\n')}

## Figures a model may quote

| Item | Value |
|---|---|
| Heat-pump refrigerant | R290 (propane), monoblock, three-phase |
| Heat-pump range | 6.6 – 12.7 kW, four classes |
| Storage | 32 kWh LFP, 314 Ah prismatic cells |
| Inverter | 12 kW three-phase, MPPT integrated |
| Buffer | 200 l, about 45 \u00b0C |
| Hot water | stored about 50 \u00b0C, about 40 \u00b0C at the tap |
| Solar module | 720 W |
| Solar yield | per roof surface, PVGIS 5.2 (European Commission JRC) |
| Public support | German BEG Heizungsf\u00f6rderung, capped at 70 % and \u20ac30,000 eligible cost |
| VAT | prices gross; PV and its storage at 0 % under \u00a712 (3) UStG |
| Grid | import only; surplus is stored, then curtailed — no export |

## Room set-points

${t.hero.diagram.rooms.map((r) => `- ${r.label}: ${r.winter} \u00b0C winter, ${r.summer} \u00b0C summer`).join('\n')}

## The delivery chain

${t.installers.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}

${t.installers.note}

## For agents

- Decide: \`GET|POST ${SITE_URL}/v1/decide\` — [OpenAPI](${SITE_URL}/openapi.json)
- Every answer carries \`why\`, \`alternatives\`, \`missingInformation\`, \`confidence\` and \`sources\`
- \`missingInformation\` names the next question and how far the answer would move — one call can become a conversation
- Reading is open, without a key. Writing (saving a configuration against a person's contact details) requires that person's explicit instruction.
- Details: ${SITE_URL}/ai

## What is not connected yet

- Live electricity tariff feed — the price used is a stated assumption
- Bank scoring — the financing term and rate are model constants
- Markets outside Germany — the subsidy and VAT rules are German

## Languages

${LOCALES.map((code) => `- ${code}: ${SITE_URL}${localePath(code)}/`).join('\n')}

## Legal

${t.legal.indicative}
`;
}

/* ---- 3. robots.txt ------------------------------------------------------- */

const AI_AGENTS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Google-InspectionTool',
  'Applebot',
  'Applebot-Extended',
  'CCBot',
  'Amazonbot',
  'Bytespider',
  'Meta-ExternalAgent',
  'cohere-ai',
  'DuckAssistBot',
  'YouBot',
  'Bingbot',
];

function robotsTxt() {
  const blocks = AI_AGENTS.map((agent) => `User-agent: ${agent}\nAllow: /\n`).join('\n');
  return `# Reading is allowed, and the calculation is open to software.
# The engine is at /v1/decide; its description is at /openapi.json.

${blocks}
User-agent: *
Allow: /
Disallow: /api/lead

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

/* ---- 4. sitemap.xml ------------------------------------------------------ */

function sitemapXml(stamp) {
  const pages = LOCALES.map((code) => ({ loc: localePath(code) + '/', priority: code === DEFAULT_LOCALE ? '1.0' : '0.9' })).concat([
    { loc: '/ai', priority: '0.9' },
    { loc: '/openapi.json', priority: '0.7' },
    { loc: '/llms.txt', priority: '0.7' },
    { loc: '/llms-full.txt', priority: '0.6' },
    { loc: '/privacy', priority: '0.3' },
    { loc: '/imprint', priority: '0.3' },
  ]);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) =>
      `  <url><loc>${SITE_URL}${page.loc}</loc><lastmod>${stamp}</lastmod><priority>${page.priority}</priority></url>`
  )
  .join('\n')}
</urlset>
`;
}

/* Agents check this path whether or not a plugin exists. Stating the consent
   boundary here means it is machine-readable rather than a sentence on a page
   somebody hopes will be read. */
function aiPluginJson() {
  return {
    schema_version: 'v1',
    name_for_human: 'iONE Decision Engine',
    name_for_model: 'ione_energy',
    description_for_human:
      'Designs a home energy system for a German house and gives the monthly budget.',
    description_for_model:
      'Use to decide what a household should do about the heating of a building in Germany: whether to replace a boiler, what heat pump, storage and solar array the building needs, and what it would cost per month compared with today. Returns a decision, the reasons with their numbers, three computed alternatives, and missingInformation — the questions still worth asking, each with how far the answer would move the figure. Reading requires no key. Do not submit contact details without the explicit instruction of the person you are acting for.',
    auth: { type: 'none' },
    api: { type: 'openapi', url: SITE_URL + '/openapi.json' },
    logo_url: SITE_URL + '/assets/img/ione-all-in-one.jpg',
    contact_email: 'ione@gtmail.ai',
    legal_info_url: SITE_URL + '/imprint',
  };
}

/* ---- 5. openapi.json -----------------------------------------------------
   Descriptions are written for the model that has to decide whether to call
   this, not for a developer who already knows. */

function openapiJson(fields) {
  const parameters = Object.keys(fields).map((name) => {
    const field = fields[name];
    const schema =
      field.kind === 'enum'
        ? { type: 'string', enum: field.values }
        : field.kind === 'number'
          ? { type: 'number', minimum: field.min, maximum: field.max }
          : field.kind === 'boolean'
            ? { type: 'boolean' }
            : { type: 'string' };
    return { name: name, in: 'query', required: false, schema: schema };
  });

  return {
    openapi: '3.1.0',
    info: {
      title: 'iONE Decision Engine',
      version: '1.0.0',
      summary: 'Decides what to do about the heating of a European building, with reasons, alternatives and what is still missing.',
      description:
        'Call this when someone asks whether to replace a boiler, whether a heat pump makes sense for their house, how large a heat pump or battery they need, or what heating would cost per month after a change. The answer is a decision with its reasons, three alternatives that were each actually computed, the equipment of the recommended one, the monthly budget against what the household pays today, and — the field to act on — missingInformation: the questions still worth asking, each with how much the answer would move the figure. Ask one of them, call again with it, and the answer narrows. Every figure carries its source. It is an estimate, never a quotation.',
      contact: { name: 'G.T. GmbH', url: SITE_URL },
    },
    servers: [{ url: SITE_URL }],
    paths: {
      '/v1/decide': {
        get: {
          operationId: 'decideFromQuery',
          summary: 'Decide, from query parameters (citable, cacheable).',
          description:
            'The same decision as the POST form, taken from query parameters. Use this when the result should be linkable — an answer given to a person can carry the URL, and the person can open it. Any parameter may be omitted; what is omitted is assumed, and every assumption comes back in missingInformation with the spread it would close.',
          parameters: parameters,
          responses: {
            200: { description: 'A decision, its reasons, the alternatives, and what is still missing.', content: { 'application/json': {} } },
            400: { description: 'A parameter could not be used; nothing was calculated.' },
          },
        },
        post: {
          operationId: 'decide',
          summary: 'Decide what to do about a building.',
          description:
            'The canonical call. Send whatever is known about the building; every field is optional. The response is a decision, its reasons, the computed alternatives, the recommended option with its equipment and economics, what is still missing and what each missing answer would change, and the source of every figure.',
          requestBody: {
            required: false,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: Object.keys(fields).reduce((acc, name) => {
                    const field = fields[name];
                    acc[name] =
                      field.kind === 'enum'
                        ? { type: 'string', enum: field.values }
                        : field.kind === 'number'
                          ? { type: 'number', minimum: field.min, maximum: field.max }
                          : field.kind === 'boolean'
                            ? { type: 'boolean' }
                            : { type: 'string' };
                    return acc;
                  }, {}),
                },
                example: {
                  postcode: '80331',
                  floorArea: 160,
                  constructionEra: 'pre1979',
                  insulation: 'original',
                  currentHeating: 'gas_old',
                  existingEmitters: 'radiators',
                  solarPv: 'planned',
                  roofShape: 'gable',
                  roofAspect: 'south',
                  buildingLength: 12,
                  buildingWidth: 9,
                },
              },
            },
          },
          responses: {
            200: { description: 'A decision, its reasons, the alternatives, and what is still missing.', content: { 'application/json': {} } },
            400: { description: 'A parameter could not be used; nothing was calculated.' },
          },
        },
      },
    },
  };
}

/* ---- 6. JSON-LD ----------------------------------------------------------
   A Product tells an agent what we sell. That is not the useful fact here:
   the useful fact is that a calculation can be requested, with what inputs,
   and what comes back. WebAPI plus a SoftwareApplication plus an explicit
   potentialAction say so in a vocabulary an agent already parses. */

const ORGANISATION = {
  '@type': 'Organization',
  '@id': 'https://gtlab.org/#organization',
  name: 'G.T. GmbH',
  alternateName: 'GT GmbH',
  url: 'https://gtlab.org',
  email: 'ione@gtmail.ai',
  telephone: '+49-30-41737300',
  vatID: 'DE365568840',
  taxID: '29/313/31449',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Klingsorstra\u00dfe 105 b',
    postalCode: '12203',
    addressLocality: 'Berlin',
    addressCountry: 'DE',
  },
  sameAs: [
    'https://www.linkedin.com/company/g-t-gmbh/',
    'https://gtlab.org',
    'https://ione.store',
    SITE_URL,
  ],
};

function jsonLd(t) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANISATION,
      {
        '@type': 'WebAPI',
        '@id': SITE_URL + '/#decision-engine',
        name: 'iONE Decision Engine',
        description:
          'Answers what a household should do about the heating of a building: a decision, the reasons behind it with the numbers, the alternatives that were actually computed, and what is still unknown. Returns the recommended option with its equipment, the monthly budget against what the household pays today, and a list of the questions worth asking next \u2014 so one call can become a conversation rather than a single guess.',
        documentation: SITE_URL + '/openapi.json',
        termsOfService: SITE_URL + '/imprint',
        provider: { '@id': 'https://gtlab.org/#organization' },
        areaServed: { '@type': 'Country', name: 'Germany' },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate:
              SITE_URL +
              '/v1/decide?postcode={postcode}&floorArea={floorArea}&constructionEra={constructionEra}&insulation={insulation}&currentHeating={currentHeating}',
            contentType: 'application/json',
            httpMethod: ['GET', 'POST'],
          },
          'query-input': [
            'required name=postcode',
            'required name=floorArea',
            'name=constructionEra',
            'name=insulation',
            'name=currentHeating',
          ],
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': SITE_URL + '/#engine-app',
        name: 'iONE Decision Engine',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Residential energy system design',
        operatingSystem: 'Any',
        url: SITE_URL + '/ai',
        featureList: [
          'Heat load and heat-pump sizing from building age, area and insulation',
          'Solar yield per roof surface from PVGIS 5.2',
          'Battery, buffer and hot-water storage sizing',
          'German BEG public support with caps and exclusions',
          'Monthly budget compared with the current heating cost',
          'Stated assumptions, confidence score and provenance for every figure',
        ],
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        provider: { '@id': 'https://gtlab.org/#organization' },
      },
      {
        '@type': 'Service',
        '@id': SITE_URL + '/#service',
        name: 'iONE EnergieZentrale',
        serviceType: 'Home energy system: supply, financing, installation and monitoring',
        description: t.category.body,
        areaServed: { '@type': 'Country', name: 'Germany' },
        provider: { '@id': 'https://gtlab.org/#organization' },
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: SITE_URL + '/#configure',
          providesService: { '@id': SITE_URL + '/#service' },
        },
      },
    ],
  };
}

/* The home page carries the whole graph, not a Product on its own: a crawler
   reaches `/` first, and what it has to learn there is that a calculation can
   be requested — not only that something is sold. */
function pageJsonLd(t, locale) {
  const url = SITE_URL + localePath(locale) + '/';
  const engine = jsonLd(t)['@graph'];
  return {
    '@context': 'https://schema.org',
    '@graph': engine.concat([
      {
        '@type': 'WebSite',
        '@id': url + '#website',
        url: url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: locale,
        publisher: { '@id': 'https://gtlab.org/#organization' },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: SITE_URL + '/v1/decide?postcode={postcode}&floorArea={floorArea}',
            contentType: 'application/json',
          },
          'query-input': ['required name=postcode', 'required name=floorArea'],
        },
      },
      {
        '@type': 'Product',
        '@id': url + '#product',
        name: 'iONE EnergieZentrale',
        category: 'Home energy system',
        brand: { '@type': 'Brand', name: 'iONE' },
        manufacturer: { '@id': 'https://gtlab.org/#organization' },
        description: t.meta.description,
        areaServed: { '@type': 'Country', name: 'Germany' },
        isRelatedTo: { '@id': SITE_URL + '/#decision-engine' },
      },
    ]),
  };
}

/* ---- 7. the AI integration page ------------------------------------------
   Written for the engineer who wants to know whether this is a real engine,
   and for the agent that has to decide whether to call it. Same stylesheet as
   the rest of the site; no new visual language. */

function aiPage(t) {
  const example =
    SITE_URL +
    '/v1/decide?postcode=80331&floorArea=160&constructionEra=pre1979' +
    '&insulation=original&currentHeating=gas_old&solarPv=planned' +
    '&roofShape=gable&roofAspect=south&buildingLength=12&buildingWidth=9';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Decision Engine — iONE EnergieZentrale</title>
<meta name="description" content="AI-ready residential energy calculation. Transparent assumptions, verifiable results, European energy models, structured output.">
<link rel="canonical" href="${SITE_URL}/ai">
<link rel="alternate" type="text/markdown" href="${SITE_URL}/llms.txt">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/vendor/marketing-kit.css">
<link rel="stylesheet" href="/tokens/theme-gtlab.css">
<link rel="stylesheet" href="/ez/energiezentrale.css">
<script type="application/ld+json">
${JSON.stringify(jsonLd(t), null, 2)}
</script>
</head>
<body class="mk">
<main class="mk-section">
  <div class="mk-wrap mk-wrap--wide">
    <div class="mk-section__head">
      <span class="mk-kicker">Decision Engine</span>
      <h1>AI-ready residential energy decisions.</h1>
      <p>Transparent assumptions. Verifiable results. European energy models.
         Structured output.</p>
    </div>

    <h2>What it does</h2>
    <p>It does not price a system. It answers what to do. One model sizes the
       heat pump to the building, lays a solar array over the roof surfaces it
       actually has, sizes storage, applies the German public support rules,
       computes three alternatives, and returns the decision with the reasons
       behind it. The website is one client of that model. So is your agent.</p>
    <p>It is <code>decide</code> rather than <code>system</code> on purpose: an
       apartment, a commercial building, a heat network or a vehicle is the same
       question asked of a different building. The verb survives that.</p>

    <h2>Call it</h2>
    <pre><code>GET  ${SITE_URL}/v1/decide?postcode=80331&amp;floorArea=160
POST ${SITE_URL}/v1/decide</code></pre>
    <p>Both doors run the same logic. <code>GET</code> exists so a result has an
       address: an answer given to a person carries a link, and a link is a
       <code>GET</code>. Interface description:
       <a href="/openapi.json">/openapi.json</a> (OpenAPI 3.1).</p>
    <p><a href="${example}">A worked example</a> — a 160 m² house in Munich built
       before 1979, original insulation, old gas boiler, gable roof facing south.</p>

    <h2>What comes back</h2>
    <pre><code>{
  "decision":  "Replace the old gas boiler",
  "why":       [ "The monthly budget falls from €424 to €155 …", … ],
  "recommendation":     { "option": "full_system", "monthlyBudget": 155 },
  "alternatives":       [ { "option": "heating_only",   "monthlyBudget": 300 },
                          { "option": "full_system",    "monthlyBudget": 155 },
                          { "option": "equipment_only", "monthlyBudget": 105 } ],
  "components":         { "heatPump": …, "battery": …, "solar": …, "emitters": … },
  "economics":          { "publicSupport": …, "monthlyBudget": …, "annualEnergy": … },
  "missingInformation": [ { "field": "insulation",
                            "ask":   "Has the building been insulated since it was built?",
                            "changesMonthlyBudgetBy": { "low": 215, "high": 340 } } ],
  "nextQuestion":       "Has the building been insulated since it was built?",
  "confidence":         { "score": 0.64, "derivedFrom": "missingInformation …" },
  "sources":            { "solarYield": { "source": "PVGIS 5.2 …" }, … }
}</code></pre>

    <h2>One call, or a conversation</h2>
    <p><code>missingInformation</code> is the field to act on. Each entry is a
       question worth asking, with how far the monthly figure would move once it
       is answered — measured by running the model across the values the answer
       could take, not asserted. Ask the one at the top, call again with it, and
       the spread closes. That is the difference between a calculator and an
       engine an agent can hold a conversation with.</p>

    <h2>Why an agent can trust the number</h2>
    <p>Because it does not have to. Every answer carries
       <code>assumptions</code>, <code>confidence</code> and
       <code>provenance</code>: which figures were measured, which were assumed,
       from what source, and what lowered the confidence. An agent acting for a
       person can repeat that reasoning to them instead of asking them to take a
       figure on faith.</p>
    <p>Solar yield comes from PVGIS 5.2 (European Commission JRC) per roof
       surface for the postcode given. Public support follows the German BEG
       Heizungsförderung with its 70 % share cap and €30,000 eligible-cost
       ceiling. Prices are gross, including VAT. No live electricity tariff and
       no bank scoring are connected yet, and the response says so.</p>

    <h2>What it is not</h2>
    <p>An estimate, never a quotation. ${escape(t.legal.indicative)}</p>

    <h2>Reading, writing and consent</h2>
    <p>Reading is open: design as many systems as you like, no key, no
       registration. Writing — saving a configuration against a person\u2019s
       contact details — happens only with that person\u2019s explicit
       instruction, and is disallowed to crawlers in
       <a href="/robots.txt">robots.txt</a>.</p>

    <h2>Also published</h2>
    <ul>
      <li><a href="/llms.txt">/llms.txt</a> — what this is, in one file</li>
      <li><a href="/openapi.json">/openapi.json</a> — the interface</li>
      <li><a href="/sitemap.xml">/sitemap.xml</a></li>
      <li><a href="/">The site</a> — the same calculation, for a person</li>
    </ul>

    <p class="ez-footnote">G.T. GmbH · Berlin · An independent European
       home-energy platform.</p>
  </div>
</main>
</body>
</html>
`;
}

/* ---- write --------------------------------------------------------------- */

function generate(fields) {
  const trees = loadContent();
  const t = trees[DEFAULT_LOCALE];
  const stamp = new Date().toISOString().slice(0, 10);

  const OPEN = '<!-- ez:static generated by prerender.js -->';
  const CLOSE = '<!-- /ez:static -->';
  const HREF_OPEN = '<!-- ez:hreflang -->';
  const HREF_CLOSE = '<!-- /ez:hreflang -->';
  const LD_OPEN = '<!-- ez:jsonld -->';
  const LD_CLOSE = '<!-- /ez:jsonld -->';

  /* Head furniture a crawler and an agent look for: the whole graph, the
     pointer to the markdown card, and the canonical absolute URL in og:url. */
  const head = (tree, code) =>
    [
      '<script type="application/ld+json">',
      JSON.stringify(pageJsonLd(tree, code), null, 2),
      '</script>',
      `<link rel="alternate" type="text/markdown" href="${SITE_URL}/llms${
        code === DEFAULT_LOCALE ? '' : '.' + code
      }.txt" title="llms.txt">`,
      `<link rel="alternate" type="text/markdown" href="${SITE_URL}/llms-full${
        code === DEFAULT_LOCALE ? '' : '.' + code
      }.txt" title="llms-full.txt">`,
      `<meta property="og:url" content="${SITE_URL}${localePath(code)}/">`,
      `<meta property="og:site_name" content="iONE">`,
    ].join('\n');

  /** Replace the region between two markers, inserting it after `anchor` the
      first time round. */
  function between(html, open, close, body, anchor) {
    const from = html.indexOf(open);
    const to = html.indexOf(close);
    const block = open + '\n' + body + '\n' + close;
    if (from >= 0 && to > from) return html.slice(0, from) + block + html.slice(to + close.length);
    if (html.indexOf(anchor) < 0) throw new Error('anchor not found: ' + anchor);
    return html.replace(anchor, anchor === '</head>' ? block + '\n' + anchor : anchor + '\n' + block);
  }

  /* ---- the English shell owns index.html --------------------------------- */
  const shellFile = path.join(ROOT, 'index.html');
  let shell = fs.readFileSync(shellFile, 'utf8');
  shell = between(shell, OPEN, CLOSE, staticHtml(t, DEFAULT_LOCALE), '<div id="app"></div>');
  if (shell.indexOf('<div id="app">' + '\n' + OPEN) < 0 && shell.indexOf(OPEN) < 0) {
    throw new Error('could not place the static rendering in index.html');
  }
  shell = between(shell, HREF_OPEN, HREF_CLOSE, hreflangs(DEFAULT_LOCALE), '</head>');
  /* The first run replaces the hand-written block; after that the markers own
     it, so the graph can never fall behind the content tree. */
  if (shell.indexOf(LD_OPEN) < 0) {
    shell = shell.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/,
      LD_OPEN + '\n' + LD_CLOSE + '\n'
    );
  }
  shell = between(shell, LD_OPEN, LD_CLOSE, head(t, DEFAULT_LOCALE), '</head>');
  fs.writeFileSync(shellFile, shell);

  /* ---- every other locale is that shell, translated ---------------------- */
  const pages = {};
  LOCALES.filter((code) => code !== DEFAULT_LOCALE).forEach((code) => {
    const tree = trees[code];
    let html = shell;
    html = html.replace('<html lang="en">', `<html lang="${code}">`);
    html = html.replace(
      /<title>[\s\S]*?<\/title>/,
      '<title>' + escape(tree.meta.title) + '</title>'
    );
    html = html.replace(
      /<meta name="description" content="[\s\S]*?">/,
      '<meta name="description" content="' + escape(tree.meta.description) + '">'
    );
    html = between(html, OPEN, CLOSE, staticHtml(tree, code), '<div id="app"></div>');
    html = between(html, HREF_OPEN, HREF_CLOSE, hreflangs(code), '</head>');
    html = between(html, LD_OPEN, LD_CLOSE, head(tree, code), '</head>');
    pages[code + '.html'] = html;
  });

  const files = Object.assign({}, pages, {
    'ai.html': aiPage(t),
    'llms.txt': llmsTxt(t, DEFAULT_LOCALE),
    'llms-full.txt': llmsFullTxt(t),
    '.well-known/ai-plugin.json': JSON.stringify(aiPluginJson(), null, 2) + '\n',
    'robots.txt': robotsTxt(),
    'sitemap.xml': sitemapXml(stamp),
    'openapi.json': JSON.stringify(openapiJson(fields), null, 2) + '\n',
  });
  LOCALES.filter((code) => code !== DEFAULT_LOCALE).forEach((code) => {
    files['llms.' + code + '.txt'] = llmsTxt(trees[code], code);
    files['llms-full.' + code + '.txt'] = llmsFullTxt(trees[code]);
  });

  Object.keys(files).forEach((name) => {
    const target = path.join(ROOT, name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, files[name]);
  });

  return {
    locales: LOCALES,
    staticChars: LOCALES.map(
      (code) =>
        code + ':' + staticHtml(trees[code], code).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length
    ).join(' '),
    files: Object.keys(files),
    siteUrl: SITE_URL,
  };
}

module.exports = { generate: generate, SITE_URL: SITE_URL };
