/* ============================================================
   Which country the visitor is dialling from.

   Country lists rather than a GeoIP database: no licence key, no
   binary format, no module to load into nginx. Two plain files of
   CIDR blocks are read at boot into sorted ranges and answered by
   binary search — about 14,000 ranges, a few microseconds a request.

   Refresh with:
     curl -so data/de-ipv4.zone https://www.ipdeny.com/ipblocks/data/countries/de.zone
     curl -so data/de-ipv6.zone https://www.ipdeny.com/ipv6/ipaddresses/blocks/de.zone

   Missing files mean the lookup answers "unknown" and the caller
   falls back to the default language. Failing open is the right way
   round: a visitor sees the wrong language, never a broken page.
   ============================================================ */

const fs = require('fs');
const path = require('path');

const DATA = path.join(__dirname, 'data');

/* ---- IPv4 -------------------------------------------------------------- */

function v4ToInt(address) {
  const parts = address.split('.');
  if (parts.length !== 4) return null;
  let value = 0;
  for (let i = 0; i < 4; i++) {
    const octet = Number(parts[i]);
    if (!Number.isInteger(octet) || octet < 0 || octet > 255) return null;
    value = value * 256 + octet;
  }
  return value;
}

/* ---- IPv6 --------------------------------------------------------------
   Compared as the first 64 bits only. Every allocation in these lists is a
   /64 or shorter, so the low half never decides the answer, and 64 bits fit
   a BigInt comparison without the cost of full 128-bit arithmetic. */

function v6ToHigh(address) {
  const plain = address.split('%')[0];
  if (plain.indexOf(':') < 0) return null;
  const halves = plain.split('::');
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(':') : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
  const missing = 8 - head.length - tail.length;
  if (halves.length === 1 && head.length !== 8) return null;
  if (missing < 0) return null;
  const groups = head.concat(new Array(halves.length === 2 ? missing : 0).fill('0'), tail);
  let value = 0n;
  for (let i = 0; i < 4; i++) {
    const group = parseInt(groups[i] || '0', 16);
    if (!Number.isInteger(group) || group < 0 || group > 0xffff) return null;
    value = (value << 16n) | BigInt(group);
  }
  return value;
}

/* ---- loading ------------------------------------------------------------ */

function loadRanges(file, version) {
  let text;
  try {
    text = fs.readFileSync(path.join(DATA, file), 'utf8');
  } catch {
    return [];
  }
  const ranges = [];
  text.split('\n').forEach((line) => {
    const entry = line.trim();
    if (!entry || entry[0] === '#') return;
    const [network, bitsText] = entry.split('/');
    const bits = Number(bitsText);
    if (!Number.isInteger(bits)) return;

    if (version === 4) {
      const base = v4ToInt(network);
      if (base === null || bits < 0 || bits > 32) return;
      const size = Math.pow(2, 32 - bits);
      ranges.push([base, base + size - 1]);
    } else {
      const base = v6ToHigh(network);
      if (base === null || bits < 0 || bits > 128) return;
      /* Anything longer than /64 sits inside a single /64 for our purposes. */
      const width = bits >= 64 ? 0n : 64n - BigInt(bits);
      const size = 1n << width;
      ranges.push([base, base + size - 1n]);
    }
  });
  ranges.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return ranges;
}

const RANGES = {
  de: { v4: loadRanges('de-ipv4.zone', 4), v6: loadRanges('de-ipv6.zone', 6) },
};

function contains(ranges, value) {
  let low = 0;
  let high = ranges.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (value < ranges[mid][0]) high = mid - 1;
    else if (value > ranges[mid][1]) low = mid + 1;
    else return true;
  }
  return false;
}

/**
 * @param {string} address a client IP, v4 or v6
 * @returns {string|null} lower-case country code, or null when not recognised
 */
function country(address) {
  if (!address) return null;
  const plain = String(address).trim().replace(/^\[|\]$/g, '');

  /* IPv4-mapped IPv6, which is what Node reports on a dual-stack socket. */
  const mapped = plain.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
  const candidate = mapped ? mapped[1] : plain;

  if (candidate.indexOf(':') < 0) {
    const value = v4ToInt(candidate);
    if (value === null) return null;
    return contains(RANGES.de.v4, value) ? 'de' : null;
  }
  const value = v6ToHigh(candidate);
  if (value === null) return null;
  return contains(RANGES.de.v6, value) ? 'de' : null;
}

/** The address nginx passed on, falling back to the socket. */
function clientIp(req) {
  const real = req.headers['x-real-ip'];
  if (real) return String(real).split(',')[0].trim();
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) return String(forwarded).split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || '';
}

module.exports = {
  country: country,
  clientIp: clientIp,
  loaded: { de4: RANGES.de.v4.length, de6: RANGES.de.v6.length },
};
