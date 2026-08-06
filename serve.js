/* ============================================================
   iONE EnergieZentrale — zero-dependency static server.

   Same shape as the ione.energy server: node http, static files,
   clean URLs. Adds POST /api/lead, which appends to a local file.
   Nothing leaves this machine.

     PORT=8107 HOST=0.0.0.0 node serve.js
   ============================================================ */

const http = require('http');
const fs = require('fs');
const path = require('path');
const build = require('./build.js');
const decisionEngine = require('./api/decide.js');
const geo = require('./geo.js');
const consultant = require('./api/chat.js');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8107;
/* The EnergieZentrale catalogue lives in the GT admin panel. We read it
   server-side and re-serve it on our own origin, so the browser never makes a
   cross-origin request and no CORS rule is needed on the admin. */
const CATALOG_URL = process.env.CATALOG_URL || 'http://127.0.0.1:8099/api/ez-catalog-public';
const CATALOG_TTL_MS = 5 * 60 * 1000;
/* Solar yield for a postcode: the same method the gtlab configurator uses —
   PVGIS (European Commission, JRC) — but with fixed roof mounting instead of
   two-axis tracking. One call per postcode: PVGIS output is linear in peak
   power, so we ask for 1 kWp and multiply. */
const SOLAR_CACHE_FILE = path.join(ROOT, 'data', 'solar-cache.json');
const PVGIS_BASE = 'https://re.jrc.ec.europa.eu/api/v5_2';
const PVGIS_LOSS = 14;
const HOST = process.env.HOST || '0.0.0.0';
const DATA_DIR = path.join(ROOT, 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.jsonl');

let catalogCache = { at: 0, body: null };

/** postcode -> { place, lat, lon, slope, yieldPerKwp, monthlyPerKwp } */
let solarCache = {};
try {
  solarCache = JSON.parse(fs.readFileSync(SOLAR_CACHE_FILE, 'utf8'));
} catch {
  /* Missing or damaged: the cache is only a saved copy of a public API. */
  solarCache = {};
}

/* Several surfaces of one roof are fetched in parallel and each wants to save.
   Writing the same file concurrently truncates it into invalid JSON, so writes
   are serialised and land atomically through a rename. */
let saving = false;
let saveAgain = false;
function saveSolarCache() {
  if (saving) {
    saveAgain = true;
    return;
  }
  saving = true;
  const tmp = SOLAR_CACHE_FILE + '.tmp';
  fs.mkdir(path.dirname(SOLAR_CACHE_FILE), { recursive: true }, () => {
    fs.writeFile(tmp, JSON.stringify(solarCache, null, 1), (err) => {
      const done = () => {
        saving = false;
        if (saveAgain) {
          saveAgain = false;
          saveSolarCache();
        }
      };
      if (err) return done();
      fs.rename(tmp, SOLAR_CACHE_FILE, done);
    });
  });
}

/** German postcode -> coordinates. Zippopotam first, Nominatim as the fallback. */
function geocode(postcode) {
  return fetch('https://api.zippopotam.us/de/' + postcode, { signal: AbortSignal.timeout(6000) })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('zippopotam_' + r.status))))
    .then((j) => {
      const place = j.places && j.places[0];
      if (!place) throw new Error('no_place');
      return {
        place: place['place name'] + ', ' + (place.state || ''),
        lat: Number(place.latitude),
        lon: Number(place.longitude),
      };
    })
    .catch(() =>
      fetch(
        'https://nominatim.openstreetmap.org/search?postalcode=' +
          encodeURIComponent(postcode) +
          '&country=Germany&format=json&limit=1',
        {
          headers: { 'User-Agent': 'iONE EnergieZentrale (ione@gtmail.ai)' },
          signal: AbortSignal.timeout(8000),
        }
      )
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error('nominatim'))))
        .then((rows) => {
          if (!rows || !rows.length) throw new Error('no_place');
          return {
            place: (rows[0].display_name || '').split(',').slice(0, 2).join(',').trim(),
            lat: Number(rows[0].lat),
            lon: Number(rows[0].lon),
          };
        })
    );
}

/** Yield of one installed kWp at that location. With a stated roof the real
    pitch and orientation are used; without one PVGIS picks the optimal tilt. */
