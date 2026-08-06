/* ============================================================
   Production build — zero dependencies.

   Transpiles ez/*.jsx to dist/*.js with the Babel Standalone copy
   already vendored for this brand, so the browser never has to load
   a 3 MB transpiler and no package manager is involved.

     node build.js          build once
     require('./build')()   called by serve.js on boot
   ============================================================ */

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'ez');
const OUT = path.join(ROOT, 'dist');

/* Load order matters: each file registers itself on `window`. */
const ENTRIES = ['icons.jsx', 'sections.jsx', 'configurator.jsx', 'consultant.jsx', 'app.jsx'];

function build() {
  const Babel = require('./vendor/babel-standalone.js');
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

  const built = ENTRIES.map((entry) => {
    const source = fs.readFileSync(path.join(SRC, entry), 'utf8');
    const { code } = Babel.transform(source, {
      presets: [['react', { runtime: 'classic' }]],
      filename: entry,
      compact: false,
    });
    /* Each bundle gets its own scope: the files are plain <script> tags, so
       two files declaring `const Button` at top level would collide. What the
       rest of the page needs is published on `window` inside each source. */
    const target = path.join(OUT, entry.replace(/\.jsx$/, '.js'));
    fs.writeFileSync(
      target,
      '/* generated from ez/' + entry + ' — do not edit */\n(function () {\n' + code + '\n})();\n'
    );
    return { entry: entry, bytes: Buffer.byteLength(code) };
  });

  /* Agent-readable output from the same content tree: the static rendering
     inside #app, llms.txt, robots.txt, sitemap.xml and the OpenAPI
     description. Generated, never hand-written twice. */
  let agent = null;
  try {
    const prerender = require('./prerender.js');
    const { FIELDS } = require('./api/decide.js');
    agent = prerender.generate(FIELDS);
  } catch (err) {
    console.error('[prerender] ' + err.message);
  }

  return { bundles: built, agent: agent };
}

module.exports = build;

if (require.main === module) {
  const out = build();
  out.bundles.forEach((file) => {
    console.log('built ' + file.entry.padEnd(20) + (file.bytes / 1024).toFixed(1) + ' kB');
  });
  if (out.agent) {
    console.log('static copy  ' + out.agent.staticChars + ' chars inside #app');
    console.log('generated    ' + out.agent.files.join(', '));
    console.log('site url     ' + out.agent.siteUrl);
  }
}