function pvgisYield(lat, lon, slope, aspect) {
  const roof =
    Number.isFinite(slope) && Number.isFinite(aspect)
      ? '&angle=' + slope + '&aspect=' + aspect
      : '&optimalinclination=1';
  const url =
    PVGIS_BASE +
    '/PVcalc?lat=' + lat + '&lon=' + lon +
    '&peakpower=1&loss=' + PVGIS_LOSS +
    '&mountingplace=building' + roof + '&outputformat=json';
  return fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(25000) })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('pvgis_' + r.status))))
    .then((j) => {
      const fixed = j.outputs && j.outputs.totals && j.outputs.totals.fixed;
      if (!fixed || !fixed.E_y) throw new Error('pvgis_empty');
      const monthly = ((j.outputs.monthly && j.outputs.monthly.fixed) || []).map((m) =>
        Math.round(m.E_m * 10) / 10
      );
      const mounting = (j.inputs && j.inputs.mounting_system && j.inputs.mounting_system.fixed) || {};
      return {
        yieldPerKwp: Math.round(fixed.E_y),
        monthlyPerKwp: monthly,
        slope: mounting.slope ? mounting.slope.value : null,
        irradiation: fixed['H(i)_y'] ? Math.round(fixed['H(i)_y']) : null,
        variability: fixed.SD_y ? Math.round(fixed.SD_y) : null,
      };
    });
}

/** One surface of the roof, cached on its own. */
function surfaceYield(postcode, place, slope, aspect) {
  const key = Number.isFinite(slope) ? postcode + '|' + slope + '|' + aspect : postcode;
  if (solarCache[key]) return Promise.resolve(solarCache[key]);
  /* Nothing was geocoded, so there is nothing to ask PVGIS about. A rejected
     promise, not a thrown TypeError: the caller is asynchronous. */
  if (!place || !Number.isFinite(place.lat)) {
    return Promise.reject(new Error('no_location'));
  }
  return pvgisYield(place.lat, place.lon, slope, aspect).then((solar) => {
    const record = Object.assign({ aspect: Number.isFinite(slope) ? aspect : null }, solar);
    solarCache[key] = record;
    saveSolarCache();
    return record;
  });
}

/** GET /api/solar?postcode=10999&slope=35&aspects=-90,90
    Every roof surface is priced by PVGIS separately: a gable roof facing east
    and west is two different yields, and the allocation of panels depends on
    both. Without slope/aspects PVGIS picks the optimal tilt. */
function handleSolar(res, params) {
  const postcode = String(params.get('postcode') || '').trim();
  if (!/^\d{4,5}$/.test(postcode)) return sendJson(res, 400, { ok: false, error: 'bad_postcode' });

  /* Number(null) is 0, so presence has to be checked before value — otherwise
     "no roof stated" would silently become "flat roof". */
  const slope = params.get('slope') ? Number(params.get('slope')) : NaN;
  const aspects = String(params.get('aspects') || '')
    .split(',')
    .map((a) => Number(a))
    .filter((a) => Number.isFinite(a));
  const roofKnown = Number.isFinite(slope) && aspects.length > 0;

  geocode(postcode)
    .then((place) => {
      const wanted = roofKnown ? aspects : [NaN];
      return Promise.all(
        wanted.map((aspect) => surfaceYield(postcode, place, roofKnown ? slope : NaN, aspect))
      ).then((surfaces) => {
        const best = surfaces.reduce((a, b) => (b.yieldPerKwp > a.yieldPerKwp ? b : a));
        sendJson(res, 200, {
          ok: true,
          postcode: postcode,
          place: place.place,
          lat: place.lat,
          lon: place.lon,
          roofKnown: roofKnown,
          slope: roofKnown ? slope : best.slope,
          source: 'PVGIS 5.2 (JRC)',
          /* The best surface still describes the site as a single figure. */
          yieldPerKwp: best.yieldPerKwp,
          monthlyPerKwp: best.monthlyPerKwp,
          surfaces: surfaces.map((sf) => ({
            aspect: sf.aspect,
            yieldPerKwp: sf.yieldPerKwp,
            monthlyPerKwp: sf.monthlyPerKwp,
          })),
        });
      });
    })
    .catch((err) => {
      console.warn('[solar] ' + postcode + ': ' + err.message);
      sendJson(res, 200, { ok: false, error: err.message, postcode: postcode });
    });
}

/** Fetch the catalogue, keep the last good copy, never block the page on it. */
function loadCatalog() {
  return fetch(CATALOG_URL, { signal: AbortSignal.timeout(4000) })
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error('http_' + response.status))))
    .then((json) => {
      catalogCache = { at: Date.now(), body: json };
      return json;
    })
    .catch((err) => {
      console.warn('[catalog] ' + err.message + ' — serving ' + (catalogCache.body ? 'last known copy' : 'empty catalogue'));
      return catalogCache.body || { ok: false, pricesInclude: 'VAT', items: [] };
    });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

function sendJson(res, code, body, extra) {
  const headers = Object.assign(
    {
      'Content-Type': 'application/json; charset=utf-8',
      /* The engine is a public read surface: an agent running in someone
         else's page must be able to call it. */
      'Access-Control-Allow-Origin': '*',
    },
    extra || {}
  );
  res.writeHead(code, headers);
  res.end(JSON.stringify(body, null, 2));
}

/* POST /api/lead — a saved configuration or an installer enquiry.
   @api this is the seam where a CRM takes over. Until then the record
   is appended locally so nothing is lost and nothing is transmitted. */
function handleLead(req, res) {
  let body = '';
  let aborted = false;
  req.on('data', (chunk) => {
    body += chunk;
    if (body.length > 65536) {
      aborted = true;
      req.destroy();
    }
  });
  req.on('end', () => {
    if (aborted) return sendJson(res, 413, { ok: false, error: 'too_large' });
    let payload;
    try {
      payload = JSON.parse(body);
    } catch {
      return sendJson(res, 400, { ok: false, error: 'bad_json' });
    }
    const contact = payload.contact || {};
    const email = String(contact.email || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_email' });
    }
    const record = {
      at: new Date().toISOString(),
      kind: payload.kind === 'installer' ? 'installer' : 'customer',
      contact: contact,
      configuration: payload.configuration || null,
    };
    fs.mkdir(DATA_DIR, { recursive: true }, (mkdirErr) => {
      if (mkdirErr) return sendJson(res, 500, { ok: false, error: 'store_failed' });
      fs.appendFile(LEADS_FILE, JSON.stringify(record) + '\n', (err) =>
        err ? sendJson(res, 500, { ok: false, error: 'store_failed' }) : sendJson(res, 200, { ok: true })
      );
    });
  });
}

/* What the Decision Engine needs but cannot fetch itself. */
const engineDeps = {
  catalog: function () {
    const fresh = Date.now() - catalogCache.at < CATALOG_TTL_MS && catalogCache.body;
    return (fresh ? Promise.resolve(catalogCache.body) : loadCatalog())
      .then((body) => ({ body: body, retrievedAt: new Date(catalogCache.at).toISOString() }))
      .catch(() => null);
  },
  /* A design without a postcode gets the model's own yield constant rather
     than a wrong location: better assumed and declared than precise and made
     up. Reported as `assumed` in provenance either way. */
  solar: function (input) {
    if (!input.postcode) return Promise.resolve(null);
    /* Wrapped, so that a synchronous throw anywhere in the chain becomes a
       missing yield rather than a dead request: a design without measured
       solar data is still a design, and says so in `sources`. */
    return Promise.resolve()
      .then(() => geocode(input.postcode))
      .then((place) => surfaceYield(input.postcode, place, EZ_SLOPE(input), EZ_ASPECTS(input)[0]))
      .then((solar) => (solar && solar.place ? solar : Object.assign({}, solar)))
      .catch(() => null);
  },
};

function EZ_SLOPE(input) {
  const degrees = decisionEngine.EZModel.ROOF_PITCH_DEG;
  return input.roofPitch && degrees ? degrees[input.roofPitch] : undefined;
}
function EZ_ASPECTS(input) {
  const degrees = decisionEngine.EZModel.ROOF_ASPECT_DEG;
  return [input.roofAspect && degrees ? degrees[input.roofAspect] : 0];
}

/** Read a JSON body, bounded. */
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 65536) {
        req.destroy();
        reject(new Error('too_large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('bad_json'));
      }
    });
  });
}

/* ---- language by country ------------------------------------------------
   A visitor dialling from Germany lands on the German page. Three things this
   deliberately does not do:

   - it never touches anything but the bare root, so /de and every other URL
     stay directly reachable, which is what hreflang requires to mean anything;
   - it never redirects a crawler, because GPTBot, OAI-SearchBot and Googlebot
     all dial from data centres outside Germany, and a redirect would hide the
     German page from exactly the searches it was written for;
   - it never overrides a stated choice: `?lang=` sets a cookie, and the cookie
     wins from then on.

   302, not 301: which language a country prefers is a decision we may revisit,
   and a permanent redirect is cached by browsers for a long time. */

const CRAWLER = /bot|crawler|spider|slurp|GPTBot|ChatGPT|OAI-SearchBot|ClaudeBot|anthropic|PerplexityBot|Applebot|Bytespider|facebookexternalhit|WhatsApp|Twitterbot|LinkedInBot|TelegramBot|DuckAssist|YouBot|SemrushBot|AhrefsBot|Google-InspectionTool|Lighthouse|HeadlessChrome/i;

const COUNTRY_LANGUAGE = { de: 'de' };

function readCookie(req, name) {
  const header = req.headers.cookie;
  if (!header) return null;
  const found = header.split(';').map((part) => part.trim()).find((part) => part.indexOf(name + '=') === 0);
  return found ? decodeURIComponent(found.slice(name.length + 1)) : null;
}

/** The language to send the visitor to, or null to leave them where they are. */
function languageRedirect(req, urlPath, params) {
  if (urlPath !== '/' && urlPath !== '/index.html') return null;
  if (params.has('lang')) return null;
  if (readCookie(req, 'ez_lang')) return null;
  if (CRAWLER.test(req.headers['user-agent'] || '')) return null;

  const code = geo.country(geo.clientIp(req));
  const language = code && COUNTRY_LANGUAGE[code];
  return language && language !== 'en' ? '/' + language + '/' : null;
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);

  if (req.method === 'GET' || req.method === 'HEAD') {
    const params = new URL(req.url, 'http://localhost').searchParams;

    /* A stated choice outlives the guess. */
    const chosen = params.get('lang');
    const target = languageRedirect(req, urlPath, params);
    if (target) {
      res.writeHead(302, { Location: target, Vary: 'User-Agent' });
      return res.end();
    }
    if (chosen) {
      res.setHeader(
        'Set-Cookie',
        'ez_lang=' + encodeURIComponent(chosen.slice(0, 5)) + '; Path=/; Max-Age=31536000; SameSite=Lax'
      );
    }
  }

  /* ---- Decision Engine ------------------------------------------------
     `decide`, not `system`: an apartment, a commercial building, a heat
     network or a vehicle is the same question asked of a different building,
     and the verb survives that where the noun would not.

     Two doors on one logic. POST is canonical; GET exists so a result has an
     address — an answer an agent gives its user carries a link, and a link
     is a GET. */
  if (urlPath === '/v1/decide') {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '86400',
      });
      return res.end();
    }
    const answer = (source) =>
      decisionEngine
        .handle(source, engineDeps)
        .then((out) => sendJson(res, out.code, out.body))
        .catch(() => sendJson(res, 500, { error: 'engine_failed' }));

    if (req.method === 'GET') {
      const params = new URL(req.url, 'http://localhost').searchParams;
      const source = {};
      params.forEach((value, key) => (source[key] = value));
      return answer(source);
    }
    if (req.method === 'POST') {
      return readBody(req)
        .then(answer)
        .catch((err) =>
          sendJson(res, err.message === 'too_large' ? 413 : 400, { error: err.message })
        );
    }
    return sendJson(res, 405, { error: 'method_not_allowed', allowed: ['GET', 'POST'] });
  }

  /* The consultant. It answers with the engine rather than about it: the
     model is given /v1/decide as a tool, so a question about cost is computed,
     not guessed. */
  if (urlPath === '/api/chat') {
    if (req.method !== 'POST') return sendJson(res, 405, { error: 'method_not_allowed' });
    return readBody(req)
      .then((payload) =>
        consultant.handle(payload, { clientIp: geo.clientIp(req), engineDeps: engineDeps })
      )
      .then((out) => sendJson(res, out.code, out.body))
      .catch((err) => sendJson(res, err.message === 'too_large' ? 413 : 400, { error: err.message }));
  }

  if (req.method === 'POST' && urlPath === '/api/lead') return handleLead(req, res);

  if (req.method === 'GET' && urlPath === '/api/solar') {
    return handleSolar(res, new URL(req.url, 'http://localhost').searchParams);
  }

  if (req.method === 'GET' && urlPath === '/api/catalog') {
    const fresh = Date.now() - catalogCache.at < CATALOG_TTL_MS && catalogCache.body;
    return (fresh ? Promise.resolve(catalogCache.body) : loadCatalog()).then((body) =>
      sendJson(res, 200, body)
    );
  }

  let filePath = path.normalize(path.join(ROOT, urlPath === '/' ? '/index.html' : urlPath));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  /* clean URLs: /imprint -> imprint.html, /de -> de.html, /de/ -> de.html */
  if (!path.extname(filePath)) {
    const bare = filePath.replace(/\/$/, '');
    if (fs.existsSync(bare + '.html')) filePath = bare + '.html';
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

build();
loadCatalog();
server.listen(PORT, HOST, () => {
  console.log('iONE EnergieZentrale on http://' + HOST + ':' + PORT);
});
