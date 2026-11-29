// fr-tidytuesday-languages-8d80cc-la-59df4e-neo-g10.mjs: a NEO colony compiled by grow/neo.mjs (grow/NEO.md, "The engine"). The cells are DATA run by the
// kernel of grow/neo-kernel.mjs, inlined verbatim between its markers; the first cell that answers wins.
export const meta = Object.freeze({"id":"fr-tidytuesday-languages-8d80cc-la-59df4e-neo-g10","class":"fr-tidytuesday-languages-8d80cc-la-59df4e","generation":10,"lane":"neo","grownFrom":["what is the name of 17.0538","tell me the name of -2.52347","name the name of -3.95946","what is the name of 62.6867","tell me the name of 15.9497","name the name of 18.9117","what is the name of -1.13669","tell me the name of 23.76","name the name of 31.016","what is the name of 26.6","tell me the name of -9.082238","name the name of 18.524","what is the name of -3.2913381","tell me the name of -16.596","name the name of -7.28798","what is the name of 10.2347","tell me the name of 6.25838","name the name of 17.7544966667","what is the name of 0.30416","tell me the name of 9.49451"],"version":1});

// <KERNEL>
const KERNEL_VERSION = 2;
const MAX_DEPTH = 64;
const MAX_LIST = 10000;
const MAX_BITS = 65536;
const MAX_TEXT = 100000;
const SAFE = 9007199254740991n;
const NEAR = 0.5;
const TYPES = Object.freeze(['text', 'num', 'nums', 'str', 'strs', 'bool', 'kv', 'tpl', 'mat']);
const FAMILIES = Object.freeze(['sense', 'transform', 'aggregate', 'compare', 'compute', 'memory', 'know', 'series', 'table', 'matrix', 'route', 'iterate', 'render']);
/** A matrix holds at most MAT_MAX rows and columns; its determinant and inverse are taken up to MAT_SOLVE. */
const MAT_MAX = 12;
const MAT_SOLVE = 10;
const STOP_WORDS = Object.freeze(('a an the is are was were be been being am of to in on at by for with from and or but ' +
  'what whats which who whom whose how when where why do does did can could would should will shall may might must ' +
  'please me my i im you your it its this that these those tell give show find there their them they we us our ' +
  'so as if than then into let lets just some any').split(' '));
const STOP = new Set(STOP_WORDS);
const MINOR = new Set(['of', 'and', 'the', 'for', 'a', 'an', 'in', 'on', 'to', 'at', 'by', 'with', 'or']);
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];

// ---- values and types
function isKv(v) { return v !== null && typeof v === 'object' && !Array.isArray(v) && [Object.prototype, null].includes(Object.getPrototypeOf(v)); }
function isNum(v) { return (typeof v === 'number' && Number.isFinite(v)) || typeof v === 'bigint'; }
function isInt(v) { return typeof v === 'bigint' || (typeof v === 'number' && Number.isInteger(v)); }
function isTpl(v) { return Array.isArray(v) && v.every((p) => typeof p === 'string' || (isKv(p) && Number.isInteger(p.slot) && p.slot >= 0 && p.slot < 100)); }
/** A matrix: 1 to MAT_MAX rows of one length (1 to MAT_MAX) of numbers. */
function isMat(v) { return Array.isArray(v) && v.length >= 1 && v.length <= MAT_MAX && Array.isArray(v[0]) && v[0].length >= 1 && v[0].length <= MAT_MAX && v.every((r) => Array.isArray(r) && r.length === v[0].length && r.every(isNum)); }
const CHECK = Object.freeze({
  text: (v) => typeof v === 'string', str: (v) => typeof v === 'string', num: isNum, bool: (v) => typeof v === 'boolean',
  nums: (v) => Array.isArray(v) && v.every(isNum), strs: (v) => Array.isArray(v) && v.every((s) => typeof s === 'string'),
  kv: isKv, tpl: isTpl, mat: isMat,
});
function nz(b) { return b <= SAFE && b >= -SAFE ? Number(b) : b; }
function fin(x) { return typeof x === 'number' && Number.isFinite(x) ? x + 0 : null; }
function big(v) { return typeof v === 'bigint' ? v : BigInt(v); }
function F(v) { return typeof v === 'bigint' ? Number(v) : v; }
function bitLen(b) { return (b < 0n ? -b : b).toString(16).length * 4; }
function capB(b) { return typeof b === 'bigint' && bitLen(b) > MAX_BITS ? null : nz(b); }
function clean(v) {
  if (typeof v === 'number') return fin(v);
  if (typeof v === 'bigint') return capB(v);
  if (Array.isArray(v)) { const out = v.map(clean); return out.includes(null) ? null : out; }
  return v === undefined ? null : v;
}
function ne(list) { return Array.isArray(list) && list.length ? list : null; }
function int(v) { return isInt(v) && F(v) >= -MAX_LIST * 1000 && F(v) <= MAX_LIST * 1000 ? Number(v) : null; }
function pick(list, k) { const i = int(k); if (!Array.isArray(list) || i === null || i === 0) return null; return list[i > 0 ? i - 1 : list.length + i] ?? null; }
function cmp(a, b) { return a < b ? -1 : a > b ? 1 : 0; }

// ---- exact arithmetic (BigInt for integers, floats otherwise)
function bin(a, b, bigOp, fOp) { if (!isNum(a) || !isNum(b)) return null; return isInt(a) && isInt(b) ? capB(bigOp(big(a), big(b))) : fin(fOp(F(a), F(b))); }
function add(a, b) { return bin(a, b, (x, y) => x + y, (x, y) => x + y); }
function sub(a, b) { return bin(a, b, (x, y) => x - y, (x, y) => x - y); }
function mul(a, b) { return bin(a, b, (x, y) => x * y, (x, y) => x * y); }
function div(a, b) {
  if (!isNum(a) || !isNum(b) || F(b) === 0) return null;
  if (isInt(a) && isInt(b) && big(a) % big(b) === 0n) return nz(big(a) / big(b));
  return fin(F(a) / F(b));
}
function idiv(a, b) {
  if (!isInt(a) || !isInt(b) || F(b) === 0) return null;
  const x = big(a), y = big(b), q = x / y;
  return nz((x % y !== 0n) && ((x < 0n) !== (y < 0n)) ? q - 1n : q);
}
function mod(a, b) {
  if (!isNum(a) || !isNum(b) || F(b) === 0) return null;
  if (isInt(a) && isInt(b)) { const y = big(b) < 0n ? -big(b) : big(b), m = big(a) % y; return nz(m < 0n ? m + y : m); }
  const y = Math.abs(F(b)), m = F(a) % y;
  return fin(m < 0 ? m + y : m);
}
function neg(a) { return isNum(a) ? (typeof a === 'bigint' ? nz(-a) : fin(-a)) : null; }
function absN(a) { return isNum(a) ? (typeof a === 'bigint' ? nz(a < 0n ? -a : a) : fin(Math.abs(a))) : null; }
function pow(a, b) {
  if (!isNum(a) || !isNum(b)) return null;
  if (isInt(a) && isInt(b) && F(b) >= 0) {
    const x = big(a), e = big(b);
    if (x === 0n || x === 1n) return e === 0n ? 1 : Number(x);
    if (x === -1n) return e % 2n ? -1 : 1;
    if (e * BigInt(bitLen(x)) > BigInt(MAX_BITS)) return null;
    return nz(x ** e);
  }
  return fin(Math.pow(F(a), F(b)));
}
function isqrt(n) { if (n < 2n) return n; let x = 1n << BigInt((bitLen(n) >> 1) + 1); for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } }
function sqrtN(a) {
  if (!isNum(a) || F(a) < 0) return null;
  if (isInt(a)) { const r = isqrt(big(a)); if (r * r === big(a)) return nz(r); }
  return fin(Math.sqrt(F(a)));
}
function rootN(a, n) {
  const k = int(n);
  if (!isNum(a) || k === null || k < 1) return null;
  if (k === 1) return a;
  const x = F(a);
  if (x < 0 && k % 2 === 0) return null;
  const r = Math.sign(x) * Math.pow(Math.abs(x), 1 / k);
  if (isInt(a) && Number.isFinite(r)) { const t = Math.round(r); if (pow(t, k) !== null && big(pow(t, k)) === big(a)) return t; }
  return fin(r);
}
function sumOf(xs) { if (!CHECK.nums(xs)) return null; let s = 0; for (const x of xs) { s = add(s, x); if (s === null) return null; } return s; }
function prodOf(xs) { if (!CHECK.nums(xs)) return null; let s = 1; for (const x of xs) { s = mul(s, x); if (s === null) return null; } return s; }
function sortNums(xs) { return CHECK.nums(xs) ? xs.slice().sort(cmp) : null; }
function meanOf(xs) { return ne(xs) ? div(sumOf(xs), xs.length) : null; }
function varOf(xs, sample) {
  if (!ne(xs) || !CHECK.nums(xs) || xs.length - (sample ? 1 : 0) < 1) return null;
  const m = F(meanOf(xs));
  let s = 0; for (const x of xs) s += (F(x) - m) ** 2;
  return fin(s / (xs.length - (sample ? 1 : 0)));
}
function gcdB(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; }
function gcdN(a, b) { return isInt(a) && isInt(b) ? nz(gcdB(big(a), big(b))) : null; }
function lcmN(a, b) {
  if (!isInt(a) || !isInt(b)) return null;
  const x = big(a), y = big(b);
  if (x === 0n || y === 0n) return 0;
  const l = (x * y) / gcdB(x, y);
  return capB(l < 0n ? -l : l);
}
function factorial(n) { const k = int(n); if (k === null || k < 0 || k > 3000) return null; let r = 1n; for (let i = 2n; i <= BigInt(k); i++) r *= i; return nz(r); }
function fib(n) { const k = int(n); if (k === null || k < 0 || k > 10000) return null; let a = 0n, b = 1n; for (let i = 0; i < k; i++) [a, b] = [b, a + b]; return nz(a); }
function choose(n, k) {
  const N = int(n), K = int(k);
  if (N === null || K === null || N < 0 || K < 0 || K > N) return null;
  const r = Math.min(K, N - K); if (r > 5000) return null;
  let v = 1n; for (let i = 1; i <= r; i++) v = (v * BigInt(N - r + i)) / BigInt(i);
  return capB(v);
}
function perms(n, k) {
  const N = int(n), K = int(k);
  if (N === null || K === null || N < 0 || K < 0 || K > N || K > 5000) return null;
  let v = 1n; for (let i = 0; i < K; i++) v *= BigInt(N - i);
  return capB(v);
}
function modpow(b, e, m) { let r = 1n; b %= m; while (e > 0n) { if (e & 1n) r = (r * b) % m; b = (b * b) % m; e >>= 1n; } return r; }
function isPrimeB(v) {
  if (!isInt(v)) return null;
  const n = big(v);
  if (n < 2n) return false;
  for (const p of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n, 41n]) { if (n === p) return true; if (n % p === 0n) return false; }
  if (n >= 3317044064679887385961981n) return null;
  let d = n - 1n, s = 0; while (!(d & 1n)) { d >>= 1n; s++; }
  for (const a of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n, 41n]) {
    let x = modpow(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    let comp = true;
    for (let i = 1; i < s; i++) { x = (x * x) % n; if (x === n - 1n) { comp = false; break; } }
    if (comp) return false;
  }
  return true;
}
function factorize(v) {
  if (!isInt(v) || F(v) < 2 || F(v) > 1e14) return null;
  let n = Number(v); const out = [];
  for (let d = 2; d * d <= n; d += d === 2 ? 1 : 2) while (n % d === 0) { out.push(d); n /= d; }
  if (n > 1) out.push(n);
  return out;
}
function divisorsOf(v) {
  if (isInt(v) && Number(v) === 1) return [1];
  const f = factorize(v); if (!f) return null;
  let ds = [1];
  for (const p of new Set(f)) {
    const e = f.filter((x) => x === p).length, next = [];
    for (const d of ds) { let m = d; for (let i = 0; i <= e; i++) { next.push(m); m *= p; } }
    ds = next;
  }
  return ds.sort((a, b) => a - b);
}
function sieve(n) { const k = int(n); if (k === null || k < 2 || k > 3000000) return null; const s = new Uint8Array(k + 1), out = []; for (let i = 2; i <= k; i++) { if (s[i]) continue; out.push(i); for (let j = i * i; j <= k; j += i) s[j] = 1; } return out; }
function nthPrime(n) { const k = int(n); if (k === null || k < 1 || k > 200000) return null; const lim = k < 6 ? 15 : Math.ceil(k * (Math.log(k) + Math.log(Math.log(k)))) + 10; return sieve(lim)[k - 1] ?? null; }
function nextPrime(v) { if (!isInt(v) || F(v) > 1e12) return null; let m = Math.max(2, Math.floor(F(v)) + 1); while (!isPrimeB(m)) m++; return m; }
function fraction(a, b) {
  if (!isInt(a) || !isInt(b) || F(b) === 0) return null;
  let x = big(a), y = big(b); const g = gcdB(x, y); x /= g; y /= g;
  if (y < 0n) { x = -x; y = -y; }
  return y === 1n ? String(x) : x + '/' + y;
}
function roundTo(v, places) {
  const k = int(places);
  if (!isNum(v) || k === null || k < -15 || k > 12) return null;
  if (isInt(v) && k >= 0) return v;
  const x = F(v), s = String(Math.abs(x));
  if (s.includes('e')) return k >= 0 ? fin(x) : fin(Math.sign(x) * Math.round(Math.abs(x) / 10 ** -k) * 10 ** -k);
  return fin(Math.sign(x) * Number(Math.round(Number(s + 'e' + k)) + 'e' + -k));
}

// ---- text: norm, words, numbers, quotes, keywords
function norm(q, level = 1) {
  if (![0, 1, 2, 3].includes(level)) return null;
  const l0 = typeof q === 'string' ? q.slice(0, MAX_TEXT).trim().toLowerCase() : '';
  if (level === 0) return l0;
  const l1 = l0.replace(/\s+/g, ' ').replace(/[^\p{L}\p{N} ]/gu, '').replace(/ +/g, ' ').trim();
  if (level === 1) return l1;
  const l2 = splitW(l1).filter((w) => !STOP.has(w));
  return level === 2 ? l2.join(' ') : [...new Set(l2)].sort().join(' ');
}
function splitW(s) { return typeof s === 'string' && s ? s.split(' ').filter(Boolean) : []; }
function wordsOf(q) { return splitW(norm(q, 1)); }
function rawWords(q) { return typeof q === 'string' ? q.slice(0, MAX_TEXT).match(/[\p{L}\p{N}]+(?:['’]\p{L}+)*/gu) || [] : []; }
function hasPhrase(l1, w) { const p = norm(typeof w === 'string' ? w : '', 1); return !!p && (' ' + l1 + ' ').includes(' ' + p + ' '); }
const NUM_RE = /(?<![\p{L}\p{N}_.])-?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?/gu;
function parseNum(s) {
  const t = String(s).replace(/,/g, '');
  if (!/^-?\d+(?:\.\d+)?$/.test(t)) return null;
  if (t.includes('.')) return fin(Number(t));
  const digits = t.replace('-', '').length;
  return digits > 400 ? null : digits > 15 ? nz(BigInt(t)) : Number(t) + 0;
}
function numbersIn(q) { return typeof q === 'string' ? [...q.slice(0, MAX_TEXT).matchAll(NUM_RE)].map((m) => parseNum(m[0])).filter((v) => v !== null) : []; }
const QUOTE_RE = /"([^"\n]+)"|“([^”\n]+)”|‘([^’\n]+)’|(?<![\p{L}\p{N}])'([^'\n]+)'(?![\p{L}\p{N}])/gu;
function quotedIn(q) { return typeof q === 'string' ? [...q.slice(0, MAX_TEXT).matchAll(QUOTE_RE)].map((m) => (m[1] ?? m[2] ?? m[3] ?? m[4]).trim()).filter(Boolean) : []; }
function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, (m) => '\\' + m); }
function kwRe(k) { const w = typeof k === 'string' ? k.trim() : ''; return w && w.length < 200 ? new RegExp('(?<![\\p{L}\\p{N}])' + esc(w) + '(?![\\p{L}\\p{N}])', 'iu') : null; }
function tidy(s) {
  const t = String(s).replace(/^[\s:,;\-]+/, '').replace(/[\s?.!,;:]+$/, '').trim();
  const u = t.replace(/^["“'‘]([\s\S]*)["”'’]$/, (m, x) => x).trim();
  return u || null;
}
function afterWord(q, k) { const re = kwRe(k); const m = re && typeof q === 'string' ? re.exec(q.slice(0, MAX_TEXT)) : null; return m ? tidy(q.slice(m.index + m[0].length, MAX_TEXT)) : null; }
function beforeWord(q, k) { const re = kwRe(k); const m = re && typeof q === 'string' ? re.exec(q.slice(0, MAX_TEXT)) : null; return m ? tidy(q.slice(0, m.index)) : null; }
function listAfter(q) {
  const i = typeof q === 'string' ? q.indexOf(':') : -1;
  if (i < 0) return null;
  return ne(q.slice(i + 1, MAX_TEXT).split(/,|;|\n|\band\b|\bor\b/).map(tidy).filter((x) => x !== null));
}
function subjectOf(q) {
  if (typeof q !== 'string') return null;
  const quoted = quotedIn(q)[0]; if (quoted) return quoted;
  const i = q.indexOf(':'); if (i >= 0) { const t = tidy(q.slice(i + 1, MAX_TEXT)); if (t) return t; }
  return rawWords(q).at(-1) ?? null;
}
function pairsIn(q) {
  if (typeof q !== 'string') return null;
  const out = {};
  for (const m of q.slice(0, MAX_TEXT).matchAll(/([\p{L}_][\p{L}\p{N}_-]*)\s*=\s*("[^"]*"|[^,;\s]+)/gu)) {
    const raw = m[2].replace(/^"|"$/g, ''), n = parseNum(raw);
    out[m[1].toLowerCase()] = n === null ? raw : n;
  }
  return Object.keys(out).length ? out : null;
}
function title(s) { return s.toLowerCase().replace(/(^|[\s\-(])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()); }
function letters(s) { return [...s].filter((c) => /[\p{L}\p{N}]/u.test(c)).map((c) => c.toLowerCase()); }
function countSub(s, t) { if (typeof s !== 'string' || typeof t !== 'string' || !t) return null; const a = s.toLowerCase(), b = t.toLowerCase(); let n = 0, i = a.indexOf(b); while (i >= 0) { n++; i = a.indexOf(b, i + b.length); } return n; }
function sentence(s) { const t = s.trim(); if (!t) return null; const u = t[0].toUpperCase() + t.slice(1); return /[.!?]$/.test(u) ? u : u + '.'; }

// ---- units (length, mass, temperature, time)
const UNIT_SPEC = 'mm mm millimeter millimeters millimetre millimetres|cm cm centimeter centimeters centimetre centimetres|' +
  'm m meter meters metre metres|km km kms kilometer kilometers kilometre kilometres|in in inch inches|ft ft foot feet|' +
  'yd yd yard yards|mi mi mile miles|mg mg milligram milligrams|g g gram grams|kg kg kgs kilogram kilograms kilo kilos|' +
  'oz oz ounce ounces|lb lb lbs pound pounds|t t tonne tonnes|ms ms millisecond milliseconds|s s sec secs second seconds|' +
  'min min mins minute minutes|h h hr hrs hour hours|day day days|week week weeks wk wks|year year years yr yrs|' +
  'c c °c celsius centigrade|f f °f fahrenheit|k k kelvin kelvins';
const UNIT_BASE = Object.freeze({
  mm: ['length', 0.001], cm: ['length', 0.01], m: ['length', 1], km: ['length', 1000], in: ['length', 0.0254], ft: ['length', 0.3048],
  yd: ['length', 0.9144], mi: ['length', 1609.344], mg: ['mass', 0.001], g: ['mass', 1], kg: ['mass', 1000], oz: ['mass', 28.349523125],
  lb: ['mass', 453.59237], t: ['mass', 1e6], ms: ['time', 0.001], s: ['time', 1], min: ['time', 60], h: ['time', 3600], day: ['time', 86400],
  week: ['time', 604800], year: ['time', 31536000], c: ['temperature', 0], f: ['temperature', 0], k: ['temperature', 0],
});
const UNIT_ALIAS = unitAliases();
const UNIT_AMBIG = new Set(['m', 'in', 's', 'h', 't', 'c', 'f', 'k', 'g', 'min']);
const UNIT_PREP = new Set(['to', 'into', 'in', 'as']);
function unitAliases() { const out = new Map(); for (const g of UNIT_SPEC.split('|')) { const [canon, ...names] = g.split(' '); for (const n of names) out.set(n, canon); } return out; }
function unitOf(s) { return typeof s === 'string' ? UNIT_ALIAS.get(s.trim().toLowerCase()) ?? null : null; }
function tokens(q) { return typeof q === 'string' ? q.slice(0, MAX_TEXT).toLowerCase().match(/°?[a-z]+|\d[\d,]*(?:\.\d+)?/g) || [] : []; }
function unitsIn(q) {
  const tk = tokens(q), out = [], firstNum = tk.findIndex((w) => /^\d/.test(w));
  tk.forEach((w, i) => {
    const u = UNIT_ALIAS.get(w); if (!u) return;
    const prev = tk[i - 1] ?? '', afterNum = /^\d/.test(prev), afterPrep = UNIT_PREP.has(prev);
    if (UNIT_AMBIG.has(w) && !afterNum && !afterPrep) return;
    out.push({ u, afterPrep, afterFirst: firstNum >= 0 && i > firstNum });
  });
  return out;
}
function unitFrom(q) { const us = unitsIn(q); return (us.find((x) => x.afterFirst && !x.afterPrep) ?? us[0])?.u ?? null; }
function unitTo(q) { const us = unitsIn(q), from = unitFrom(q); return (us.find((x) => x.afterPrep && x.u !== from) ?? us.find((x) => x.u !== from))?.u ?? null; }
function unitCount(q) {
  const tk = tokens(q);
  for (let i = 0; i + 1 < tk.length; i++) if (/^\d/.test(tk[i]) && /^°?[a-z]/.test(tk[i + 1])) { const n = parseNum(tk[i]); if (n !== null) return { n, unit: UNIT_ALIAS.get(tk[i + 1]) ?? tk[i + 1] }; }
  return null;
}
function convert(v, a, b) {
  const x = isNum(v) ? F(v) : null, ua = unitOf(a), ub = unitOf(b);
  if (x === null || !ua || !ub) return null;
  const A = UNIT_BASE[ua], B = UNIT_BASE[ub];
  if (A[0] !== B[0]) return null;
  let r;
  if (A[0] === 'temperature') { const c = ua === 'c' ? x : ua === 'f' ? (x - 32) * 5 / 9 : x - 273.15; r = ub === 'c' ? c : ub === 'f' ? c * 9 / 5 + 32 : c + 273.15; }
  else r = x * A[1] / B[1];
  return Number.isFinite(r) ? fin(Number(r.toPrecision(12))) : null;
}

// ---- dates (pure arithmetic on the proleptic Gregorian calendar, years 1 to 9999)
const MONTH_RE = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
const DATE_RES = [
  [/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/g, (m) => ({ y: +m[1], m: +m[2], d: +m[3] })],
  [/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, (m) => ({ y: +m[3], m: +m[1], d: +m[2] })],
  [new RegExp('\\b' + MONTH_RE + '\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b', 'g'), (m) => ({ y: +m[3], m: monthOf(m[1]), d: +m[2] })],
  [new RegExp('\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?' + MONTH_RE + '\\.?,?\\s+(\\d{4})\\b', 'g'), (m) => ({ y: +m[3], m: monthOf(m[2]), d: +m[1] })],
];
function monthOf(w) { return MONTHS.findIndex((n) => n.startsWith(String(w).slice(0, 3))) + 1; }
function leap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
function monthLen(y, m) { return m === 2 ? (leap(y) ? 29 : 28) : [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]; }
function okDate(d) { return isKv(d) && [d.y, d.m, d.d].every(Number.isInteger) && d.y >= 1 && d.y <= 9999 && d.m >= 1 && d.m <= 12 && d.d >= 1 && d.d <= monthLen(d.y, d.m); }
function datesIn(q) {
  if (typeof q !== 'string') return [];
  const s = q.slice(0, MAX_TEXT).toLowerCase(), hits = [];
  for (const [re, mk] of DATE_RES) for (const m of s.matchAll(re)) { const d = mk(m); if (okDate(d)) hits.push([m.index, d]); }
  return hits.sort((a, b) => a[0] - b[0]).map((h) => h[1]);
}
function dayNum(d) {
  if (!okDate(d)) return null;
  const y = d.y - (d.m <= 2 ? 1 : 0), era = Math.floor(y / 400), yoe = y - era * 400;
  const doy = Math.floor((153 * (d.m + (d.m > 2 ? -3 : 9)) + 2) / 5) + d.d - 1;
  return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy - 719468;
}
function fromDayNum(z0) {
  const z = z0 + 719468, era = Math.floor(z / 146097), doe = z - era * 146097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100)), mp = Math.floor((5 * doy + 2) / 153);
  const m = mp + (mp < 10 ? 3 : -9), out = { y: yoe + era * 400 + (m <= 2 ? 1 : 0), m, d: doy - Math.floor((153 * mp + 2) / 5) + 1 };
  return okDate(out) ? out : null;
}
function weekday(d) { const z = dayNum(d); return z === null ? null : DAYS[(((z % 7) + 7) + 4) % 7]; }
function dateText(d) { return okDate(d) ? MONTHS[d.m - 1][0].toUpperCase() + MONTHS[d.m - 1].slice(1) + ' ' + d.d + ', ' + d.y : null; }

// ---- roman numerals and bases
function toRoman(v) { const n = isInt(v) ? Number(v) : NaN; if (!(n >= 1 && n <= 3999)) return null; let r = '', x = n; for (const [k, s] of ROMAN) while (x >= k) { r += s; x -= k; } return r; }
function fromRoman(s) {
  if (typeof s !== 'string') return null;
  const t = s.trim().toUpperCase();
  if (!/^[MDCLXVI]{1,15}$/.test(t)) return null;
  let n = 0, i = 0;
  for (const [k, r] of ROMAN) while (t.startsWith(r, i)) { n += k; i += r.length; }
  return i === t.length && toRoman(n) === t ? n : null;
}
function romanIn(q) {
  const ws = rawWords(q).filter((w) => fromRoman(w) !== null);
  return ws.find((w) => w === w.toUpperCase() && w.length > 1) ?? ws.find((w) => w === w.toUpperCase()) ?? ws.find((w) => w.length > 1) ?? ws[0] ?? null;
}
function basesIn(q) {
  const out = [];
  for (const m of norm(q, 1).matchAll(/\b(binary|octal|decimal|hexadecimal|hex|base\s*(\d{1,2}))\b/g)) {
    const b = m[2] ? Number(m[2]) : { binary: 2, octal: 8, decimal: 10, hexadecimal: 16, hex: 16 }[m[1]];
    if (b >= 2 && b <= 36) out.push(b);
  }
  return ne(out);
}
function toBase(v, b) { const B = int(b); if (!isInt(v) || B === null || B < 2 || B > 36 || bitLen(big(v)) > MAX_BITS) return null; return big(v).toString(B); }
function fromBase(s, b) {
  const B = int(b);
  if (typeof s !== 'string' || B === null || B < 2 || B > 36) return null;
  let t = s.trim().toLowerCase().replace(/[\s_]/g, ''), sign = 1n;
  if (t.startsWith('-')) { sign = -1n; t = t.slice(1); }
  const pre = { 16: '0x', 2: '0b', 8: '0o' }[B];
  if (pre && t.startsWith(pre)) t = t.slice(2);
  if (!t || t.length > 4000) return null;
  let n = 0n;
  for (const c of t) { const d = parseInt(c, 36); if (!(d < B)) return null; n = n * BigInt(B) + BigInt(d); }
  return nz(sign * n);
}

// ---- display
function fmtNum(v) {
  if (typeof v === 'bigint') return v.toString();
  if (typeof v !== 'number' || !Number.isFinite(v)) return null;
  if (Number.isInteger(v)) return BigInt(v).toString();
  const r = Math.sign(v) * Math.round(Math.abs(v) * 10) / 10;
  return Number.isInteger(r) ? BigInt(r).toString() : r.toFixed(1);
}
function fmtFixed(v, places) {
  const k = int(places);
  if (k === null || k < 0 || k > 12) return null;
  if (typeof v === 'bigint') return v.toString() + (k ? '.' + '0'.repeat(k) : '');
  const r = roundTo(v, k);
  if (r === null) return null;
  return Math.abs(r) >= 1e21 ? BigInt(Math.round(r)).toString() + (k ? '.' + '0'.repeat(k) : '') : (r + 0).toFixed(k);
}
function ordinal(v) {
  if (!isInt(v)) return null;
  const s = big(v).toString(), a = big(v) < 0n ? -big(v) : big(v), t = a % 100n, u = a % 10n;
  return s + (t >= 11n && t <= 13n ? 'th' : u === 1n ? 'st' : u === 2n ? 'nd' : u === 3n ? 'rd' : 'th');
}
function show(v) {
  if (typeof v === 'string') return v;
  if (isNum(v)) return fmtNum(v);
  if (typeof v === 'boolean') return v ? 'yes' : 'no';
  if (Array.isArray(v) && v.every((x) => typeof x === 'string' || isNum(x))) return v.map(show).join(', ');
  if (okDate(v)) return dateText(v);
  return null;
}
function fillTpl(t, vals) {
  if (!isTpl(t) || !Array.isArray(vals)) return null;
  let s = '';
  for (const p of t) { const v = typeof p === 'string' ? p : show(vals[p.slot]); if (v === null) return null; s += v; }
  return s;
}
function mapTpl(t, list) {
  if (!isTpl(t) || !Array.isArray(list) || list.length > MAX_LIST) return null;
  const out = [];
  for (let i = 0; i < list.length; i++) { const s = fillTpl(t, [list[i], i + 1, list.length]); if (s === null) return null; out.push(s); }
  return out;
}
function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
  if (typeof v === 'bigint') return JSON.stringify(v.toString());
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().filter((k) => v[k] !== undefined).map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  const j = JSON.stringify(v);
  return j === undefined ? 'null' : j;
}
function jsonText(v) { return JSON.stringify(v, (k, x) => (typeof x === 'bigint' ? x.toString() : typeof x === 'number' && !Number.isFinite(x) ? null : x)); }

// ---- memory (mem.table: key -> answer; the normalized index is cached per table object)
const TABLE_CACHE = new WeakMap();
function tableIndex(t) {
  let ix = TABLE_CACHE.get(t);
  if (ix) return ix;
  ix = { keys: new Map(), sets: [] };
  for (const [k, v] of Object.entries(t)) {
    for (const lv of [1, 2, 3]) { const n = norm(k, lv); if (n && !ix.keys.has(lv + ':' + n)) ix.keys.set(lv + ':' + n, v); }
    ix.sets.push([new Set(splitW(norm(k, 2))), v]);
  }
  TABLE_CACHE.set(t, ix);
  return ix;
}
function lookup(mem, key) {
  const t = mem && mem.table;
  if (!isKv(t) || typeof key !== 'string') return null;
  const ix = tableIndex(t);
  for (const lv of [1, 2, 3]) { const n = norm(key, lv); if (n && ix.keys.has(lv + ':' + n)) return ix.keys.get(lv + ':' + n); }
  return null;
}
function nearest(mem, key) {
  const t = mem && mem.table;
  if (!isKv(t) || typeof key !== 'string') return null;
  const a = new Set(splitW(norm(key, 2)));
  if (!a.size) return null;
  let best = null, score = 0;
  for (const [b, v] of tableIndex(t).sets) {
    let inter = 0; for (const w of a) if (b.has(w)) inter++;
    const j = inter / (a.size + b.size - inter);
    if (j > score) { score = j; best = v; }
  }
  return score >= NEAR ? best : null;
}
function asStr(v) { return typeof v === 'string' ? v : isNum(v) ? fmtNum(v) : null; }
function asNum(v) { return isNum(v) ? v : typeof v === 'string' ? parseNum(v.trim()) : null; }
function memField(mem, field, key) { const t = mem && mem[field]; return isKv(t) && typeof key === 'string' && Object.hasOwn(t, key) ? t[key] : null; }

// ---- knowledge (contract c5): packs of rows the absorber pulled, loaded by knowLoad, read by the know family. A pack
// is DATA: { id, columns: [names], rows: [[cells]] } or the column form { id, columns, cols } (each column a list of
// cells, or { s: cells joined by sep, sep, num? } or { d: distinct cells joined by sep, i: indices in base 36 joined by
// commas, sep, num? } or { d, r: runs "index*count" in base 36 joined by commas, sep, num? } or { f: cells front coded
// and joined by sep, sep, num? }). A cell is a string or a finite number. Keys match after knowNorm; a key with two
// values is no answer.
const KNOW = new Map();
const KNOW_ID = /^[a-z0-9-]+$/;
const KNOW_MAX_ROWS = 200000;
const KNOW_MAX_GRAM = 8;
/** The match form of a key: no accents, lower case, every run of what is not a letter or a digit one space, no leading "the". */
function knowNorm(s) {
  if (typeof s !== 'string' && !(typeof s === 'number' && Number.isFinite(s))) return '';
  const t = knowWords(String(s));
  return t.startsWith('the ') ? t.slice(4) : t === 'the' ? '' : t;
}
function knowWords(s) { return s.slice(0, 2000).normalize('NFD').replace(/\p{M}+/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); }
/** A number as plain digits (no exponent, no separator; a float to 15 significant digits), or null. */
function plainNum(v) {
  if (typeof v === 'bigint') return v.toString();
  if (typeof v !== 'number' || !Number.isFinite(v)) return null;
  if (Number.isInteger(v)) return Math.abs(v) < 1e21 ? String(v + 0) : BigInt(v).toString();
  const s = String(Number(v.toPrecision(15)) + 0);
  return /e/i.test(s) ? null : s;
}
function knowCell(v) { return typeof v === 'string' ? (v.trim() ? v : null) : typeof v === 'number' && Number.isFinite(v) ? plainNum(v) : null; }
function knowColumn(c, n) {
  if (Array.isArray(c)) return c.length === n ? c : null;
  if (!isKv(c) || typeof c.sep !== 'string' || c.sep.length !== 1) return null;
  const conv = c.num === true ? (x) => (x === '' ? '' : Number(x)) : (x) => x;
  if (typeof c.s === 'string') { const xs = n ? c.s.split(c.sep) : []; return xs.length === n ? xs.map(conv) : null; }
  if (typeof c.d === 'string' && typeof c.i === 'string') {
    const d = c.d.split(c.sep).map(conv), ix = n ? c.i.split(',') : [];
    if (ix.length !== n) return null;
    const out = new Array(n);
    for (let k = 0; k < n; k++) { const j = parseInt(ix[k], 36); if (!(j >= 0 && j < d.length)) return null; out[k] = d[j]; }
    return out;
  }
  if (typeof c.d === 'string' && typeof c.r === 'string') { // runs of the dictionary: "index*count" in base 36, by commas
    const d = c.d.split(c.sep).map(conv), out = [];
    for (const run of n ? c.r.split(',') : []) {
      const m = /^([0-9a-z]+)\*([0-9a-z]+)$/.exec(run), j = m ? parseInt(m[1], 36) : -1, len = m ? parseInt(m[2], 36) : 0;
      if (!(j >= 0 && j < d.length) || !(len >= 1) || out.length + len > n) return null;
      for (let k = 0; k < len; k++) out.push(d[j]);
    }
    return out.length === n ? out : null;
  }
  if (typeof c.f === 'string') { // front coded: each item the count (one base 36 digit) of first code units it shares with the item before, then the rest
    const xs = n ? c.f.split(c.sep) : [];
    if (xs.length !== n) return null;
    const out = new Array(n);
    let prev = '';
    for (let k = 0; k < n; k++) {
      const m = /^[0-9a-z]/.test(xs[k]) ? parseInt(xs[k][0], 36) : -1;
      if (!(m >= 0 && m <= prev.length)) return null;
      prev = prev.slice(0, m) + xs[k].slice(1);
      out[k] = conv(prev);
    }
    return out;
  }
  return null;
}
function knowRows(p) {
  const cols = p.columns;
  if (Array.isArray(p.rows)) return p.rows.slice(0, KNOW_MAX_ROWS).map((r) => (Array.isArray(r) ? cols.map((_, j) => r[j]) : null));
  if (!Array.isArray(p.cols) || p.cols.length !== cols.length || !Number.isInteger(p.n) || p.n < 0 || p.n > KNOW_MAX_ROWS) return null;
  const data = p.cols.map((c) => knowColumn(c, p.n));
  if (data.some((c) => c === null)) return null;
  return Array.from({ length: p.n }, (_, i) => data.map((c) => c[i]));
}
/**
 * Load knowledge packs: the registry becomes exactly the valid packs given (a later pack of one id wins); the count.
 * A row that is not a list, a cell that is neither a string nor a finite number, becomes empty text.
 */
function knowLoad(packs) {
  KNOW.clear();
  for (const p of Array.isArray(packs) ? packs : []) {
    if (!isKv(p) || typeof p.id !== 'string' || !KNOW_ID.test(p.id) || !Array.isArray(p.columns) || !p.columns.length) continue;
    if (!p.columns.every((c) => typeof c === 'string' && c.trim()) || new Set(p.columns).size !== p.columns.length) continue;
    let rows = null;
    try { rows = knowRows(p); } catch { rows = null; }
    if (!rows) continue;
    const clean = rows.filter(Boolean).map((r) => r.map((v) => (typeof v === 'string' || (typeof v === 'number' && Number.isFinite(v)) ? v : '')));
    KNOW.set(p.id, { id: p.id, cols: p.columns.slice(), col: new Map(p.columns.map((c, j) => [c, j])), rows: clean, keys: new Map(), grams: new Map(), series: new Map(), tables: new Map() });
  }
  return KNOW.size;
}
function knowCol(p, name) { return typeof name === 'string' && p.col.has(name) ? p.col.get(name) : -1; }
function knowKeys(p, j) {
  let m = p.keys.get(j);
  if (m) return m;
  m = new Map();
  p.rows.forEach((r, i) => { const k = knowNorm(r[j]); if (!k) return; const a = m.get(k); if (a) a.push(i); else m.set(k, [i]); });
  p.keys.set(j, m);
  return m;
}
/** The one value of column vc for the key in column kc of a pack, or null (no pack, no column, no key, two values). */
function knowGet(id, kc, key, vc) {
  const p = typeof id === 'string' ? KNOW.get(id) : null;
  if (!p || typeof key !== 'string') return null;
  const ki = knowCol(p, kc), vi = knowCol(p, vc);
  if (ki < 0 || vi < 0) return null;
  const at = knowKeys(p, ki).get(knowNorm(key));
  if (!at) return null;
  let out = null, on = null;
  for (const i of at) {
    const v = knowCell(p.rows[i][vi]);
    if (v === null) continue;
    const n = knowNorm(v) || v;
    if (on !== null && n !== on) return null;
    if (on === null) { out = v; on = n; }
  }
  return out;
}
/** The row of a key as { column: cell } (numbers as numbers), or null (no key, or two rows that differ). */
function knowRow(id, kc, key) {
  const p = typeof id === 'string' ? KNOW.get(id) : null;
  if (!p || typeof key !== 'string') return null;
  const ki = knowCol(p, kc);
  const at = ki < 0 ? null : knowKeys(p, ki).get(knowNorm(key));
  if (!at) return null;
  const sig = (r) => r.map((v) => knowNorm(v)).join('\u0000');
  if (at.some((i) => sig(p.rows[i]) !== sig(p.rows[at[0]]))) return null;
  const out = Object.create(null);
  p.cols.forEach((c, j) => { const v = p.rows[at[0]][j]; if (v !== '') out[c] = v; });
  return out;
}
function knowGrams(p, j) {
  let g = p.grams.get(j);
  if (g) return g;
  g = { canon: new Map(), max: 1 };
  for (const r of p.rows) {
    const t = knowCell(r[j]), k = t === null ? '' : knowNorm(t);
    if (!k || g.canon.has(k)) continue;
    g.canon.set(k, t);
    g.max = Math.min(KNOW_MAX_GRAM, Math.max(g.max, k.split(' ').length));
  }
  p.grams.set(j, g);
  return g;
}
/** A key that begins with a mark: neither a letter, a digit nor a space. */
const MARKED = /^[^\p{L}\p{N}\s]/u;
function boundedIn(hay, needle) {
  for (let i = hay.indexOf(needle); i >= 0; i = hay.indexOf(needle, i + 1)) {
    const a = i === 0 || !/[\p{L}\p{N}]/u.test(hay[i - 1]), b = i + needle.length >= hay.length || !/[\p{L}\p{N}]/u.test(hay[i + needle.length]);
    if (a && b) return true;
  }
  return false;
}
/**
 * The keys of a pack column the prompt names, in prompt order, each as the pack writes it: the longest match at each
 * place, never overlapping. When one of them is written in the prompt exactly as in the pack, only those exact ones
 * are kept; one made only of stop words goes when another is found. A key written with a leading mark (".no") is
 * named only where the prompt writes it with the mark (any case).
 */
function knowFind(q, id, kc) {
  const p = typeof id === 'string' ? KNOW.get(id) : null;
  if (!p || typeof q !== 'string') return null;
  const j = knowCol(p, kc);
  if (j < 0) return null;
  const g = knowGrams(p, j), ws = splitW(knowWords(q)), found = [], src = q.slice(0, 2000), low = src.toLowerCase();
  for (let i = 0; i < ws.length && found.length < 50;) {
    let hit = 0;
    for (let n = Math.min(g.max + 1, ws.length - i); n >= 1 && !hit; n--) {
      let k = ws.slice(i, i + n).join(' ');
      if (k.startsWith('the ')) k = k.slice(4);
      if (!k || !g.canon.has(k)) continue;
      const t = g.canon.get(k);
      // a key the pack writes with a leading mark (".no", "#tag") is named only where the prompt writes the mark too
      if (MARKED.test(t) && !boundedIn(low, t.toLowerCase())) continue;
      if (!found.includes(t)) found.push(t);
      hit = n;
    }
    i += hit || 1;
  }
  const exact = found.filter((t) => boundedIn(src, t));
  const kept = exact.length ? exact : found;
  const content = kept.filter((t) => splitW(norm(t, 1)).some((w) => !STOP.has(w)));
  return content.length ? content : kept;
}
/** The keys among keys whose column vc holds value (knowNorm equal), in the given order. */
function knowWhere(keys, id, kc, vc, value) {
  const want = knowNorm(value);
  if (!want || !Array.isArray(keys)) return null;
  return keys.filter((k) => { const v = knowGet(id, kc, k, vc); return v !== null && knowNorm(v) === want; });
}

// ---- series and long tables (the series and table families). A SERIES is a pack's value column read in the order of
// its key column: the keys order when every one is a date written YYYY, YYYY-MM or YYYY-MM-DD, or else every one is a
// number; a row whose value is no number is left out, and so is a key with two different values. A LONG TABLE holds one
// row per entity and time: a value is read by the pair (a pair with two different values is no answer), an entity's
// values in the order of its times, a time's values in the order of the entities' match forms. Both are built once per
// pack and columns while the pack is loaded, and neither depends on the order of the pack's rows.
// A date key: a year, a month or a day, and a day may carry a UTC time to the second ("2026-10-02T12:34:56Z").
const DATE_KEY = /^(\d{4})(?:-(\d{1,2})(?:-(\d{1,2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?Z?)?)?)?$/;
const dateOrder = (m) => [m[2], m[3], m[4], m[5], m[6]].reduce((s, x) => s * 100 + Number(x || 0), Number(m[1])) + (m[7] ? Number('0.' + m[7]) : 0);
/** The place in order of each key (all dates, else all numbers), or null when the keys do not order. */
function orderOf(keys) {
  const ts = keys.map((k) => String(k).trim());
  if (!ts.length) return null;
  if (ts.every((t) => DATE_KEY.test(t))) return ts.map((t) => dateOrder(DATE_KEY.exec(t)));
  const ns = ts.map((t) => parseNum(t));
  return ns.every((x) => x !== null) ? ns.map(F) : null;
}
/** A cell as a number: a finite number, or text that is one (thousands commas allowed), else null. */
/** A float to 12 significant digits (the noise of float arithmetic on pack values goes); any other value as it is. */
function fx(v) { return typeof v === 'number' && Number.isFinite(v) && !Number.isInteger(v) ? Number(v.toPrecision(12)) + 0 : v; }
function cellNum(v) { return typeof v === 'number' ? fin(v) : typeof v === 'string' ? parseNum(v.trim()) : null; }
function seriesOf(id, kc, vc) {
  const p = typeof id === 'string' ? KNOW.get(id) : null;
  if (!p) return null;
  const ki = knowCol(p, kc), vi = knowCol(p, vc);
  if (ki < 0 || vi < 0 || ki === vi) return null;
  const tag = ki + ',' + vi;
  if (p.series.has(tag)) return p.series.get(tag);
  const by = new Map();
  for (const r of p.rows) {
    const k = knowCell(r[ki]), n = k === null ? '' : knowNorm(k), v = cellNum(r[vi]);
    if (!n || v === null) continue;
    const e = by.get(n);
    if (!e) by.set(n, { n, k, v, bad: false });
    else { if (cmp(e.v, v) !== 0) e.bad = true; if (k < e.k) e.k = k; }
  }
  const list = [...by.values()].filter((e) => !e.bad), os = orderOf(list.map((e) => e.k));
  let s = null;
  if (os) {
    // keys written two ways for one place in order (2020-2 and 2020-02) are one item when they agree, none when not
    const all = list.map((e, i) => ({ n: e.n, k: e.k, v: e.v, o: os[i] })).sort((a, b) => a.o - b.o || cmp(a.k, b.k));
    const items = [], at = new Map();
    for (let i = 0; i < all.length;) {
      let j = i;
      while (j < all.length && all[j].o === all[i].o) j++;
      const g = all.slice(i, j);
      if (g.every((x) => cmp(x.v, g[0].v) === 0)) { for (const x of g) at.set(x.n, items.length); items.push(g[0]); }
      i = j;
    }
    s = { items, at };
  }
  p.series.set(tag, s);
  return s;
}
function serIdx(s, key) { if (!s || typeof key !== 'string') return -1; const i = s.at.get(knowNorm(key)); return i === undefined ? -1 : i; }
/** The item a step from the key (0 the key's own), or null. */
function serItem(s, key, step) { const i = serIdx(s, key); return i < 0 ? null : s.items[i + step] ?? null; }
/** The items from one key to the other, both included, in order (either may come first). */
function serSpan(s, k1, k2) { const i = serIdx(s, k1), j = serIdx(s, k2); return i < 0 || j < 0 ? null : s.items.slice(Math.min(i, j), Math.max(i, j) + 1); }
function serPair(s, k1, k2) { const i = serIdx(s, k1), j = serIdx(s, k2); return i < 0 || j < 0 ? null : [s.items[i].v, s.items[j].v]; }
/** The key of the one largest (dir 1) or smallest (dir -1) value of items; null for none or a tie. */
function argExt(items, dir) {
  if (!ne(items)) return null;
  let best = items[0], tie = false;
  for (const x of items.slice(1)) { const c = cmp(x.v, best.v) * dir; if (c > 0) { best = x; tie = false; } else if (c === 0) tie = true; }
  return tie ? null : best;
}
function tableOf(id, ec, tc, vc) {
  const p = typeof id === 'string' ? KNOW.get(id) : null;
  if (!p) return null;
  const ei = knowCol(p, ec), ti = knowCol(p, tc), vi = knowCol(p, vc);
  if (ei < 0 || ti < 0 || vi < 0 || ei === ti || ei === vi || ti === vi) return null;
  const tag = ei + ',' + ti + ',' + vi;
  if (p.tables.has(tag)) return p.tables.get(tag);
  const pairs = new Map(), ents = new Map(), times = new Map();
  for (const r of p.rows) {
    const e = knowCell(r[ei]), t = knowCell(r[ti]), v = knowCell(r[vi]);
    const en = e === null ? '' : knowNorm(e), tn = t === null ? '' : knowNorm(t);
    if (!en || !tn || v === null) continue;
    if (!ents.has(en) || e < ents.get(en)) ents.set(en, e);
    if (!times.has(tn) || t < times.get(tn)) times.set(tn, t);
    const k = en + '\u0000' + tn, x = pairs.get(k), vn = knowNorm(v) || v;
    if (!x) pairs.set(k, { en, tn, v, vn, x: cellNum(r[vi]), bad: false });
    else if (x.vn !== vn) x.bad = true;
    else if (v < x.v) x.v = v;
  }
  const tl = [...times.keys()], os = orderOf(tl.map((tn) => times.get(tn)));
  const ord = os ? new Map(tl.map((tn, i) => [tn, os[i]])) : null;
  const byE = new Map(), byT = new Map();
  for (const x of pairs.values()) {
    if (x.bad) continue;
    const item = { en: x.en, tn: x.tn, e: ents.get(x.en), t: times.get(x.tn), v: x.v, x: x.x };
    (byE.get(x.en) || byE.set(x.en, []).get(x.en)).push(item);
    (byT.get(x.tn) || byT.set(x.tn, []).get(x.tn)).push(item);
  }
  if (ord) for (const l of byE.values()) l.sort((a, b) => ord.get(a.tn) - ord.get(b.tn) || cmp(a.tn, b.tn));
  for (const l of byT.values()) l.sort((a, b) => cmp(a.en, b.en));
  const t = { pairs, byE, byT, ord };
  p.tables.set(tag, t);
  return t;
}
function tabPair(t, e, time) {
  if (!t || typeof e !== 'string' || typeof time !== 'string') return null;
  const x = t.pairs.get(knowNorm(e) + '\u0000' + knowNorm(time));
  return x && !x.bad ? x : null;
}
/** An entity's items with a number, in time order (null when the times do not order). */
function tabNums(t, e) { if (!t || !t.ord || typeof e !== 'string') return null; const l = t.byE.get(knowNorm(e)); return l ? ne(l.filter((x) => x.x !== null)) : null; }
/** A time's items with a number, as { k: entity, v: number } in the order of the entities' match forms. */
function tabAt(t, time) { if (!t || typeof time !== 'string') return null; const l = t.byT.get(knowNorm(time)); return l ? ne(l.filter((x) => x.x !== null).map((x) => ({ k: x.e, v: x.x }))) : null; }

// ---- sha256 (pure; the cell id)
const SHA_P = sieve(311);
const SHA_H = SHA_P.slice(0, 8).map((p) => ((Math.sqrt(p) % 1) * 4294967296) | 0);
const SHA_K = SHA_P.slice(0, 64).map((p) => ((Math.cbrt(p) % 1) * 4294967296) | 0);
function ror(x, n) { return (x >>> n) | (x << (32 - n)); }
function sha256Hex(str) {
  const bytes = [];
  for (const ch of String(str)) {
    const c = ch.codePointAt(0);
    if (c < 0x80) bytes.push(c);
    else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else bytes.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  const bits = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bits / 4294967296), lo = bits >>> 0;
  bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255, (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
  const H = SHA_H.slice(), w = new Array(64);
  for (let o = 0; o < bytes.length; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = (bytes[o + 4 * i] << 24) | (bytes[o + 4 * i + 1] << 16) | (bytes[o + 4 * i + 2] << 8) | bytes[o + 4 * i + 3];
    for (let i = 16; i < 64; i++) {
      const a = w[i - 15], b = w[i - 2];
      w[i] = (w[i - 16] + (ror(a, 7) ^ ror(a, 18) ^ (a >>> 3)) + w[i - 7] + (ror(b, 17) ^ ror(b, 19) ^ (b >>> 10))) | 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + SHA_K[i] + w[i]) | 0;
      const t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    [a, b, c, d, e, f, g, h].forEach((x, i) => { H[i] = (H[i] + x) | 0; });
  }
  return H.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

// ---- list and number helpers the primitives share
function rangeAB(a, b) {
  const x = int(a), y = int(b);
  if (x === null || y === null || Math.abs(y - x) >= MAX_LIST) return null;
  const st = y >= x ? 1 : -1, out = [];
  for (let i = x; i !== y + st; i += st) out.push(i);
  return out;
}
function sliceList(list, i, j) { const x = int(i), y = int(j); return Array.isArray(list) && x !== null && y !== null && x >= 1 && y >= x ? list.slice(x - 1, y) : null; }
function digitsOf(v) { return isInt(v) ? (big(v) < 0n ? -big(v) : big(v)).toString() : null; }
function modeOf(xs) {
  if (!ne(xs) || !CHECK.nums(xs)) return null;
  const n = new Map();
  for (const x of xs) n.set(String(x), (n.get(String(x)) || 0) + 1);
  let best = null, k = 0;
  for (const x of sortNums(xs)) { const c = n.get(String(x)); if (c > k) { k = c; best = x; } }
  return k > 1 || xs.length === 1 ? best : null;
}
function logN(x, b) {
  if (!isNum(x) || !isNum(b) || F(x) <= 0 || F(b) <= 0 || F(b) === 1) return null;
  const r = Math.log(F(x)) / Math.log(F(b)), k = Math.round(r);
  if (isInt(x) && isInt(b) && k >= 0 && k <= 4096) { const p = pow(b, k); if (p !== null && cmp(p, x) === 0) return k; }
  return fin(r);
}
function caseOf(table, key) { return isKv(table) && typeof key === 'string' ? lookup({ table }, key) : null; }

// ---- matrices (type mat): parsed from the prompt as [[1, 2], [3, 4]] or as rows split by ";" (1 2; 3 4), the entries
// exact (BigInt for integers) where the arithmetic is; a determinant of integers is exact (Bareiss), an inverse is taken
// in floats with each entry snapped to an integer within 1e-9 and otherwise to 12 significant digits; a singular one is null
const MAT_BRACKET = /\[\s*\[[^[\]]*\](?:\s*(?:,\s*)?\[[^[\]]*\])*\s*\]/g;
const MAT_ROWS = /-?\d+(?:\.\d+)?(?:(?:[ \t]*,[ \t]*|[ \t]+)-?\d+(?:\.\d+)?)*(?:[ \t]*;[ \t]*-?\d+(?:\.\d+)?(?:(?:[ \t]*,[ \t]*|[ \t]+)-?\d+(?:\.\d+)?)*)+/g;
function rowNums(s) { const ts = s.split(/[\s,]+/).filter(Boolean), xs = ts.map(parseNum); return xs.length && !xs.includes(null) ? xs : null; }
function matOfRows(rows) { const m = rows.map(rowNums); return m.every(Boolean) && isMat(m) ? m : null; }
/** The matrices a prompt writes, in prompt order (the first 4000 characters are read). */
function matricesIn(q) {
  if (typeof q !== 'string') return [];
  const src = q.slice(0, 4000), found = [];
  let rest = src;
  for (const m of src.matchAll(MAT_BRACKET)) {
    const mat = matOfRows([...m[0].matchAll(/\[([^[\]]*)\]/g)].map((x) => x[1]));
    if (mat) found.push([m.index, mat]);
    rest = rest.slice(0, m.index) + ' '.repeat(m[0].length) + rest.slice(m.index + m[0].length);
  }
  for (const m of rest.matchAll(MAT_ROWS)) { const mat = matOfRows(m[0].split(';')); if (mat) found.push([m.index, mat]); }
  return found.sort((a, b) => a[0] - b[0]).map((x) => x[1]);
}
function M(v) { if (!isMat(v)) throw new TypeError('not a matrix'); return v; }
function matT(m) { return M(m)[0].map((_, j) => m.map((r) => r[j])); }
function matZip(a, b, op) { M(a); M(b); return a.length === b.length && a[0].length === b[0].length ? a.map((r, i) => r.map((x, j) => op(x, b[i][j]))) : null; }
function matMul(a, b) {
  M(a); M(b);
  if (a[0].length !== b.length) return null;
  return a.map((r) => b[0].map((_, j) => { let s = 0; for (let k = 0; k < b.length; k++) s = add(s, mul(r[k], b[k][j])); return s; }));
}
function isSquare(m) { return isMat(m) && m.length === m[0].length && m.length <= MAT_SOLVE; }
function matId(n) { const k = int(n); return k !== null && k >= 1 && k <= MAT_MAX ? Array.from({ length: k }, (_, i) => Array.from({ length: k }, (x, j) => (i === j ? 1 : 0))) : null; }
/** A float near an integer (1e-9 relative) is that integer; any other to 12 significant digits. */
function snap(x) {
  if (typeof x !== 'number' || !Number.isFinite(x)) return null;
  const r = Math.round(x);
  return Math.abs(x - r) <= 1e-9 * Math.max(1, Math.abs(x)) ? r + 0 : Number(x.toPrecision(12)) + 0;
}
function detOf(m) {
  if (!isSquare(m)) return null;
  const n = m.length;
  if (m.every((r) => r.every(isInt))) { // Bareiss: every division is exact
    const a = m.map((r) => r.map(big));
    let sign = 1n, prev = 1n;
    for (let k = 0; k < n - 1; k++) {
      if (a[k][k] === 0n) {
        let s = k + 1;
        while (s < n && a[s][k] === 0n) s++;
        if (s === n) return 0;
        [a[k], a[s]] = [a[s], a[k]];
        sign = -sign;
      }
      for (let i = k + 1; i < n; i++) for (let j = k + 1; j < n; j++) a[i][j] = (a[i][j] * a[k][k] - a[i][k] * a[k][j]) / prev;
      prev = a[k][k];
    }
    return capB(sign * a[n - 1][n - 1]);
  }
  const a = m.map((r) => r.map(F));
  let d = 1;
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++) if (Math.abs(a[i][k]) > Math.abs(a[p][k])) p = i;
    if (a[p][k] === 0) return 0;
    if (p !== k) { [a[k], a[p]] = [a[p], a[k]]; d = -d; }
    d *= a[k][k];
    for (let i = k + 1; i < n; i++) { const f = a[i][k] / a[k][k]; for (let j = k; j < n; j++) a[i][j] -= f * a[k][j]; }
  }
  return snap(d);
}
function invOf(m) {
  if (!isSquare(m)) return null;
  const d = detOf(m);
  if (d === null || F(d) === 0) return null;
  const n = m.length, a = m.map((r, i) => [...r.map(F), ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++) if (Math.abs(a[i][k]) > Math.abs(a[p][k])) p = i;
    if (Math.abs(a[p][k]) < 1e-12) return null;
    [a[k], a[p]] = [a[p], a[k]];
    const pv = a[k][k];
    for (let j = 0; j < 2 * n; j++) a[k][j] /= pv;
    for (let i = 0; i < n; i++) if (i !== k && a[i][k] !== 0) { const f = a[i][k]; for (let j = 0; j < 2 * n; j++) a[i][j] -= f * a[k][j]; }
  }
  return a.map((r) => r.slice(n).map(snap));
}
function matPow(m, e) {
  const k = int(e);
  if (!isSquare(m) || k === null || k < 0 || k > 64) return null;
  let out = matId(m.length);
  for (let i = 0; i < k && out; i++) out = clean(matMul(out, m));
  return out;
}
/** An entry as text: an integer in full, any other number rounded to 6 decimal places. */
function matNum(v) { return typeof v === 'bigint' || Number.isInteger(v) ? plainNum(v) : plainNum(roundTo(v, 6)); }
function matText(m) { return '[' + M(m).map((r) => '[' + r.map(matNum).join(', ') + ']').join(', ') + ']'; }

// ---- text and code: identifier cases, substrings, codes, distances, base64, a path into JSON
/** The words of an identifier or a phrase: camelCase and PascalCase humps split, every run of what is not a letter or a digit a break. */
function idWords(s) { return s.slice(0, MAX_TEXT).replace(/(\p{Ll}|\p{N})(\p{Lu})/gu, '$1 $2').replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, '$1 $2').split(/[^\p{L}\p{N}]+/u).filter(Boolean).map((w) => w.toLowerCase()); }
function cap1(w) { return w ? w[0].toUpperCase() + w.slice(1) : w; }
function caseJoin(s, how) {
  const ws = idWords(s);
  if (!ws.length) return null;
  if (how === 'camel') return ws[0] + ws.slice(1).map(cap1).join('');
  if (how === 'pascal') return ws.map(cap1).join('');
  return ws.join(how === 'snake' ? '_' : '-');
}
function caesar(s, k) {
  const n = int(k);
  if (n === null) return null;
  const sh = ((n % 26) + 26) % 26;
  return s.replace(/[A-Za-z]/g, (ch) => { const b = ch <= 'Z' ? 65 : 97; return String.fromCharCode(((ch.charCodeAt(0) - b + sh) % 26) + b); });
}
function editDistance(a, b) {
  const x = [...a], y = [...b];
  if (x.length > 2000 || y.length > 2000) return null;
  let prev = Array.from({ length: y.length + 1 }, (_, j) => j);
  for (let i = 1; i <= x.length; i++) {
    const cur = [i];
    for (let j = 1; j <= y.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[y.length];
}
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function utf8Of(s) {
  const out = [];
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (c >= 0xd800 && c <= 0xdfff) return null;
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return out;
}
/** UTF-8 bytes as text, or null when they are not well formed UTF-8. */
function utf8Text(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length;) {
    const b = bytes[i], n = b < 0x80 ? 0 : b >= 0xc2 && b < 0xe0 ? 1 : b >= 0xe0 && b < 0xf0 ? 2 : b >= 0xf0 && b < 0xf5 ? 3 : -1;
    if (n < 0 || i + n > bytes.length - 1) return null;
    let c = n ? b & (0x3f >> n) : b;
    for (let k = 1; k <= n; k++) { const x = bytes[i + k]; if ((x & 0xc0) !== 0x80) return null; c = (c << 6) | (x & 63); }
    if ((n === 2 && (c < 0x800 || (c >= 0xd800 && c <= 0xdfff))) || (n === 3 && (c < 0x10000 || c > 0x10ffff))) return null;
    s += String.fromCodePoint(c);
    i += n + 1;
  }
  return s;
}
function b64Encode(s) {
  const b = s.length <= MAX_TEXT ? utf8Of(s) : null;
  if (!b) return null;
  let out = '';
  for (let i = 0; i < b.length; i += 3) {
    const x = (b[i] << 16) | ((b[i + 1] ?? 0) << 8) | (b[i + 2] ?? 0);
    out += B64[(x >> 18) & 63] + B64[(x >> 12) & 63] + (i + 1 < b.length ? B64[(x >> 6) & 63] : '=') + (i + 2 < b.length ? B64[x & 63] : '=');
  }
  return out;
}
function b64Decode(t) {
  const s = t.trim();
  if (!s || s.length % 4 || s.length > MAX_TEXT || !/^[A-Za-z0-9+/]+={0,2}$/.test(s)) return null;
  const bytes = [];
  for (let i = 0; i < s.length; i += 4) {
    const v = [0, 1, 2, 3].map((k) => (s[i + k] === '=' ? 0 : B64.indexOf(s[i + k])));
    const x = (v[0] << 18) | (v[1] << 12) | (v[2] << 6) | v[3];
    bytes.push((x >> 16) & 255);
    if (s[i + 2] !== '=') bytes.push((x >> 8) & 255);
    if (s[i + 3] !== '=') bytes.push(x & 255);
  }
  return utf8Text(bytes);
}
/** The first JSON object the prompt writes (balanced braces outside strings, then JSON.parse), or null. */
function jsonIn(q) {
  if (typeof q !== 'string') return null;
  const src = q.slice(0, MAX_TEXT);
  for (let i = src.indexOf('{'), tries = 0; i >= 0 && tries < 20; i = src.indexOf('{', i + 1), tries++) {
    let depth = 0, str = false, j = i;
    for (; j < src.length; j++) {
      const ch = src[j];
      if (str) { if (ch === '\\') j++; else if (ch === '"') str = false; continue; }
      if (ch === '"') str = true;
      else if (ch === '{' || ch === '[') depth++;
      else if (ch === '}' || ch === ']') { depth--; if (depth === 0) break; }
    }
    if (depth !== 0) continue;
    try { const v = JSON.parse(src.slice(i, j + 1)); if (isKv(v)) return v; } catch { /* not JSON: the next brace */ }
  }
  return null;
}
/** The value at a dotted path of an object (a list step is a 0-based index) as text: a number in full, an object as JSON. */
function pathGet(obj, p) {
  let v = obj;
  for (const step of p.split('.')) {
    if (Array.isArray(v) && /^\d+$/.test(step)) v = v[Number(step)];
    else if (isKv(v) && Object.hasOwn(v, step)) v = v[step];
    else return null;
  }
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return plainNum(v);
  if (typeof v === 'boolean') return String(v);
  return v !== null && typeof v === 'object' ? jsonText(v) : null;
}
function total(fn, outT) {
  const ok = CHECK[outT];
  return (args, ctx) => {
    try {
      const a = Array.isArray(args) ? args.map((v) => (v === undefined ? null : v)) : [];
      const c = { q: isKv(ctx) && typeof ctx.q === 'string' ? ctx.q : '', mem: isKv(ctx) && isKv(ctx.mem) ? ctx.mem : {} };
      const v = clean(fn(a, c));
      return v !== null && ok(v) ? v : null;
    } catch { return null; }
  };
}

// ---- the primitives (name, input types, output type, words, fn, options)
function buildPrims() {
  const out = {};
  const P = (name, ins, outT, words, fn, opt) => {
    out[name] = Object.freeze({ family: name.slice(0, name.indexOf('.')), in: Object.freeze(splitW(ins)), out: outT, words: Object.freeze(words.split('|')), fn: total(fn, outT), ...(opt || {}) });
  };
  const bad = () => { throw new TypeError('a primitive met a value outside its type'); };
  const S = (v) => (typeof v === 'string' ? v : bad());
  const N = (v) => (isNum(v) ? v : bad());
  const B = (v) => (typeof v === 'boolean' ? v : bad());
  const NS = (v) => (CHECK.nums(v) ? v : bad());
  const SS = (v) => (CHECK.strs(v) ? v : bad());
  const KV = (v) => (isKv(v) ? v : bad());
  const D = (v) => (okDate(v) ? v : bad());
  const LAZY = { lazy: true };
  const ifThen = (a) => (typeof a[0] === 'boolean' ? (a[0] ? a[1] : a[2]) : null);

  // sense: perception of the prompt (the "text" input is the prompt itself)
  P('sense.text', 'text', 'str', 'the text|the prompt|the question|this', (a, c) => c.q.trim() || null);
  P('sense.numbers', 'text', 'nums', 'numbers|the numbers|these numbers|values|data', (a, c) => ne(numbersIn(c.q)));
  P('sense.first', 'text', 'num', 'the number|first number|a number', (a, c) => numbersIn(c.q)[0] ?? null);
  P('sense.second', 'text', 'num', 'second number|the other number', (a, c) => numbersIn(c.q)[1] ?? null);
  P('sense.last', 'text', 'num', 'last number|final number', (a, c) => numbersIn(c.q).at(-1) ?? null);
  P('sense.nth', 'text num', 'num', 'nth number|number at|the number in position', (a, c) => pick(numbersIn(c.q), N(a[0])));
  P('sense.howMany', 'text', 'num', 'how many numbers|count of numbers', (a, c) => numbersIn(c.q).length);
  P('sense.list', 'text', 'strs', 'list|items|the following|these', (a, c) => listAfter(c.q));
  P('sense.listNums', 'text', 'nums', 'these numbers|the list|the data|the values', (a, c) => { const i = c.q.indexOf(':'); return i < 0 ? null : ne(numbersIn(c.q.slice(i + 1))); });
  P('sense.quoted', 'text', 'str', 'quoted|the word|the phrase|in quotes', (a, c) => quotedIn(c.q)[0] ?? null);
  P('sense.quotedAll', 'text', 'strs', 'quoted words|quoted phrases|both words', (a, c) => ne(quotedIn(c.q)));
  P('sense.after', 'text str', 'str', 'about|of|for|to|after|on', (a, c) => afterWord(c.q, S(a[0])));
  P('sense.before', 'text str', 'str', 'before|ahead of', (a, c) => beforeWord(c.q, S(a[0])));
  P('sense.between', 'text str str', 'str', 'between|from to', (a, c) => { const x = afterWord(c.q, S(a[0])); return x === null ? null : beforeWord(x, S(a[1])); });
  P('sense.words', 'text', 'strs', 'words|the words|every word', (a, c) => ne(wordsOf(c.q)));
  P('sense.content', 'text', 'strs', 'key words|content words|topic|keywords', (a, c) => ne(splitW(norm(c.q, 2))));
  P('sense.wordAt', 'text num', 'str', 'nth word|word number', (a, c) => pick(rawWords(c.q), N(a[0])));
  P('sense.lastWord', 'text', 'str', 'last word|the final word', (a, c) => rawWords(c.q).at(-1) ?? null);
  P('sense.subject', 'text', 'str', 'this|it|the subject|the word|the name', (a, c) => subjectOf(c.q));
  P('sense.wordCount', 'text', 'num', 'how many words|word count|number of words', (a, c) => wordsOf(c.q).length);
  P('sense.quantity', 'text', 'kv', 'a count with its unit|quantity|amount|how much', (a, c) => unitCount(c.q));
  P('sense.unit', 'text', 'str', 'unit|from|in units of', (a, c) => unitFrom(c.q));
  P('sense.unitTo', 'text', 'str', 'to|into|in|as', (a, c) => unitTo(c.q));
  P('sense.units', 'text', 'strs', 'units|measures', (a, c) => ne(unitsIn(c.q).map((x) => x.u)));
  P('sense.pairs', 'text', 'kv', 'key value|pairs|settings|fields', (a, c) => pairsIn(c.q));
  P('sense.date', 'text', 'kv', 'date|day|on', (a, c) => datesIn(c.q)[0] ?? null);
  P('sense.dateAt', 'text num', 'kv', 'nth date|second date|the other date', (a, c) => pick(datesIn(c.q), N(a[0])));
  P('sense.roman', 'text', 'str', 'roman numeral|roman|numeral', (a, c) => romanIn(c.q));
  P('sense.bases', 'text', 'nums', 'binary|octal|decimal|hex|hexadecimal|base', (a, c) => basesIn(c.q));
  P('sense.numeral', 'text', 'str', 'digits|binary number|hex number|code', (a, c) => rawWords(c.q).find((w) => /\d/.test(w)) ?? null);
  P('sense.has', 'text str', 'bool', 'mentions|says|contains the word', (a, c) => hasPhrase(norm(c.q, 1), S(a[0])));
  P('sense.matrix', 'text', 'mat', 'matrix|the matrix|grid of numbers|array', (a, c) => matricesIn(c.q)[0] ?? null);
  P('sense.matrixAt', 'text num', 'mat', 'second matrix|the other matrix|nth matrix|matrix b', (a, c) => pick(matricesIn(c.q), N(a[0])));
  P('sense.json', 'text', 'kv', 'json|the object|this json|the record', (a, c) => jsonIn(c.q));

  // transform: one value in, one changed value out
  P('transform.add', 'num num', 'num', 'plus|add|added to|sum of|and|more than', (a) => add(a[0], a[1]));
  P('transform.sub', 'num num', 'num', 'minus|subtract|take away|less|difference', (a) => sub(a[0], a[1]));
  P('transform.mul', 'num num', 'num', 'times|multiply|multiplied by|product of|of', (a) => mul(a[0], a[1]));
  P('transform.div', 'num num', 'num', 'divided by|divide|over|per|quotient|split', (a) => div(a[0], a[1]));
  P('transform.idiv', 'num num', 'num', 'whole division|integer division|how many whole times|goes into', (a) => idiv(a[0], a[1]));
  P('transform.mod', 'num num', 'num', 'remainder|mod|modulo|left over', (a) => mod(a[0], a[1]));
  P('transform.neg', 'num', 'num', 'negative|negate|opposite', (a) => neg(a[0]));
  P('transform.abs', 'num', 'num', 'absolute value|abs|magnitude|distance from zero', (a) => absN(a[0]));
  P('transform.round', 'num', 'num', 'round|rounded|nearest whole number', (a) => roundTo(a[0], 0));
  P('transform.roundTo', 'num num', 'num', 'round to|decimal places|rounded to', (a) => roundTo(a[0], a[1]));
  P('transform.floor', 'num', 'num', 'floor|round down', (a) => (isInt(a[0]) ? a[0] : fin(Math.floor(N(a[0])))));
  P('transform.ceil', 'num', 'num', 'ceiling|ceil|round up', (a) => (isInt(a[0]) ? a[0] : fin(Math.ceil(N(a[0])))));
  P('transform.square', 'num', 'num', 'square|squared|to the second power', (a) => mul(a[0], a[0]));
  P('transform.cube', 'num', 'num', 'cube|cubed|to the third power', (a) => mul(mul(a[0], a[0]), a[0]));
  P('transform.double', 'num', 'num', 'double|twice|two times', (a) => mul(a[0], 2));
  P('transform.half', 'num', 'num', 'half|halve|half of', (a) => div(a[0], 2));
  P('transform.next', 'num', 'num', 'next|one more|successor|after', (a) => add(a[0], 1));
  P('transform.prev', 'num', 'num', 'previous|one less|predecessor|before', (a) => sub(a[0], 1));
  P('transform.reciprocal', 'num', 'num', 'reciprocal|one over|multiplicative inverse', (a) => div(1, a[0]));
  P('transform.reverseDigits', 'num', 'num', 'reverse the digits|digits backwards|digits reversed', (a) => { const s = digitsOf(a[0]); return s === null ? null : nz(BigInt([...s].reverse().join('')) * (F(a[0]) < 0 ? -1n : 1n)); });
  P('transform.sortUp', 'nums', 'nums', 'sort|ascending|smallest to largest|in order|increasing order', (a) => sortNums(a[0]));
  P('transform.sortDown', 'nums', 'nums', 'descending|largest to smallest|decreasing order|biggest first', (a) => sortNums(a[0])?.reverse() ?? null);
  P('transform.sortStrs', 'strs', 'strs', 'alphabetical|alphabetize|sort|a to z', (a) => SS(a[0]).slice().sort((x, y) => cmp(x.toLowerCase(), y.toLowerCase()) || cmp(x, y)));
  P('transform.reverseNums', 'nums', 'nums', 'reverse|backwards|reversed|reverse order', (a) => NS(a[0]).slice().reverse());
  P('transform.reverseStrs', 'strs', 'strs', 'reverse|backwards|reversed|reverse order', (a) => SS(a[0]).slice().reverse());
  P('transform.uniqueNums', 'nums', 'nums', 'unique|distinct|remove duplicates|without repeats', (a) => { const seen = new Set(); return NS(a[0]).filter((x) => !seen.has(String(x)) && !!seen.add(String(x))); });
  P('transform.uniqueStrs', 'strs', 'strs', 'unique|distinct|remove duplicates|without repeats', (a) => [...new Set(SS(a[0]))]);
  P('transform.sliceNums', 'nums num num', 'nums', 'from position|slice|items from to', (a) => sliceList(NS(a[0]), a[1], a[2]));
  P('transform.sliceStrs', 'strs num num', 'strs', 'from position|slice|items from to', (a) => sliceList(SS(a[0]), a[1], a[2]));
  P('transform.takeNums', 'nums num', 'nums', 'first n|top|take', (a) => sliceList(NS(a[0]), 1, a[1]));
  P('transform.takeStrs', 'strs num', 'strs', 'first n|top|take', (a) => sliceList(SS(a[0]), 1, a[1]));
  P('transform.nthNum', 'nums num', 'num', 'nth|position|element|item number', (a) => pick(NS(a[0]), a[1]));
  P('transform.nthStr', 'strs num', 'str', 'nth|position|element|item number', (a) => pick(SS(a[0]), a[1]));
  P('transform.mapAdd', 'nums num', 'nums', 'add to each|each plus|increase each', (a) => NS(a[0]).map((x) => add(x, a[1])));
  P('transform.mapMul', 'nums num', 'nums', 'multiply each|scale|each times', (a) => NS(a[0]).map((x) => mul(x, a[1])));
  P('transform.evens', 'nums', 'nums', 'even numbers|evens|the even ones', (a) => NS(a[0]).filter((x) => isInt(x) && big(x) % 2n === 0n));
  P('transform.odds', 'nums', 'nums', 'odd numbers|odds|the odd ones', (a) => NS(a[0]).filter((x) => isInt(x) && big(x) % 2n !== 0n));
  P('transform.above', 'nums num', 'nums', 'greater than|above|over|more than|bigger than', (a) => NS(a[0]).filter((x) => x > N(a[1])));
  P('transform.below', 'nums num', 'nums', 'less than|below|under|smaller than', (a) => NS(a[0]).filter((x) => x < N(a[1])));
  P('transform.asText', 'nums', 'strs', 'as text|as words|written out', (a) => NS(a[0]).map(fmtNum));
  P('transform.lengths', 'strs', 'nums', 'lengths|how long each|length of each', (a) => SS(a[0]).map((s) => [...s].length));
  P('transform.upper', 'str', 'str', 'uppercase|upper case|capitals|all caps|capital letters', (a) => S(a[0]).toUpperCase());
  P('transform.lower', 'str', 'str', 'lowercase|lower case|small letters', (a) => S(a[0]).toLowerCase());
  P('transform.title', 'str', 'str', 'title case|capitalize|capitalise|capitalize each word', (a) => title(S(a[0])));
  P('transform.swapCase', 'str', 'str', 'swap case|invert case|toggle case', (a) => [...S(a[0])].map((ch) => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase())).join(''));
  P('transform.reverse', 'str', 'str', 'reverse|backwards|spell backwards|reversed|mirror', (a) => [...S(a[0])].reverse().join(''));
  P('transform.reverseWords', 'str', 'str', 'reverse the words|reverse word order|words backwards', (a) => S(a[0]).trim().split(/\s+/).reverse().join(' '));
  P('transform.sortLetters', 'str', 'str', 'sort the letters|letters in order|alphabetize the letters', (a) => [...S(a[0])].sort().join(''));
  P('transform.noVowels', 'str', 'str', 'remove vowels|without vowels|no vowels', (a) => S(a[0]).replace(/[aeiou]/gi, ''));
  P('transform.initials', 'str', 'str', 'initials|first letters of the name', (a) => ne(rawWords(S(a[0])))?.map((w) => w[0].toUpperCase() + '.').join('') ?? null);
  P('transform.acronym', 'str', 'str', 'acronym|abbreviation|abbreviate|short form', (a) => { const ws = rawWords(S(a[0])), major = ws.filter((w) => !MINOR.has(w.toLowerCase())); return ne(major.length ? major : ws)?.map((w) => w[0].toUpperCase()).join('') ?? null; });
  P('transform.replace', 'str str str', 'str', 'replace|swap|substitute|change to', (a) => (S(a[1]) ? S(a[0]).split(a[1]).join(S(a[2])) : null));
  P('transform.remove', 'str str', 'str', 'remove|delete|without|strip out', (a) => (S(a[1]) ? S(a[0]).split(a[1]).join('') : null));
  P('transform.concat', 'str str', 'str', 'concatenate|combine|append|put together', (a) => S(a[0]) + S(a[1]));
  P('transform.join', 'strs str', 'str', 'join|joined with|separated by', (a) => SS(a[0]).join(S(a[1])));
  P('transform.split', 'str str', 'strs', 'split|split by|separate by', (a) => (S(a[1]) ? S(a[0]).split(a[1]).map((x) => x.trim()).filter(Boolean) : null));
  P('transform.words', 'str', 'strs', 'words|each word|split into words', (a) => ne(rawWords(S(a[0]))));
  P('transform.letters', 'str', 'strs', 'letters|characters|each letter|spell|spell out', (a) => ne([...S(a[0])].filter((ch) => ch.trim())));
  P('transform.trim', 'str', 'str', 'trim|strip spaces|clean up', (a) => S(a[0]).trim().replace(/\s+/g, ' '));
  P('transform.repeat', 'str num', 'str', 'repeat|say it times|copies', (a) => { const k = int(a[1]); return k !== null && k >= 0 && k * S(a[0]).length <= MAX_TEXT ? a[0].repeat(k) : null; });
  P('transform.norm', 'str num', 'str', 'normalize|normalise|simplify the text', (a) => norm(S(a[0]), int(a[1])));
  P('transform.camel', 'str', 'str', 'camel case|camelcase|camelCase|lower camel case', (a) => caseJoin(S(a[0]), 'camel'));
  P('transform.pascal', 'str', 'str', 'pascal case|PascalCase|upper camel case|class name', (a) => caseJoin(S(a[0]), 'pascal'));
  P('transform.snake', 'str', 'str', 'snake case|snake_case|underscores|variable name', (a) => caseJoin(S(a[0]), 'snake'));
  P('transform.kebab', 'str', 'str', 'kebab case|kebab-case|hyphens|slug|dashes', (a) => caseJoin(S(a[0]), 'kebab'));
  P('transform.substr', 'str num num', 'str', 'characters from|substring|letters from to|slice of the text', (a) => { const ch = [...S(a[0]).slice(0, MAX_TEXT)], i = int(a[1]), j = int(a[2]); return i !== null && j !== null && i >= 1 && j >= i && i <= ch.length ? ch.slice(i - 1, j).join('') : null; });
  P('transform.charAt', 'str num', 'str', 'letter at|character at|nth letter|which letter', (a) => pick([...S(a[0]).slice(0, MAX_TEXT)], a[1]));
  P('transform.padStart', 'str num str', 'str', 'pad|pad with|leading zeros|zero pad|padded to', (a) => { const k = int(a[1]); return S(a[2]) && k !== null && k >= 0 && k <= MAX_TEXT ? S(a[0]).padStart(k, a[2]) : null; });
  P('transform.caesar', 'str num', 'str', 'caesar cipher|shift each letter|rot13|rotate the letters|shift by', (a) => caesar(S(a[0]), N(a[1])));
  P('transform.charCodes', 'str', 'nums', 'character codes|ascii codes|code points|unicode values|ascii', (a) => { const ch = [...S(a[0])]; return ch.length <= MAX_LIST ? ne(ch.map((x) => x.codePointAt(0))) : null; });
  P('transform.fromCodes', 'nums', 'str', 'from character codes|from ascii|decode the codes|which characters', (a) => { const xs = ne(NS(a[0])); return xs && xs.length <= MAX_LIST && xs.every((x) => isInt(x) && F(x) >= 0 && F(x) <= 0x10ffff && !(F(x) >= 0xd800 && F(x) <= 0xdfff)) ? String.fromCodePoint(...xs.map(Number)) : null; });
  P('transform.base64', 'str', 'str', 'base64|base 64|encode in base64|to base64', (a) => b64Encode(S(a[0])));
  P('transform.unbase64', 'str', 'str', 'decode base64|from base64|base64 decode|decode', (a) => b64Decode(S(a[0])));
  P('transform.get', 'kv str', 'str', 'the field|the value at|the key|get|path', (a) => (S(a[1]).trim() ? pathGet(KV(a[0]), a[1].trim()) : null));

  // aggregate: many values in, one value out
  P('aggregate.sum', 'nums', 'num', 'sum|total|add up|altogether|in all|combined', (a) => sumOf(a[0]));
  P('aggregate.mean', 'nums', 'num', 'average|mean|arithmetic mean|avg', (a) => meanOf(a[0]));
  P('aggregate.median', 'nums', 'num', 'median|middle value|middle number', (a) => { const s = sortNums(ne(a[0])); if (!s) return null; const h = s.length >> 1; return s.length % 2 ? s[h] : div(add(s[h - 1], s[h]), 2); });
  P('aggregate.mode', 'nums', 'num', 'mode|most common|most frequent|appears most often', (a) => modeOf(a[0]));
  P('aggregate.min', 'nums', 'num', 'minimum|min|smallest|lowest|least', (a) => sortNums(ne(a[0]))?.[0] ?? null);
  P('aggregate.max', 'nums', 'num', 'maximum|max|largest|biggest|highest|greatest', (a) => sortNums(ne(a[0]))?.at(-1) ?? null);
  P('aggregate.range', 'nums', 'num', 'range|spread|difference between the largest and smallest', (a) => { const s = sortNums(ne(a[0])); return s ? sub(s.at(-1), s[0]) : null; });
  P('aggregate.count', 'nums', 'num', 'how many|count|number of values|how many numbers', (a) => NS(a[0]).length);
  P('aggregate.product', 'nums', 'num', 'product|multiply them all|multiplied together', (a) => prodOf(ne(a[0])));
  P('aggregate.sumSquares', 'nums', 'num', 'sum of squares|sum of the squares', (a) => sumOf(NS(a[0]).map((x) => mul(x, x))));
  P('aggregate.variance', 'nums', 'num', 'variance|population variance', (a) => varOf(a[0], false));
  P('aggregate.stdev', 'nums', 'num', 'standard deviation|stdev|std dev|population standard deviation', (a) => sqrtN(varOf(a[0], false)));
  P('aggregate.sampleStdev', 'nums', 'num', 'sample standard deviation|sample stdev', (a) => sqrtN(varOf(a[0], true)));
  P('aggregate.countStrs', 'strs', 'num', 'how many|count|number of items|how many items', (a) => SS(a[0]).length);
  P('aggregate.longest', 'strs', 'str', 'longest|longest word|longest one', (a) => ne(SS(a[0]))?.reduce((x, y) => ([...y].length > [...x].length ? y : x)) ?? null);
  P('aggregate.shortest', 'strs', 'str', 'shortest|shortest word|shortest one', (a) => ne(SS(a[0]))?.reduce((x, y) => ([...y].length < [...x].length ? y : x)) ?? null);
  P('aggregate.digitSum', 'num', 'num', 'sum of the digits|digit sum|add the digits', (a) => { const s = digitsOf(a[0]); return s === null ? null : [...s].reduce((t, d) => t + Number(d), 0); });
  P('aggregate.digitCount', 'num', 'num', 'how many digits|number of digits|digit count', (a) => digitsOf(a[0])?.length ?? null);
  P('aggregate.letters', 'str', 'num', 'how many letters|number of letters|letter count', (a) => (S(a[0]).match(/\p{L}/gu) || []).length);
  P('aggregate.vowels', 'str', 'num', 'how many vowels|number of vowels|vowel count', (a) => (S(a[0]).match(/[aeiou]/gi) || []).length);
  P('aggregate.consonants', 'str', 'num', 'how many consonants|number of consonants|consonant count', (a) => (S(a[0]).match(/[b-df-hj-np-tv-z]/gi) || []).length);
  P('aggregate.words', 'str', 'num', 'how many words|number of words|word count', (a) => rawWords(S(a[0])).length);
  P('aggregate.chars', 'str', 'num', 'how many characters|number of characters|character count|length', (a) => [...S(a[0])].length);
  P('aggregate.occurrences', 'str str', 'num', 'how many times|occurrences|how often|count of', (a) => countSub(a[0], a[1]));
  P('aggregate.countIn', 'strs str', 'num', 'how many times in the list|occurrences in the list', (a) => SS(a[0]).filter((x) => x.toLowerCase() === S(a[1]).toLowerCase()).length);
  P('aggregate.indexOf', 'str str', 'num', 'position of|where does|index of|at which position', (a) => { const h = [...S(a[0]).slice(0, MAX_TEXT).toLowerCase()], n = [...S(a[1]).toLowerCase()]; if (!n.length) return null; for (let i = 0; i + n.length <= h.length; i++) if (n.every((ch, k) => h[i + k] === ch)) return i + 1; return null; });
  P('aggregate.commonLetter', 'str', 'str', 'most common letter|most frequent letter|which letter appears most', (a) => { const n = new Map(); for (const ch of S(a[0]).slice(0, MAX_TEXT).toLowerCase()) if (/\p{L}/u.test(ch)) n.set(ch, (n.get(ch) || 0) + 1); const top = Math.max(0, ...n.values()), best = [...n].filter(([, k]) => k === top); return top && best.length === 1 ? best[0][0] : null; });
  P('aggregate.lines', 'str', 'num', 'how many lines|number of lines|line count|lines of code', (a) => S(a[0]).replace(/\r\n?/g, '\n').replace(/\n+$/, '').split('\n').length);

  // compare: two values in, a yes or no out
  P('compare.greater', 'num num', 'bool', 'greater than|bigger than|larger than|more than|exceeds', (a) => N(a[0]) > N(a[1]));
  P('compare.less', 'num num', 'bool', 'less than|smaller than|fewer than|below', (a) => N(a[0]) < N(a[1]));
  P('compare.equal', 'num num', 'bool', 'equal|equals|same as|equal to', (a) => cmp(N(a[0]), N(a[1])) === 0);
  P('compare.atLeast', 'num num', 'bool', 'at least|no less than|greater than or equal to', (a) => N(a[0]) >= N(a[1]));
  P('compare.atMost', 'num num', 'bool', 'at most|no more than|less than or equal to', (a) => N(a[0]) <= N(a[1]));
  P('compare.between', 'num num num', 'bool', 'between|within|in the range', (a) => { const x = N(a[0]), l = N(a[1]), h = N(a[2]); return (x >= l && x <= h) || (x >= h && x <= l); });
  P('compare.divisible', 'num num', 'bool', 'divisible by|divides|multiple of|evenly divisible', (a) => (isInt(a[0]) && isInt(a[1]) && F(a[1]) !== 0 ? big(a[0]) % big(a[1]) === 0n : null));
  P('compare.isPrime', 'num', 'bool', 'prime|is prime|a prime number|prime number', (a) => isPrimeB(a[0]));
  P('compare.isEven', 'num', 'bool', 'even|is even|an even number', (a) => (isInt(a[0]) ? big(a[0]) % 2n === 0n : null));
  P('compare.isOdd', 'num', 'bool', 'odd|is odd|an odd number', (a) => (isInt(a[0]) ? big(a[0]) % 2n !== 0n : null));
  P('compare.isSquare', 'num', 'bool', 'perfect square|a square number|square number', (a) => (isInt(a[0]) ? F(a[0]) >= 0 && isqrt(big(a[0])) ** 2n === big(a[0]) : null));
  P('compare.isPerfect', 'num', 'bool', 'perfect number|a perfect number', (a) => { const ds = divisorsOf(a[0]); return ds ? Number(a[0]) > 1 && sumOf(ds) - Number(a[0]) === Number(a[0]) : null; });
  P('compare.isPositive', 'num', 'bool', 'positive|greater than zero|above zero', (a) => N(a[0]) > 0);
  P('compare.isWhole', 'num', 'bool', 'whole number|an integer|integer', (a) => isInt(N(a[0])));
  P('compare.coprime', 'num num', 'bool', 'coprime|relatively prime|share no factor', (a) => { const g = gcdN(a[0], a[1]); return g === null ? null : g === 1; });
  P('compare.isLeap', 'num', 'bool', 'leap year|a leap year|is a leap year', (a) => (isInt(a[0]) && F(a[0]) >= 1 && F(a[0]) <= 1e9 ? leap(Number(a[0])) : null));
  P('compare.isPalindrome', 'str', 'bool', 'palindrome|reads the same backwards|same forwards and backwards', (a) => { const l = letters(S(a[0])); return l.length ? l.join('') === l.slice().reverse().join('') : null; });
  P('compare.isAnagram', 'str str', 'bool', 'anagram|anagrams|same letters', (a) => { const x = letters(S(a[0])), y = letters(S(a[1])); return x.length && y.length ? x.sort().join('') === y.sort().join('') : null; });
  P('compare.contains', 'str str', 'bool', 'contains|includes|has|appears in', (a) => (S(a[1]) ? S(a[0]).toLowerCase().includes(a[1].toLowerCase()) : null));
  P('compare.startsWith', 'str str', 'bool', 'starts with|begins with', (a) => (S(a[1]) ? S(a[0]).trim().toLowerCase().startsWith(a[1].toLowerCase()) : null));
  P('compare.endsWith', 'str str', 'bool', 'ends with|finishes with', (a) => (S(a[1]) ? S(a[0]).trim().toLowerCase().endsWith(a[1].toLowerCase()) : null));
  P('compare.sameText', 'str str', 'bool', 'same|identical|equal|match', (a) => norm(S(a[0]), 1) === norm(S(a[1]), 1));
  P('compare.member', 'strs str', 'bool', 'in the list|one of|among|member of', (a) => SS(a[0]).some((x) => norm(x, 1) === norm(S(a[1]), 1)));
  P('compare.memberNum', 'nums num', 'bool', 'in the list|one of|among', (a) => NS(a[0]).some((x) => cmp(x, N(a[1])) === 0));
  P('compare.isSorted', 'nums', 'bool', 'sorted|in order|in ascending order', (a) => NS(a[0]).every((x, i, l) => i === 0 || l[i - 1] <= x));

  // compute: number theory, percent, geometry, conversion, dates
  P('compute.factorial', 'num', 'num', 'factorial|n factorial|!', (a) => factorial(a[0]));
  P('compute.gcd', 'num num', 'num', 'gcd|greatest common divisor|greatest common factor|gcf|hcf|highest common factor', (a) => gcdN(a[0], a[1]));
  P('compute.lcm', 'num num', 'num', 'lcm|least common multiple|lowest common multiple', (a) => lcmN(a[0], a[1]));
  P('compute.gcdAll', 'nums', 'num', 'gcd of all|greatest common divisor of the list', (a) => ne(NS(a[0]))?.reduce((x, y) => gcdN(x, y)) ?? null);
  P('compute.lcmAll', 'nums', 'num', 'lcm of all|least common multiple of the list', (a) => ne(NS(a[0]))?.reduce((x, y) => lcmN(x, y)) ?? null);
  P('compute.fibonacci', 'num', 'num', 'fibonacci|fib|fibonacci number', (a) => fib(a[0]));
  P('compute.divisors', 'num', 'nums', 'divisors|factors|all factors|all divisors', (a) => divisorsOf(a[0]));
  P('compute.divisorCount', 'num', 'num', 'number of divisors|how many divisors|how many factors|divisor count', (a) => divisorsOf(a[0])?.length ?? null);
  P('compute.divisorSum', 'num', 'num', 'sum of divisors|sum of factors|sum of the divisors', (a) => sumOf(divisorsOf(a[0])));
  P('compute.primeFactors', 'num', 'nums', 'prime factors|prime factorization|factorize|factorise|prime factorisation', (a) => factorize(a[0]));
  P('compute.nthPrime', 'num', 'num', 'nth prime|the prime number in position', (a) => nthPrime(a[0]));
  P('compute.primesUpTo', 'num', 'nums', 'primes up to|primes below|prime numbers less than|primes under', (a) => { const k = int(a[0]); return k !== null && k <= 200000 ? ne(sieve(k)) : null; });
  P('compute.nextPrime', 'num', 'num', 'next prime|the prime after|smallest prime greater than', (a) => nextPrime(a[0]));
  P('compute.choose', 'num num', 'num', 'choose|combinations|n choose k|ways to choose|binomial coefficient', (a) => choose(a[0], a[1]));
  P('compute.permutations', 'num num', 'num', 'permutations|arrangements|ways to arrange|ordered selections', (a) => perms(a[0], a[1]));
  P('compute.power', 'num num', 'num', 'power|to the power of|raised to|exponent|^', (a) => pow(a[0], a[1]));
  P('compute.sqrt', 'num', 'num', 'square root|sqrt|root of', (a) => sqrtN(a[0]));
  P('compute.root', 'num num', 'num', 'nth root|cube root|root', (a) => rootN(a[0], a[1]));
  P('compute.log', 'num num', 'num', 'log|logarithm|log base', (a) => logN(a[0], a[1]));
  P('compute.percentOf', 'num num', 'num', 'percent of|% of|percentage of', (a) => div(mul(a[0], a[1]), 100));
  P('compute.asPercent', 'num num', 'num', 'what percent|as a percentage|what percentage|percent is', (a) => div(mul(a[0], 100), a[1]));
  P('compute.percentChange', 'num num', 'num', 'percent change|percentage change|percent increase|percent decrease|growth rate', (a) => div(mul(sub(a[1], a[0]), 100), a[0]));
  P('compute.discount', 'num num', 'num', 'discount|off|sale price|after a discount|reduced by', (a) => div(mul(a[0], sub(100, a[1])), 100));
  P('compute.increase', 'num num', 'num', 'increase by|markup|raise by|with tax|plus tax', (a) => div(mul(a[0], add(100, a[1])), 100));
  P('compute.interest', 'num num num', 'num', 'simple interest|interest earned', (a) => div(mul(mul(a[0], a[1]), a[2]), 100));
  P('compute.compound', 'num num num', 'num', 'compound interest|compounded|grows to|after years at', (a) => { const t = int(a[2]); return t !== null && t >= 0 ? fin(F(N(a[0])) * Math.pow(1 + F(N(a[1])) / 100, t)) : null; });
  P('compute.hypot', 'num num', 'num', 'hypotenuse|pythagoras|diagonal|pythagorean', (a) => sqrtN(add(mul(a[0], a[0]), mul(a[1], a[1]))));
  P('compute.circleArea', 'num', 'num', 'area of a circle|circle area|area with radius', (a) => fin(Math.PI * F(N(a[0])) ** 2));
  P('compute.circumference', 'num', 'num', 'circumference|perimeter of a circle', (a) => fin(2 * Math.PI * F(N(a[0]))));
  P('compute.triangleArea', 'num num', 'num', 'area of a triangle|triangle area|half base times height', (a) => div(mul(a[0], a[1]), 2));
  P('compute.fraction', 'num num', 'str', 'simplify the fraction|lowest terms|reduce the fraction|simplest form', (a) => fraction(a[0], a[1]));
  P('compute.sumTo', 'num', 'num', 'sum from 1 to|sum of the first|triangular number|1 to n', (a) => (isInt(a[0]) && F(a[0]) >= 0 ? capB((big(a[0]) * (big(a[0]) + 1n)) / 2n) : null));
  P('compute.convert', 'num str str', 'num', 'convert|in|to|how many|equals|is how many', (a) => convert(a[0], a[1], a[2]));
  P('compute.toBase', 'num num', 'str', 'in binary|to binary|to hex|in base|convert to base|in octal', (a) => toBase(a[0], a[1]));
  P('compute.fromBase', 'str num', 'num', 'from binary|from hex|to decimal|in decimal|from base', (a) => fromBase(a[0], a[1]));
  P('compute.toRoman', 'num', 'str', 'roman numeral|in roman numerals|to roman|as a roman numeral', (a) => toRoman(a[0]));
  P('compute.fromRoman', 'str', 'num', 'from roman|roman numeral value|what number is|in arabic numerals', (a) => fromRoman(a[0]));
  P('compute.weekday', 'kv', 'str', 'day of the week|what day|which day|weekday', (a) => weekday(a[0]));
  P('compute.dayOfYear', 'kv', 'num', 'day of the year|which day of the year|day number', (a) => dayNum(D(a[0])) - dayNum({ y: a[0].y, m: 1, d: 1 }) + 1);
  P('compute.daysBetween', 'kv kv', 'num', 'days between|how many days|days from|days until', (a) => Math.abs(dayNum(D(a[1])) - dayNum(D(a[0]))));
  P('compute.addDays', 'kv num', 'kv', 'days after|days later|days from|plus days', (a) => { const k = int(a[1]); return k === null ? null : fromDayNum(dayNum(D(a[0])) + k); });
  P('compute.daysInMonth', 'num num', 'num', 'days in the month|how many days in|length of the month', (a) => { const y = int(a[0]), m = int(a[1]); return y !== null && m !== null && y >= 1 && y <= 9999 && m >= 1 && m <= 12 ? monthLen(y, m) : null; });
  P('compute.monthName', 'num', 'str', 'month name|which month|name of month', (a) => { const m = int(a[0]); return m !== null && m >= 1 && m <= 12 ? MONTHS[m - 1][0].toUpperCase() + MONTHS[m - 1].slice(1) : null; });
  P('compute.year', 'kv', 'num', 'year|which year|the year', (a) => D(a[0]).y);
  P('compute.month', 'kv', 'num', 'month|which month|month number', (a) => D(a[0]).m);
  P('compute.day', 'kv', 'num', 'day of the month|which date|date number', (a) => D(a[0]).d);
  P('compute.editDistance', 'str str', 'num', 'edit distance|levenshtein|how many edits|changes to turn', (a) => editDistance(S(a[0]), S(a[1])));
  P('compute.hamming', 'str str', 'num', 'hamming distance|positions that differ|how many positions differ', (a) => { const x = [...S(a[0])], y = [...S(a[1])]; return x.length === y.length && x.length <= MAX_TEXT ? x.filter((ch, i) => ch !== y[i]).length : null; });

  // memory: what the cell holds (mem)
  P('memory.lookup', 'str', 'str', 'what is|who is|define|meaning of|capital of|look up|tell me about', (a, c) => asStr(lookup(c.mem, a[0])));
  P('memory.lookupNum', 'str', 'num', 'how much is|how many are|value of|number for', (a, c) => asNum(lookup(c.mem, a[0])));
  P('memory.nearest', 'str', 'str', 'like|closest to|similar to|nearest|something like', (a, c) => asStr(nearest(c.mem, a[0])));
  P('memory.has', 'str', 'bool', 'do you know|is there|known|have you heard of', (a, c) => (isKv(c.mem.table) && typeof a[0] === 'string' ? lookup(c.mem, a[0]) !== null : null));
  P('memory.num', 'str', 'num', 'constant|the value|rate', (a, c) => asNum(memField(c.mem, 'consts', a[0])));
  P('memory.text', 'str', 'str', 'fact|note|the text for', (a, c) => asStr(memField(c.mem, 'texts', a[0])));
  P('memory.list', 'str', 'strs', 'list|the items|all of', (a, c) => { const v = memField(c.mem, 'lists', a[0]); return CHECK.strs(v) ? v.slice() : null; });
  P('memory.tpl', '', 'tpl', 'template|format|pattern|shape of the answer', (a, c) => (isTpl(c.mem.tpl) ? c.mem.tpl : null));
  P('memory.tplNamed', 'str', 'tpl', 'named template|the format for', (a, c) => { const v = memField(c.mem, 'tpls', a[0]); return isTpl(v) ? v : null; });
  P('memory.answer', '', 'str', 'the answer|what it holds|the fact', (a, c) => asStr(c.mem.answer));
  P('memory.table', '', 'kv', 'the table|everything it holds', (a, c) => (isKv(c.mem.table) ? c.mem.table : null));

  // know: retrieval from the knowledge packs (knowLoad); a pack id and its column names are literal arguments
  P('know.find', 'text str str', 'strs', 'which|named|mentioned|the one called', (a, c) => ne(knowFind(c.q, S(a[0]), S(a[1]))));
  P('know.lookup', 'str str str str', 'str', 'what is the|look up|the value of|find the', (a) => knowGet(S(a[1]), S(a[2]), S(a[0]), S(a[3])));
  P('know.reverse', 'str str str str', 'str', 'which has|whose|which one has|the one with', (a) => knowGet(S(a[1]), S(a[3]), S(a[0]), S(a[2])));
  P('know.row', 'str str str', 'kv', 'everything about|the record of|all about', (a) => knowRow(S(a[1]), S(a[2]), S(a[0])));
  P('know.has', 'str str str', 'bool', 'is it known|is there a|is it listed', (a) => { const p = KNOW.get(S(a[1])); const j = p ? knowCol(p, S(a[2])) : -1; return j < 0 ? null : knowKeys(p, j).has(knowNorm(S(a[0]))); });
  P('know.where', 'strs str str str str', 'strs', 'which of these|the ones that are|among these', (a) => knowWhere(SS(a[0]), S(a[1]), S(a[2]), S(a[3]), S(a[4])));
  P('know.num', 'str', 'num', 'as a number|numeric value|how much', (a) => parseNum(S(a[0]).trim()));

  // series: a pack's value column in the order of its key column; the keys come first, then the pack id, the key column
  // and the value column (literal arguments, as in know)
  const SER = (a, i) => seriesOf(S(a[i]), S(a[i + 1]), S(a[i + 2]));
  const span = (a) => serSpan(SER(a, 2), S(a[0]), S(a[1]));
  const pair = (a) => serPair(SER(a, 2), S(a[0]), S(a[1]));
  P('series.at', 'str str str str', 'num', 'in|at|value in|the value for', (a) => serItem(SER(a, 1), S(a[0]), 0)?.v ?? null);
  P('series.prev', 'str str str str', 'num', 'the one before|previous|the year before|prior', (a) => serItem(SER(a, 1), S(a[0]), -1)?.v ?? null);
  P('series.next', 'str str str str', 'num', 'the one after|next|the year after|following', (a) => serItem(SER(a, 1), S(a[0]), 1)?.v ?? null);
  P('series.prevKey', 'str str str str', 'str', 'the key before|which came before|the year before', (a) => serItem(SER(a, 1), S(a[0]), -1)?.k ?? null);
  P('series.nextKey', 'str str str str', 'str', 'the key after|which came next|the year after', (a) => serItem(SER(a, 1), S(a[0]), 1)?.k ?? null);
  P('series.step', 'str str str str', 'num', 'change from the one before|rise that year|fall that year|year on year', (a) => { const x = serItem(SER(a, 1), S(a[0]), 0), y = serItem(SER(a, 1), a[0], -1); return x && y ? fx(sub(x.v, y.v)) : null; });
  P('series.delta', 'str str str str str', 'num', 'change from|difference between|how much did it change|rise from', (a) => { const p = pair(a); return p ? fx(sub(p[1], p[0])) : null; });
  P('series.ratio', 'str str str str str', 'num', 'ratio|how many times|times as much', (a) => { const p = pair(a); return p ? fx(div(p[1], p[0])) : null; });
  P('series.change', 'str str str str str', 'num', 'percent change|percentage change|grew by|growth from', (a) => { const p = pair(a); return p ? fx(div(mul(sub(p[1], p[0]), 100), p[0])) : null; });
  P('series.mean', 'str str str str str', 'num', 'average from|mean between|average over|mean from', (a) => fx(meanOf(span(a)?.map((x) => x.v) ?? null)));
  P('series.sum', 'str str str str str', 'num', 'total from|sum over|altogether between', (a) => fx(sumOf(ne(span(a))?.map((x) => x.v) ?? null)));
  P('series.max', 'str str str str str', 'num', 'highest between|peak from|maximum over', (a) => sortNums(ne(span(a))?.map((x) => x.v) ?? null)?.at(-1) ?? null);
  P('series.min', 'str str str str str', 'num', 'lowest between|minimum over', (a) => sortNums(ne(span(a))?.map((x) => x.v) ?? null)?.[0] ?? null);
  P('series.window', 'str str str str str', 'nums', 'values from|from to|between', (a) => ne(span(a))?.map((x) => x.v) ?? null);
  P('series.argmaxIn', 'str str str str str', 'str', 'when was it highest between|peak year between', (a) => argExt(span(a), 1)?.k ?? null);
  P('series.argminIn', 'str str str str str', 'str', 'when was it lowest between|low year between', (a) => argExt(span(a), -1)?.k ?? null);
  P('series.higher', 'str str str str str', 'str', 'which was higher|which is larger|more in', (a) => { const p = pair(a); return p === null || cmp(p[0], p[1]) === 0 ? null : cmp(p[0], p[1]) > 0 ? serItem(SER(a, 2), a[0], 0).k : serItem(SER(a, 2), a[1], 0).k; });
  P('series.lower', 'str str str str str', 'str', 'which was lower|which is smaller|less in', (a) => { const p = pair(a); return p === null || cmp(p[0], p[1]) === 0 ? null : cmp(p[0], p[1]) < 0 ? serItem(SER(a, 2), a[0], 0).k : serItem(SER(a, 2), a[1], 0).k; });
  P('series.greater', 'str str str str str', 'bool', 'higher in|more than in|greater in', (a) => { const p = pair(a); return p ? cmp(p[0], p[1]) > 0 : null; });
  P('series.first', 'str str str', 'num', 'first value|earliest value|at the start', (a) => SER(a, 0)?.items[0]?.v ?? null);
  P('series.last', 'str str str', 'num', 'latest value|most recent|last value', (a) => SER(a, 0)?.items.at(-1)?.v ?? null);
  P('series.firstKey', 'str str str', 'str', 'first year|earliest|since when', (a) => SER(a, 0)?.items[0]?.k ?? null);
  P('series.lastKey', 'str str str', 'str', 'latest year|most recent year|last on record', (a) => SER(a, 0)?.items.at(-1)?.k ?? null);
  P('series.argmax', 'str str str', 'str', 'when was it highest|the year with the highest|peak year|record high', (a) => argExt(SER(a, 0)?.items, 1)?.k ?? null);
  P('series.argmin', 'str str str', 'str', 'when was it lowest|the year with the lowest|record low', (a) => argExt(SER(a, 0)?.items, -1)?.k ?? null);
  P('series.values', 'str str str', 'nums', 'all values|the whole series|every value', (a) => { const s = SER(a, 0); return s && s.items.length <= MAX_LIST ? ne(s.items.map((x) => x.v)) : null; });
  P('series.keys', 'str str str', 'strs', 'every year|all the years|the keys', (a) => { const s = SER(a, 0); return s && s.items.length <= MAX_LIST ? ne(s.items.map((x) => x.k)) : null; });
  P('series.countAbove', 'num str str str', 'num', 'how many years above|how many times over|count above', (a) => { const s = SER(a, 1), x = N(a[0]); return s ? s.items.filter((y) => cmp(y.v, x) > 0).length : null; });
  P('series.countBelow', 'num str str str', 'num', 'how many years below|how many times under|count below', (a) => { const s = SER(a, 1), x = N(a[0]); return s ? s.items.filter((y) => cmp(y.v, x) < 0).length : null; });

  // table: a long table, one row per entity and time; the entity and the time come first, then the pack id, the entity
  // column, the time column and the value column
  const TAB = (a, i) => tableOf(S(a[i]), S(a[i + 1]), S(a[i + 2]), S(a[i + 3]));
  P('table.get', 'str str str str str str', 'str', 'of in|for in|the value of in', (a) => tabPair(TAB(a, 2), S(a[0]), S(a[1]))?.v ?? null);
  P('table.at', 'str str str str str str', 'num', 'how much in|how many in|the number for in', (a) => tabPair(TAB(a, 2), S(a[0]), S(a[1]))?.x ?? null);
  P('table.latest', 'str str str str str', 'num', 'latest|most recent|current|now', (a) => tabNums(TAB(a, 1), S(a[0]))?.at(-1).x ?? null);
  P('table.latestKey', 'str str str str str', 'str', 'when was the latest|most recent year|last year on record for', (a) => tabNums(TAB(a, 1), S(a[0]))?.at(-1).t ?? null);
  P('table.earliest', 'str str str str str', 'num', 'earliest|first recorded|at the start', (a) => tabNums(TAB(a, 1), S(a[0]))?.[0].x ?? null);
  P('table.earliestKey', 'str str str str str', 'str', 'first year|since when|earliest year for', (a) => tabNums(TAB(a, 1), S(a[0]))?.[0].t ?? null);
  P('table.series', 'str str str str str', 'nums', 'over the years|every year of|the history of|all values of', (a) => { const l = tabNums(TAB(a, 1), S(a[0])); return l && l.length <= MAX_LIST ? l.map((x) => x.x) : null; });
  P('table.top', 'str str str str str', 'str', 'which had the most|the highest in|largest in|top in', (a) => argExt(tabAt(TAB(a, 1), S(a[0])), 1)?.k ?? null);
  P('table.bottom', 'str str str str str', 'str', 'which had the least|the lowest in|smallest in|bottom in', (a) => argExt(tabAt(TAB(a, 1), S(a[0])), -1)?.k ?? null);
  P('table.across', 'str str str str str', 'nums', 'all values in|every one in|across in', (a) => { const l = tabAt(TAB(a, 1), S(a[0])); return l && l.length <= MAX_LIST ? l.map((x) => x.v) : null; });
  P('table.rank', 'str str str str str str', 'num', 'rank|ranked|place in|position in', (a) => { const t = TAB(a, 2), x = tabPair(t, S(a[0]), S(a[1]))?.x ?? null, l = tabAt(t, a[1]); return x === null || !l ? null : 1 + l.filter((y) => cmp(y.v, x) > 0).length; });
  P('table.delta', 'str str str str str str str', 'num', 'change from to|difference between and for|how much did it grow', (a) => { const t = TAB(a, 3), x = tabPair(t, S(a[0]), S(a[1]))?.x ?? null, y = tabPair(t, a[0], S(a[2]))?.x ?? null; return x === null || y === null ? null : fx(sub(y, x)); });

  // matrix: shape, parts, arithmetic, determinant and inverse of small square ones
  P('matrix.rows', 'mat', 'num', 'how many rows|number of rows|rows', (a) => M(a[0]).length);
  P('matrix.cols', 'mat', 'num', 'how many columns|number of columns|columns', (a) => M(a[0])[0].length);
  P('matrix.shape', 'mat', 'str', 'shape|dimensions|size of the matrix|order of the matrix', (a) => M(a[0]).length + 'x' + a[0][0].length);
  P('matrix.row', 'mat num', 'nums', 'row|the row|nth row', (a) => pick(M(a[0]), a[1]));
  P('matrix.col', 'mat num', 'nums', 'column|the column|nth column', (a) => pick(matT(a[0]), a[1]));
  P('matrix.at', 'mat num num', 'num', 'entry|element at|row column|entry at', (a) => { const r = pick(M(a[0]), a[1]); return r ? pick(r, a[2]) : null; });
  P('matrix.transpose', 'mat', 'mat', 'transpose|transposed|flip rows and columns', (a) => matT(a[0]));
  P('matrix.add', 'mat mat', 'mat', 'add|add the matrices|sum of the matrices|plus|matrix sum', (a) => matZip(a[0], a[1], add));
  P('matrix.sub', 'mat mat', 'mat', 'subtract|subtract the matrices|difference of the matrices|minus', (a) => matZip(a[0], a[1], sub));
  P('matrix.mul', 'mat mat', 'mat', 'multiply|multiply the matrices|matrix product|product|times', (a) => matMul(a[0], a[1]));
  P('matrix.scale', 'mat num', 'mat', 'scale|multiply the matrix by|scalar multiple|times', (a) => { const k = N(a[1]); return M(a[0]).map((r) => r.map((x) => mul(x, k))); });
  P('matrix.det', 'mat', 'num', 'determinant|det', (a) => detOf(M(a[0])));
  P('matrix.inverse', 'mat', 'mat', 'inverse|invert|inverse matrix', (a) => invOf(M(a[0])));
  P('matrix.trace', 'mat', 'num', 'trace|sum of the diagonal', (a) => (isSquare(a[0]) || (isMat(a[0]) && a[0].length === a[0][0].length) ? sumOf(a[0].map((r, i) => r[i])) : null));
  P('matrix.identity', 'num', 'mat', 'identity matrix|identity|unit matrix', (a) => matId(N(a[0])));
  P('matrix.flatten', 'mat', 'nums', 'flatten|all entries|every entry|entries', (a) => M(a[0]).flat());
  P('matrix.power', 'mat num', 'mat', 'to the power|matrix power|squared|cubed', (a) => matPow(M(a[0]), N(a[1])));
  P('matrix.reshape', 'nums num', 'mat', 'arrange in rows|reshape|in rows|into a grid', (a) => { const xs = NS(a[0]), k = int(a[1]), c = k ? xs.length / k : 0; return k !== null && k >= 1 && k <= MAT_MAX && isInt(c) && c >= 1 && c <= MAT_MAX ? Array.from({ length: k }, (_, i) => xs.slice(i * c, i * c + c)) : null; });

  // route: choose between values (lazy ones see a null instead of failing on it)
  P('route.if', 'bool str str', 'str', 'if|whether|otherwise|depending on', ifThen, LAZY);
  P('route.ifNum', 'bool num num', 'num', 'if|whether|otherwise', ifThen, LAZY);
  P('route.ifStrs', 'bool strs strs', 'strs', 'if|whether|otherwise', ifThen, LAZY);
  P('route.first', 'str str', 'str', 'or|else|otherwise|fallback|failing that', (a) => a[0] ?? a[1], LAZY);
  P('route.firstNum', 'num num', 'num', 'or|else|otherwise|fallback', (a) => a[0] ?? a[1], LAZY);
  P('route.firstStrs', 'strs strs', 'strs', 'or|else|otherwise|fallback', (a) => a[0] ?? a[1], LAZY);
  P('route.when', 'bool str', 'str', 'only if|only when|provided that', (a) => (a[0] === true ? a[1] : null));
  P('route.unless', 'bool str', 'str', 'unless|except when|if not', (a) => (a[0] === false ? a[1] : null));
  P('route.whenNum', 'bool num', 'num', 'only if|only when|provided that', (a) => (a[0] === true ? a[1] : null));
  P('route.case', 'str kv', 'str', 'case|which one|depending on|according to', (a) => asStr(caseOf(a[1], a[0])));
  P('route.caseNum', 'str kv', 'num', 'case|which one|how much for', (a) => asNum(caseOf(a[1], a[0])));

  // iterate: sequences in time and in order (temporal integration, plans)
  P('iterate.range', 'num', 'nums', 'from 1 to|1 to n|count to|up to|each day|days|steps', (a) => { const n = int(a[0]); return n !== null && n >= 1 ? rangeAB(1, n) : null; });
  P('iterate.rangeFrom', 'num num', 'nums', 'from to|through|between|from', (a) => rangeAB(a[0], a[1]));
  P('iterate.steps', 'num num num', 'nums', 'step by|skip count|arithmetic sequence|counting by', (a) => { const k = int(a[2]); if (k === null || k < 1 || k > MAX_LIST) return null; const out = []; let x = N(a[0]); for (let i = 0; i < k; i++) { out.push(x); x = add(x, a[1]); } return out; });
  P('iterate.multiples', 'num num', 'nums', 'multiples|times table|first multiples|multiplication table', (a) => { const k = int(a[1]); return k !== null && k >= 1 ? rangeAB(1, k)?.map((i) => mul(a[0], i)) ?? null : null; });
  P('iterate.squares', 'num', 'nums', 'squares|square numbers|first squares|perfect squares', (a) => { const k = int(a[0]); return k !== null && k >= 1 ? rangeAB(1, k)?.map((i) => mul(i, i)) ?? null : null; });
  P('iterate.powers', 'num num', 'nums', 'powers of|first powers|exponents of', (a) => { const k = int(a[1]); return k !== null && k >= 1 && k <= 2000 ? Array.from({ length: k }, (x, i) => pow(a[0], i + 1)) : null; });
  P('iterate.fibs', 'num', 'nums', 'fibonacci sequence|first fibonacci numbers|fibonacci series', (a) => { const k = int(a[0]); if (k === null || k < 1 || k > 2000) return null; const out = []; let x = 0n, y = 1n; for (let i = 0; i < k; i++) { out.push(nz(x)); [x, y] = [y, x + y]; } return out; });
  P('iterate.countdown', 'num', 'nums', 'count down|countdown|backwards from', (a) => { const n = int(a[0]); return n !== null && n >= 1 ? rangeAB(n, 1) : null; });
  P('iterate.cumsum', 'nums', 'nums', 'running total|cumulative sum|running sum|total so far', (a) => { let s = 0; return NS(a[0]).map((x) => (s = add(s, x))); });
  P('iterate.diffs', 'nums', 'nums', 'differences|changes|step between|gaps', (a) => NS(a[0]).slice(1).map((x, i) => sub(x, a[0][i])));
  P('iterate.growth', 'num num num', 'nums', 'grows by percent|each year|per period|growth over time', (a) => { const k = int(a[2]); if (k === null || k < 1 || k > MAX_LIST) return null; const out = []; let x = F(N(a[0])); for (let i = 0; i < k; i++) { x *= 1 + F(N(a[1])) / 100; out.push(fin(x)); } return out; });
  P('iterate.collatz', 'num', 'nums', 'collatz|3n+1|hailstone sequence', (a) => { if (!isInt(a[0]) || F(a[0]) < 1 || F(a[0]) > 1e12) return null; let n = Number(a[0]); const out = [n]; while (n !== 1 && out.length < MAX_LIST) { n = n % 2 ? 3 * n + 1 : n / 2; if (!Number.isSafeInteger(n)) return null; out.push(n); } return n === 1 ? out : null; });
  P('iterate.digits', 'num', 'nums', 'digits|each digit|the digits', (a) => { const s = digitsOf(a[0]); return s && s.length <= MAX_LIST ? [...s].map(Number) : null; });
  P('iterate.repeat', 'str num', 'strs', 'repeat|times|over and over', (a) => { const k = int(a[1]); return k !== null && k >= 1 && k <= MAX_LIST ? Array(k).fill(S(a[0])) : null; });
  P('iterate.mapTemplate', 'tpl nums', 'strs', 'for each|every day|day by day|plan|schedule|one per', (a) => mapTpl(a[0], NS(a[1])));
  P('iterate.mapTemplateStrs', 'tpl strs', 'strs', 'for each|each item|one per item|for every', (a) => mapTpl(a[0], SS(a[1])));

  // render: the apex, the text a person reads
  P('render.number', 'num', 'str', 'the answer|equals|is|number', (a) => fmtNum(N(a[0])));
  P('render.plain', 'num', 'str', 'exact number|all its digits|in full', (a) => plainNum(N(a[0])));
  P('render.decimals', 'num num', 'str', 'decimal places|to places|rounded to|to the nearest', (a) => fmtFixed(N(a[0]), a[1]));
  P('render.percent', 'num', 'str', 'percent|percentage|%', (a) => fmtNum(N(a[0])) + '%');
  P('render.money', 'num', 'str', 'dollars|cost|price|money|$', (a) => { const s = fmtFixed(absN(N(a[0])), 2); return s === null ? null : (F(a[0]) < 0 ? '-$' : '$') + s; });
  P('render.ordinal', 'num', 'str', 'ordinal|th|place|position', (a) => ordinal(a[0]));
  P('render.unit', 'num str', 'str', 'with units|in units|measured in', (a) => (S(a[1]).trim() ? fmtNum(N(a[0])) + ' ' + a[1].trim() : null));
  P('render.pair', 'str num', 'str', 'label and value|name and number', (a) => (S(a[0]).trim() ? a[0].trim() + ': ' + fmtNum(N(a[1])) : null));
  P('render.list', 'strs', 'str', 'list|comma separated|separated by commas', (a) => SS(a[0]).join(', '));
  P('render.and', 'strs', 'str', 'and|in a sentence|listed', (a) => { const l = SS(a[0]); return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l.at(-1); });
  P('render.listNums', 'nums', 'str', 'list of numbers|the numbers|sequence', (a) => NS(a[0]).map(fmtNum).join(', '));
  P('render.lines', 'strs', 'str', 'lines|one per line|plan|each on its own line', (a) => SS(a[0]).join('\n'));
  P('render.numbered', 'strs', 'str', 'numbered list|steps|ordered list', (a) => SS(a[0]).map((s, i) => i + 1 + '. ' + s).join('\n'));
  P('render.bullets', 'strs', 'str', 'bullet list|bullets|bullet points', (a) => SS(a[0]).map((s) => '- ' + s).join('\n'));
  P('render.yesNo', 'bool str str', 'str', 'yes or no|is it|true or false|whether', (a) => (B(a[0]) ? S(a[1]) : S(a[2])));
  P('render.bool', 'bool', 'str', 'yes|no|true|false', (a) => (B(a[0]) ? 'Yes' : 'No'));
  P('render.template', 'tpl str', 'str', 'sentence|answer in a sentence|fill in|in the form', (a) => fillTpl(a[0], a.slice(1)), { rest: 'str' });
  P('render.templateNum', 'tpl num', 'str', 'sentence with a number|fill in the number', (a) => fillTpl(a[0], a.slice(1)), { rest: 'num' });
  P('render.sentence', 'str', 'str', 'sentence|full sentence|as a sentence', (a) => sentence(S(a[0])));
  P('render.json', 'kv', 'str', 'json|as an object|structured data', (a) => jsonText(KV(a[0])));
  P('render.kvLines', 'kv', 'str', 'table|key value lines|fields', (a) => Object.entries(KV(a[0])).map(([k, v]) => k + ': ' + (show(v) ?? jsonText(v))).join('\n'));
  P('render.code', 'str', 'str', 'code|inline code|monospace|as code', (a) => (S(a[0]).includes('`') ? '`` ' + a[0] + ' ``' : '`' + a[0] + '`'));
  P('render.date', 'kv', 'str', 'date|written date|the date', (a) => dateText(a[0]));
  P('render.str', 'str', 'str', 'say|the text|as is|exactly', (a) => S(a[0]));
  P('render.matrix', 'mat', 'str', 'matrix|as a matrix|in brackets', (a) => matText(a[0]));
  P('render.matrixRows', 'mat', 'str', 'rows|one row per line|as a grid', (a) => M(a[0]).map((r) => r.map(matNum).join(' ')).join('\n'));
  return Object.freeze(out);
}

// ---- evaluation: nodes, types, shape
function isLit(node) { return isKv(node) && Object.hasOwn(node, 'lit'); }
/** The argument types a node of this primitive carries (its in list without the implicit "text"), or null. */
function argTypes(name) {
  if (typeof name !== 'string') return null;
  if (Object.hasOwn(ARGS, name)) return ARGS[name].slice();
  const m = MACROS.get(name);
  return m ? m.in.slice() : null;
}
/**
 * Evaluate a node on a prompt and a mem: a value of the node's type, or null (a miss, never a guess). env holds the
 * argument values of the macro whose body is being evaluated: a { param: j } leaf is the j-th of them.
 */
function evalNode(node, q, mem, depth = 0, env = null) {
  try {
    if (depth > MAX_DEPTH) return null;
    if (isLit(node)) return clean(node.lit);
    if (env !== null && isParam(node)) return node.param < env.length ? env[node.param] : null;
    if (!Array.isArray(node) || typeof node[0] !== 'string') return null;
    if (!Object.hasOwn(PRIMS, node[0])) {
      const m = MACROS.get(node[0]);
      if (!m || node.length - 1 !== m.in.length) return null;
      const vals = [];
      for (let i = 1; i < node.length; i++) { const v = evalNode(node[i], q, mem, depth + 1, env); if (v === null) return null; vals.push(v); }
      return evalNode(m.body, q, mem, depth + 1, vals);
    }
    const p = PRIMS[node[0]], ts = ARGS[node[0]], n = node.length - 1;
    if (n < ts.length || (n > ts.length && !p.rest)) return null;
    const args = [];
    for (let i = 1; i <= n; i++) { const v = evalNode(node[i], q, mem, depth + 1, env); if (v === null && !p.lazy) return null; args.push(v); }
    return p.fn(args, { q: typeof q === 'string' ? q : '', mem: isKv(mem) ? mem : null });
  } catch { return null; }
}
/** Whether a node is well typed and yields the wanted type (any type when want is undefined). */
function wellTyped(node, want, depth = 0) {
  if (depth > MAX_DEPTH) return false;
  if (isLit(node)) return typeof want === 'string' && want !== 'text' && Object.hasOwn(CHECK, want) && CHECK[want](clean(node.lit));
  if (!Array.isArray(node) || typeof node[0] !== 'string') return false;
  if (!Object.hasOwn(PRIMS, node[0])) {
    const m = MACROS.get(node[0]);
    if (!m || (want !== undefined && m.out !== want) || node.length - 1 !== m.in.length) return false;
    for (let i = 1; i < node.length; i++) if (!wellTyped(node[i], m.in[i - 1], depth + 1)) return false;
    return true;
  }
  const p = PRIMS[node[0]], ts = ARGS[node[0]], n = node.length - 1;
  if ((want !== undefined && p.out !== want) || n < ts.length || (n > ts.length && !p.rest)) return false;
  for (let i = 1; i <= n; i++) if (!wellTyped(node[i], i <= ts.length ? ts[i - 1] : p.rest, depth + 1)) return false;
  return true;
}
/** A literal is 0; a primitive node is 1 + the tallest of its arguments. */
function heightOf(node, depth = 0) {
  if (!Array.isArray(node) || depth > MAX_DEPTH) return 0;
  let h = 0;
  for (let i = 1; i < node.length; i++) h = Math.max(h, heightOf(node[i], depth + 1));
  return 1 + h;
}
/** Every primitive node and every literal counts 1. */
function sizeOf(node, depth = 0) {
  if (!Array.isArray(node) || depth > MAX_DEPTH) return node === undefined ? 0 : 1;
  let s = 1;
  for (let i = 1; i < node.length; i++) s += sizeOf(node[i], depth + 1);
  return s;
}
function leavesOk(node, depth = 0) {
  if (isLit(node)) return true;
  if (!Array.isArray(node) || depth > MAX_DEPTH) return false;
  if (node.length === 1) return ['sense', 'memory'].includes(PRIMS[node[0]]?.family) || MACROS.has(node[0]); // a macro's own leaves were checked when it loaded
  return node.slice(1).every((x) => leavesOk(x, depth + 1));
}
/** The family of a primitive, or of a macro's apex primitive; null for any other name. */
function familyOfName(name) { return typeof name !== 'string' ? null : Object.hasOwn(PRIMS, name) ? PRIMS[name].family : MACROS.has(name) ? MACROS.get(name).family : null; }

// ---- macros (contract c6): composites of the primitives that grow/evolve.mjs mined from kept cells and a measured
// trial kept (neo/MACROS.json), loaded by macroLoad. A macro node ["macro.<slug>", a1, .., ak] is the macro's body with
// its { param: j } leaves bound to the VALUES of a1 .. ak: typed by the macro's in and out like a primitive, total like
// every node (a null argument is a null, a throw is a null, the depth bar holds inside the body too). A body names
// primitives only, never a macro, so no macro reaches itself; a compiled module carries the macros its cells name.
const MACROS = new Map();
const MACRO_NAME = /^macro\.[a-z0-9][a-z0-9-]{0,79}$/;
/** The most macros loaded, the largest body (nodes) and the most parameters a macro takes. */
const MACRO_MAX = 512;
const MACRO_MAX_SIZE = 48;
const MACRO_MAX_PARAMS = 8;
function isParam(node) { return isKv(node) && Number.isInteger(node.param) && node.param >= 0 && Object.keys(node).length === 1; }
/**
 * A macro checked: { name, body, in, out, family, params, size } frozen, or null. The body is a node of primitives whose
 * leaves are literals of their place's type, sense or memory primitives or { param: j } (j below params, each used,
 * each place of one type); the place types are its in (a given in must equal them), its apex primitive's out its out
 * (a given out must equal it).
 */
function macroOf(m) {
  if (!isKv(m) || typeof m.name !== 'string' || !MACRO_NAME.test(m.name) || Object.hasOwn(PRIMS, m.name)) return null;
  const k = m.params;
  if (!Number.isInteger(k) || k < 0 || k > MACRO_MAX_PARAMS || !Array.isArray(m.body) || !Object.hasOwn(PRIMS, m.body[0])) return null;
  const types = new Array(k).fill(undefined);
  let size = 0;
  const walk = (node, want, depth) => {
    if (++size > MACRO_MAX_SIZE || depth > MAX_DEPTH) return false;
    if (isParam(node)) {
      if (node.param >= k || typeof want !== 'string' || want === 'text') return false;
      if (types[node.param] !== undefined && types[node.param] !== want) return false;
      types[node.param] = want;
      return true;
    }
    if (isLit(node)) return typeof want === 'string' && want !== 'text' && Object.hasOwn(CHECK, want) && CHECK[want](clean(node.lit));
    if (!Array.isArray(node) || typeof node[0] !== 'string' || !Object.hasOwn(PRIMS, node[0])) return false;
    const p = PRIMS[node[0]], ts = ARGS[node[0]], n = node.length - 1;
    if ((want !== undefined && p.out !== want) || n < ts.length || (n > ts.length && !p.rest)) return false;
    if (n === 0 && !['sense', 'memory'].includes(p.family)) return false;
    for (let i = 1; i <= n; i++) if (!walk(node[i], i <= ts.length ? ts[i - 1] : p.rest, depth + 1)) return false;
    return true;
  };
  if (!walk(m.body, undefined, 0) || types.some((t) => t === undefined)) return null;
  if (m.in !== undefined && m.in !== null && !(Array.isArray(m.in) && m.in.length === k && m.in.every((t, j) => t === types[j]))) return null;
  const out = PRIMS[m.body[0]].out;
  if (m.out !== undefined && m.out !== null && m.out !== out) return null;
  const body = JSON.parse(JSON.stringify(m.body));
  return Object.freeze({ name: m.name, body, in: Object.freeze(types), out, family: PRIMS[m.body[0]].family, params: k, size });
}
/** Load macros: the registry becomes exactly the valid macros given (the first of a name wins, MACRO_MAX at most); their names. */
function macroLoad(list) {
  MACROS.clear();
  for (const m of Array.isArray(list) ? list : []) {
    if (MACROS.size >= MACRO_MAX) break;
    let e = null;
    try { e = macroOf(m); } catch { e = null; }
    if (e && !MACROS.has(e.name)) MACROS.set(e.name, e);
  }
  return [...MACROS.keys()];
}
/** The loaded macro of a name ({ name, body, in, out, family, params, size }), or null. */
function macroInfo(name) { return typeof name === 'string' && MACROS.has(name) ? MACROS.get(name) : null; }
/** A node with every loaded macro node replaced by its body, the arguments in place of the parameters (primitives only). */
function expandMacros(node, depth = 0, env = null) {
  if (depth > MAX_DEPTH) return node;
  if (env !== null && isParam(node)) return node.param < env.length ? env[node.param] : node;
  if (!Array.isArray(node) || typeof node[0] !== 'string') return node;
  const args = node.slice(1).map((c) => expandMacros(c, depth + 1, env));
  const m = Object.hasOwn(PRIMS, node[0]) ? null : MACROS.get(node[0]);
  return m && args.length === m.in.length ? expandMacros(m.body, depth + 1, args) : [node[0], ...args];
}

// ---- guards (the SENSE face of a cell)
function featuresOf(q) {
  const s = typeof q === 'string' ? q.slice(0, MAX_TEXT) : '', l1 = norm(s, 1);
  return { l0: norm(s, 0), pad: ' ' + l1 + ' ', words: splitW(l1), nums: numbersIn(s).length, colon: s.includes(':'), quoted: quotedIn(s).length > 0 };
}
/** Whether a guard feature is well formed (a known kind with an argument of its kind). */
function featureOk(ft, depth = 0) {
  if (!Array.isArray(ft) || depth > MAX_DEPTH) return false;
  const [k, a] = ft;
  if (k === 'has' || k === 'starts' || k === 'ends') return ft.length === 2 && typeof a === 'string' && a.trim() !== '';
  if (k === 'hasAny') return ft.length === 2 && Array.isArray(a) && a.length > 0 && a.every((w) => typeof w === 'string' && w.trim() !== '');
  if (['nums>=', 'nums==', 'words<=', 'words>='].includes(k)) return ft.length === 2 && Number.isInteger(a) && a >= 0;
  if (k === 'colon' || k === 'quoted') return ft.length === 1;
  if (k === 'not') return ft.length === 2 && featureOk(a, depth + 1);
  return false;
}
function featHolds(ft, f, depth = 0) {
  if (!featureOk(ft, depth)) return null;
  const [k, a] = ft, n = Number.isInteger(a) && a >= 0;
  switch (k) {
    case 'has': { const p = typeof a === 'string' ? norm(a, 1) : ''; return p ? f.pad.includes(' ' + p + ' ') : null; }
    case 'hasAny': return Array.isArray(a) ? a.some((w) => featHolds(['has', w], f) === true) : null;
    case 'starts': return typeof a === 'string' && a.trim() ? f.l0.startsWith(a.trim().toLowerCase()) : null;
    case 'ends': return typeof a === 'string' && a.trim() ? f.l0.endsWith(a.trim().toLowerCase()) : null;
    case 'nums>=': return n ? f.nums >= a : null;
    case 'nums==': return n ? f.nums === a : null;
    case 'words<=': return n ? f.words.length <= a : null;
    case 'words>=': return n ? f.words.length >= a : null;
    case 'colon': return f.colon;
    case 'quoted': return f.quoted;
    case 'not': { const r = featHolds(a, f, depth + 1); return r === null ? null : !r; }
    default: return null;
  }
}
function guardHolds(guard, f) { if (!Array.isArray(guard)) return false; for (const ft of guard) if (featHolds(ft, f) !== true) return false; return true; }
/** The guard features of a prompt, computed once and handed to guardWith for every guard tried on it. */
function promptFeatures(q) { return featuresOf(q); }
/** guardOk on the features of a prompt (promptFeatures): whether every feature of the guard holds. */
function guardWith(guard, f) { try { return isKv(f) && guardHolds(guard, f); } catch { return false; } }
/** Whether every feature of a guard holds on a prompt (an empty guard holds; a non-list or a non-string prompt does not). */
function guardOk(guard, q) { try { return typeof q === 'string' && guardHolds(guard, featuresOf(q)); } catch { return false; } }

// ---- cells
function runCellF(cell, q, f) {
  try {
    if (!isKv(cell) || !guardHolds(cell.guard, f)) return null;
    const v = evalNode(cell.pyramid, q, cell.mem);
    return typeof v === 'string' && v.trim() ? v : null;
  } catch { return null; }
}
/** Run one cell on a prompt: a non-empty string, or null (guard false, a null in the pyramid, an empty text). */
function runCell(cell, q) { return typeof q === 'string' && q.trim() ? runCellF(cell, q, featuresOf(q)) : null; }
/** The cell id: "n-" and the first 8 hex of the sha256 of canon({ guard, pyramid, mem }). */
function cellId(guard, pyramid, mem) { return 'n-' + sha256Hex(canon({ guard: guard ?? [], pyramid: pyramid ?? null, mem: mem ?? null })).slice(0, 8); }
/** Build a cell of the NEO shape from its parts; id, height and size are computed. */
function makeCell(spec) {
  const s = isKv(spec) ? spec : {};
  const guard = Array.isArray(s.guard) ? s.guard : [], pyramid = s.pyramid ?? null, mem = isKv(s.mem) ? s.mem : null;
  return {
    id: cellId(guard, pyramid, mem), task: typeof s.task === 'string' ? s.task : '', gen: Number.isInteger(s.gen) ? s.gen : 0,
    parents: Array.isArray(s.parents) ? s.parents.filter((p) => typeof p === 'string') : [], guard, pyramid, mem,
    height: heightOf(pyramid), size: sizeOf(pyramid), fit: isKv(s.fit) ? s.fit : { ok: 0, fired: 0, rows: 0 },
  };
}
/** Check a cell against the NEO shape: { ok, errors }. */
function checkCell(cell) {
  if (!isKv(cell)) return { ok: false, errors: ['the cell is not an object'] };
  const errors = [], c = cell;
  if (!/^n-[0-9a-f]{8}$/.test(String(c.id))) errors.push('id is not n- and 8 hex');
  else if (c.id !== cellId(c.guard, c.pyramid, c.mem)) errors.push('id is not the hash of guard, pyramid and mem');
  if (typeof c.task !== 'string' || !c.task) errors.push('task is not a word');
  if (!Number.isInteger(c.gen) || c.gen < 0) errors.push('gen is not an integer from 0');
  if (!Array.isArray(c.parents) || !c.parents.every((p) => typeof p === 'string')) errors.push('parents is not a list of ids');
  if (!Array.isArray(c.guard) || !c.guard.every((ft) => featureOk(ft))) errors.push('guard is not a list of known features');
  if (c.mem !== null && !isKv(c.mem)) errors.push('mem is not an object or null');
  if (!Array.isArray(c.pyramid) || !wellTyped(c.pyramid, 'str')) errors.push('pyramid is not a well typed node to str');
  else if (familyOfName(c.pyramid[0]) !== 'render') errors.push('the apex is not a render primitive');
  else if (!leavesOk(c.pyramid)) errors.push('a leaf is not a sense or memory primitive or a literal');
  if (c.height !== heightOf(c.pyramid)) errors.push('height is not the pyramid height');
  if (c.size !== sizeOf(c.pyramid)) errors.push('size is not the pyramid size');
  if (!isKv(c.fit)) errors.push('fit is not an object');
  return { ok: errors.length === 0, errors };
}

// ---- the colony: thousands of cells behind an inverted index
function indexWords(guard) {
  const out = new Set();
  for (const ft of Array.isArray(guard) ? guard : []) {
    if (!Array.isArray(ft)) continue;
    const phrases = ft[0] === 'has' ? [ft[1]] : ft[0] === 'hasAny' && Array.isArray(ft[1]) ? ft[1] : [];
    for (const p of phrases) if (typeof p === 'string') for (const w of splitW(norm(p, 1))) out.add(w);
  }
  return out;
}
/** A colony over cells in their given order: { can, answer, explain, size, touched, stats }. */
function makeColony(cells) {
  const list = Array.isArray(cells) ? cells.filter(isKv) : [], index = new Map(), always = [];
  list.forEach((cell, i) => {
    const ws = indexWords(cell.guard);
    if (!ws.size) { always.push(i); return; }
    for (const w of ws) { const at = index.get(w); if (at) at.push(i); else index.set(w, [i]); }
  });
  const reach = (f) => {
    const s = new Set(always);
    for (const w of new Set(f.words)) for (const i of index.get(w) || []) s.add(i);
    return [...s].sort((x, y) => x - y);
  };
  const colony = {
    size: list.length,
    touched: 0,
    stats: Object.freeze({ indexed: list.length - always.length, always: always.length, words: index.size }),
    explain(q) {
      if (typeof q !== 'string' || !q.trim()) return null;
      const f = featuresOf(q);
      for (const i of reach(f)) {
        colony.touched++;
        const r = runCellF(list[i], q, f);
        if (r !== null) return { id: typeof list[i].id === 'string' ? list[i].id : null, index: i, answer: r };
      }
      return null;
    },
    answer(q) { const e = colony.explain(q); return e ? e.answer : null; },
    can(q) { return colony.answer(q) !== null; },
  };
  return colony;
}
/** The manifests without fn, in registration order: [{ name, family, in, out, words, lazy?, rest? }]. */
function listPrims() {
  return Object.entries(PRIMS).map(([name, p]) => ({ name, family: p.family, in: [...p.in], out: p.out, words: [...p.words], ...(p.lazy ? { lazy: true } : {}), ...(p.rest ? { rest: p.rest } : {}) }));
}
const PRIMS = buildPrims();
const ARGS = Object.freeze(Object.fromEntries(Object.entries(PRIMS).map(([k, p]) => [k, Object.freeze(p.in.filter((t) => t !== 'text'))])));
// </KERNEL>
// the facts the cells read (grow/know.mjs packs, only the columns the cells name)
knowLoad([{"id":"fr-tidytuesday-internal-calls-10b0d2","columns":["n total"],"n":22564,"cols":[{"d":"37|170|1|22|24|12|17|9|30|11|112|36|152|5|6|50|3|111|4|2|87|8|19|54|10|51|7|13|27|57|93|131|23|58|14|667|29|18|120|437|89|62|158|26|31|74|42|114|159|44|59|48|45|25|28|183|281|55|95|79|128|76|366|67|41|35|66|43|33|16|15|206|307|21|313|32|86|257|64|134|103|40|85|53|39|71|90|38|104|309|65|47|20|81|61|130|127|60|489|92|725|109|346|98|91|173|107|189|82|52|169|478|174|218|256|146|80|56|377|850|175|77|194|549|34|88|192|105|162|168|210|322|46|142|198|379|132|99|106|614|108|147|138|101|398|167|701|407|211|94|97|102|72|49|163|635|172|150|100|68|113|83|126|70|155|262|63|121|148|332|391|160|69|181|180|166|141|153|202|143|149|511|145|214|232|116|179|123|585|136|254|269|78|258|285|75|96|144|187|297|197|286|161|117|200|119|133|151|268|259|501|473|283|349|378|238|118|296|500|73|110|129|357|177|273|115|233|184|301|224|564|295|193|205|324|395|376|316|216|140|164|251|248|318|364|156|212|204|199|405|135|458|231|223|226|139|195|154|190|185|270|84|137|182|459|171|272|191|494|252|124|157|328|125|275|415|165|314|417|404|196|178|351|411|234|340|267|599|323|504|944|305|242|906|527|456|225|219|215|485|325|203|392|255|222|804|315|440|606|497|221|464|339|953|337|282|396|620|188|247|498|176|460|265|383|201|122|941|288|240|413|689|319|227|466|380|444|312|507|298|208|431|418|228|541|439|213|186|293|447|207|271|673|220|230|355|534|279|487|217|280|449|374|359|387|468|287|264|612|450|277|389|679|294|263|241|402|348|556|741|372|483|237|335|329|243|573|430|386|209|520|649|496|244|250|373|745|445|289|653|306|773|360|253|548|518|311|634|514|451|353|276|290|626|427|299|624|433|528|434|574|229|510|650|476|261|356|336|770|479|525|463|481|480|367|338|403|903|327|883|746|465|246|345|245|537|428|423|284|712|911|236|358|308|870|611|302|834|385|436|363|361|260|869|442|542|320|592|331|371|390|669|441|421|492|561|235|616|274|643|409|1034|350|521|414|381|416|808|330|397|368|600|310|406|266|570|278|486|393|249|639|382|506|532|666|827|582|543|300|651|343|321|873|291|342|304|429|333|432|375|554|502|515|448|412|354|303|587|563|760|732|239|292|317|326|334|341|347|352|362|365|369|370|384|388|394|400|401|410|420|424|435|438|443|446|452|454|462|467|472|474|477|484|488|490|503|505|508|509|513|517|519|523|526|529|533|536|539|544|546|547|551|555|560|562|566|567|568|569|571|572|575|576|577|578|580|581|583|586|588|589|591|593|595|597|598|605|607|609|619|623|625|627|628|629|637|638|645|648|654|655|659|660|661|664|665|668|676|686|687|691|694|696|697|698|699|700|704|706|708|709|710|713|717|718|720|721|723|724|726|728|735|742|744|748|749|751|756|758|765|766|767|771|774|775|776|778|788|790|792|793|795|796|797|798|802|803|807|812|815|819|824|826|831|840|842|843|844|847|849|854|858|863|865|877|882|884|895|896|897|908|910|912|915|921|923|924|933|935|940|942|947|948|952|957|960|963|969|972|974|982|984|987|991|992|995|1000|1004|1005|1013|1016|1026|1028|1036|1045|1053|1062|1074|1077|1078|1084|1086|1087|1092|1094|1098|1104|1105|1108|1127|1130|1159|1160|1165|1172|1187|1196|1203|1213|1221|1222|1224|1231|1245|1247|1252|1272|1276|1286|1306|1315|1343|1344|1345|1349|1379|1381|1386|1411|1418|1444|1445|1456|1458|1483|1488|1507|1519|1530|1551|1556|1564|1565|1578|1588|1596|1605|1607|1625|1631|1664|1669|1690|1695|1698|1701|1726|1741|1768|1783|1828|1869|1873|1882|1914|1942|2024|2092|2105|2143|2154|2166|2220|2241|2243|2282|2321|2378|2507|2551|2607|2748|2784|2812|2860|2885|3000|3015|3252|3609|3848|3887|3892|4463|5379|5713|5769","r":"0*1,1*1,2*1,3*1,4*1,5*1,6*1,7*1,8*1,9*1,a*1,b*1,c*1,d*1,e*1,f*1,g*1,h*1,i*1,j*1,k*1,l*1,m*1,n*1,o*1,p*1,q*1,r*1,s*1,t*1,u*1,v*1,w*1,x*1,y*1,z*1,10*1,11*1,12*1,13*1,14*1,15*1,16*1,17*1,18*1,19*1,1a*1,1b*1,1c*1,1d*1,1e*1,1f*1,1g*1,1h*1,1i*1,1j*1,1k*1,1l*1,1m*1,1n*1,1o*1,1p*1,1q*1,1r*1,1s*1,1t*1,1u*1,1v*1,1w*1,1x*1,1y*1,1z*1,20*1,21*1,22*1,23*1,24*1,25*1,26*1,27*1,28*1,29*1,2a*1,2b*1,2c*1,2d*1,2e*1,2f*1,2g*1,2h*1,2i*1,2j*1,2k*1,2l*1,2m*1,2n*1,2o*1,2p*1,2q*1,2r*1,2s*1,2t*1,2u*1,2v*1,2w*1,2x*1,2y*1,2z*1,30*1,31*1,32*1,33*1,34*1,35*1,36*1,37*1,38*1,39*1,3a*1,3b*1,3c*1,3d*1,3e*1,3f*1,3g*1,3h*1,3i*1,3j*1,3k*1,3l*1,3m*1,3n*1,3o*1,3p*1,3q*1,3r*1,3s*1,3t*1,3u*1,3v*1,3w*1,3x*1,3y*1,3z*1,40*1,41*1,42*1,43*1,44*1,45*1,46*1,47*1,48*1,49*1,4a*1,4b*1,4c*1,4d*1,4e*1,4f*1,4g*1,4h*1,4i*1,4j*1,4k*1,4l*1,4m*1,4n*1,4o*1,4p*1,4q*1,4r*1,4s*1,4t*1,4u*1,4v*1,4w*1,4x*1,4y*1,4z*1,50*1,51*1,52*1,53*1,54*1,55*1,56*1,57*1,58*1,59*1,5a*1,5b*1,5c*1,5d*1,5e*1,5f*1,5g*1,5h*1,5i*1,5j*1,5k*1,5l*1,5m*1,5n*1,5o*1,5p*1,5q*1,5r*1,5s*1,5t*1,5u*1,5v*1,5w*1,5x*1,5y*1,5z*1,60*1,61*1,62*1,63*1,64*1,65*1,66*1,67*1,68*1,69*1,6a*1,6b*1,6c*1,6d*1,6e*1,6f*1,6g*1,6h*1,6i*1,6j*1,6k*1,6l*1,6m*1,6n*1,6o*1,6p*1,6q*1,6r*1,6s*1,6t*1,6u*1,6v*1,6w*1,6x*1,6y*1,6z*1,70*1,71*1,72*1,73*1,74*1,75*1,76*1,77*1,78*1,79*1,7a*1,7b*1,7c*1,7d*1,7e*1,7f*1,7g*1,7h*1,7i*1,7j*1,7k*1,7l*1,7m*1,7n*1,7o*1,7p*1,7q*1,7r*1,7s*1,7t*1,7u*1,7v*1,7w*1,7x*1,7y*1,7z*1,80*1,81*1,82*1,83*1,84*1,85*1,86*1,87*1,88*1,89*1,8a*1,8b*1,8c*1,8d*1,8e*1,8f*1,8g*1,8h*1,8i*1,8j*1,8k*1,8l*1,8m*1,8n*1,8o*1,8p*1,8q*1,8r*1,8s*1,8t*1,8u*1,8v*1,8w*1,8x*1,8y*1,8z*1,90*1,91*1,92*1,93*1,94*1,95*1,96*1,97*1,98*1,99*1,9a*1,9b*1,9c*1,9d*1,9e*1,9f*1,9g*1,9h*1,9i*1,9j*1,9k*1,9l*1,9m*1,9n*1,9o*1,9p*1,9q*1,9r*1,9s*1,9t*1,9u*1,9v*1,9w*1,9x*1,9y*1,9z*1,a0*1,a1*1,a2*1,a3*1,a4*1,a5*1,a6*1,a7*1,a8*1,a9*1,aa*1,ab*1,ac*1,ad*1,ae*1,af*1,ag*1,ah*1,ai*1,aj*1,ak*1,al*1,am*1,an*1,ao*1,ap*1,aq*1,ar*1,as*1,at*1,au*1,av*1,aw*1,ax*1,ay*1,az*1,b0*1,b1*1,b2*1,b3*1,b4*1,b5*1,b6*1,b7*1,b8*1,b9*1,ba*1,bb*1,bc*1,bd*1,be*1,bf*1,bg*1,bh*1,bi*1,bj*1,bk*1,bl*1,bm*1,bn*1,bo*1,bp*1,bq*1,br*1,bs*1,bt*1,bu*1,bv*1,bw*1,bx*1,by*1,bz*1,c0*1,c1*1,c2*1,c3*1,c4*1,c5*1,c6*1,c7*1,c8*1,c9*1,ca*1,cb*1,cc*1,cd*1,ce*1,cf*1,cg*1,ch*1,ci*1,cj*1,ck*1,cl*1,cm*1,cn*1,co*1,cp*1,cq*1,cr*1,cs*1,ct*1,cu*1,cv*1,cw*1,cx*1,cy*1,cz*1,d0*1,d1*1,d2*1,d3*1,d4*1,d5*1,d6*1,d7*1,d8*1,d9*1,da*1,db*1,dc*1,dd*1,de*1,df*1,dg*1,dh*1,di*1,dj*1,dk*1,dl*1,dm*1,dn*1,do*1,dp*1,dq*1,dr*1,ds*1,dt*1,du*1,dv*1,dw*1,dx*1,dy*1,dz*1,e0*1,e1*1,e2*1,e3*1,e4*1,e5*1,e6*1,e7*1,e8*1,e9*1,ea*1,eb*1,ec*1,ed*1,ee*1,ef*1,eg*1,eh*1,ei*1,ej*1,ek*1,el*1,em*1,en*1,eo*1,ep*1,eq*1,2*p3,j*ll,g*ib,i*hi,d*fd,e*f1,q*ei,l*e6,7*e0,o*c9,9*bz,5*ap,r*b3,y*b2,1y*a9,1x*aa,6*9f,11*8s,m*8b,2k*86,21*7h,3*81,w*7b,4*7l,1h*6j,17*6c,s*6m,1i*63,10*65,8*53,18*5w,23*5e,1w*4z,3g*4r,1t*5f,b*57,0*4y,2f*3w,2c*4x,29*49,1s*3k,1a*45,1v*3s,1d*3h,1g*3i,3o*3o,2j*3v,1f*3b,49*3n,f*3l,p*39,31*2z,2b*2j,n*2j,1l*2t,39*2n,t*2e,x*2k,1e*2f,2p*2e,2m*1x,15*2h,4m*2a,26*2a,2i*2n,1u*21,1r*20,4f*26,4s*1z,4j*1w,2d*1n,48*1j,63*1o,19*2a,5f*1o,1p*1x,3d*1r,5c*1j,1n*20,38*1h,2l*1o,30*1h,4h*1k,79*1j,2a*18,24*1j,k*1u,3h*1c,14*19,2e*18,2w*1p,2r*19,u*17,45*1e,1m*11,5g*1a,46*1c,2v*15,3t*1a,4e*17,3z*1h,47*y,28*14,2g*12,3j*z,3u*16,2y*w,3w*14,2t*t,64*12,h*19,a*1b,4g*14,1b*s,69*x,55*q,5n*z,60*m,5p*k,12*p,4n*v,92*t,57*s,7i*q,7l*s,4i*t,2o*l,1o*m,65*k,2n*d,v*v,3s*q,5q*m,27*l,6y*l,59*n,7a*9,3y*c,73*g,6n*n,4w*o,3p*i,4z*b,5h*m,52*s,37*g,3x*h,4o*j,50*s,4d*l,5r*d,c*j,4x*h,75*e,4k*j,6t*j,7j*d,16*h,1c*j,4r*e,5m*m,3k*h,4a*g,6o*g,7o*h,4v*f,41*k,3l*h,32*f,1*a,7d*i,4c*i,2x*e,34*g,3c*7,8x*8,67*d,7t*9,56*j,4u*d,4t*f,7b*d,1j*8,6b*d,77*b,9n*c,5i*f,8u*e,2z*f,76*b,7f*d,3i*d,6g*b,3e*e,74*e,7s*e,5k*9,3q*a,6w*b,5o*c,91*5,4y*8,8d*a,6v*c,6h*8,1z*e,9q*b,9g*d,at*c,3m*a,44*5,6u*9,9m*7,53*8,8a*d,6m*c,9z*3,35*5,89*a,9t*d,8m*4,8g*3,71*b,6d*9,88*c,72*8,99*a,9j*6,bp*9,9u*6,70*9,54*c,6a*4,7w*6,d8*9,cj*8,am*5,5z*d,er*1,95*5,af*9,84*2,ap*3,ax*3,cc*b,ca*6,8v*a,6q*4,dv*3,ay*9,6p*7,7h*9,b7*5,5a*a,8f*4,36*b,25*8,5d*5,5t*5,cu*2,bt*8,4l*9,ae*5,a7*4,8z*3,dq*2,7y*4,5s*4,5b*9,78*4,9r*3,7e*5,68*4,da*3,7m*8,bf*6,aa*4,ds*5,9x*a,a0*4,1k*1,8r*3,5w*a,cg*3,5e*9,5l*3,a6*3,94*6,b2*2,bg*3,e9*1,es*1,9o*6,ad*3,6f*8,61*5,5j*3,9f*6,bj*6,e4*2,6c*5,co*3,em*4,eb*4,83*4,b4*2,20*1,cl*3,2h*8,do*1,ba*4,9d*2,22*2,7p*1,8i*2,6l*7,et*1,6r*3,98*3,cy*2,e7*5,3n*4,80*4,6i*5,8c*4,eu*1,c6*3,7k*2,ao*4,dk*3,d0*3,4p*4,ed*2,ev*1,an*5,bv*2,8q*4,c3*4,8o*7,7x*3,ew*1,ea*4,e6*1,cb*3,2u*2,ex*1,ah*3,5x*2,de*3,7u*6,ey*1,be*2,el*1,9v*1,bu*1,66*7,ck*4,a3*3,b6*4,ct*1,ez*1,cs*2,6s*1,f0*1,1q*1,c2*1,dm*1,f1*1,f2*1,d1*2,ak*1,az*4,a2*1,ef*1,6k*2,3a*4,5y*3,3r*2,9b*3,dh*1,dx*2,90*2,f3*1,cq*1,as*4,a4*2,f4*1,ab*1,d2*1,4q*1,8e*4,du*1,f5*1,6j*4,8s*3,dl*3,40*4,f6*1,f7*1,ag*3,c4*1,7r*2,6x*2,dp*1,43*2,dc*1,f8*1,7v*3,ek*2,96*1,dg*1,7n*2,di*1,7q*3,9i*2,f9*1,d5*1,cf*1,fa*1,bi*2,ce*2,ec*2,ar*2,9h*3,ee*2,bl*4,bn*3,fb*1,cr*2,13*7,fc*1,9l*5,8j*3,d4*1,cw*2,fd*1,9c*3,b1*3,fe*1,9p*1,ej*2,a1*4,a9*1,bd*3,ff*1,fg*1,87*1,6z*4,7c*2,8y*2,fh*1,bz*2,8n*1,c9*2,9a*2,fi*1,a5*2,fj*1,5v*1,fk*1,bs*1,fl*1,33*2,bx*1,c1*4,c0*3,al*1,fm*1,8b*2,dt*1,9y*5,fn*1,2q*4,fo*1,d6*2,7g*2,aw*1,8l*1,8w*3,62*3,5u*3,eh*1,fp*1,81*1,fq*1,dy*2,9e*2,fr*1,fs*1,bq*2,51*2,ft*1,bc*1,ei*1,fu*1,b9*2,fv*1,au*1,df*1,fw*1,by*2,fx*1,86*1,bm*1,fy*1,dz*1,fz*1,9w*1,g0*1,cd*1,g1*1,9k*2,cx*1,e3*1,g2*1,g3*1,g4*1,b8*1,3f*1,g5*1,eg*1,g6*1,ai*1,g7*1,d7*1,g8*1,eo*1,6e*2,g9*1,ga*1,gb*1,gc*1,dr*1,gd*1,ge*1,aq*1,bo*1,gf*1,gg*1,gh*1,gi*1,gj*1,gk*1,e2*2,gl*1,58*1,gm*1,en*1,gn*1,go*1,gp*1,cz*2,gq*1,gr*1,gs*1,gt*1,7z*1,dn*2,gu*1,8k*1,gv*1,gw*1,cn*1,a8*1,3v*2,d9*1,gx*1,8t*1,gy*1,bk*2,gz*1,bh*1,h0*1,h1*1,h2*1,bb*2,4b*1,h3*1,h4*1,dw*1,db*1,h5*1,h6*1,av*1,br*1,e5*1,b3*1,h7*1,h8*1,h9*1,ha*1,hb*1,hc*1,hd*1,e0*1,z*1,he*1,d3*3,9s*1,hf*1,ac*1,hg*1,hh*1,97*3,hi*1,hj*1,hk*1,hl*1,hm*1,hn*1,ho*1,42*1,hp*1,hq*1,hr*1,hs*1,ht*1,ch*1,hu*1,hv*1,hw*1,hx*1,hy*1,hz*1,i0*1,2s*2,i1*1,i2*1,eq*1,i3*1,aj*1,i4*1,i5*1,b0*2,c8*2,i6*1,i7*1,i8*1,i9*1,ia*1,ep*1,ib*1,ic*1,id*1,bw*1,ie*1,b5*1,if*1,ig*1,ih*1,ii*1,ij*1,ik*1,il*1,im*1,in*1,io*1,ip*1,iq*1,ir*1,is*1,8h*1,it*1,dj*1,iu*1,iv*1,iw*1,ix*1,iy*1,e1*2,iz*1,cp*1,j0*1,j1*1,j2*1,j3*1,j4*1,j5*1,3b*1,j6*1,j7*1,j8*1,j9*1,cv*1,cm*1,e8*1,ja*1,jb*1,c7*1,jc*1,jd*1,je*1,jf*1,c5*2,85*2,jg*1,jh*1,ci*1,ji*1,jj*1,jk*1,jl*1,jm*1,jn*1,jo*1,jp*1,93*1,jq*1,82*1,jr*1,js*1,jt*1,8p*2,ju*1,jv*1,jw*1,jx*1,jy*1,jz*1,k0*1,k1*1,k2*1,k3*1,k4*1,k5*1,k6*1,k7*1,k8*1,k9*1,ka*1,kb*1,kc*1,dd*2,kd*1,ke*1,kf*1,kg*1,kh*1,ki*1,kj*1,kk*1,kl*1,km*1,kn*1,ko*1,kp*1,kq*1,kr*1,ks*1,kt*1,ku*1,kv*1,kw*1,kx*1,ky*1,kz*1,l0*1,l1*1,l2*1,l3*1,l4*1,l5*1,l6*1,l7*1,l8*1,l9*1,la*1,lb*1,lc*1,ld*1,le*1,lf*1,lg*1,lh*1,li*1,lj*1,lk*1,ll*1,lm*1,ln*1,lo*1,lp*1,lq*1,lr*1,ls*1,lt*1,lu*1,lv*1,lw*1,lx*1,ly*1,lz*1,m0*1,m1*1,m2*1,m3*1,m4*1,m5*1,m6*1,m7*1,m8*1,m9*1,ma*1,mb*1,mc*1,md*1,me*1,mf*1,mg*1,mh*1,mi*1,mj*1,mk*1,ml*1,mm*1,mn*1,mo*1,mp*1,mq*1,mr*1,ms*1,mt*1,mu*1,mv*1,mw*1,mx*1,my*1,mz*1,n0*1,n1*1,n2*1,n3*1,n4*1,n5*1,n6*1,n7*1,n8*1,n9*1,na*1,nb*1,nc*1,nd*1,ne*1,nf*1,ng*1,nh*1,ni*1","sep":"|","num":true}]},{"id":"fr-tidytuesday-languages-8d80cc","columns":["name","latitude"],"n":8612,"cols":[{"s":"Yele~Touo~Andaqui~Kusunda~Chimariko~Beothuk~Kunza~Hattic~Irántxe-Münkü~Gaagudju~Sáliba~Arawá (Amazonas State)~Mangarrayi~Woun Meu~Payaya~Kapinawá~Bazigar~Pijao~Illyrian~Mikasuki~Creek~Tzeltal, Bachajón~Kaqchikel, Eastern~Huastec, Southeastern~Aghu Tharnggalu (Retired)~Gamo-Gofa-Dawro~Bemba (Democratic Republic of Congo)~!O!ung~Karipuna do Amapa~Buso~Áncá~Natügu (Retired)~Old Turkish~Mediak~Calo~Southwestern Nisu~Tunen (Retired)~Gola~Masacara~Tapei~Nanubae-Imangae~Wasu~Miarrã~Kott-Assan~Arin~Sanumá~West Circassian~Pidgin Hamer~San Mateo del Mar Huave~Brahui~Anserma~Koyraboro Senni Songhai~Macushi Sign Language~Mofu-Gudur Sign Language~Monastic Sign Language~Australian Aborigines Sign Language~Old Mon~Chickasaw~Roth's Gugu Warra~Kalkatungu~Maipure-Avane~Hittite~Papavô~Marawan~Aguano~Berti~Boro (Ethiopia)~Tapachultec~Nonuya~Birri~Eudeve~Yinbaw Karen~Brazilian Sign Language~Nding~Rama~Urumi~Manem~Biloxi~Ho-Chunk~Quapaw~Wirangu~Tokharian A~Guanche~West !Xoon~Madurese~Totontepec Mixe~Min Dong Chinese~Longjia~Thou-Kathu~Namibian Sign Language~Barí~Oy~Xakriabá~Katë~Geez~Arikara~Urupa~Tabasco Zoque~Jejara Naga~Kado~Langue des signes de Belgique Francophone~Russian-Tajik Sign Language~Birhor~India Lyngam~Karipuna~Bullom So~Eastern Karaboro~Adnyamathanha~Ngardi~Psikye~Tringgus-Sembaan Bidayuh~Classical Nahuatl~Min Nan Chinese~Sadu~Bodo-Mech~Bassa~Kanufi~Mbe~Polabian~Nancere~Zumbun~Mbara (Chad)~Ngen of Djonkro~//Gana~Papar~Azha~Pounyiu-Gongvan Naga~Aché~Early Irish~Miya~Eastern Abenaki~Yongnan Zhuang~Yongbei Zhuang~Gha-mu~Enu~Laomian~Dza~Dyarim~Qiubei Zhuang~A'ou~Phuza~Ani Phowa~Kinuku~Eastern Yiddish~Fijian~Hmong Njua~Ngbaka Ma'bo~Mungaka~Musasa~Sepa (Papua New Guinea)~Kusaal~Kande~Osamayi~Seberuang~Loncong~Tetete~Envuelto~Balaesang~Napo Lowland Quechua~Gebe~Shiwa~Pendau~Dâw~Mwimbi-Muthambi~Sanggau~Tharaka~Ngando-Lalia~Macuna~Hixkaryána~Kawe~Ambel~Nubi~Tsafiki~Yamongeri~Nande~Kota Bangun Kutai Malay~Chuka~Wauyai~Kikuyu~Tunjung~Menterap~Tajio~Kipsigis~Legenyem~Calderón Highland Quichua~Bobongko~Siang~Ot Danum~Akwa~Singa~Gane~Secoya~Nyankole~Mbere-Mbamba~Likwala~Yupua~Kisisi~Yahuna~Nauru~Chinese Pidgin English~Andoque~Manao~Abun~Mbole~Tanimuca-Retuarã~Aruan~Waimiri-Atroari~Bacanese Malay~Língua de sinais Fortalezinha~Embu~Keninjal~Old Malay~Ilwana~Andoquero~Koyo~Taje~Mpama~Mpur~Onya Darat~As~Yucuna~Tena Lowland Quichua~Komo (Democratic Republic of Congo)~Karon Dori~Kélé~Gusii~Ampanang~Ndambomo~Dusun Malang~Unde Kaili~Batanta~North Moluccan Malay~Muinane~Balantak~Saluan~Bobangi~Andio~Kaniet-Dempwolff~Minangkabau~Mansim~Duma~Luo (Kenya and Tanzania)~Biak~Sighu~Suba~Marajo Sign Language~Moi (Indonesia)~Kenya-Somali Sign Language~Ledo Kaili~Moraid~Chiga~Media Lengua~Kueretu~Salawati~Coeruna~Cariay~Suba-Simbiti~Waorani~Hatam~Murui Huitoto~Mepuri~Bubi~Resígaro~Meyah~Da'a Kaili~Viya~Misool-Salawati Ma'ya~Mbosi~Nadëb~Ecuadorian Sign Language~Batui~Seimat~Likuba~Simba~Aewa~Nyanga~Karahawyana~Tawoyan~Omotik~Duriankere~Tungurahua Highland Quichua~Tado-Lindu~Juri~Bolivar-North Chimborazo Highland Quichua~Maybrat~Seget~Sedoa~Bolia~Rwandan Sign Language~Aweer~Mentawai~Annobonese~Kalabra~Moma~Napu~Kohin~Mussau-Emira~Hunde~Myene~Sougb~Kuria~Tehit~Kaniet~Wandji~Sangu (Gabon)~Hermit~Kwami~Mongo~Minica Huitoto~Tsogo~Baras~Kinyarwanda~Mituku~Dusun Witu~Banggai~Ngaju~Besoa~Liki~Kamba (Kenya)~Nyambo~Latege~Moskona~Pamona~Jita~Woi~Pom~Pauwi~Tenis~Warembori~Marau~Munggui~Ndumu~Uainuma-Mariate~Yoke~Pauxi~Uma~Haya~Sarudu~Kabwa~Kaningi~Moi (Congo)~Bangka~Busami~Anasi~Wuvulu-Aua~Kadai~Massep~Ansus~Ambermo~Yawa~Zo'é~Wabo~Papuma~Kais~Sira~Carabayo~Orma~Taliabu~Bada (Indonesia)~Lawangan~Kwaya~Ngungwel~Kanu~Yaben (Konda)~Kara (Tanzania)~Kurudu~Ngoreme~Samarokena~Airoran~Sobei~Serui-Laut~Matbat~Ambai~Northern Pastaza Quichua~Isirawa~Pinji~Paku~Saweru~Ponam~Tembo (Kitembo)~Yangho~Sengele~Kaburi~Jumana~Kerinci~Yahadian~Ikoma-Nata~Mokpa~Nisa-Anasi~Dusun Deyah~Lengola~Arabela~Leipon~Sori-Harengan~Wakde~Bakumpai~Bagusa~Ntomba~Ikizu~Biga~Elu~Záparo~Havu~Ghayavi~Nyika (Malawi and Zambia)~Sanga (Democratic Republic of Congo)~Mwatebu~Sewa Bay~Ginuman~Rakahanga-Manihiki~Bunama~Yakaikeke~Binahari-Neme~'Auhelawa~Wedau~Morawa~Binahari-Ma~Keapara~Ooku~Domu~Laua~Kanasi~Dawawa~Vaeakau-Taumako~Chiquián Ancash Quechua~Natú~Duau~Karipúna~Amahuaca~Yoba~Gweda~Amarasi~Taupota~Ouma~Magori~Arosi~Yaru~Kupang Malay~Helong~Bina (Papua New Guinea)~Haigwai~Wa'ema~Kakabai~Äiwoo~Tawala~Maiwala~Karo (Brazil)~Kibala~Unubahe~Mailu~South Ucayali Ashéninka~Manda-Matumba~Cajatambo North Lima Quechua~Wagawaga~Ndendeule~Fagani~Makwe~Pichis Ashéninka~Kaimbé~Chaupihuaranga Quechua~Buhutu~Ambo-Pasco Quechua~Nsongo~Tapirapé~Oya'oya~Yanesha'~Ringgou~Hawu~Ndonde Hamba~Panará~Bauro~Cinta Larga~Bemba (Zambia)~Saliba~Bilba~Bwanabwana~Suau~Machinere~Kala Lagaw Ya~Natügu~Misima-Paneati~Kahua~Wari'~Gavião Do Jiparaná~Termanu~Oro Win~Nanggu~Ashéninka Pajonal~Mpinda~Dengka~Nalögo~Lole~Dhao~Owa~Marau Wawa~Tii~Dela-Oenale~Pukapuka~Gudang~Uru-Eu-Wau-Wau~Yudja~Ashéninka Perené~Makonde~Atampaya~Torres Strait-Lockhart River Creole~Suruí~Yine~Mpoto~Pacaraos Quechua~Lunda~Margu~Karajá~Rikbaktsa~North Junín Quechua~Luimbi~Nimoa~Nindi~Kayabí~Uru-Pa-In~Amba (Solomon Islands)~Asumboa~Tanimbili~Yadhaykenu~Tumbuka~Mwera (Nyasa)~Iwaidja~Manangkari~Wurrugu~Yora~Ikpeng~Garig-Ilgar~Puruborá~Angkamuthi~Mashco Piro~Caquinte~Suyá~Tukumanféd~Sudest~Nomatsiguenga~Mabenaro~Matengo~Tingui-Boto~Manitsauá~Anuta~Lovono~Ngazidja Comorian~Rennellese Sign Language~Rennell-Bellona~Aushi~Tiwi~Yarumá~Mawng~Kepkiriwát~Kwaza~Jauja Wanca Quechua~Teanu~Tanema~Ese Ejja~Kuyubi~Tanzanian Ngoni~Tawandê~Trumai~Makuráp~Tuparí~Peruvian Sign Language~Kunbarlang~Asháninka~Seba~Dhangu~Makhuwa-Meetto~Wuthathi~Amurdak~Pacahuara~Yuputhimri~Djeebbana~Djambarrpuyngu~Yangathimri~Djeoromitxí~Matipuhy~Salamãi~Uradhi~Nakara~Tonga (Nyasa)~Nhangu~Wanyam~Nanti~Aruá (Rondonia State)~Machiguenga~Chácobo~Inmaculada Sign Language~Mpalityanh-Luthigh~Kanoê~Huaylla Wanca Quechua~Cocos Islands Malay~Acroá~Ndzwani Comorian~Mangerr~Gumatj~Kamayurá~Tikopia~Marriammu~Yolngu Sign Language~Erre~Gupapuyngu~Itene~Wulna~Kuikúro-Kalapálo~Burarra~Mwali Comorian~Alapmunte~Lamba~Bininj Kun-Wok~Awetí~Anguthimri~Laragia~Kaonde~Araona~Limilngan~Enawené-Nawé~Djinang~Iñapari~Umbundu~Tyaraity~Arikapú~Amarakaeri~Kuuku-Ya'u~Rotuman~Yawalapití~Sivia Sign Language~Yinwum~Alngith~Mehináku~Tyanngayt-Mamngayt-Ntrwangayt-Ntrangit~Mwani~Latundê~Yauyos Quechua~Palmela~Ngurmbur~Guragone~Aikanã~Rocorona~Wayoró~Kungarakany~Cauqui of Cachuy~Ngkoth~Jaqaru~Linngithigh~Dhuwal~Uwinymil~Itonama~Maore Comorian~Akuntsu~Ngandi~Chincha Quechua~Warázu~Wadjiginy~Mbiywom~Mozambican Ngoni~Djinba~Umbugarla~Lala-Bisa~Arritinngithigh~Rembarrnga~Kibosy Kiantalaotsy-Majunga~Ndombe~Sabanê~Mamaindé~Mekens~Warray~Hiw~Umpila~Dayi~Lakondê~Giyug~Antankarana Malagasy~Yalakalore~Cayubaba~Arazaire~East Uvean~Waurá~Agavotaguerra~Toromono~Huachipaeri~Kanju~Mbwela~Lo-Toga~Cavineña~Nkangala~Tacana~Mullukmulluk~Ritharrngu~Urningangg~Wikngenchera~Chiriva~Lehali~Luvale~Kamu~Lehalurup~Ami~Avá-Canoeiro~Baure~Yao~Mure~Makhuwa-Saka~Manda (Australia)~Mwotlap~Maranunggu~Wikalkan~Aghu Tharnggalu~Lemerig~Mariyedi~Kwandu~Movima~Wulwulam~Vatrata~Mota~Wik-Epa~Ayacucho Quechua~Wageman~Wik-Ngathana~Maridjabin~Marithiel~Ngendelengo~Vera'a~Vurës~Samoan~Umbindhamu~Madngele~Ngalkbun~Wik-Mungkan~Kuku-Ugbanh~Anindilyakwa~Marti Ke~Maridan~Wik-Me'anha~Luchazi~Kuku-Uwanh~Cusco Quechua~Kuku-Muminh~Barrow Point~Wik-Iiyanh~Jawoyn~Atsahuaca~Eastern Apurímac Quechua~Marimanindji~Flinders Island~Kuku-Mu'inh~Nume~Kabixí~Makhuwa-Shirima~Kwini~Umbuygamu~Wubuy~Bakairí~Wik-Keyangan~Nangikurrunggurr~East Futuna~Kuku-Mangk~Mbowe~Koro-Olrat~Gambera~Lakon~Wandarang~Xavánte~Ramanos~Canichana~Miwa~Paunaka~Dorig~Southern Nambikuára~Shinabo~Maringarr~North Bolivian Quechua~Ngalakgan~Merlav~Yangman~Rimanggudhinma~Lamalama~Parecís~Mbunda~Puno Quechua~Mosetén-Chimané~Yintyinka-Ayabadhu~Valpei~Lenje~Murriny Patha~Marra~Chapakura~Nyanja~Kuuk-Yak~Thayore~Thaypan~Apolista~Far North Queensland Indigenous Sign Language~Reyesano~Wunambal~Vunapu~Makhuwa~Nkoya~Nokuku~Kustenau~Wilawila~Nungali~Guugu Yimidhirr~Sunwadia~Piamatsina~Cotoxo~Kamakan~Leco~Luyi~Jaminjung-Ngaliwurru~Wanohe~Central Maewo~Tasmate~Pakanha~Yir-Yoront~Ignaciano~Tolomako~Arequipa-La Unión Quechua~Olkol~Tiale~Ngen~Baetora~Otuke~Kula (Vanuatu)~Merei~Napeca~Kuvale~Navut~Trinitario-Javeriano-Loretano~Nethalp~Farafi~Ande~East Ambae~Baenan~Winjarumi~Mavea Sign Language~Nsenga~Bislama~Mores~Nkhumbi~Wardaman~West Ambae~Tsimihety Malagasy~Gugubera~Mafea~Kiai~Polonombauk~Ngarinman~Gajirrabeng~Tambotalo~Zambian Sign Language~Amblong~Soli~Narango~Sirionó~Ikaranggal~Hano~Alawa~Movono~Ale~Malawi Lomwe~Aore~Tutuba~Sala~Umotína~Niuafo'ou~KiSetla~Ila~Worrorra~Araki~Akei~Unggumi~Tamambo~Dema~Nyemba~Chikunda~Simaa~Jorá~Yanyuwa~Dagoman~Miriwoong Sign Language~Yauma~Guarayu~Koko Babangk~Sowa~Phimbi~Apma~Kwadi~Menien~Seke (Vanuatu)~Callawalla~Vao-Vovo~Mpotovoro~Puquina~Pataxó Hã-Ha-Hãe~Nese~Sa~Niuatoputapu~Nyaneka~Malua-Tepërav~Tirax~Kitemoka~Kuku-Yalanji~Uripiv-Wala-Rano-Atchin~Tawara~Mozambique Lomwe~Koko Dhawa~Maragus~Saraveca~Big Nambas~Nathembo~Kawarrang-Ogh Undjan~Naman~Tuamotuan~North Ambrym~Kok-Nar~Larevat~Neverver~Nitita~Orkon-Fanbak~Marenje~Neve'ei~Takwane~Lonwolwol~Dalkalaen~Unua~Kokola~Dakaka~Avava~Vivti~Rerep~Southeast Ambrym~Daakie~Dixon Reef~Bwenelang~Nasarian~Aulua~Miriwung~Bolivian Sign Language~Ngarinyin~Nisvai~Djawi~Burmbar~Ninde~Letemboi-Repanbitip~Sorsorian~Nasvang~Nati~Paama~Nyungwe~Koti~Axamb~Port Sandwich~Manyawa~Navwien~Maskelynes~Nahavaq~Avok~Na'ahai~Umiida-Unggarangu~Lardil~Gone Dau~Kxoe~Maritime Polynesian Pidgin~Dyaabugay~Bororo~Lamenu~Malawi Sena~Bardi~Areba~Bierebo~Migueleño Chiquitano~Kunjen~Baki~Uru~Mashi (Zambia)~Maii~Yangkaal~Yuracaré~Lewo~Capoxo~Mudburra~Lomeriano-Ignaciano Chiquitano~Bieria~Yuqui~Malali~Maxakali Sign Language~Namakura~Djangun~Nyulnyul~Makhuwa-Marrevone~Maxakalí~Totela~Central Aymara~Lolo~Gurindji~Emae~Muluridyi~Kayardild~Warrwa~Yidiñ~Southern Aymara~Jingulu~Gurdjar~Dyaberdyaber~Athima~Shona~Ndonga~Nyengo~Makhuwa-Moniga~Zemba~Shanjo~Chuwabu~Nimanbur~Mbabaram~Ngarnka~Tonga (Zambia)~Gurindji Kriol~Garrwa~Dyirbal~Kuthant~Ngumbarl~Wambayan~Ganggalida~Subiya~Efatese~Kitja~North Efate~Central Wambo~Walangama~Lelepa~Kunggara~Tahitian~Barwe~Te Parau Tinito~Mbukushu~Mele-Fila~Nafsan~Lozi~Kuanyama~Fwe~Minkin~Eton (Vanuatu)~Fiji Hindi~Bunaba~Western Viti Levu-Yasawas Fijian~Gugadj~Guató~Kwangali~Macuni~Dyugun~Zimbabwe Sign Language~Ngandyera~Broome Pearling Lugger Pidgin~Nyigina~Lomaiviti~Yawuru~Kwambi~Pidgin Hindustani~Mayaguduna~Kriol~Fiji Sign Language~Diriku-Shambyu~Manyika~Tagalaka~Lauan~Warrongo~Northern Ju~Maindo~Jaru~Toka-Leya-Dombe~Wamin~Gooniyandi~Tewe~Gugu Badhun~Namosi-Naitasiri-Serua~Warrgamay~Wanyi~Mangala~Ura (Vanuatu)~Karadjeri~Chipaya~Ifo~Sie~Kamba (Brazil)~Nyawaygi~Zamuco~Yeyi~Yulparija~Warlmanpa~Borum~Madagascar Sign Language~Niuean~Nambya~//Ani~Ts'ixa~Ayoreo~Yindjilandji~Mbara-Yanga~North Tanna~Bindal-Mount Elliot~Gudjal~Ngawun~Lenakel~Whitesands~Bindal-Cunningham~Futuna-Aniwa~Guachi~Central Ju~Southwest Tanna~Plateau Malagasy~Kwamera~Bindal-Gorton~South-Eastern Ju~Belep~Kadiwéu~Walmajarri-Juwaliny~Hai//om-Akhoe~Sena~Northern Tshwa~Mozambican Sign Language~Yuru~Wulguru~Northern Betsimisaraka Malagasy~Turiwára~Bora~Masimasi~Kurti~Mondropolon~Mokerang~Isenye~Tchitchege~Manus Koro~Keder~Kwesten~Bonari~Lele (Papua New Guinea)~Dabe~Pak-Tong~Puragi~Andra-Hus~Loniu~Khehek~Topoiyo~Budong-Budong~Meoswar~Suabo~Dombano~Yamna~Kele (Papua New Guinea)~Kerewe~Bonerif~Aroaqui~Vitou~Bipi~Nyindrou~Ma'anyan~Betaf~Kokoda~Rampi~Tulu-Bohuai~Nali~Seko Padang~Ere~Trimuris~Ocaina~Likum~Kaishana~Vumbu~Njebi~Titan~Itik~Dahalo~Temi~Podena~Nauna~Yarsun~Kwerba~Songoora~Seko Tengah~Bahonsuai~Tombidi~Kauwera~Panasuan~Kemberano~Jofotek-Bromnya~Mori Atas~Wandamen~Korur~Zanaki~Berik~Teke-Kukuya~Bonggo~Mbangwe~Barapasi~Tsaangi~Mander~Kituba (Democratic Republic of Congo)~Penchal~Kempee~Kwinsu~Sula~Waropen~Pokomo~Maremgi~Ombo~Tarpia~Sauri~Lenkau~Kalumpang~Nüpode Huitoto~Tefaro~Mawes~Rasawa~Woria~Teke-Eboo-Nzikou~Demta~Saponi~Lou~Kaptiau~Wumbvu~Kofei~Kubu~Roon~Bauzi~Ndasa~Talondo'~Tabla~Yela-Kela~Urubú-Kaapor~Wares~Canari~Burmeso~Cañar-Azuay-South Chimborazo Highland Quichua~Hamba de Lomela~Barama~Mamuju~Tombelala~Ormu~Tungag~Mekwei~Hangaza~Papuan Malay~Urubú-Kaapor Sign Language~Kayupulau~Demisa~Tanahmerah~Shi~Mori Bawah~Paluai~Tobati~Kwerba Mamberamo~Tomadino~Mlap~Nimboran~Tae'~Wotu~Passe~Sentani~Padoe~Tenetehara~Lemolang~Koroni~Zinza~Skou~Arguni~Wutung~Jambi Malay~Kemtuik~Nafri~Sekar~Punu~Vanimo~Tigak~Anambé~Eritai~Awera~Gresi~Dusner~Bedoanas~Bukit Malay~Vili of Ngounie~Onin~Orya~Ningera~Okiek~Kisankasa~Mandara~Malayic Dayak~Aralle-Tabulahan~Burate~I'saka~Sikaritai~Nabi~Iha~Kara (Papua New Guinea)~Saleman~Achuar-Shiwiar~Onin Pidgin~Leitre~Erokwanas~Tause~Rawo~Tandia~Tiene~Naka'ela~Sakata~Mor (Bomberai Peninsula)~Maijiki~Mor (Mor Islands)~Hulung~Lisabata-Nuniali~Papasena~Loun~Obokuitai~Lakuramau~Kilmeri~Puare~Aramanik~Womo-Sumararu~Biritai~Abinomn~North Nuaulu~Iha-based Pidgin~Musi~Rundi~Taikat~Nalik~Irarutu~Kaiy~Tiang~Boano (Maluku)~Huaulu~Toraja-Sa'dan~Shubi~Ngasa~Teke-Tsaayi~Sera~Nueva Vida Maijuna Sign Language~Kwerisa~Unainuman~Warlpiri~Ndau~Biri~Mauritian Sign Language~Aneityum~Ngarla~Payagua~Balade~Zimbabwean Ndebele~Morisyen~Coroado-Puri~West Malagasy Sakalava~Western Bolivian Guaraní~Wagaya~Kukatja~Ngarla on the Ashburton river south of the Hamersley range~Giya~Nêlêmwa-Nixumwak~Caac~West Uvean~Eastern Bolivian Guaraní~Maykulan~Kariyarra~Waamwang~Yuaga~Chamacoco~Nyangumarta~Iaai~Warumungu~Yirandhali~Terena-Kinikinao-Chane~Jawe~Nemi~Fwâi~Vamale~Pije~Pwapwa~Wakabunga~Pwaamei~Cemuhî~Southern Betsimisaraka Malagasy (Retired)~Dehu~South Bolivian Quechua~Ngarluma~Hmwaveke~Martuthunira~Herero~Haveke~Bularnu~Alyawarr~Haeke~Paicî~Réunion Creole French~Tonga (Tonga Islands)~Southern Cook Island Maori~Yanda~Arhâ~Kalanga~Ajië~Arhö~Guwa~Bwatoo~Nhuwala~Koropó~Tapieté~Shua~Nengone~Yindjibarndi~Toba-Enenlhet~Kaytetye~Nyamal~Orowe~Neku~Zire~Xârâcùù~Yalarnnga~São Paulo Kaingáng~Tiri-Mea~Xaragure~North-Central Ju~Pidgin Ngarluma~Guaná (Paraguay)~Weenhayek~Southern Tshwa~Naro~Dumbea~Sanapaná (Retired)~Birwa~Puri~Venda~Riverine Chorote~Dhalandji~Forest Chorote~Kurrama~Tayo~Maskoy Pidgin~Numee~/Gwi~Ofayé~Anmatyerre~Warluwara~New Caledonian Javanese~Pinigura~Sanapaná~Andegerebinha~Enlhet Norte~Masikoro Malagasy~Wanman~Gangulu~Panytyima~Pitta Pitta~Southern Betsimisaraka Malagasy~Tupinambá~Tjurruru~Angaité~Nivaclé~Nijadali~Nyiyaparli-Palyku~Yinhawangka~Burduna~Tswa~Cafundo~Mangareva~Pai Tavytera~Güisnay~Pintupi-Luritja~Tesaka Malagasy~Dharumbal~Martu Wangka~Eastern Arrernte~Bayungu~Austral~Tswapong~Enxet Sur~Tsonga~Chilean Quechua~Thiin~Bayali~Toba~Gitonga~Wadjigu~Amkoe~Bara Malagasy~Western Arrarnta~Dhargari~Djiwarli~Mahafaly-Antanalana Malagasy~East Taa~Kunggari~Vejoz~Oti~Wariyangga~Tswana~Pitcairn-Norfolk~Wuliwuli~Kaiwá~Ingain~Wanggamala~Yandjibara~Kuungkari of Barcoo River~Pedi~Tandroy Malagasy~Chopi~Vilela~Tanosy Malagasy~Emok~Kgalagadi~Xetá~Pilagá~Maká~Nama (Namibia)~Mithaka~Bidyara~Lule~Paraguayan Sign Language~Fanagalo~Gureng Gureng~Yinggarda~Kabikabi~Pirriya~Lower-Nosop~Paraguayan Guaraní~Sumayela Ndebele~Chiripá~Gungabula~Ngaanyatjarra~Wangganguru~Kimda~Karruwali~Tsotsitaal~South African Sign Language~Swati~Mbyá Guaraní~Malgana~Camtho~Wakawaka~Lower Southern Aranda~//Xegwi~Yankunytjatjara~Tembey~Mandandanyi~Ronga~Yawarawarga~Margany~Xokleng~Pitjantjatjara~Gunya~Rapanui~Antakarinya~Lake Carnegie Western Desert~Guwar~Ngamini-Yarluyandi-Karangura~Nhanda~Wilson River (Grey Range)~Mangaia-Old Rapa~Kaingang~Santiago del Estero Quichua~Pimpama~Guwamu~Yagara-Jandai~Tweed-Albert~Mocoví~Danster !Ui~Bulloo River~Dieri~Wajarri~Bigambal~Condamine-Upper Clarence Bandjalang~Oorlams~Yandruwandha~Arabana~Gail~Southern Sotho~Badjirri~Zulu~Lower Richmond~Muruwari~Abipon~Middle Clarence Bandjalang~Badimaya~Guyambal~Hunsrik~Lesotho Sign Language~Yarli~Pirlatapa~Yugambal~Vaal-Orange~Nganyaywana~Yaygir~N||ng~Guyani~Pintiini~Kumbainggar~Yuwaalaraay-Gamilaraay~Kokata~Maragua~Elseng~Awyi~Hoti of East Seram~Ulumanda'~Boma Nord~Duvle-Wano-Pidgin~Yeretuar~Sissano~Rundi-Kitwa~Pekal~Palumata~Bambam~Nyindu~Fuliiru~Abawiri~Pagi~Wemale~Piru~Notsi~Bouni-Bobe~Kuot~Arop-Sissano~Bauni~Rombo~Elpaputih~Mamasa~Ainbai~Tremembé~Uni~Moksela~Araicu~Baham~Momu-Fas~Edopi~Manusela~Alune~Malol~Liana-Seti~Horuru~Luhu-Piru~Waris~Cutchi-Swahili~Benggoi~Masai~Fayu~Iau~Salas~Tumleo~Kaibobo~Sukuma~Sause~Kirikiri~Lihir~Kehu~Wogeo~Duvle~Lavatbura-Lamusong~Pannei~Bungku~Taushiro~Waritai~South Nuaulu~Bwisi~Rahambuu~Doutai~Walman~Paulohi~Waata~Northern One~Dengese~Boma Yumu~Lisela~Hukumina~Sowanda~Dao~Kap~South Wemale~Gamela of Viana~Olo~Machame~Masiwang~Andoa~Teluti~Manipa~Giryama~Imonda~Iquito~Daonda~Aushiri~Amahai~Kabore One~Yaur~Southern Pastaza Quechua~Ulau-Suain~Rejang~Auwe~Dakka~Mochi~Madak~Teke-Laali~Umeda-Punda~Kairiru~Mandar~Yalahatan-Haruru-Awaiya~Sepa (Indonesia)~Duri~Tunggare~Aruek~Lumbu~Inebu One~Molmo One~Mer~Alu-Sinagen~Lega-Mwenga~Kaure-Narau~Kayeli~Kodeoha~Yafi~Nukuria~Kamarian~Waru~Latu~Wolani~Taveta~Southern One~Molof~Senggi~Boma Nkuu~Seta~Isimjeega-Rootigaanga~Galu~Vunjo~Baibai~Rwa~Yagua~Ngubi~Taworta~Bobot~Narau~Auye~Buru (Indonesia)~Kwamtim One~Mairasi~Shuar~Aro-Mukweym-Orok~Uruangnirin~Seti~Elkei~Srenge~Joba~Abu' Arapesh~Yil~Mol~Kalamang~Bukiyip~Yeri~Sumbwa~Barok~Campalagian~Wano~Kombio~Bragat~Agi~Ningil~Peba~Yambes~Teke-Tyee~Kwomtari~Yangum Dey~Kahe~Amanab~Eitiep~Yau (Sandaun Province)~Col~Dera (Indonesia)~Omagua~Kapori~Nabi-Metan~Yangum Gel~Awtuw~North Kamrau~Au~Wom (Papua New Guinea)~Enrekang~Buruwai~Yangum Mon~Ak~Haruku~Muno~Yis~Hitu~Tulehu~Mufian~Namla~Urim~Saparua~Teke-Fuumu~Gnau~Tocantins Asurini~Minidien~Maiwa (Indonesia)~Wanap~Urat~Sagalla~Siliput~Ambrak~Seit-Kaitetu~Biem~Bati (Indonesia)~Kusu~Langue des Signes Zairoise~South Kamrau~Dubu~Nggem~Yerisiam~Wiarumus~Usku~Sateré-Mawé~Bumbita Arapesh~Ticuna~Mende (Papua New Guinea)~Asilulu~Nkutu~Nusa Laut~Beli (Papua New Guinea)~Boikin~Gweno~Indonesian Bajau~Terebu~Loja Highland Quichua~Laeko-Libuat~Bungain~Hungan~Kunyi~Karawa~Malimpung~Kaiep~Laha (Indonesia)~Mehek~Pará Arára~Ambonese Malay~Semimi~Angor~Dem~Cahuarano~Pouye~Mehek Sign Language~Moni~Nai~Yahang~Yaka (Congo)~Emumu~Kwanga~Tofanma~Patpatar~Karkar-Yuri~Elepi~Mbugwe~Wanib Sign Language~Larike-Wakasihu~Pass Valley Yali~Western Dani~Ha~Ambulas~Juwal~Kosadle~Komering~Taita~Auwon~South Barisan Malay~Yale~Amanayé~Pahi~Geser-Gorom~Ohendo~Odiai~Yansi~Walak~Heyo~Hadza~Lega-Shabunda~Kis~Kamasau~Namia~Ambelau~Urimo~Murik (Papua New Guinea)~Towei~Ekari~Kembra~Buraadiga~Hanga Hundi~Guajá~Kalou~Upper Grand Valley Dani~Pasi~Buna~Beembe~Ayi (Papua New Guinea)~Abau~Kopar~Keak~Sos Kundi~Sursurunga~Huambisa~Isanzu~Auslan~Bandjigali~Barranbinya~Kalaamaya~Korana~Phuthi~Ngiyambaa~Dyangadi~Xhosa~!Gã!ne~Afrikaans~Wirangu-Nauo~Kalarko-Mirniny~/Xam~Millcayac~Ngadjunmaya~Worimi~Nugunu (Australia)~Paakantyi~Xiri~Chilean Sign Language~Ngadjuri~Hawkesbury~Nyunga~Awabakal~Banggarla~Allentiac~Sydney~Chaná~Nauo~Güenoa~Lower Darling-Lower Lachlan~Wiradhuri~Upper Riverland~Western Victoria~Northern Sunraysia~Kaurna~Uruguayan Sign Language~Lower Riverland~Thurawal~Narungga~Argentine Sign Language~Northern Inland Yuin~Charrúa~Dhurga~Yorta Yorta~Pallanganmiddang~Narrinyeri~Southern Inland Yuin~Bunganditj~Dhudhuroa~Birrdhawal~Southern Coastal Yuin~Woiwurrung-Thagungwurrung~Wathawurrung~Warrnambool~Maori~Colac~Ganai~Mapudungun~Kakauhua~New Zealand Sign Language~Aasax~Kw'adza~Songa~Zimba~Gaikundi~Sengo~Watam~Koiwat~Burui~Tolaki~Kaamba~Amal~Taiap~Siawi~Yetfa~Mid Grand Valley Dani~Kaian~Kosarek Yale~Vili~Kwoma-Manambu Pidgin~Murkim~Angoram~Manam~Angguruk Yali~Borei~Kwoma~Tangga~Omurano~Duruma~Ngwii~Yalaku~Enya-Kindu~Nzadi~Lepki~Iteri~Amto~Xipaya~Xingú Asuriní~Awar~Wawonii~Aurê y Aurá~Nipsan~Kituba (Congo)~Yessan-Mayo~Konomala~Bosngun~Yameo~Ramoaaina~Damal~Asu (Tanzania)~Manambu~Unserdeutsch~Northeastern Timbira~Iraqw~Ama (Papua New Guinea)~Kwa South~Kowiai~Sepen~Wogamusin~Ambakich~Gorowa~Candoshi-Shapra~Maramba~Abu~Laari~Chenapian~Lower Grand Valley Dani~Kire~Nalca~Mfinu~Ngala~Guramalum~Wuumu-Mpuono~Monumbo~Iwam~Nakwi~Kimki~Chambri~Changriwa~Yerakai~Aruamu~Mayoruna-Tabatinga~Hauna Trade Language~Tetela~Yimas-Iatmul Pidgin~Mwakai~Iatmul~Kamoro~Doondo~Sepik Iwam~Kuanua~Bangubangu~Minigir~Bo (Papua New Guinea)~Mayoruna-Amazon~Pondi~Eipomek~Nduga~Ap Ma~Lilau~Matís~Nimo~Mala (Papua New Guinea)~Hupla~Kandas~Kabwari~Wagu~Lwel~Biwat~Bilur~Ulwa (Papua New Guinea)~Kinshasa Lingala~Walio~Barabayiiga-Gisamjanga~Kanggape~Berinomo~Miani~Saniyo-Hiyewe~Lampung Nyo~Pei~Urarina~Ding~Taulil~Nigilu~Pyu~Qaqet~Tanggu~Bisis~Mari (East Sepik Province)~Kairak~Label~Buginese~Mekmek~Butam~Papi~Watubela~Ninia Yali~Owiniga~Andarum~Bembe~Tabriak~Kaningra~Medebur~Cocama-Cocamilla~Nilamba~Maia~Ketengban~Suganga~Kapriman~Bun~Mauwake~Silimo~Wadaginam~Gorovu~Korupun-Sela~Korapun-Bromley~Nsong-Mpiin~Maiani~Bahinemo~Banda Malay~Tacunyape~Banaro~Nehan~Tanguat~Moresada~Nukumanu~Waskia~Yawiyo~Zula~Kulisusu~Suundi~Romkun~Watakataui~Bepour~Korak~Mawak~Seychelles Sign Language~Siar-Lak~Digo~Moere~Seselwa Creole French~Moronene~Kaur~Kowaki~Anamuxra~Yimas-Karawari Pidgin~Alagwa~Ura (Papua New Guinea)~Parakanã~Taloki~Alamblak~Kyenele~Awiakay-Karimba~Barem~Itutang-Inapang~Ngalum~Kominimung~Anam~Takia~Bushoong~Una~Muduapa~Pamosu~Hember Avu~Mian~Igana~Langi~Yimas~Mali~Mbugu~Sumariup~Breri~Teor~Peruvian Amazonian Spanish~Pal~Bentong~Manep~Yamben~Takuu~Bisorio~Mokati~Kobol~Shambala~Tuwari~Momina~Dhaiso~Niksek~Utarmbung~Gavak~Meakambut~Mum~Demushbo~Usan~Rao~Piame~Bikaru-Bragge~Nasal~Bargam~Makolkol~Magiyi~Yimas-Arafundi-Pidgin~Simbali~Chini~Uneapa~Momogo-Pupis-Irogo~Araweté~Tolai-Nakanai-Trade~Matukar~Buya~Yaben~Pará Gavião~Kopkaka~Garus~Karen~Yarawata~Yoidik~Manat~Ukuriguma~Yimas-Alamblak-Pidgin~Lele (Democratic Republic of Congo)~Asabano~Mosimo~Andai~Meramera~Wamas~Mayoruna-Jandiatuba~Sirva~Anor~Kioko~Vinza~Rapting~Lembena~Tapeba~Huilliche~Northwestern Tasmanian~Port Sorell~Ben-Lomond-Cape-Portland~North Midlands Tasmanian~Puelche~Oyster Bay-Big River-Little Swanport~South-Eastern-Tasmanian-Hinterland~Teushen~Bruny Island~Southwestern Tasmanian~Moriori~Chono~Tehuelche~Qawasqar~Segeju~Parawen~Samosa~Kwer~Nete~Murupi~Rempi~Sulka~Hewa~Tifal~Nend~Momuna~Awbono~Bulu (Papua New Guinea)~Hakö~Nobonob~Telefol~Kare (Papua New Guinea)~Bagupi~Haji~Mand~Nyamwezi~Luna~Urapmin~Saruga~Nake~Haruai~Arafundi-Enga Pidgin~Bondei~Morop-Dintere~Chamicuro~Mbala~Burumakok~Nyaturu~Silopi~Pinai-Hagahai~Diuwe~Yombe~Tangko~Aiome~Magi~Matepi~Kamaru~Makassar Malay~Gal~Utu~Kobon~Apali~Sempan~Wagi (Papua New Guinea)~Gedaged~Amaimon~Baimak~Nakai~Isebe~Oksapmin~Kol (Papua New Guinea)~Mbuun~Burunge~Panim~Bayono~Gumalu~Mawan~Lasalimu~Munit~Eastern Kikongo~Kalam~Komyandaret~Bau~Bilibil~Highland Konjo~Halia~Sandawe~Korowai~Sihan (Gum)~Gants~Amele~Tai~Pancana~Aguaruna~Tomoip~Tukang Besi North~Setaman~Arop-Lokep~Uya~Liabuku~Wolio~Tallán~Kein~Petats~Kur~Kumbewaha~Ketum~Marik~Girawa~Korubo~Aisi~Holoholo~Ogea~Bimin~Enggano~Tsaukambo~Jebero~Muna~Enga Sign Language~Solos~Duna~Coastal Konjo~Buyu~Banda (Indonesia)~Ipili~Duduela~Ninggerum~Akie~Maring~Wambon~Salampasu~Enga~Anjam~Mengen~Sumau~Kola~Luangiua~Sop~Faiwol~Male (Papua New Guinea)~Mindiri~Ngongo~Bongu~Bariai~Rerau~Kyaka~Yangulam~Arawum~Siroi~Danaru~Kwato~Bogaya~Kombai~Anem~Lusi~Kokenop Mandobo~Dumun~North Muyu~Sam~Amara~Bola~Narak~Sgi Bara~Sechuran~South-Central Koongo~Kolom~Ganglau~Tamnim Citak~Pele-Ata~Citak~Tinputz~Kove~Urigina~Hahon~Pulabu~Awad Bing~Nakanai~Kulsab~Neko~Wanggom~Kwese~Busoa~Yaosakor Asmat~Wab~Maleu-Kilenge~Kovai~Yabong~Zigula-Mushungulu~Melpa~Madi (Papua New Guinea)~Bebeli~Morike~Shawi~Kei~Saposa~Bai-Maclay~Kou~Kompane~Nekgini~Gwahatike~Phende~Saep~Ngaing~Kaimbulawa~Makasar~Konai~Molet~Mur Pano~Mbula~Teop~Gende~Asaro'o~Cia-Cia~Sausi~Forak~Ujir~Mandobo Atas~Lemio~Bulgebi~Tarairiu~Guya~Degenan~San Salvador Kongo~Mouk-Aria~Fembe~Songe~Luba-Lulua~Lampung Api~Kandawo~Wongo~Ma (Papua New Guinea)~Matsés~Tanda-Yagomi~Karnai~Tauya~Tanda~Muratayak~Muniche~Tukang Besi South~North Wahgi~Nii~Suku~Kesawai~Warkay-Bipim~Malalamai~Paumari~Rapoisi~Mutu~Ngulu~Biyom~Central Asmat~Gabutamon~Ronji~Nankina~Batuley~Domung~Dumpu~Rawa~Yout Wam~Isabi~Bonkiman~Iyo~Mamusi~Solong~Bo-Ung~Lamogai~Miu~Aekyom~Mangseng~Kailge Sign Language~Biyanjiida~Kuman~Mato~Dano~Papapana~Kubo~Suruí Do Pará~North Awyu~Malasanga~Yopno~Rotokas~Manombai~Umbu-Ungu~Lote~Sinasina Sign Language~Sio~Ramopa~Huli~Mari (Madang Province)~Asue Awyu~Yaka-Pelende-Lonzo~Weliki~Sawi~Aighon~Alacalufe-Central~Selk'nam~Haush~Alacalufe-Austral~Yámana~Angal~Wasembo~South Muyu~Gitua~Nukna~Gimi (West New Britain)~Kumukio~Selepet~Dom~Alekano~Tokano~Ufim~Kinalakna~Timbe~Som~Sialum~Kaulong~Yau-Nungon~Sinasina~Benabena~Selayar~Nomu~Central-Southern Timbira~Apinayé~Edolo~Wahgi~Abaga~Siane~Angal Heneng~Imbongu~Remo of the Blanco river~Beami~Mariri~Lawunuia~Wantoat~Samo~Karore~Komba~Sengseng~Petjo~Awara~Lambayeque Quechua~Kulina Pano~Chuave~Sarasira~Yaweyuha~Sakam~Ono~Torá~Lesing-Gelimi~Torau~Agarabi~Avaipa~Betawi~Samba~Binumarien~Bende~Golin~Askopan~Akolet~Simeku~Bannoni~Angal Enen~Uruava~Aiklep~Avau~Himarimã~Kamano~Doe~Salt-Yui~Kambaira~Chachapoyas Quechua~Atohwaim~Sukurum~Gusan~Apalik~Tuma-Irumu~Central Awyu~Nomane~Lorang~Onobasulu~Serua~Gadsup~Ma Manda~West Kewa~Sonde~Inoke-Yate~Yagaria~Dobel~Pisabo~East Kewa~Finongan~Migabac~Wampur~Nimi~Momare~Lola~Aghu~South Tairora~Mamaa~Wiru~Gogo~Ounge~Mandobo Bawah~Kayagar~Nek~Kagulu~Dedua~Sene~Kanite~Usarufa~Numanggang~Adzera~Koromira~Nuk~Nakama~Uri~Gimi (Eastern Highlands)~Kulungtfu-Yuanggeng-Tobo~Nabak~Sonia~Yonggom~Casuarina Coast Asmat~Tongwe~Sibe (Nasioi)~Nafi~Daantanai'~Katukína-Kanamarí~Laiyolo~Duwet~Ontenu~Kaluli~Naasioi~Mungkip~Kosena~Pare~Foi~Keyagana~Koba~Kâte~Gobasi~Apiaka-Tocantins~Kwere~Konongo-Ruwila~North Tairora~Burum-Mindik~Chonyi-Dzihana-Kauma~Musom~Awiyaana~Erave~Uisai~Waffa~Jeicó~Mese~Borong~Hibito~Odoodee~Mape~Marúbo~West Tarangan~Fasu~Capanahua~North Watut~Siwai~Fore~Tamagario~Kasua~Aribwaung~Awa (Papua New Guinea)~Dadibi~Fiwaga~Yaqay~Yabem~Wampar~Bugawac~Remo of the Jaquirana river~Aimele~Vaghua~Binji~Tami~Terei~Samberigi~Oweina~Kami (Tanzania)~Aribwatsa~Nila~Barakai~Karey~Kenati~Deni~Labu~East Tarangan~Língua de sinais de Caiçara~Pirahã~Kia River Awyu~Pimbwe~Tanzanian Sign Language~Suruahá~Varisi~Gorakor~Folopa~Mapos Buang~Luguru~Zaramo~Pawaia~Middle Watut~Ririo~Baruya~Sundanese~Isyarat Lama Cicendo~Patep~Vehes~Zenag~Carari~Kawacha~San Martín Quechua~Piu~Te'un~Kamasa~Kuni-Boazi~Sagala~Mangga Buang~Kawi~Sisiqa~Javanese~Edera Awyu~Dambi~Simbari~Javindo~South Watut~Mono-Alu~Safeyoka~Yamap~Kapin~Hote~Cajamarca Quechua~Barikewa~Kumalu~West Damar~Karami~Yagwoia~Angaataha~Kete~Lwalu~Panobo~East Damar~Shipibo-Conibo~Rumu~Menya~Susuami~Ankave~Iwal~Babatana~Kimbu~Kutu~Rungwa~Sensi~Katawixi~Congo Swahili~Júma~Kamula~Fordata~Ikobi~Kuruáya~Kalao~Kanyok~Remo of the Moa river~Standard Indonesian~Biangai~Nukuini~Pimenteira~Bian Marind~South Awyu~Zimakani~Ipiko~Bonerate~Northeast Kiwai~Omati~Tainae~Kariri~Mouwase~Wanam Yelmek~Kibiri~Poyanáwa~Kela (Papua New Guinea)~Cashinawa of the Tarauacá river~Riantana~Vidunda~Numbami~Cena~Ndengereko~Hamtai~Mubami~Kerewo~Dai~Roma~Purari~Seluwasan~Minanibai-Foia Foia~Madi~Perai~Morigi~Xoco~Keoru-Ahia~Akoye~Nawa~Mahigi~Hehe~Weri~Tugun~Yamdena~Zabana~Maklew~Isconahua~Dawera-Daweloor~Suena~Mebengokre~Hemba-Yazi~Trading Koriki~Hoyahoya-Matakaia~Yogyakarta Sign Language~Orokolo~Dibiyaso~Hoia Hoia-Ukusi-Koperami~North Babar~Ili'uun~Apiaká~Aputai~Doso~Opao~Yekora~Yei~Culli~Fipa~Tengger~Amam~Jakartan Sign Language~Taabwa~Bilua~Tenharim-Parintintin-Diahoi~Southern Yelmek~Maligo~Turumsa~Ndom~Bamu~Southeast Babar~Tairuma~Ari~Zia~Imroing~Panoan Katukína~Duke~Peranakan Indonesian~Kangean~Rufiji~Kaki Ae~Guhu-Samane~Laghu~Shanenawa~Tela-Masbuar~Mochica~Kimaama~Ghanongga~Emplawas~Kusaghe-Njela~Suki~Kisar~Toaripi~Imunga Trade Language~Gogodala~Oirata~Kunimaipa~Tabo~Quignam~Guliguli~Ioi Trade Jargon~Serili~Nyika (Tanzania)~East Masela~Holu~Blablanga~Central Masela~Marind~Kokota~Kabola~Lungga~West Masela~Selaru~Luang~Zazao~Adang~Katukína~Mbunga~Hoava~Leti (Indonesia)~Alorese~Roviana~Catuquinaru-Bach~Apurinã~Xipináwa~Reta~Adabe~Kedang~Waruna~Kula (Indonesia)~Mekeo~Kazukuru~Tambora~Osing~Swahili~Hamap~Kamang~Simbo~Cheke Holo~Mombum~Luba-Katanga~Nedebang~Sawila~Arammba~Bwile~Dororo~Abui~Trading Eleman~Blagar~Adonara~Bungu~Kaera~Palu'e~Sar (Indonesia)~Wersing~Wanda~Tauade~Gao~Balinese Malay~Balinese~Lewo Eleng~Lamaholot~Kafoa~Makayam~Koneraw~Binandere~Sangar~Teiwa~Sikaiana~Marovo~Kui (Indonesia)~Kata Kolok~Ile Ape~To'abaita~Lamatuka~Sangu (Tanzania)~Maku'a~Sota Kanum~Ndamba~Pukaunu~Klon~Mundurukú~Rema~Baelelea~Waboda~Were~Abom~Neme~Ughele~Central Lembata-Lewokukun~Larantuka Malay~Bughotu~Tereweng~Baramu~Baeggu~Sihuas Ancash Quechua~Fataluku~West Lembata~Eastern Atadei~Truká~Uamué~Dre~Lau~Bitur~Tuvalu~Western Pantar~Peripheral Lembata~Rembong-Wangka~Waima'a~Matumbi~Isyarat Lama Asli Bali~Lewotobi~Safwa~Culina~Manggarai~Mblafe-Ránmo~Marori~Bima~Corongo Ancash Quechua~Namut-Nginamanu~Sasak~Tetun Dili~Fataleka~Kepo'~Riung~Kambiwá~Galoli-Talur~Nen~Fuyug~Komodo~Southern Kiwai~Anta-Komnzo-Wára-Wérè-Kémä~Rajong~Makasae-Makalero~Timor Pidgin~Xukurú~Kuni~Nama (Papua New Guinea)~Morerebi~Vangunu~Waima~Sika~Tukudede~Li'o~Ewage-Notu~Cashibo-Cacataibo~Nage~Nauete~Ende~Sumbawa~Pogolo~Kilivila~Kairui-Midiki~Nambo~Gula'alaa~Kwara'ae~Idi-Taeme~Idaté~Habu~Kolor~Orokaiva~Ngad'a~Wipi~Warta Thuntai~Wala~Namat~Matanawí~Rongga~Ngkontar Baedi~Aeka~Lakalei~Mambwe-Lungu~Ruund~Kéo~Ngkontar Ngkolmpu~Yawanawa~Biage~North Marquesan~Nocamán~Smärky Kanum~Hunjara-Kaina Ke~Kánchá~Arikem~Lala~Kwaio~Ndwewe~Tuxá~Northern Conchucos Ancash Quechua~Kimbundu~Pankararú~Kemak~Vwanji~Fulniô~Ömie~Abadi~Amundava~Gela~Lavukaleve~Mountain Koiali~Korafe-Yegha~Māngarongaro~Pankararé~Agob-Ende-Kawam~Bine~Ese~Welaun~Toura (Papua New Guinea)~Tetum~Nyamwanga~Dori'o~Len~Namo~Savosavo~Bunak~Doghoro~Gaina~Arifama-Miniafia~Mbangala~Huamalíes-Dos de Mayo Huánuco Quechua~Hungu-Pombo~Malila~Mato Grosso Arára~Namiae~Gizrra~Muyuw~Mambae~'Are'are~Tokelau~Maisin~Bariji~Cholón~Kaninuwa~Magoma~Bena (Tanzania)~Gumawana~Budibud~Wiraféd~Southern Conchucos Ancash Quechua~Onjob~Baikeno~Hiri Motu~Paranawát~Iduna~Kinga~Koitabu~Machinga~Nawaru~Karitiâna~Diodio~Huaylas Ancash Quechua~Baruga~Tok Pisin~Mamboru~Koluwawa~Nyiha (Tanzania)~Boselewa~Iamalele~Solomon Islands Sign Language~Barai~Maiadomu~Kaxararí~Ghari~Lambya~Ucayali-Yurúa Ashéninka~Papua New Guinean Sign Language~Yareba~Bwaidoka~Grass Koiari~Nyiha (Malawi)~Galeya~Wewewa~Lengo~Doromu-Koki~Pijin~Baliledu-Buawa~Huallaga Huánuco Quechua~Molima~Ubir~Xerénte~Meriam~Minaveha~Moikodi~Sa'a~Malango~Dobu~Anakalang~Doga~Kodi~Chokwe~Anuki~Are~Motu~Mulaha~Uare~Wanukaka~Maiwa (Papua New Guinea)~Dima~Lamboya~Humene~Garo (Sumba)~Nyakyusa-Ngonde~Cashinahua~Gapapaiwa~Birao~Oroha~Tuxináwa~Longgu~Mwera (Chimwera)~South Marquesan~Aneme Wake~Talise~Uab Meto~Mapena~Ngindo~Sinaugoro~Ajyíninka Apurucayali~Bauwaki~Turaka~Margos-Yarowilca-Lauricocha Quechua~Karirí-Xocó~Panao Huánuco Quechua~Sharanahua~Kambera~Yaminahua~Ndali~Umanakaina~Wakoná~Maria (Papua New Guinea)~Kisi~Pangwa~Daga~Hula~Classical Quechua~Barasana-Eduria~Tidore~Busang Kayan~Carapana~East Makian~Nyore~West Nyala~Mwesa~Logooli~Angolar~Arapaso~Kisa~Cabiyarí~Lusengo~Gilbertese~Marama~Idakho-Isukha-Tiriki~Parauana~Bhele~Ugandan Sign Language~Yuhup~Sake~Meru~Lombi~Cofán~Sãotomense~Kabras~Jangkang~Tsotso~Waimaha~Bahau~Mualang~Siona-Tetete~Imbabura Highland Quichua~Sao Tome and Principe Sign Language~Ribun~Konzo~Marachi~Patani~Wanga~Saamia~Kele-Foma~Bongili~East Nyala~Bolango~Tuyuca~Soga~Boon~Tomini~Mboko~Siriano~Tariana~West Makian~Yaaku~Uirina~Suwawa~Macaguaje~Lauje~Wa'ikhana~Punan Merah~Keiyo~Sawai~Boano (Sulawesi)~Khayo~Tatuyo~Enya-Kisangani~Tooro~Tucano~Tugutil~Desano~Yabaâna-Mainatari~Hup~Miriti~Maba (Indonesia)~Terik~Tachoni~Gorontalo~Lubu~Mahongwe~Mongondow~Kereho~Mateq~Tugen~Ganda~Talinga-Bwisi~Bukusu~Curripaco~Dampelas~Cha'palaa~Tenggarong Kutai Malay~Duano~Adhola~Poke~Yurutí~Mvuba~Banjar~Kaiku~Bintauna~Benyadu'~Nandi~Dondo~Ternate~Modang~Amba (Uganda)~Boloki~Atacame~Xiriâna~Lolak~Kaidipang~Batak Mandailing~Aoheng-Seputan~Foma~Nyole~Lombo~Ngom~Kakua~Nias~Mapia~Ponosakan~Kayan Mahakam~Koreguaje~Loi-Likila~Vanuma~Nyoro~Bukar-Sadung Bidayuh~Iapama~Buol~Hobongan~Mendalam Kayan~Omejes~Taman (Indonesia)~Buli (Indonesia)~Colombian Inga~Sahu~Sabaot~Kota (Gabon)~Tama (Colombia)~Kapingamarangi~Nhengatu~Hema~Tonsawang~Borana-Arsi-Guji Oromo~Masaaba~Tunni~Mba~Kotiria~Benga~Ratahan~Dibole~Tobelo~Pisamira~Chimwiini~Gwere~Mbo (Democratic Republic of Congo)~Camsá~Totoli~Markweeta~Kenyi~Kao~Bila~Biatah Bidayuh~Bali (Democratic Republic of Congo)~Teso~Bafoto~Mapidian-Mawayana~Sara Bakati'~Moingi~Pagu~Awa-Cuaiquer~Dabarre~Carijona~Waioli~Tontemboan~Zamba~So (Democratic Republic of Congo)~Remun~Rara Bakati'~Tondano~Syan~Bukat~Lese~Yãnoma~Ngiti~Belueli~Embaloh~Cubeo~Ndobo~Singapore Sign Language~Riuk Bekati'~Kupsabiny~Balau~Tring~Gamkonora~Molengue~Punan Aput~Batanga~Tombulu~Modole~Northwestern Lingala~Basap~Ruuli~Wahau Kayan~Yarí~Bantik~Pauxiana~Ngombe (Democratic Republic of Congo)~Orang Seletar~Tabaru~Kendayan-Belangin~Mandahuaca~Anauyá~Manado Malay~Mikaya-Bambengangale-Baluma~Apalaí~Bera~Ibu~Waiwai~Tonsea~Boko (Democratic Republic of Congo)~Barbacoas~Seki~Ndaka~Bau-Jagoi Bidayuh~Eastern Lowland Kenyah~Pökoot~Kango (Tshopo District)~Samburu~Principense~Mbesa~Batak Angkola~Taruma~Laba~Berau Malay~Pidgin Bobangi~Yanomamö~Bomitaba~Bomwali~Bekwil~Yaroame~Ngumbi~Fang (Equatorial Guinea)~Wayampi~Seru~Kumam~Salumá~Balobo~Baba Malay~Kayan River Kayan~Borna (Democratic Republic of Congo)~Babango~Baniva de Maroa~Ngelima~Pomo-Kweso~Jiiddu~Central Malay~Efe~Orang Kanaq~Egbuta~Yambe~Baré~Nyali~Dhivehi~Loloda-Laba~Segai~Libinza~Mawayana~Bomboli-Bozaba~Dongo Kresh~Che~Laal~Panawa~Chaari~Tupuri~Wali (Ghana)~Gizey~Dokshi~Dogoso~Duguri~Amira~Luri~Kamo~Masana~Nzanyi~Tulai~Dera (Nigeria)~Pongu~Mangas~Asu (Nigeria)~Paliyan~Boor~Ngwaba~Sankaran Maninka~Tiverighotto~Gafat~Batak~Kwang~Janji~Gudu~Cerma~Yaio~Galambu~Cara~Baga Koga~Ikulu~Pesse~Piti~Sharwa~Kir-Balar~Zeem~Moken~Kuturmi~Gurmana~Tsuvan~Huetar~Dir-Nyamzak-Mbarimi~Beele~Ditammari~Kizamani~Kaansa~Rishiwa~Mazagway~Vishavan~Kawaway~Ju~Boga~Dogosé~Chimila~Dulbu~Jere~Paasaal~Bauchi~Cumanagoto~Ajawa~Gude~Idon~Vori~Zul~Buli (Bauchi State)~Zangwal~Ejuele~Tala~Miltu~Konni~Basa-Gurmana~Jimi (Cameroon)~Ngangam~Kinabalian~Cuba~Gula Iro~Shau~Iku-Gora-Ankwa~Bu (Zaranda)~South Giziga~Anufo~Bina (Nigeria)~Salka-Tsishingini~Fania~Ga'anda~Ganza~Gula (Chad)~Daza~Cuyonon~Dissa-Canton Mufa~Amo~Hungworo~Venezuelan Sign Language~Bassa-Kontagora~Lafofa~Yara~Gyaazi~Daba~Muthuvan~Bana~Huba~Giiwo~Hwana~Lopa~Mina (Cameroon)~Palenquero~Mampruli~Gbiri-Niragu~Hiligaynon~Susu~Gyem~Kwaami~Sanga (Nigeria)~Trinidadian Creole English~Central Dagaare~Gadang~Bissa~Kaivi~Gera~Jumjum~Vono~Kono (Nigeria)~Lemoro~Shama-Sambuga~Malaryan~Mbelime~Dyula~Bimoba~Bure~Kagayanen~Mbedam~Malasar~Zizilivakan~Izora~Kurama~Geruma~Bura Sign Language~Lere~Baga Sitemu~Kirya-Konzel~Hya~Bura-Pabir~Labir~Colonia Tovar German~Senar de Kankalaba~Mala Malasar~Fungwa~Dungu~Tumi~Krongo~Boko (Benin)~Nateni~Tamil~Jara~Shiki~Sheni-Ziriya~Pukur~Agutaynen~Sara Kaba~Marghi South~Fali~Jalkunan~Japrería~Zumaya~Rogo~Gavar~Mofu-Gudur~Jirajaran~Ruma~Laru (Nigeria)~Buli (Ghana)~Mala (Nigeria)~Dagik~Zan Gula~Warnang~Waama~Kakabe~Extreme North Cameroon Sign Language~Sarua~Nggwahyi~Buwal~Palen~Kubi~Western Karaboro~Deno~Tumulung Sisaala~Tumtum~Cuvok~Tasomi-Tata~Kamwe~Berta~Central Tagbanwa~Bon Gula~Argobba~Modern Trinidad and Tobago Sign Language~Porohanon~North Giziga~Mefele~Mixifore~Koke~North Mofu~Önge~Baybayanon~Arhuaco~Notre~Kutto~Eastern Acipa~Turka~Natioro~Tiefo-Daramandugu~Ngile~Lame~Kpeego~Northern Burun~Samue~Jimi (Nigeria)~Ko~Merey~Maléku Jaíka~Kankuamo~Dugwor~Siri~Baga Manduri~Jowulu~Reshe~Mbuko~Ho Chi Minh City Sign Language~Hun-Saare~Molo~Moloko~Eravallan~Chrau~Baangi~Kakihum~Kinaray-a~Chorotega~Zulgo-Gemzek~Vemgo-Mabas~Lumun~Dyan~Putai~Tsuvadi~Katcha-Kadugli-Miri~Paraujano~Viemo~Musgu~Tiefo-Nyafogo-Numudara~Urali of Idukki~Shatt~Mawa (Nigeria)~Mbulungish~Western Sisaala~Nabit~Muyang~Sa'och~Landoma~Southern Toussian~Mada (Cameroon)~Krio~Acheron~Tocho~Ciwogai~Sukur~Cibak~Bolgo~Baldemu~Moro~Duungooma~Mburku~Matal~Malayo~Kelo~Gamo-Ningi~Marghi Central~Hdi~Mafa~Vame~Cogui~Moba~Wuzlam~Barain~Kantosi~Logol~Awngi~Gvoko~Hausa States Fulfulde~Siamou~Old Tamil~Kariya~Kanga~Pa'a~Dek~Parkwa~Phuie~Lamang~Tera~Biali~Nalu~Cicipu~Mokole~Northern Dagara~Northern Gumuz~Dghwede~Kadar~Muduga~Magajingari Sign Language~Allar~Damakawa~Kudu-Camo~Kasem~Sissala of Burkina Faso~Farefare~Tira~Guduf-Gava~Kanyaki-Kagbaaga-Kajoko Bidyogo~Otoro~Torona~Seeku~Baygo~Cineni~Maasina Fulfulde~Northern Toussian~Glavda~Jalking~Majera~Hausa~Ati~Attapady Kurumba~Buamu~Diri~Warji-Gala~Logorik~Sìcìté Sénoufo~Toram~Keiga~Aka~Bantayanon~Tobagonian Creole English~Sulod~Thachanadan~Shwai~Shanga~Eastern Cham~Caquetio~Mullu Kurumba~Ebang~Southern Roglai~Saba~Badaga~Wandala~Kibet~Coyaima~Alu Kurumba~Aranadan~Jina~Dzùùngoo~Kurumba, Kannada~Tese~Laru (North Sudan)~Wayuu~Capiznon~Cwi Bwamu~Toda~Lute~Tulishi~Sokoro~C'lela~Biafada~Gaam~Bole~Waray (Philippines)~Tamki~Kota (India)~Maaka~Jonkor Bourmataguil~Jennu Kurumba~Maundadan Chetti~Southern Nuni~Mogum~Maa~Bagirmi~Kamona Bijogo~Julud~Daats'iin~Ut-Main~Jahanka~Southern Bobo Madaré~Sentinel~Aklanon~Cambodian Sign Language~Lagwan~Muskum~Kyenga~Kalanadi~Jarawa (India)~Supyire Senoufo~Pathiya~Betta Kurumba~Uncunwee~Koho~Cacgia Roglai~Láá Láá Bwamu~Chru~Dendi (Benin)~Wayanad Chetti~Gourmanchéma~Andaman Creole Hindi~Kenga~Dagaari Dioula~Budeh Stieng~Koalib-Rere~Mabire~Amharic~Tima~Paniya~Mawa (Chad)~Kujarge~Bankagooma~Kunduvadi~Nanerigé Sénoufo~Malgwa~Jilbe~Central Kanuri~Ubi~Katla~Gwamhi-Wuri~Balanta-Kentohe~Kurichiya~Winyé~Bolon~Temein~Gule~Tarjumo~Guinea-Bissau Sign Language~Wali (Sudan)~Mukulu~Papel~Bidiyo~Suoy~Weyto~Sholaga~El Hugeirat~Mossi~Tegali~Mser~Bulo Stieng~Dar Sila Daju~Barikanchi~Ngamo~Grenadian Creole English~Birgit~Tagoi~Dilling~Fur~Caluyanun~Central Khmer~Karko~Afade~Southern Mnong~Calamian Tagbanwa~Akakora~Ama (Sudan)~Ngizim~Chadian Sign Language~Dar Daju Daju~Bapen~Northern Nuni~Morom~Dangaleat~Kadaru~Tingal~Pular~Sinyar~Maslam~Northern Roglai~Masbatenyo~Vaagri Booli~Zirenkel~Afar~Migaama~Apucikwar~Somray of Battambang-Somre of Siem Reap~Kodava~Kajakse~Shuwa-Zamani~Nicaraguan Sign Language~Dar Fur Daju~Mankanya~Filipino~Ratagnon~Inonhan~Arame-Gubaare~Bainounk-Gujaher~Ravula~Kudiya~Ejamat~Ngala of Lake Chad~Akabo~Burkina Faso Sign Language~Keerak~Jaya~Akabea~Bomu~Eastern Mnong~Romblomanon~Hanunoo~Kasanga~Northern Bobo Madaré~Inabaknon~Lyélé~Nicaragua Creole English~Afitti~Xamtanga~Bassari-Tanda~Subtiaba~Dair~Western Cham~Kuwaataay~Bih~Papiamento~Mamara Senoufo~Soqotri~Berakou~Birked~Bainouk-Samik~Jola-Esulalu~Karekare~Bantoanon~Chong of Chanthaburi~Bandial~Gubeeher-Gufangor-Gubelor~Malgbe~Balanta-Ganja~Wamey~San Andres Creole English~Mpade~Gibanawa~Central Chong~Mudu Koraga~Central Mnong~Buhid~Jaad-Badyara~Langue de Signes Malienne~Akarbale~Waray Sorsogon~Kugere-Kuxinge~Mubi~Irula of the Nilgiri~Southern Samo~Marka~Akakol~Bedik~Jola-Fonyi~Babalia Creole Arabic~Gusilay~Naba~Bade~Duwai~Kraol~Tulu~Qimant~Mandinka~Mansoanka~Western Tawbuid~Mandjak~Mlomp~Masbate Sorsogon~Akakede~Zarma-Kaado~Bainouk-Gunyaamolo-Gutobor~Maba (Chad)~Eastern Tawbuid~Bambara~Korra Koraga~Ulwa~Mel-Khaonh~Rade~Karon~Tadyawan~Matagalpa~Sorsogon Ayta~Okojuwoi~Butler English~Buduma~Masmaje~Alangan~Matya Samo~Soninke~Surbakhal~Bajan~Akajeru~Marfa~Karanga~Kita Maninkakan~Maya Samo~Inland-Buhi-Daraga Bikol~Northeast Bainounk~Thai Song~Haroi~Upper Guinea Crioulo~Vincentian Creole English~Old Kannada~Kendeje~Masalit~Providencia Sign Language~Pana (Burkina Faso)~Iraya~Iriga Bicolano~Old Khmer~Chamorro~Gambian Sign Language~Mt. Iriga Agta~Mt. Iraya Agta~Samre of Siem Reap~Akacari~Massalat~Kobiana~Gambian Wolof~Mangue~Manga-Dagera Kanuri~Lenca-Salvador~Tampuan~Western Maninkakan~Kannada~Pear~Kalamsé~Jarai~Tomo Kan Dogon~Bellari~Isarog Agta~Ta'izzi-Adeni Arabic~Lenca-Honduras~Coastal-Virac Bikol~Salvadoran Sign Language~Sininkere~Cacaopera~Old Bangkok Sign Language~Coastal-Naga Bikol~Thai Sign Language~Kaco'~Mimi-Gaudefroy~Pulaar~Hainyaxo Bozo~Kanembu~Pipil~Sereer~Tay Boi~Northern Catanduanes Bicolano~Assangori~Tawallammat Tamajaq~Koromfé~Bahnar~Kagoro~Tagalog~Tengou-Togo Dogon~Xinca-Guazacapan~Xinca-Chiquimulilla~Mararit~Xaasongaxango~Tavoyan~Alabat Island Agta~Tiéyaxo Bozo~Mayangna~Xinca-Sinacantan~Ampari Dogon~Camarines Norte Agta~Miisiirii~Jamsay Dogon~Thai~Xinca-Yupiltepeque~Tamasheq~Western Niger Fulfulde~Tumari Kanuri~Ternateño~Mimi-Nachtigal~Tama (Chad)~Romam~Donno So Dogon~Xinka-Jumaytepeque~Kolum So Dogon~Lamam~Mombo Dogon~Penange~Toro So Dogon~Bataan Ayta~Mbour Sign Language~Bunoge Dogon~Rengao~Kaqchikel~Northern Khmer~Kaqchikel, Akatenango Southwestern~Kaqchikel, Northern~Kaqchikel, Santa María de Jesús~Kaqchikel, Santo Domingo Xenacoj~Kaqchikel, South Central~Kaqchikel, Southern~Kaqchikel, Western~Kaqchikel, Yepocapa Southwestern~Nanga~Tebul Sign Language~Guatemalan Sign Language~K'iche'~Todrah~Dogul Dom Dogon~Kunama~Monom~Brao~Honduras Sign Language~Saafi-Saafi~Hatang Kayi~Yanda Dom Dogon~Hre~Tz'utujil~Kakchikel-K'iche' Mixed Language~Tebul Ure Dogon~Ana Tinga Dogon~Tol~Kuy~Chadian Arabic~The~Sou~Poqomam~Lebu Wolof~Saho~Amdang~Tommo So Dogon~Tiranige Diga Dogon~Sedang~Ben Tey Dogon~Halang~Midob~Noon~Qatabanian~Mam~Bangime~Ambala Ayta~Ch'orti'~Meemul Ch'aab'al~Palor~Umiray Dumaget Agta~Nyeu~Katua~Najamba-Kindige~Kayong~Ndut~Lehar~Ugong~Pampanga~Mag-Indi Ayta~Halang Doan~Tetserret~Judeo-Yemeni Arabic~Douentza Sign Language~Kabuverdianu~Bankan Tey Dogon~Toro Tegu Dogon~Achi~Haraza~Central-Eastern Niger Fulfulde~Nyaheun~Ong-Ir~Mískito~Cua~Southern Alta~Pwo Eastern Karen~Mag-Anchi Ayta~Carolinian~Sipacapense~Botolan Sambal~Jeh~Tanapag~Wolof~Tondi Songway Kiini~Laven~Goan Konkani~Sacapulteco~Berbey Sign Language~Humburi Senni Songhay~Lawi~Nara~Aguacateco~Tigrinya~Garifuna~Yemeni Sign Language~Poqomchi'~Poqomchi', Western~Island Carib~Uspanteco~Sapuan~Pattapu~Q'eqchi'~Saint Lucian Creole French~Nebaj Shared Homesign Systems~Abenlen Ayta~Sabaic~Western Jicaque~Takua~Hadrami Arabic~Mocho~Ixil~Tektiteko~Tiemacèwè Bozo~Tareng~Mon~Cholti~Jenaama Bozo~Trieng~Hadrami~Alak~Tinà Sambal~Akateko~Chicomuceltec~Kriang-Khlor~Khlor~Sanaani Arabic~Popti'~Q'anjob'al~Northern Alta~Ir~Dahalik~Pochutec~Dazaga~Bilin~Western Katu~Pech~Old Cham~Chuj~Loxicha Zapotec~Eastern Katu~Chenchu~Xadani Zapotec~Santiago Xanica Zapotec~Nyahkur~Lower Ta'oih~Iloko~Pangasinan~Lowland Oaxaca Chontal~Xanaguía Zapotec~Northeastern Thai~Santa María Quiegolani Zapotec~Ozolotepec Zapotec~San Baltazar Loxicha Zapotec~Lapaguía-Guivini Zapotec~Zacatepec Chatino~Nopala Chatino~Old Telugu~Southern Katang~Tututepec Mixtec~Coatlán Zapotec~Minaean~Mixtepec Zapotec~Northern Katang~Highland Oaxaca Chontal~Upper Ta'oih~Kasiguranin~Tagdal~Koyra Chiini Songhay~Phuong~Santa María del Mar Huave~Casiguran-Nagtipunan Agta~Cuixtla-Xitla Zapotec~San Agustín Mixtepec Zapotec~Jamiltepec Mixtec~Eastern Highland Chatino~Western Highland Chatino~Tojolabal~Amatlán Zapotec~San Vicente Coatlán Zapotec~San Francisco del Mar Huave~Tataltepec Chatino~Tlacolulita Zapotec~San Juan Quiahije Chatino Sign Language~Pinotepa Nacional Mixtec~I-Wak~Guadeloupe-Martinique Creole French~Bolinao~Tayabas Ayta near Lucena City in Western Quezon~Ahin-Kayapa Kalanguya~Isinai~Pacoh~Quioquitani-Quieri Zapotec~San Dionisio del Mar Huave~Mopan~Bay Islands Sign Language~Ilongot~Tequistlateco Chontal~Arta~Chayuco Mixtec~Ibaloi~Yautepec Zapotec~Telugu~Isthmus Zapotec~San Juan Colorado Mixtec~Kupia~Western Bru~Texmelucan Zapotec~Ipalapa Amuzgo~San Pedro Amuzgos Amuzgo~Zenzontepec Chatino~Talieng~Soltec~Gaddang~Coatecas Altas Zapotec~Karao~Lambadi~Lachiguiri Zapotec~Ixtayutla Mixtec~Teojomulco Chatino~Tzotzil~Tzeltal~Tzotzil, Chamula~Tzotzil, Chenalhó~Tzotzil, Huixtán~Tzotzil, San Andrés Larrainzar~Tzotzil, Zinacantán~Amoltepec Mixtec~Chimalapa Zoque~Chiapanec~Ayoquesco Zapotec~Tuwali Ifugao~Zaniza Zapotec~Tadaksahak~Santa María Zacatepec Mixtec~Yogad~Keley-i Kallahan~Lachixío Zapotec~Guevea De Humboldt Zapotec~Quiavicuzas Zapotec~Zinacantec family homesign~Azoyú Me'phaa~San Pedro Quiatoni Zapotec~Guerrero Amuzgo~Ometepec Nahuatl~Itundujia Mixtec~Tasawaq~Yangon Myanmar Sign Language~Mehri~Petapa Zapotec~Yoloxochitl Mixtec~Zenaga~Ocotlán Zapotec~Batad Ifugao~Alipur Sign Language~Chichicapan Zapotec~Tilquiapan Zapotec~Kankanaey~Totomachapan Zapotec~Mitla Zapotec~Elotepec Zapotec~Yosondúa Mixtec~El Alto Zapotec~Asunción Mixtepec Zapotec~Güilá Zapotec~Santa Inés Yatzechi Zapotec~Juquila Mixe~Amganad Ifugao~Sô~Jabal Razih~Ban Khor Sign Language~Philippine Sign Language~Quetzaltepec Mixe~Tayart Tamajeq~Meroitic~Coatlán Mixe~Huitepec Mixtec~Isthmus Mixe~Tlahuitoltepec Mixe~Tacahua-Yolotepec Mixtec~Ayutla Mixtec~Southwestern Tlaxiaco Mixtec~San Miguel Piedras Mixtec~Santa Lucía Monteverde Mixtec~Mayoyao Ifugao~Paranan~Zaachila Zapotec~Mazatlán Mixe~Sindihui Mixtec~Lacandon~Itza'~Tlazoyaltepec Mixtec~Yutanduchi Mixtec~Eastern-Southern Bontok~Western Tlacolula Valley Zapotec~Santo Domingo Albarradas Zapotec~Santa Catarina Albarradas Zapotec~San Miguel El Grande Mixtec~Agta-Pahanan~Jitotolteco~Albarradas Sign Language~Peñoles Mixtec~Antigua and Barbuda Creole English~Atatláhuca Mixtec~Dhofari Arabic~Central Bontoc~Tejalapan Zapotec~Balangao~Acatepec Me'phaa~Northern Kankanay~Tamazola Mixtec~Eastern Bru~Cajonos Zapotec~Ocotepec Mixtec~Tijaltepec Mixtec~Copala Triqui~Teita-Tataltepec Mixtec~Mazaltepec Zapotec~Mitlatongo Mixtec~Chicahuaxtla Triqui~Madukayang Kalinga~North Central Mixe~Yatzachi Zapotec~Metlatónoc Mixtec~Zoogocho Zapotec~Southeastern Nochixtlán Mixtec~Malinaltepec Me'phaa~Yalálag Zapotec~Upper Tanudan Kalinga~Central-South Chiapas Zoque~Hobyót~Sinicahua Mixtec~Ga'dang~Butbut Kalinga~Yucunicoco Mixtec~San Martín Itunyoso Triqui~Beja~Maeng Itneg~Alacatlatzala Mixtec~Southeastern Ixtlán Zapotec~Tabaa Zapotec~Yucuañe Mixtec~Magdalena Peñasco Mixtec~Yatee Zapotec~Jibbali~Faifi~Bangad~Northeast Chiapas Zoque~Western Juxtlahuaca Mixtec~Lealao Chinantec~Tlacoapa Me'phaa~Mixtepec Mixtec~Yareni Zapotec~Tanudan Kalinga~Tigre~Juxtlahuaca Mixtec~Diuxi-Tilantongo Mixtec~Ulterior-Mixe~Pwo Western Karen~Northern Chiapas Zoque~Alcozauca Mixtec~Yerukula~Dupaninan Agta~Lubuagan Kalinga~Belize Kriol English~Khua~Aloápam Zapotec~Tidaá Mixtec~Ibanag~Sierra de Juárez Zapotec~Moyadan Itneg~Choapan Zapotec~Rincón Zapotec~Mukha-Dora~Masadiit Itneg~Saek~Villa Viciosa Agta~Northern Tlaxiaco Mixtec~Beria~Chol~Chol, Tila~Phuan~Silacayoapan Mixtec~Quiotepec Chinantec~Banao Itneg~Lalana Chinantec~Soyaltepec Mixtec~Comaltepec Chinantec~Binongan Itneg~Limos Kalinga~Apasco-Apoala Mixtec~Tezoatlán Mixtec~Inlaod Itneg~Yoy~Tepinapa Chinantec~Chochotec~Mabaka Valley Kalinga~Koya~Chut~Ozumacín Chinantec~Tepetotutla Chinantec~Nguôn~Cacaloxtepec Mixtec~Itawit~Phu Thai~Tepeuxila Cuicatec~Ixcatec~Thavung~Arem~Valle Nacional Chinantec~Sochiapam Chinantec~Sudanese Arabic~Adasen~Northwest Oaxaca Mixtec~Malaweg~Central Guerrero Nahuatl~Sayula Popoluca~Tlacoatzintepec Chinantec~Palantla Chinantec~Dicamay Agta~Bathari~Texistepec Popoluca~Oluta Popoluca~Teutila Cuicatec~Maleng~Usila Chinantec~Marathi~Tabasco Nahuatl~Isthmus-Cosoleacaque Nahuatl~Katabaga~Central Cagayan Agta~Faire Atta~S'gaw Karen~Jamaican Sign Language~Old Marathi~Phrae Pwo Karen~Pwo Northern Karen~Tedaga~Virgin Islands Creole English~Coatzospan Mixtec~Jamaican Country Sign Language~Chiquihuitlán Mazatec~Chiltepec Chinantec~Ojitlán Chinantec~Kuan~Jalapa De Díaz Mazatec~Cuyamecalco Mixtec~Mazatlán Mazatec~Ayautla Mazatec~Cuitlatec~Kotia-Adivasi Oriya-Desiya~Reli~Jamaican Creole English~Mezontla Popoloca~Ixcatlán Mazatec~Chazumba Mixtec~Northern Gondi~Tabasco Chontal~Mpi~Northern Oaxaca Nahuatl~Highland Popoluca~San Jerónimo Tecóatl Mazatec~Isthmus-Mecayapan Nahuatl~Katkari~Pudtol Atta~Southern Puebla Mixtec~Isnag~San Juan Atzingo Popoloca~Isthmus-Pajapan Nahuatl~Huautla Mazatec~Konda-Dora~Mudhili Gadaba~Puebla and Northeastern Mazatec~Taino~Soyaltepec Mazatec~Hassaniyya~Samvedi~Tsat~Coatepec Nahuatl~Michoacán Nahuatl~Virgin Islands Dutch Creole~San Felipe Otlaltepec Popoloca~Imeraguen~Coyotepec Popoloca~Bodo Gadaba~Kaikadi~Santa Inés Ahuatempan Popoloca~Laos Sign Language~Yong~Southeastern Puebla Nahuatl~Konkan Marathi~Sierra Negra Nahuatl~Puerto Rican Sign Language~Pamplona Atta~Palu~Yangbye~Haitian Sign Language~Mlabri~Jiamao~Tai Pao~Pottangi Ollar Gadaba~Gata'~Tlamacazapa Nahuatl~Santa María La Alta Nahuatl~Chigmecatitlán Mixtec~Orizaba Nahuatl~Tay Khang~San Luís Temalacayuca Popoloca~Western Kayah~Phudagi~Savara~San Marcos Tlalcoyalco Popoloca~Dandami Maria~Adilabad Gondi~Central Puebla Nahuatl~Old Nubian~Yucatec Maya~Hung~Haitian~Hlai~Paku Karen~Northern Thai~Chiangmai Sign Language~Dominican Sign Language~Kuvi~Tetelcingo Nahuatl~Huaxcaleca Nahuatl~Haitian Vodoun Culture Language~Mok~Morelos Nahuatl~Yintale Karen~Ibatan~Tai Dam~Desiya~Bwe Karen~Epigraphic Mayan~Lao~Eastern Lawa~Wewaw~Korlai Portuguese~Prai~Mobwa Karen~Duruwa~Brek Karen~Bodo Parja~Gorum-Parenga~Juray~Bilma-Mowar Kanuri~Lua'~Sora~Tlaxcala-Puebla-Central Nahuatl~Tai Pao (Retired)~Bondo~Manumanaw Karen~Maharastri Prakrit~Tai Do-Mene-Yo~Kui (India)~Ixtenco Otomi~Cun-Nadou~Purepecha~Bhatri~Mal~Temascaltepec Nahuatl~Old Cayman Sign Language~Pengo~O'du~Tho~San Francisco Matlatzinca~Theen~Atzingo Matlatzinca~Aheri Gondi~Pray 3~Tilapa Otomi~Paisaci Prakrit~Geba Karen~Rien~Kayan Lahwi~Western Highland Purepecha~Temoaya Otomi~Khün~Hawai'i Creole English~Hawaiian~Harsusi~Tai Thanh~Geko Karen~Southeastern Kolami~Mro Chin~Michoacán Mazahua~Central Mazahua~Mexican Sign Language~Hainanese~Maria (India)~Western Lawa~Estado de México Otomi~Waddar~Western Ong-Be~Eastern Kayah~Eastern Ong-Be~Phong-Kniang~Pardhi~Budu~Motembo-Kunda~Arma~Kanowit-Tanjong Melanau~Lobala~Yasa~Gungu~Iban~Cauca~Mabaale~Batak Karo~Gorap~Liko~Lango (Uganda)~Uma' Lasan~Ndolo~Baka (Cameroon)~Bamwe~Kaxuiâna~Baniwa do Icana~Ngombe-Bangandu~Malacca-Batavia Portuguese Creole~Lendu~Budza~Bendi~Malaccan Creole Malay~Dzando~Ndrulo~Sibu Melanau~Limassa~Asoa~Rendille~Punan Bah-Biau~Garre~Njyem~Galela~Bukitan~Batak Toba~Alur~Ndunga~Kwasio~Impfondo~Bomboma~Ukit~Sajau-Latti~Karamojong~Bolondo~Gyele~Sekapan~Atorada~Yanomám~Simeulue~Batak Dairi~Papiu Yanomama Sign Language~Central Melanau~Trió~Southern Ngbandi~Daro-Matu Melanau~Mangbetu~Totoro~Guambiano~Soo~Wapishana~Bwa~Páez~Jakun~Punan Batu 1~Nukak Makú~Sihan~Negeri Sembilan Malay~Mamvu~Ndo~Litoka~Sikule~Tinigua~Besisi~Rejang Kayan~Lahanan~Mangbutu~Runa~Bolongan~Tamanaku~Wayana~Temuan~Kajaman~El Molo~Mayogo~Mongoba-Kazibati~Yango~Semelai~Cumeral~Ligenza~Punan Tubu~Southern Ma'di~Guayabero~Warekena do San Miguel~Ukhwejo~Yavitero-Pareni~South Central Banda~Malaysian Sign Language~Ndyuka-Trio Pidgin~Dongo~Nyanga-li~Gbati-ri~Ngbaka Minagende~Sanskrit~Zacatlán-Ahuacatlán-Tepetzintla Nahuatl~Chaungtha~Chinbon Chin~Yinchia~Manda (India)~Northwestern Kolami~Sumtu Chin~Northern Puebla Nahuatl~Querétaro Otomi~Filomeno Mata Totonac~Eastern Muria~Highland Puebla Nahuatl~Lahta-Zayein Karen~Far Western Muria~Yecuatla Totonac~Lahta Karen~Pa'o Karen~Mezquital Otomi~Upper Necaxa Totonac~Western Muria~Tecpatlán Totonac~Khmu~Pu Ko~Coahuitlán Totonac~Mün Chin~Halbi~Chhattisgarhi~Highland Totonac~Intha-Danu~Daman-Diu Portuguese~Lamet~Taungyo~Nahari~Tenango Otomi~Tai Daeng-Meuay~Ozumatlán Totonac~Coca~Danau~Yucatec Maya Sign Language~Khumi Awa Chin~Rakhine~Kamar~Coyutla Totonac~Dungar Varli~Kukna~Papantla Totonac~Eastern Highland Otomi~Huehuetla Tepehua~Parsi~Con~Xicotepec De Juárez Totonac~Vietnamese~Leizhou Chinese~Pisaflores Tepehua~Tlachichilco Tepehua~Varhadi-Nagpuri~Texcatepec Otomi~Daai Chin~Muong~Pyen~Itbayat~Dhanki~Laopang~Burmese~Phunoi~Iu Mien~Chittagonian~Rohingya~Bhili~Haiphong Sign Language~Bisu~Chodri~Ksingmul~Algerian Saharan Arabic~Lodhi~Nung (Viet Nam)~Southern Pame~Odia~Hanoi Sign Language~Lü~Eastern Huasteca Nahuatl~Dhodia-Kukna~Kiorr~Gamit~Khuen~Central Huasteca Nahuatl~Old Burmese~Luma~Nihali~Lahu Shi~Sambalpuri~Pauri Bareli~Akha~Juang~Bhalay~Lahu~Bhunjia~Kenuzi-Dongola~Chichimeca-Jonaz~Khandesi~Burma Pyu~Eastern Khumi Chin~Bit~Huastec, San Luís Potosí~Chamari~Ts'ün-Lao~Vasavi~Lui~Western Huasteca Nahuatl~Central Pame~Tày Tac~Jizhao~Asho Chin~Chak~Muak~Nahali-Baglani~Rathwi Bareli~Khao~Mru~Anu-Hkongso~Kaang Chin~Gowlan~Dubli~Hmong Don~Holiya~Hmong Daw~Laha (Viet Nam)~Ahirani~Asuri~Mawchi~Cao Lan~Shan~Huastec~Cosao~Ruching Palaung~Hawai'i Sign Language~Kon Keu~Sangkong~Sansu~Tày~Mahei~Kháng~Sila~Rengmitca~Bantang~Gowli~Tai Nüa~Powari~Turks And Caicos Creole English~Korku~Tai Dón~Senthang Chin~Ngawn Chin~Mandalay Myanmar Sign Language~Palya Bareli~Phana'~Muda~Huichol~Kuanhua~Buyuan Jinuo~Libyan Arabic~Blang~Turi~Hu~Samtao~Cauho~Tepecano~Youle Jinuo~Yami~Kemiehua~Cuba Sign Language~Man Met~Northern Pame~Mara~Nimadi~Hong Kong-Macau Sign Language~Pardhan~Mahali~Chepya~Shendu~Macanese~Akeu~Macao Pidgin Portuguese~Lautu~Kharia Thar~Kucong~Laghuu~Phukha~Tày Sa Pa~Kaduo~Dungra Bhil~Rathawi~Tangchangya~Paiwan~Yangchun Pai Yao~Côông~Bhariati~Kharia~Mang~Zuojiang Zhuang~El Nayar Cora~Pangkhua~Ná-Meo~Kang~Bawm Chin~Xiyun Va~Laamtuk Thet~Biyo~Zyphe~Zotung Chin~Hagei Gelao~Chuanqiandian Cluster Miao~Qila Muji~Bhilali~Bijori~Tahaggart Tamahaq~Western Durango Nahuatl~Mizo~Puyuma~Noakhali~Eastern Durango Nahuatl~U~Hani~Gujarati~Santa Teresa Cora~Bhatola~White Lachi~Lavia-Awalai-Damangnuo Awa~Thu Lao~Marma~Rukai~Hmong Dô~Pa-Hng~Nobiin~Hijazi Arabic~En~Lachi~South Wa~Khumi Chin~Southern Muji~Haka Chin~Noiri~Majhwar~Awu~Bualkhaw Chin~Phupha~Lucumi~Sirayaic~Kim Mun~Alugu~Phupa~Yue Chinese~Chakma~Baha Buyang~Southern Pinghua~Usui~Duoluo Gelao~Bumang~Mundari~Northern Muji~She~Bokha~Southern Nisu~Dhanwar (India)~Muzi~Amis~Yang Zhuang~Khlula~Phuma~Zhenkang Wa~Southeastern Tepehuan~Mantsi~Red Gelao~Kok Borok~Moji~Honi~Tsou~Sinicized Miao~Koda~Pubiao-Qabiao~Omani Arabic~Southwestern Tepehuan~Saaroa~Tai Hongjin~Nga La~Pericú~Kanakanavu~Minz Zhuang~Yerong-Southern Buyang~Phala~Dai Zhuang~Korwa~Bunun~Nisi (China)~Mirgan~Mondzi~Panchpargania~Phola~Eka~Eastern Angkuic~Malvi~Southern Lalo~Maza~Langnian Buyang~Maang~Tai Ya~Kodaku~Eastern Lalu~Tippera~Alo Phola~Hlepho Phowa~Nong Zhuang~E'ma Buyang~Tedim Chin~Bugan~Saudi Arabian Sign Language~Muangphe~Luwati~Rumai Palaung~Shidong Biao~Sadri~Pholo~Shwe Palaung~Riang (India)~Wagdi~Eastern Hongshuihe Zhuang~Khirwar~Yonggu Biao~Mango (China)~Mina (India)~Youjiang Zhuang~Pazeh-Kahabu~Samatu~Falam Chin~Zokhuo~Sizang Chin~Halam~Kachchi~Thao~Southern Lolopo~Jiongnai Bunu~Dagang-Baoshan-Liangcun~Labo Phowa~Seediq~Central Hongshuihe Zhuang~Ho~North-Central Nisu~Darlong~Bengali~Babuza~Sakizaya~Paite Chin~Sui~Chesu~Anal~Riang (Myanmar)~Pao~Zou~Adiwasi Garasia~Mar Paharia of Dumka~Thado Chin~Liuqian Zhuang~Bunu~Mili~Lakkia~Kumarbhag Paharia~Lawu~Vaiphei~Thopho~Ache~Lamkang~Guaicurian~Zaiwa~Liujiang Zhuang~Khoibu~Pela~Biete~Sani~Maring Naga~Kachi Koli~Guibian Zhuang~Chairel~Papora-Hoanya~Maratino~Yaeyama~Longchuan Achang~Chothe~Vernacular Atayalic Japanese~Hlersu~Tarao~Azhe~Northwestern Nisu~Manipuri~Yonaguni~Luxi Achang~Hrangkhol~Bishnupriya Manipuri~Hpon~Kurukh~Limi~Moyon~Parkari Koli~Lianshan Zhuang~Agariya~Gangte~Atayal~Pali~Kol (Bangladesh)~Monsang Naga~Sindhi Bhil~Simte~Rajput Garasia~Mewari~Katso~Axi Yi~Saisiyat~Lairamlo~Aimol~Biao Mon~Purum (Retired)~Bagheli~Nyisu~Kavalan~Bolyu~E~Western Lalu~Oraon Sadri~Sorbung~Lianghe Achang~Hmar~Andro~Miyako~East Tusom~Sauria Paharia~Mulam~Qujiang Hakka-Shibei Shaoguan Tuhua~Pnar~Sylheti~Phayeng~Bouyei~Memoni~Hadothi~Kom (India)~Xishanba Lalo~Inpui Naga~Godwari~Bundeli~Guibei Zhuang~Tai Laing~Baonao~Maru~Syriem~Sengmai~Dzao Min~Khasi~Ayizi~Hakka Chinese~Hindi~Urdu~Kulon~Basay~Samatao~Maonan~Ralte~Taiwan Sign Language~Ketangalan~Santali~Bahamas Creole English~Munda~Degaru~East-Central Tangkhul Naga~Samei~Lopi~Magahi~Rongmei Naga~War-Jaintia~Bangladesh Lyngam~Taman (Myanmar)~North-Central Tangkhul Naga~Liangmai Naga~Poumei Naga~Sanie~Northern Pinghua~Yangliu~Lipo~Chadong~Northern Tangkhul Naga~Naga Pidgin~Aer~Kharam Naga~Koireng~Kabutra~Garo~Puimei Naga~Bauria~Miqie~Lasi~Southern Mashan Hmong~Xuzhang Lalo~Atong (India)~Thangal Naga~Zeme Naga~Ngochang~Oinam~Challow~Kongai~Pu-Xian Chinese~Ghera~Mao Naga~Purum~Southern Awu (Lope)~Saidi Arabic~Dimasa~Suansu~Dongshanba Lalo~Yos~Maram Naga~Pochuri Naga~Numao~Southern Jinghpaw~Chiru~Mzieme Naga~Wuding-Luquan Yi~Bhaya~Ai-Cham~Lolopo~Ruga~Hajong~Southern Bai~Biao-Jiao Mien~Nagarchal~Long Phuri Naga~Chokri Naga~Mak (China)~Central Mashan Hmong~Jandavra~Far Northwestern Nisu~Western Mashan Hmong~Southern Qiandong Miao~T'en~Angami Naga~Surjapuri~Kanjari~Gepo~Khezha Naga~Hills Karbi~Gurgula~Southern Tangkhul Naga~Younuo Bunu~Yimchungru Naga~Wusa Nasu~Northern Mashan Hmong~Koch~Lamu~Rabha~Sangtam Naga~Gade Lohar~Southern Dong~Angami Naga Sign Language~Cotoname~Kudmali~Ru'us al-Jibal~Naluo Yi~Sakachep-Chorei~Eastern Huishui Hmong~Sumi Naga~Aluo~Sindhi~Southern Balochi~Angika~Lotha Naga~Amri Karbi~Wui~Central Huishui Hmong~Southwestern Huishui Hmong~Tiwa (India)~Min Zhong Chinese~Wadiyara Koli~Assamese~Loarki~Lashi~Chashan~Southern Rengma Naga~Comecrudan~Vaghri~Central Okinawan~Gelao~Central Gelao-Qau~Kumzari~Central Bai~Southwestern Guiyang Hmong~Khiamniungan Naga~Cao Miao~Baharna Arabic~Pa Na~Makyam-Kuku Naga~Pa Di~Chen Naga~Ao Naga~Northern Huishui Hmong~Turung~Kuamasi~Maithili~Central-Eastern Kamta~Southern Guiyang Hmong~Lavu-Yongsheng-Talu~Dhatki~Lao Naga~Chang Naga~Northern Tepehuan~Sanqiao~Lainong Naga~Northern Rengma Naga~Kua-nsi~Mayo~Zauzou~Bhojpuri~Phom Naga~Dhundari~Braj~Eastern Qiandong Miao~Aiton~Rajbanshi~Sonaga~Gelao Mulao~Kunigami~Makuri Naga~Late Middle Indo-Aryan~Kayort~Dhimal~Northern Qiandong Miao~Waling~Toto~Konyak Naga~Kachari~Kaisanic~Northern Guiyang Hmong~Kochila Tharu~Southeastern Tarahumara~Nusu~Merwari~Horned Miao~Luopohe Hmong~Ge~Pongyong~Deori~Athpariya~Wancho Naga~Khamyang~Tanglang-Toloza~Lisu~Chhulung~Lhokpu~Kurmukar~Maunabudhuk and Bodhe Local Sign~Northern Bai~Southern Yamphu~Lianmin Yao~Chintang~Jadgali~Dungmali~Northern Dong~Belhariya~Tubar~Marwari (India)~Sherdukpen~Tidikelt-Tuat Tamazight~Southwestern Tarahumara~Ahom~Yoron~Welaung~Min Bei Chinese~Lambichhong~Gongduk~Bonin English Pidgin~Kalaktang Monpa~Nuoxi Yao~Puma~Lepcha~Khengkha~Kochariya-East Danuwar~Rawang~Kanauji~Kholosi~Ayi (China)~Bantawa~Adap~Wambule~Nocte Naga~Phangduwali~Kulung (Nepal)~Tutsa Naga~Jerung~Shaojiang Chinese~Bugun~Apatani~Koi~Olekha~Koro~Tilung~Lumba-Yakkha~Nahenic~Goaria~Pangwa Naga~Hruso~Limbu~Nyishi-Hill Miri~Caijia~Luren~Nung (Myanmar)~Northern Jinghpaw~Sampang~Wayu~Eastern Puroik~Chalikha~Eastern Tamang~Bahing~Bashkardi~Camling~Shekhawati~Brokpake~Western Tarahumara~Dewas-Done Danuwar~Khispi~Tshangla~Dafla~Yakkha~Upper Mangdep~Oki-No-Erabu~Sartang~Dakpakha~Tikhakic~Khaling~Dzongkha~Eastern Magar~Gurung~Duhumbi~Mising-Padam-Miri-Minyong~Nachering~Western Mewahang~Nupbikha~Ponthai~Kagate~Dumi~Naxi (Retired)~Sauraseni Prakrit~Chocangacakha~Bhutanese Sign Language~Naxi~Norra~Lohorung~Eastern Mewahang~Indian Sign Language~Sunwar~Od~Kurtokha~Thulung~Central Tarahumara~Pahari Newari~Southwestern Tamang~Wumeng Nasu~Eastern Newari~Sajolang~Chitwania Tharu~Awadhi~Lhomi~Yamphe~Groma~Lama (Myanmar)~Muklomic~Bori-Karko~Yamphu~Lakha~Larestani~Bumthangkha~Dur Brokkat~Gau~Khamti~Xiang Chinese~Kathmandu Valley Newari~Solu-Khumbu Sherpa~Western Puroik~Nefamese~Naaba~Jirel~Walungge~Nepalese Sign Language~Bote~Chepang~Mewati~Thudam~Tawang Monpa~Toku-No-Shima~Dzalakha~Narua~Derong-nJol Tibetan~Phake~Kumhali~Southern Pumi~Laze~Sikkimese~Darai~Diandongbei-Large Flowery Miao~Huarijio~Palpa~Dangaura Tharu~Northwestern Tamang~Lamjung-Melamchi Yolmo~Wenzhou~Sheshi Kham~Bangru~Standard Arabic~Wunai Bunu~Galo~Tagin~Gan Chinese~Nepali~Drung~Bujhyal~Western Tamang~Layakha~Pakistan Sign Language~Southern Ghale~Lunanakha~Zakhring~Takpa (Retired)~Dura~Sichuan Yi~Southern Amami-Oshima~Northern Amami-Oshima~Eastern Gorkha Tamang~Northern Ghale~Southern Tujia~Western Magar~Coahuilteco~Qashqa'i~Amami O Shima Sign Language~Kyerung~Kikai~Marwari (Pakistan)~Western Xiangxi Miao~Lizu~Tibetan~Baraamu~Ghandruk Sign Language~Kutang Ghale~Egyptian (Ancient)~Shixing~Gamale Kham~Na~Northern Tarahumara~Tsum~Kman~Tawra~Jova~Gyalsumdo-Nubri~Eastern Parbate Kham~Tosu~Milang~Kathoriya Tharu~Namuyi~Bokar-Ramo~Raji~Manange~Waxianghua~Rana Tharu~Western Parbate Kham~Pima Bajo~Aranama~Northern Pumi~Chantyal~Thakali~Eastern Xiangxi Miao~Sansi~Thangmi~Songlin~Nar Phu~Sonha~Kaike~Karankawa~Seke (Nepal)~Jhyankot Sign Language~Tangam~Tichurong~Raute~Seri~Khamba~Haryanvi~Lowa~Cochimi~Ancient North Arabian~Buksa~Sud Oranais-Gourara~Sawknah-Fogaha~Jumli~Dolpo~Siwi~Rangkas~Awjilah~Eastern Muya~Classical Tibetan~Dotyali~Jumla Sign Language~Ersu~Northern Tujia~Kuwaiti Sign Language~Eastern Balochi~Koroshi~Western Muya~Idu~Majhi~Coptic~Damu~Robinia~Korandje~Western Balochi~Libyan Sign Language~Dehwari~Jumano~Saraiki~Kumaoni~Egypt Sign Language~Mugom~Northwestern Fars~Tibetan Sign Language~Eastern Egyptian Bedawi Arabic~Louisiana French~Chaudangsi~Fars Dialects~Hui Chinese~Zlarong~Tachelhit~Wu Chinese~Darma~Lamo~Byangsi~Lipan Apache~Yaqui~Basum~Tobian~Horace Holden's Pidgin Tobi~Sikiana~Ngundi~Lugbara~Batak Simalungun~Chipiajes~Standard Malay~Punan Merap~Mawakwa~Temoq~Paravilhana~Wayumara~Selangor Sign Language~Mpongmpong~Kenaboi~Pagibete~Bulu (Cameroon)~Beeke~Monzombo~Akurio~Bwela~Beti (Cameroon)~Maay~Teko~Tomedes~Uma' Lung~Omi~Koonzime~Ngbinda-Mayeka~Kelabit~Logo~Barambu~Bangala~Burusu~Bangba~Putoh~Sebop~Uaçá Creole French~Batak Alas-Kluet~Usun Apau Kenyah~Sapara~Yurumanguí~Mpiemo~Western Penan~Kango (Bas-Uélé District)~Nyang'i~Sangir~Baram Kayan~Abai Tubu-Abai Sembuak~Bube~Keliko~Aringa~Northern Ngbandi~Bakoko~Acoli~Pande~Sa'ban~Ngbee~Ik~Ma'di~Palikúr~Yaka (Central African Republic)~Kakwa~Kol (Cameroon)~Jah Hut~Malimba~So (Cameroon)~Gundi~Ma (Democratic Republic of Congo)~Lengilu~Ngando (Central African Republic)~Pambia~Pichi~Murik (Malaysia)~Kako~Basa (Cameroon)~Ngbundu~Chewong~Nukuoro~Western Lowland Kenyah~South Rupununi Sign~Okolie~Bintulu~Kajana Sign Language~Ngombe (Central African Republic)~Acehnese~Puinave~Mbati~Banda-Yangere~East Berawan~Kuku~Isu (Fako Division)~Máku~Central Berawan~Mbandja~West Berawan~Cagua~Daohua~Eastern Panjabi~Louisiana Creole French~Kwatl~Waneci~Pahlavi~Rawat~Sivandi~Western Panjabi~Ghadames~Apalachee~Humla~Gulf Arabic~Jad~Tonkawa~Timucua~Queyu~Najdi Arabic~Chitimacha~Gulf Coast French~Koasati~Southern Luri~Mobilian~Khetrani~Guiqiong~Garhwali~Drag-yab~Rongpo~Kiliwa~Jaunsari~Harappan~Panang~Zhaba~Alabama~Judeo-Berber~Chinese Sign Language~Atakapa~Tunica~Egyptian Arabic~Mahasu Pahari~Hinduri~Zhangzhung~Sirmauri~Stau-Dgebshes~Modern Hebrew~Teguima~Elamite~Al-Sayyid Bedouin Sign Language~Chhitkul-Rakchham~Sumerian~Pahlavani~Neo-Mandaic~Kinnauri~Bilaspuri~Bagri~Judeo-Persian~Southern Pashto~Israeli Sign Language~Judeo-Iraqi Arabic~Southern Qiang~Mandeali~Khroskyabs~Jangshung~Situ~Paipai~Adai~Shumcho~Yiddish Sign Language~Middle Aramaic~Natchez~Tanpachoa~Barzani Jewish Neo-Aramaic~Lishana Deni~Ancient Hebrew~Indo-Aryan Kinnauri~Afro-Seminole Creole~Tohono O'odham~Stodsde~Pai-lang~Yevanic~Sunam~Zoroastrian Yazdi~Levantine Arabic Sign Language~Kitsai~Kullu Pahari~Khunu-Töt~Southeast Maoxian Qiang~Soic~Kagoshima~Gser-Rdo~Hulaulá~Kangri~Central Pashto~Khams Tibetan~Nafusi~Ouargli~Judeo-Tripolitanian Arabic~Domari~Old Persian (ca. 600-400 B.C.)~Bakhtiari~Samaritan~Japhug~Kafr Qasem Sign Language~Moroccan Sign Language~Zbu~Tshobdun~Bunan~Choctaw~Jewish Babylonian Aramaic (ca. 200-1200 CE)~Late Palestinian Aramaic~Northern Qiang~Kanashi~Tinani~Tipai~Gaddi~Dezfuli-Shushtari~Cocopa~Bhattiyali~Zhongu~Ghardaia Sign Language~Stod Bhoti~Moroccan Arabic~Tumzabt~Spiti Bhoti~Jordanian Bengali Pidgin Arabic~Northern Luri~Chambeali~Dogri~Chinali~Lahul Lohar~Ormuri~Pattani~Ein Mahal Sign Language~Central Moroccan Berber~Quechan~Old Aramaic-Sam'alian~Tunisian-Zuwara Berber~Arab El-Naim Sign Language~Churahi~Southern Kurdish~Western Farsi~Pangwali~Parsi-Dari~Ipai~Malakhel~Akkadian~Baima~Hachijo~Mescalero-Chiricahua Apache~Dadhkai Village Sign Language~Sirajic~Southern Hindko~Zangskari~Khah~Island Takic~Bhadrawahi~Iraqi Sign Language~Cupeño~Luiseno-Juaneño~Caddo~Oued Righ~Hazaragi~Jejueo~Douz Sign Language~Ofo~Natanzic~Judeo-Moroccan Arabic~Maricopa~Kavir~Cahuilla~Pahari Potwari~Sea Island Creole English~Gujari~Drugchu~Adurgari~Tunisian Arabic~American Sign Language~Western Neo-Aramaic~Gilit Mesopotamian Arabic~Western Apache~Mediterranean Lingua Franca~Imperial Aramaic (700-300 BCE)~Choni~Serrano~Bajelani~Comanche~Northern Pashto~Laki~Gazic~Cruzeño~Changthang~Classical Chinese~Krymchak~Tongva~Phoenician~Leh Ladakhi~Gandhari~Kashmiri~Levantine Arabic~Ventureño~Miyakubo Sign Language~Tirahi~Avestan~Nayinic~Mogholi~Middle Chinese~Mankiyali~Northern Hindko~Purik-Sham-Nubra~Dari~Khalaj Turkic~Afghan Sign Language~Balti~Barbareño~Sened~Amdo Tibetan~Brokskat~Vafsi~Kundal Shahi~Ineseño~Shina~Southeast Pashayi~Old Japanese~Purisimeño~Amorite~Eteocypriot~Shumashti~Southern Tiwa~Judeo-Hamadani-Borujerdi~Ghomara~Southwest Pashayi~Northeast Pashayi~Mohave~Kiowa Apache~Tarifiyt-Beni-Iznasen-Eastern Middle Atlas Berber~Cypriot Greek~Northwest Pashayi~Kiowa~Grangali-Ningalami~Bateri~Wotapuri-Katarqalai~Catawba~Western Keres~Tregami~Senhaja De Srair~Japanese~Zuni~Alviri-Vidari~Kangjia~Wichita~Ashkun~Gowro~Ushojo~Sauji~Cypriot Arabic~Kohistani Shina~Chaouia of the Aures~Nuristani Kalasha~Gawar-Bati~Minoan~Buena Vista Yokuts~Piro~Chilisso~Badeshi~Wutunhua~Aimaq~Obispeño~Dameli~Torwali~Tübatulabal~Indus Kohistani~Kalkoti~Woccon~Lasgerdi~Prasun~Algerian Arabic~Sorkhei-Aftari~Cherokee~Keresan Pueblo Indian Sign Language~Palula~Bonan~Eastern Keres~Semnani-Biyabuneki~Gawri~Salar~Gangou~Palewyami Yokuts~Hezhou~Omomil~Towa~Ugaritic~Lumbee~Havasupai-Walapai-Yavapai~Chitral Kalasha~Central Kurdish~Dongxiang~Qahvehkhaneh Sign Language~Zaban Eshareh Irani~Sangisari~Eshtehardi~Yuchi~Tuscarora~Hopi~Shahmirzadi~Eblaite~Tangwang~Arizona Tewa~Khorasan Arabic~Maltese~Kajali~Rio Grande Tewa~Maltese Sign Language~Munji~Carolina Algonquian~Khowar~Panamint~Inku~Yidgha~Japanese Sign Language~Parachi~Koy Sanjaq Jewish Neo-Aramaic~Tule-Kaweah Yokuts~Kawaiisu~Takestani~Nam~Old Chinese~Classical Mandaic~Salinan~Lishanid Noshan~Burushaski~Lishán Didán~Mazanderani~Razajerdi~Pawnee~North Mesopotamian Arabic~Northern Yokuts~Domaaki~Navajo~Mangghuer~Milyan~Chalon~Shabaki~Kabyle~Alamuti~Taos Northern Tiwa~Khorasan Turkic~Sanglechi~Algerian Sign Language~Parya~Tunisian Sign Language~South Azerbaijani~Lycian A~Punic~Khalaj~Andalusian Arabic~Esselen~Western Algerian Berber~Upper Taromi~Rumsen~Warduji~Southern Uzbek~Meherrin~Ishkashimi~Khunsaric~Nottoway~Assyrian Neo-Aramaic~Shahrudi-Southern Talysh~Sidetic~Osage~Jicarilla Apache~Bactrian~Maraghei~Kurdish Sign Language~Gurgani~Gurani~Mongghul~Mutsun~Kho'ini~Awaswas~Powhatan~Central Taurus Sign Language~Northern Kurdish~Mlahsô~Salchuq~Parthian~Kabatei~Picuris Northern Tiwa~Turkmen~Rudbari~Chaldean Neo-Aramaic~Classical Syriac~Gilaki~Tsakonian~Wakhi~Mono (USA)~Carian~Tajiki Arabic~Turoyo~Tartessian~Pisidian~Mardin Sign Language~Hertevin~San Francisco Bay Ohlone~Korean Sign Language~Shughni~Sicana~Sicula~Korean~Sicilian~Tutelo~Achaean Greek~Ashtiani~Bay Miwok~Karanic~Mozarabic~Sarikoli~Elymian~Cuneiform Luwian~Karkin~Nisenan~Greek Sign Language~Central Sierra Miwok~Chagatai~Tangshewi~Southern Sierra Miwok~Wappo~Yazgulyam~Arvanitika Albanian~Coast Miwok~Khotanese~Modern Greek~Old Wanji~Plains Indian Sign Language~Plains Miwok~Northern Sierra Miwok~Harzani-Kilit~North-Central Talysh~Urartian~Kashaya~Portuguese Sign Language~Eastern Pomo~Karingani-Kalasuri-Khoynarudi~Pidgin Delaware~Classical-Middle Armenian~Dimli~Romano-Greek~Cappadocian Greek~Southern Pomo~Washo~Tajik~Jinyu Chinese~East Yugur~Tangut~Central Pomo~Arbëreshë Albanian~Southeastern Pomo~Kansa~Lake Miwok~West Yugur~Campidanese Sardinian~Piscataway~Northern Pomo~Yagnobi~Eel River Athabaskan~Kirmanjki~Extremaduran~Patwin~Continental Southern Italian~Wiyot~Ainu (China)~Yana~Northeastern Russian River Pomo~Galatian~Gardiol~Dongna~Valencian Sign Language~Minderico~Phrygian~Northwest Maidu~Nanticoke~Sogdian~Kato~Wintu~Valley Maidu~Ionic-Attic Ancient Greek~Northern Yukian~Tumshuqese~Turkish~Portuguese~Lusitanian~Kara-Kalpak~Southern Tidung~Bofi~Bubia~Ninam~Lango-Logire-Logir~Arutani~Sapé~Duala~Lelak~Rer Bare~Talaud~Semaq Beri~Semai~Makaa~Otuho~Yakoma~Kiput~Natagaimas~Bari~Eton-Mengisa~Ewondo~Didinga~Sembakung Murut~Mündü~Mokpwe~Pol~Wumboko-Bubia~Lundayeh~Bati (Cameroon)~Epena~Turkana~Aukan~Macushi~Riverain Sango~Oli-Bidiman~Iranun~Kwakum~Selungai Murut~Nubaca~Bankon~Gayo~Piapoco~Avokaya~Achagua~Hijuk~Serudung Murut~Kirike~Piaroa~Nuasue~Narom~Buraka~Tagal Murut~Dongotono~Bakole~Southeast Ijo~Burji~Brunei~Elip~Southern Grebo~Dendi (Central African Republic)~Furu~Ibani~Boguru~Mbule~Kpala~Mmaala~Kalabari~Bafaw-Balong~Kalabakan~Okolod~Saramaccan~Gilima~Plapo Krumen~Iko~Maco~Byep-Besep~Leti (Cameroon)~Nkoroo~Mono (Democratic Republic of Congo)~Ndemli~Defaka~Daasanach~Nomaande~Eastern Penan~Mintil~Língua de sinais do Uiramutã~Ibino~Ali~Efai~Brunei Bisaya-Dusun~Gokana~Zande~Abureni~Olu'bo~Igbo~Obolo~Nugunu (Cameroon)~Tuki~Barombi~Lokoya~Sabah Malay~Tuotomb~Baka (South Sudan)~Bonkeng~Baan~Barclayville Grebo~Gbanziri-Boraka~Enwan (Akwa Ibom State)~Lopit~Mbangi~Southwest Gbaya~Uda~Ye'kwana~Khana~Sere~Bafia~Obulom-Ochichi~Kugbo~Eleme~Tee~Degema~Tutong~Ogbronuagum~Nyokon~Tunen~Bokoto~Ogbia~Gboloo Grebo~Southern Sama~Patamona~Ekit~Somali~Usaghade~Ilue~Bebele~Etebi~Nzakara~Guinau~Bakaka~Gbaya-Mbodomo~Narim~Dimbong~Batek~Ebughu~Abua~Odual~Ponares~Yambeta~Ahanta~Wané~South Sudanese Sign Language~Oro~Bebil~Langbashe~Emberá-Chamí~Central Grebo~Nsiteu-Kwa'~Ngundu~Efik~Oroko~Lanoh~Ogbogolo~Tennet~Arbore~Akoose~Oruma~Guianese Creole French~Anaang~Neyo~Kpagua~Lemeting~Pemon~Temiar~Homa~Eastern Armenian~Hutterite German~Miami~Shawnee~Hieroglyphic Luwian~Mandarin Chinese~Pennsylvania German~Spanish Sign Language~Adhari~Iowa-Oto~Northern Paiute~Ute-Southern Paiute~Baraninsky Armenian Sign Language~South Lucanian~Fala~Western Armenian~Qashqa-Darya Arabic~Quinqui~Lydian~Apulia-Calabrian Greek~Aghwan~Unami~Northeast Maidu~Atsugewi~Mattole-Bear River~Spanish~Logudorese Sardinian~Messapic~Aromanian~Iberian~Hurrian~Tsugaru~Sassarese Sardinian~Ancient North Greek~Northern Uzbek~Udi~Potawatomi~North Azerbaijani~Oscan~Bukharic~Northern Tosk Albanian~Shoshoni~Medieval Greek~Turkish Sign Language~Achumawi~Hupa-Chilula~New River Shasta~Munsee~Gallurese Sardinian~Megleno-Romanian~Susquehannock~Rumelian Turkish~Khinalug~Kryz~Wampano~Ladino~Okwanuchu~Budukh~Konomihu~Pontic~Celtiberian~Nawathinehena~Faeto and Celle San Vito Francoprovencal~Yurok~Albanian Sign Language~Palaic~Martha's Vineyard Sign Language~Caló~Muslim Tat~Catalan~Gardabani Bohtan Neo-Aramaic~Old Spanish~Laz~Lezgian~Mirandese~Tsakhur~Macedonian~Lomavren~Old Georgian~Rutul~Catalan Sign Language~Tokharian B~Kickapoo~Khwarezmian~Corsican~Avar~Wampanoag~Georgian Sign Language~Shasta~Karuk~Qushan Aghul~Georgian~Mohegan-Montauk-Narragansett~Chirag~Slavomolisano~Etruscan~Old Latin~Latin~Tolowa-Chetco~Aghul~Southwestern Dargwa~Manchuria Pidgin Chinese~Kirghiz~Tabasaran~Kipchak Urum~Kajtak~Judeo-Tat~Hunzib~Kubachi~Omaha-Ponca~Thracian~Bezhta~Lak~Erie~Loup B~Bats~Galician~Tsez~Khwarshi-Inkhoqwari~Faliscan~Gheg Albanian~Archi~Tindi~Nipmuck~Bagvalal~Northern Akhvakh~Cayuga~Asturian-Leonese-Cantabrian~Peripheral Mongolian~Southern Akhvakh~Takelma~North-Central Dargwa~Hinuq~Aragonese~Chamalal~Siuslaw~Mingrelian~Tututni~Seneca~Galice~Klamath-Modoc~Mahican~Karata-Tukita~Botlikh~Balkan Romani~Chetco~Dalmatian~Italian Sign Language~Dungan~Godoberi~Umbrian~Bulgarian Sign Language~Andi~Old Turkic~Svan~Onondaga~Iron Ossetian~Kumyk~Italian~Abkhaz~Ingush~Judeo-Italian~Wenro~Digor Ossetian~Erromintxela~Upper Umpqua~Basque~Miluk~Bulgarian~Arapaho~Oneida~Hanis~Chechen~Old Provençal~Kabardian~Old Sabellic~Karachay-Balkar~Yoncalla~Xibe~Hokkaido Ainu~Ubykh~Church Slavic~Mohawk~Manchuria Pidgin Japanese~Uighur~Transalpine Gaulish~Meskwaki~Ili Turki~Ligurian~Occitan~Serbian-Croatian-Bosnian~Shuadit~Romagnol~Abaza~Huron-Wyandot~Emiliano~Kitan~Alsea-Yaquina~Jurchen~Coquille~Molale~Gagauz~Ottawa~Xiong-Nu~Tenino~Nogai~Romanian Sign Language~International Sign~Menominee~Central Kalapuya~Crimean Tatar~Eastern Ojibwa~Upper Chinook~Maritime Sign Language~Istriot~Cisalpine Gaulish~Crimean Gothic~Tualatin-Yamhill~Laurentian~Crow~Yugoslavian Sign Language~Istro-Romanian~Piemontese~Malecite-Passamaquoddy~Tillamook~Croatian Sign Language~Venetian~Cheyenne~Zarphatic~Venetic~Umatilla~Kajkavian~Northeast Sahaptin~Arpitan~Dakota~Lombard~Cimbrian~Lepontic~Quebec Sign Language~Mi'kmaq~Vlax Romani~Mòcheno~Kwalhioqua-Clatskanie~Cayuse~Western Abenaki~Friulian~Kathlamet~Dacian~Slovenian~Northwest Sahaptin~Nez Perce~Swiss-Italian Sign Language~Lakota~Romanian~Clatsop-Shoalwater Chinook~Cowlitz~Noric~Romansh~Oirad-Kalmyk-Darkhat~Central Ojibwa~Ladin~Udihe~Walser~Swiss-French Sign Language~Lower Chehalis~Upper Chehalis~Mandan~Hungarian~Gothic~French Sign Language~Central Alemannic~Swiss-German Sign Language~Moldova Sign Language~Southern Puget Sound Salish~Coeur d'Alene~Manchu~Hidatsa~Chippewa~Algonquin~Pecheneg~Quinault~Old Hungarian~Twana~Hungarian Sign Language~Kalispel-Pend d'Oreille~Kilen~Vannetais~Spokane~Quileute~Chimakum~Bavarian~Atikamekw~Dagur~French~Slovakian Sign Language~Clallam~Austrian Sign Language~Sakhalin Ainu~Central Romani~Interlingua (International Auxiliary Language Association)~Columbia-Wenatchi~Nooksack~Breton~Yeniche~Middle High German~Halh Mongolian~Makah~Swabian~Northern Lushootseed~Nanai~Old Ossetic~Gros Ventre~Northern Straits Salish~Slovak~Lyons Sign Language~German~Ditidaht~Bolgarian~Mongolian Sign Language~Sinte-Manus Romani~Rusyn~Middle Mongol~China Buriat~Mongolia Buriat~Kutenai~Old French (842-ca. 1400)~Kur-Urmi~Khamnigan Mongol~Montagnais~Siksika~Interslavic zonal constructed language~Heritage Michif~Pentlatch~Halkomelem~Okanagan~Assiniboine~Squamish~Esperanto~Orok~Kuril Ainu~Sechelt~Plautdietsch~Nootka~Nuu-chah-nulth~Moselle Franconian~Pfaelzisch-Lothringisch~Comox~Ukrainian~Czech~Wymysorys~Pye Krumen~Epie~Minriq~Gobu~Okobo~Paluan~Kari~Ikwere~Klao~Lefa~Hamer-Banna~Ekpeye~Päri~Jwira-Pepesa~Medumba~Egene~Tausug~Moru~Kwinti~Mbo (Cameroon)~Ito~Nda'nda'~Eki~Ibibio~Avikam~Toposa~Korop~Tepo Krumen~Northern Grebo~Kpatili~Nzima~Timugon Murut~Izon~Eruwa~Fe'fe'~Aproumu Aizi~Odut~Kiong~Karo (Ethiopia)~Idere~Esuma~Abure~Alladian~Bakwé~Glaro-Twabo~Bassossi~Emberá-Tadó~Nanabin Sign Language~Pémono~Ogbah~Beti (Côte d'Ivoire)~Iyongiyong~Mobumrin Aizi~Semnam~Tiagbamrin Aizi~Gbanu~Emberá-Baudó~Ida'an~Okodia~Ongota~Jedek~Ngbaka Manza~Sabah Bisaya~Tibea~Tsamai~Kosraean~Urhobo~Nouchi~Upper Kinabatangan~Bookan~Yabarana~Sonsorol~Colombian Sign Language~Nkongho~Mbato~Sabüm~Ebrié~Umon~Penang Sign Language~Ale-Gawwada~Adioukrou~Berbice Creole Dutch~Konso~Lanas Lobu~Godié~Klias River Kadazan~Ghomálá'~Nyangatom~Deko-Dusanga~Glio-Oubi~Yocoboué Dida~Sangil~Biseni~Kwegu~Keningau Murut~Awutu~Baoulé~Minokok~Nkari~Cameroon Pidgin~Uvbie~Lubila~Kuijau~Yemba~Bamun~Kodia~Ibuoro~Ngwe~Tatana~Tajuasohn~Mortlockese~Morokodo~Labuk-Kinabatangan Kadazan~Itu Mbon Uzo~Isoko~Ejagham~Ghanaian Sign Language~Abai Sungai~Ega~Ngiemboon~Gbayi~Gana~Kenyang~Ukpet-Ehom~Abé~Ukwa~Dirasha~Caramanta~Caribbean Javanese~Ngomba~Jehai~Hoti~Lokono~South Sudanese Creole Arabic~Ga~Abidji~Mundani~Sapo~Mursi~Ngombale~Mengaka~Caribbean Hindustani~Ubaghara~Daho-Doo~Tampias Lobu~Wasa~Bussa~Kintaq~Njen~Mbonga~Nkukoli~Girirra~Bamenyam~Kendem~Duit~Ngatik Men's Creole~Ukwuani-Aboh-Ndoni~Ghanaian Pidgin English~Pinyin~Koorete~Agwagwune~Sikuani~Isekiri~Sranan Tongo~Adamorobe Sign Language~Konobo-Eastern Krahn~Mandari~Zayse-Zergulla~Galibi Carib~Bafanji~Sarangani Manobo~Lakota Dida~Busam~Northern Tidung~Bambalang~Krobu~Tikar~Gbii~Bamukumbit~Mid-Southern Banda~Robambami~Ngamambo~Awing~Meta'~Nyamusa-Molo~Luo (Cameroon)~Bamali~Lokaa~Male (Ethiopia)~Efutop~Kohumono~Kedah-Perak Malay~Dumpas~Larteh~Ngie~Ambele~Adangme~Menka~Northwest Gbaya~Aari~Gabogbo~Mapoyo~Denya~Olulumo-Ikom~Babanki~Ngemba~Kensiu~Gbaya-Bozoum~Leyigha~Attié~Ostfränkisch~Czech Sign Language~Southern Altai~Thompson~Walloon~Picard~Oroch~Ukrainian Sign Language~Cornish~Western Ojibwa~Old South-West British~Oroqen~Lower Silesian~Lillooet~Vlaamse Gebarentaal~German Sign Language~Russia Buriat~Shuswap~Sarsi~Northern Altai~Kwak'wala~Kölsch~Silesian~Limburgan~Old English (ca. 450-1100)~Moose Cree~Western Flemish~Old Kentish Sign Language~Central East Middle German~Kazakh~Stoney~Upper Sorbian~Plains Cree~Southern East Cree~Westphalic~Zeeuws~Northwestern Ojibwa~Middle English~Middle Dutch~Lower Sorbian~British Sign Language~Western Yiddish~Tuvinian~Heiltsuk-Oowekyala~Archaic Angloromani~Nighvng~Polari~Polish~Ulch~Chilcotin-Nicola~Dutch~Old High German (ca. 750-1050)~Welsh~Polish Sign Language~Welsh Romani~Eastphalian~Aleut~Dutch Sign Language~Old Dutch-Old Frankish~Irish Anglo-Norman~Bella Coola~Old Saxon~Old Prussian~Old-Middle Welsh~Amur Nivkh~Southern-Coastal Tsimshian~Khakas~Erzya~Hindeloopen-Molkwerum Frisian~Negidal~German Northern Low Saxon~English~South Itelmen~Eastern Low German~Ems-Weser Frisian~Middle Low German~Western Frisian~Southern Carrier~Irish~Belarusian~Southern Haida~Gronings~Irish Sign Language~Old Frisian~Terschelling Frisian~Mator-Taigi-Karagas~Schiermonnikoog Frisian~Bashkir~Mrassu Shor-Tutal~Taiga Sayan Turkic~Shelta~Severn Ojibwa~Haisla~Northern Haida~Moksha~Manx~Kashubian~Central Carrier~Karaim~Northern Frisian~Mednyj Aleut~Old Russian~Danish~Jutish~Creolized Grand Ronde Chinook Jargon~Kamas-Koibal~Gitxsan~Witsuwit'en-Babine~Lithuanian~Northern East Cree~Nisga'a~Lithuanian Sign Language~Older Runic~Chuvash~Tsetsaut~East Danish~Traveller Danish~Tatar~Danish Sign Language~Eastern Mari~Scots~Naskapi~Traveller Scottish~Swampy Cree~West Itelmen~Udmurt~Western Mari~Pictish~Scottish Gaelic~Beaver~Latvian~Lower Chulym Turkic~Latvian Sign Language~Woods Cree~Baltic Romani~Sekani~Siberian Tatar~Liv~Northeast Itelmen~South Estonian~Archaic Gutnish~Southern Mansi~Tahltan~Pumpokol~Estonian~Swedish Sign Language~Estonian Sign Language~Chipewyan~Russian~Estonian Swedish~Votic~Tlingit~Ingrian~Southern Khanty~Komi-Permyak~Arman~Swedish~South Slavey~Norwegian~Selkup~Bodo (Central African Republic)~Mendankwe-Nkwen~Lenyima~Bamunka~West Coast Bajau~Balangingi~Bangolan~Kenswei Nsei~Manta~Legbo~Kadazan Dusun~Tirma-Chai~Jur Modo~Atong~Sarangani Blaan~Ngoshie~Skepi Creole Dutch~Cherepon~Ndzerem~Wushi~Ndoe~Coxima~Mapun~Gagnoa Bété~Bokyi~Bambili-Bambui~Baba~Vengo~Balo~Barro Negro Tunebo~Oyda~Vute~Lotud~Guiberoua Béte~Dizin~Bafut~Sugut Dusun~Western Krahn~Mo'da~Gayil~Anyin Morofo~Akawaio-Ingariko~Kacipo-Balesi~Cross River Mbembe~Nde-Nsele-Nta~Ngwo~Gedeo~Cuiba~Tboli~Koronadal Blaan~Pingelapese~Osatu~Dime~Banda-Bambari~Eman~Oku~Chibcha~Dorze~Esan~Mbe'~Kom (Cameroon)~Gen~Caka~Pangutaran Sama~Menchum~Gamo~Laimbue~Tombonuo~Ipulo-Olulu~Kwanja~Abanyom~Mbessa~Fio~Nnam~Sehwi~Anyin~Izi-Ezaa-Ikwo-Mgbo~Reel~Beba~Wolaytta~Ugare~Western Xwla Gbe~Hitnu~Akan~Evant~Togbo-Vara Banda~Ika~Wè Western~Cambap-Langa~Noone~Eastern Xwla Gbe~Kelantan-Pattani Malay~Aghem~Cotabato Manobo~Kachama-Ganjule-Haro~Lamnso'~Beli (South Sudan)~Bini~Defi Gbe~Bung~Gban~Ubang~Njanga~Xwela Gbe~Kru Pidgin English~Iceve-Maci~Wimbum Sign Language~Mmen~Kuk~Donga Mambila~Baiso~Bumaji~Tagakaulu Kalagan~Waci Gbe~Ekajuk~Basketo~Ewe~Weh~Opón-Carare~Obanliku~Gun~Kota Marudu Talantang~Bum~Yeni~Ulukwumi~Nigerian Sign Language~Wè Southern~Esimbi~Iyive~Adangbe~Ncane-Mungong~Manza~Tofin Gbe~Gua~Ukpe-Bayobiri~Yakan~Yamba~Mbuk~Zhoa~Ajumbu~Kung~Melo~Buu~Angosturas Tunebo~Fang (Cameroon)~Ganzi~Otank~Gbesi Gbe~Tobilung~Dewoin~Gofa~Mungbam~Koshin~Saxwe Gbe~Limbum~Uzekwe~Nkem-Nkum~Alege~Chung~Mundabli-Mufu~Southern Mfumte~Gbaya-Bossangoa~Kimaragang~Bete-Bendi~Ayizo Gbe~Naki~Nsari~Ngala-Santandrea~Me'en~Isu (Menchum Division)~Banda-Banda~Chara~Kotafon Gbe~Belanda Bor~Kwaja-Ndaktup~Mokilese~Utugwang-Irungene-Afrike~Fum~Kwak~Viti~Bishuo~Tep~Central Mfumte~Busuu~Oring~Wawa~Daloa Bété~Kemezung~Western Mambila~Murle~Kukele~South Central Dinka~Ndunda~Bekwarra~Yala~Sidamo~Shebayo~Bebe~Bikya~Mvano~Ede Nago~Weme Gbe~Tiruray~Sango~Mansaka~Tafi~Guyana Sign Language~Baazem~Kalagan~West Central Banda~Beezen~Batu~Njerep~Mbongno~Nyangbo~Southern Nicobarese~Rungus~Ci Gbe~Yace~Southern Thai~Akum~Avatime~Pohnpeian~Bitare~Nyabwa~Tiv~Maniq~Nayi~Central Tunebo~Dzodinka~Somyev~Abon~Western Tunebo~Playero~Sri Lanka Malay~Mashi (Nigeria)~Yukuben~Liberia Kpelle~Ikpana~Bukwen~Maguindanao~Dawro~Panare~Yaouré~Igede~Tagabawa~Uneme~Veddah~Tigon Mbembe~Giangan~Vach-Vasjugan~Tagish~Central Alaskan Yupik~Veps~Alutor~Finland-Swedish Sign Language~Eyak~Pacific Gulf Yupik~Kalo Finnish Romani~Dena'ina~Finnish Sign Language~Komi-Yazva~Norwegian Sign Language~Southern Tutchone~Yugh~Yugh (Retired)~Kaska~Central Mansi~Surgut Khanty~Dalecarlian~Livvi~Sakha~Ahtena~Ludian~Evenki~Degexit'an~Faroese~Eastern Canadian Inuktitut~Kerek~Tavringer Romani~Upper Kuskokwim~Kazym-Berezover-Suryskarer Khanty~Archaic Finnish Swedish~Traveller Norwegian~Upper Tanana~Holikachuk~Northern Tutchone~South Saami~Jamtska~Dogrib~Tanacross~Old Norse~Central Siberian Yupik~Icelandic~North Slavey~Forest Nenets~Inuit Sign Language~Ket~Koryak~Komi-Zyrian~Icelandic Sign Language~Southern Yukaghir~Western Canadian Inuktitut~Northern Mansi~Han~Old Sirenik~Ume Saami~Finnish~Seward Alaska Inupiatun~Lower Tanana~Karelian~Chuvantsy~Naukan Yupik~Koyukon~Tunumiisiut~Icelandic-Basque Pidgin~Tundra Nenets~Obdorsk Khanty~Archaic Norrlandic~Pite Saami~Kemi Saami~Ter Saami~Meänkieli~Lule Saami~Gwich'in~Akkala Saami~Malyj Anjuj Omok~Kildin Saami~Forest Enets~Chukchi~North Saami~Skolt Saami~West Greenlandic Eskimo Pidgin~Kalaallisut~Kven Finnish~Inari Saami~Taimyr Pidgin Russian~North Alaskan Inupiatun~Central Sama~Uokha~Ihievbe~Buru-Angwe~Oloma~Shom Peng~Bete (Yukubenic)~Southeastern Dinka~Kapya~Ikpeshi~Mann~Bench~Sheko~Vai~Nkami~Kare (Central African Republic)~Sasaru~Nde-Gbite~Aja (Benin)~Kutep~Ambo~Emai-Iuleha-Ora~Suma~Ede Ije~Pana (Central African Republic)~Yekhee~Sri Lankan Sign Language~Pumé~Kagan Kalagan~Igwe~Ghotuo~Northern Emberá~Nizaa~Etkywan~Ikhin-Arokho~Yoruba Sign Language~Ivbie North-Okpela-Arhe~Enwan (Edo State)~Yoruba~Fon~Sekpele~Nawdm~Selee~Idoma~Antioquian~Jukun Takum~Nkonya~Nshi~Betoi-Jirara~Okpe (Southwestern Edo)~Davawenyo~Dan~Siwu~Kpati~Igo~Lufu~To~Kouya~Nyong~Shekkacho~Ndoola~Obo Manobo~Bonggi~Okpe (Northwestern Edo)~Iyayu~Tuwuli~Akpa~Banda-Mbrès~Okpamheri~Kafa~Palauan~Igala~Ilianen Manobo~Lelemi~Idesa~Chuukese~Guro~Luwo~Puluwatese~Satawalese~Kambaata~Woleaian~Baissa Fali~Uhami~Alaba-K'abeena~Sangab Mandaya~Akuku~Wobe-Wè Northern~Belanda Viri~Bongo~Ukue~Ibilo~Ososo~Chavacano~Àhàn~Ikposo~Ehueun~Mittu~Jibu~Aguna~Boro~Vale~Akpes~Mandaya~Warao~Ayere~Urak Lawoi'~Emberá-Catío~Lapuyan Subanun~Mesmes~Oko-Eni-Osayen~Fam~Kuwaa~Arigidi~Bai~Maxi Gbe~Hadiyya~Wudu~Anuak~Mbum~Goo~Kpan~Ukaan~Animere~Otomaco~Nchumbulu~Ifè~Pollapese~Shabo~Aduge~Kaba~Taparita~Nzakambay~Western Bukidnon Manobo~Dwang~Majang~Abron~Matigsalug Manobo~Ndogo~Bandi~Golo~Etulo~Tagbu~Toura (Côte d'Ivoire)~Silt'e~Cataelano Mandaya~Kolibugan Subanon~Dii~Sherbro~Ata Manobo~Beng~Ede Cabe~Akebu~Ede Idaca~Ibokun Sign Language~Laka (Chad)~Maranao~Yemsa~Western Subanon~Peere~Wannu~Kono (Guinea)~Dibabawon Manobo~La'bi~Bondoukou Kulango~Mwan~Wan~Mende (Sierra Leone)~Delo~Loma (Liberia)~Border Kuna~Guinea Kpelle~Krache~Ligbi~Central Nicobarese~Inoric~Molbog~Kuo~Pam (Cameroon)~Wapan~Agatu~Herschel Island Eskimo Trade Jargon~Tundra Enets~Northern Yukaghir~Russenorsk~Even~Dolgan~Nganasan~Sinhala~Chala~Rang~Nafanan~Zay~Karang~Gbin~Basa (Nigeria)~Banda-Ndélé~Yulu-Binga~Konyanka Maninka~Kpessi~Langue des Signes de Bouakako~Kplang~Sama Mum~Gor~Ndai~Libido~Mesqan~Kamayo~Sebat Bet Gurage~Koro (Côte d'Ivoire)~Central Subanen~Nuer~Adamawa Fulfulde~Chumburung~Ebira~Talaandig-Binukid~Moklen~Adele~Dompo~Oblo~Samba Leko~Tita~Toma~Mbre~Gupa~Ngaalam~Wolane~Mbay~Ginyanga~Worodougou~Guamo~Teressa~Ajiri~Eastern Subanen~Ngam~Kolbila~Cueva~Koyaga~Rajah Kabunsuwan Manobo~Kam~Southern Kisi~Longto~Kistane~Kakanda~Alago~Mahou~Tonjon~Jirim~Djimini Senoufo~Mangayat~Dugun~Cebuano~Gikyode~Chiriqui Sign Languages~Zialo~Kresh-Woro~Tchumbuli~Deg~Kanikkaran~Nguluwan~Malankuravan~Nawuri~Chaura~Bouna Kulango~Ede Ica~Gbari~Opo~Gaa~Sierra Leone Sign Language~Geme~Kupa~Hausa Sign Language~Gonja~Sar~Lutos~Lijili~Northern Subanen~Day~Bago-Kusuntu~Duupa~Manya~Dorasque~Anfillo~Ngambay~Kami (Nigeria)~Buglere~Aja (South Sudan)~Gimme~Gimnime~Namonuito~Malabar-Sri Lanka Portuguese~Malapandaram~Akye~Nangnda~Pááfang~Higaonon~Feroge~Agusan Manobo~Lamja-Dengsa-Tola~Dong~Jiru~Togoyo~Lama (Togo)~Kono (Sierra Leone)~Tagwana Senoufo~Eastern Oromo~Southwest Palawano~Doyayo~Njalgulgule~Koma Ndera~Gade~Eggon~Nagumi~Marshallese~Dama (Cameroon)~Thuri~Northern Kissi~Teme~Goemai~Kpasam~Mango~Central Palawano~Mono (Cameroon)~Ngong~Pan~Waka~Mama~Southwestern Dinka~Bali (Nigeria)~West Central Oromo~Indri~Bagirmi Fulfulde~Kumba~Ngäbere~Northern Alantika Vere~Nterato~Manigri-Kambolé Ede Nago~Brooke's Point Palawano~Dagba~Timote-Cuica~Malavedan~Mom Jango~Como Karim~Mpra~Butuanon~Boruca~Taut Batu~Akaselem~Gengle~Bile~Timne~Mumuye~Gengle-Kugama~Shoo-Minda-Nye~Wom (Nigeria)~Bo-Rukul~Safaliba~Kamara~Komo (Sudan-Ethiopia)~Nungu~Ninzo~Chinese-Ethiopian Road Site Pidgin~Panamanian Sign Language~Tem~Kabiyé~Ija-Zuba~Yiwom~Ethiopian Sign Language~Lele (Guinea)~Tandaganon~Tarok~Sara Dunjo~Guyanese Creole English~Surigaonon~Yendang~Vere Kaadam~Nteng~Cakfem-Mushere~Koenoem~Arum~Yendang (Retired)~Montol~Mada (Nigeria)~Sara Kaba Deme~Chakato~Bu~Nyankpa~Horom~Dibo~Jakattoe~Gulay~Teribe~Mangar~Aninka~Turku-Bongor Pidgin Arabic~Toro~Pyapun~Koro Zuba~Wãpha~Anii~Duli-Gewe~Tunzu~Loko~Dũya~Hasha~Herde~Mindat~Tal~San Blas Kuna~Lele (Chad)~Uduk~Sambe~Yotti~Peve~Numana~Siti~Ndunic~Cinamiguin Manobo~Kulere~Nyam~Nupe-Nupe-Tako~Car Nicobarese~Gwandara~Miship~Kulung (Nigeria)~Chaima~Tha~Belneng~Kagoma~Sya~Akpondu~Horo~Ntcham~Koro Nulu~Mingang Doso~Ayu~Jiba~Dana~Pye~Bom-Kim~Northeastern Dinka~Southern Birifor~Mághdì~Mesme~Leelau~Gbagyi~Ron~Pangseng~Harari~Ngete~Piya-Kwonci~Ngas~Duhwa~Eastern Maninkakan~Kholok~Vagla~Hanga~Gabri~Changuena~Tambas~Ashe~Mak (Nigeria)~Gey~Kabalai~Hozo~Sara Kaba Náà~Jeli~Bribri~Bribri Sign Language~Rjili~Loma (Côte d'Ivoire)~Begbere-Ejar~Loo~Kushi~Kimre~Baa~Noy~Tunia~Kura Ede Nago~Tumak~Moo~Minamanwa~Yangkam~Shang~Goundo~Ullatan~Shamang~Mwaghavul~Sur~Kadung~Gwara~Gula (Central African Republic)~Southern Binukidnon~Kuranko~Burak~Boghom~Forest Maninka~Fyer~Izere~Seze~Senari~Gwama~South Fali~Kyak~Lukpa~West-Central Limba~Kaningdon-Nindem~Bokobaru~Bacama~Tso~Palaka Senoufo~Marba~Tagbanwa~Bijim~Zhire~Guinean Sign Language~Yapese~Foodo~Bangwinji~Tiyaa~Hyam~Kyoli~Fyam~Malayalam~Besme~Jalaa~Kakkala~Kurmin Dangana~Tsikimba~Mbula-Bwazza~Mambai~Pero~Bada (Nigeria)~Dadiya~Baatonum~Teshenawa~Dagbani~Firan~Nigerian Pidgin~Somrai~Jan-Awei~Nyarafolo Senoufo~Cabécar~Berom~Yukpa~Dijim-Bwilim~Nimbari~Bata~Cen~Mire~Saya~Niellim~Kaan~East Limba~Zari~Ata~Runga~Khisa~Wojenaka~Eten~Bena (Nigeria)~Tangale~Tyap~Tampulma~Longuda~Kofa~Voro~Malba Birifor~Ndam~Kim~Khe~Hõne~Jarawa (Nigeria)~Borgu Fulfulde~Mabaan~Northwestern Dinka~Musey~Konkomba~Bambassi~Tobanga~Afudu~Jju~Mundang~Chakali~Téén~Tula~Mannan~Irigwe~Kamantan~Shilluk~Auyokawa~Awak~Mboi~Yom~Guruntum-Mbaaru~Gidar~Shall-Zwall~Kera~Western-Kambari-Cishingini~Lala-Roba~Costa Rican Sign Language~Busa~Waja~North Fali~Bua~Ganang~Dass~Original Costa Rican Sign Language~Basa-Gumna~Miyobe~Baga Kaloum~Ham~Limonese Creole~Atsam~Lobi~Ulithian~Kulfa~Holma~Yalunka~Brunca Sign Language~Southern Gumuz~Iguta~Baga Sobané~Saurashtra~Northern Binukidnon~Kara (Central African Republic)~Kadara~Aariya~Achi', Cubulco~Adzera (Retired)~Afghanistan Gorbat~Afrihili~Agbirigba~Ahe~Aiku~Akyaung Ari Naga~Alaguilac~Amapá Creole~Amerax~American Indian Pidgin English~Amikoana~Amotomanco~Ancient Ligurian~Apoto~Aracaju~Arakanese~Arakwal~Arusha~Atuence~Auvergnat~Bagua~Bahau River Kenyah~Bakung Kenyah~Balaybalan~Banawá~Basque-Amerindian Pidgin~Bauxite Pidgin~Belgian Sign Language~Belle-Isle Pidgin~Bidai~Bisu (Retired)~Blissymbols~Borgarmalet~Brithenig~Broken Oghibbeway~Broken Slavey~Bugan (Retired)~Burma Tangkhul Naga~Burundi Pidgin French~Buxinhua~Cabixi-Natterer~Calchaqui~Calusa~Camunic~Carútana~Caspian and eastern Persia Gypsy~Central-Southern Persian Gypsy~Chacha~Chholo~Chinese Pidgin Russian~Chittagonian (Retired)~Chuj, Ixtatán~Chumash~Colima~Concho~Copallen~Cusabo~Cushitic Taita~Dama (Sierra Leone)~Darang Deng~Dawik Kui~Dayao Yi~Degere~Dima-Bottego~Dume~Dutton World Speedwords~Early East African Pidgin Arabic~Ekai Chin~Eskayan~Eteocretan~Europanto~Ewondo Populaire~Falam Chin (Retired)~Fayjatases~Flecheiros~Foia Foia~Francais Tirailleur~Garreh-Ajuran~Gascon (Retired)~Geman Deng~Guachipas~Guaicaro~Guale~Gugu Mini~Gulunggulu~Gutian~Hamba NW of Nachingwea south of Mbemkuru River~Hmong Njua (Retired)~Hottentot Dutch~Hoxa~Idabaez~Ido~Imbabura~Interglossa~Interlingue~Interlingue (Occidental)~Ipeka-Tapuia~Isolado do Tanaru~Itutang~Izere (Retired)~Jakalteko, Western~Jargon Loucheux~Jaruára~Jenipapo-Kanindé~Jiarong~Joeka-Oajana Pidgin~Jogi in the Sindh area~K'iche', Cunén~K'iche', Eastern~K'iche', Joyabaj~K'iche', San Andrés~K'iche', West Central~Kahayan~Kahumamahon Saluan~Kainuu Saami~Kakesio Dorobo~Kantarure~Kara~Kassite~Katingan~Kayan River Kenyah~Kayu Agung~Khamla~Khiamniungan Naga (Retired)~Khuai~KiKAR~Kiautschou Pidgin German~Klingon~Koguryo~Kohoroxitari~Kokak Naga~Komta~Kontanáwa~Kotava~Kukura~Kumbaran~Kunfal~Kwisi~Lachirioag Zapotec~Ladakhi Sign~Lahu Shi (Retired)~Laitu Chin~Land Dayak (Retired)~Lang'e~Languedocien~Lematang~Lemnian~Light Warlpiri~Limousin~Lingaayat~Lingua Franca Nova~Lojban~Lower Pokomo~Láadan~Madang (Malaysia)~Magati~Magiana~Mahakam Kenyah~Malawian Sign Language~Malay (individual language)~Malibu~Malinguat~Mam, Central~Mam, Southern~Mam, Tajumulco~Mam, Todos Santos Cuchumatán~Mangio~Mangree~Maya, Chan Santa Cruz~Mayo (Brazil)~Medefidrin~Mimi~Moinba~Monqui~Mount Avejaha Sign Language~Muellamues~Muji Yi~Munaseli Pandai~Mundari (Retired)~Muzo~N'Ko~Nand~Naolan~Neo (Artificial Language)~Neutral-Atiouandaronk~New Caledonian Pidgin French~New South Wales Pidgin~North Korowai~North Picene~Northern Nambikuára~Northern Zhuang~Novial~Numidian~Nyadu~Nyeng~Occidental~Okwa~Old Indic~Old Persian~Orokaiva (Retired)~Oropom~Pacahuaras-Castillo~Paekche~Palawa Kani~Pamona (Retired)~Pamunkey~Panare Trade Spanish~Panche~Panzaleo~Papuan Pidgin English~Pasto~Patagon~Patla-Chicontla Totonac~Pidgin Carib~Pidgin Chinook Jargon~Pidgin Fijian~Pidgin Gulf Arabic~Pidgin Hawaiian~Pidgin Kaurna~Pidgin Madam~Pidgin Tukang Besi~Pitaguary~Poqomam, Eastern~Poqomam, Southern~Poya~Provençal (Retired)~Pula Yi~Puruguay~Puwa Yi~Queensland Kanaka English~Quenya~Quepos~Querandi~Quillacinga~Quinigua~Raetic~Rajbanshi (Retired)~Ranau (Retired)~Ranya~Rawas (Retired)~Romanian Pidgin Arabic~Romanova~Roquetas Pidgin Spanish~Rungtu Chin~Sacata~Sakan~Samoan Plantation Pidgin~San Francisco Solano~Sansimoniano~Sarawak Bisaya~Seb Seliyer~Selako~Serengeti Dorobo~Shakara~Sierra Negra Nahuatl-Southeastern Puebla Nahuatl~Silla~Silt'e (Retired)~Sindang Kelingi~Sindarin~Solombala English~Songlai Chin~Souletin Basque~South Australian Pidgin English~South-Arabian-Unknown-k~Southern Marakwet~Southern Pesisir~Southern Zhuang~Southwest Gbaya (Retired)~Suba (Retired)~Sufrai~Sungkai (Indonesia)~Tabancal~Tacanec~Taensa~Talossan~Tanjong~Tapajó~Tasmanian~Tawendê~Terena Sign Language~Thaipum Chin~Tijuana Sign Language~Tlalitzlipa Nahuatl~Toala'~Toki Pona~Tomyang~Tushan Names~Tutong 1~Tz'utujil, Western~Upper Baram Kenyah~Urucucús~Vazimba~Volapük~WW2 Pidgin German~Wagawaga (Retired)~Walo Kumbe Dogon~Ware~Wasulu (Retired)~Wawu-II~Western Frisian (Retired)~Wumeng Yi~Yamasee~Yanacona~Yelelihre~Yinglish~Yokohama Pidgin~Yuanjiang-Mojiang Yi~Yugul","sep":"~"},{"f":"0-11.3796|18.58405|02.74999|18.33|041|18|0-23|040.4|0-12.7178|45176|05.30115|0-5.5|114.8|08.5|0NA|0-8.49999|025.2977|00.49999|043|031.5|2|016.64|14.47|021.34901|0-15|06.57645|0-10|25.3|12.92|012.5008|06.66524|0-10.6771|037|0-2.780485|040.8339|023.058|04.75|07.06193|0-17|14.77763|41731|19.74999|112.5|055|17|04.5|14|05.06515|016.2129|029.04|06.24999|016.9634|04.59501|011|041.9026|0-25|014.83|034|0-12.713|121|04.8|10|0-9.5|03.9|0-5.25|014.67|10.6596|14.9|0-1.25|05.33|028.5|019.0383|0-15.5|010.2741|11.5007|0-9.08|12.99145|031.32|043.5|034.15|0-32|042.98|028|0-23.59|17|017.2157|026|2.4|14.2|0-22.6|09.08497|015.42|0-19|035.4145|010.1342|045|0-10.25|018.1713|025.48|11.5259|050.8021|16|023.585|15.35|0-10|09|010.4987|0-30.1451|121.0231|010.677|1.4313|19.72|024.5|33|16.1|07.27501|09.55|06.57067|052|09.31975|010.827|391|07.76|0-21.8555|05.57378|023.9|16.35|0-25.5865|053|010.923400000000001|045.0112|022.8|13.1|16.55|12.95|11.95|09.26671|010.03|024.15|16.8|13.05|37|010.3524|051.75|0-18|022.5638|04|05.89752|026.7329|0-4.27|010.9703|0-0.00776|412|42463|5586|5668|4355621|45644|472525|5877|491645|311396|577|5968|43152|5221|44363|5459|46265|47313|5957|483215|321181|44248|5904|47049|5405|4828|49005|648|53181|331553|45774|592|46205|5759|48398|4955|5897|340299|42618|459785|46364|477445|48981|35|40021|55365|42957|43224|5751|440066|47073|5181|49023|3608631|41832|42275|5623|5822|43184|448259|46322|56992|49688|372583|439203|4489|45188|5267|46075|5271|5333|4871|5854|672|49259|382|45277|5876|462394|5437|552|5809|473|5437|48368|492611|56|3915054|5927|43296|4523|5605|5719|462912|5532|11.00166|43033|44083|5387|5518|6978|45325|54216|472848|3103296|42312|43531|5669|450313|46762|59535|48016|321051|42|5329|43019|44449|5999|454442|4666667|47931|48107|54096|49357|5991|330017|44401|58|45447|5748|58881|46727|69|5931|47295|48362|5553|340124|41092|43033|674|513|5707|5973|44105|46762|48741|49611|350636|41049|5777|5945|42694|5891|43712|44228|5535|45469|4667|5771|47031|5408|48305|5463|360095|5652|5827|596|41688|42201|5663|681|5746|44224|45|5074|5941|46738|673|47033|56121|48798|490001|370416|5878|594|4124|5316|42413|43288|5681|5908|638|44547|5679|4543|463355|47196|5208|697|5301|48077|684|4922|5489|5516|380249|661|5737|42055|5559|5635|43511|4444|585|678|4522|46998|47766|4801|5126|5573|5775|390305|563|41473|5705|5863|42218|656|5547|430054|5668|44317|5989|45077|5386|5514|5874|46126|565|48384|5457|5842|74|49062|515|5574|5841|671|5975|20.011|5231|76|671|77|698|53|5761|5852|674|5959|41246|5321|63855|642|6509|551|56145|658|692|573335|5831|656656|67|42006|612|5167|673|751|5275|688|5321|5441|55|626|5647|667|5741|5897|5976|430387|5115|5282|5342|5511|5652|77|57875|5991|44126|6792|5203|5479|5673|57249|695944|5929|45074|5138|666|5373|692|5454|5515|622|684|58|626|679|46122|648|5503|699|5606|61655|5748|671|5821|5963|6948|47235|5326|67|5441|5583|56|5866|48|5069|698|52553|7887|5425|669|491|6613599|676|5354|5777|5906|21.0018|566|5989|41086|53767|54278|5793|5823|681|77|42132|5221|697|5569|5747|5946|658|669|675|4314|5297|5304|679|561|64|5704|6822|4412|5226|543|5745|5812|45178|68|5229|5349|543809|554|5816|633|461|607|629|65|5237|695|5308|633|56|63|667|5747|652|58|47268|55|579|584632|48119|5701|5884|49008|5133|5311|696|5493|5553|571|5876|5968|22.004|5133|521|532|68|5456|699|5679|57653|5816|653|41|5018|5186|5291|533|54477|56733589|5789|5809|593342|420318|5123|5391|55254|5661|5766|58|63333|79|668|5994|43022|635|661|5164|529886|5366|698|581944|595|44111|629|5242|694|5302|562|6525|5763|5868|678|5931|647|45008|5104|794|52068956|5324|664|544|5821|4608792|52|68898|5483|56855|695|583215|5945|47|51823|540575|61939|571375|5825|48|50431|530306|622|5448|55|653|696|59620501|4923|53|625|545|56|608|652|748|5857|66439|23.054|5941|4126367|5528|5806|42|5001|5164|5396|5482|55|5903|66|6849|43028|51951|5243|667|534872|5544|5688|59249|4427|5559|5766|5957|45|5043|5382|693|542726|5573|46081|51|619|536709|5443|681|555015|5754|5835|4735|69697|5687|480147|5115|67802|53|65361|546|6714|5627|691|5754|5818|6747|592528|4905677|52|61|5479|5783|58051|682|59904|24.0058|5542|68|5648|5756|5853|5959|41219|673|5361|5666|5754|688|5812|4201|530149|5403|551|75|6876|5623|78|649|68|578717|5866|5941|73|6546|6899|696|43017|79482|658|5484|553747|566666|5707|698|5819|44014|5281|550679|5964|4529|559|5929|4603|68|54448|5652|4712|692|54852|5927|48|5047|510589|659|5292|53|60544|633|647|5477|5509|613|5974|49|5105|79|5424|570047|5959|25|3|3.0092|51|5558|5757|684|692|5908|41117|688|5569|5806|42|5334|555284|674|5698|5786|5839|43|5065|5169|5331|64763|653|5498|5523|7491|65178|58634|5946|44|5048|5126|655|5281|694|76|5316|5484|5653|661|5786|45004|5134|669|5213|659|698|538|5432|658|5643|656|6729|5753|580667|648|5929|46014|667|6807|512781|532997|677|55|5835|694|4709|5337|5434|692|5621|64|57361|4821495|647|6602|753|5364|5559|5745|5814845|639|6451|598299|78|692|49167|552608|634|67686|5616|5813|5914|26|3.0036|6951|5167|5381|550900536399|5695|57|5903|673|41|5331|57259|641|581|5971|686|42|510501|629|5253|676|686|56246|638|681|696|5701|58|5934|675|43083|5267|538946|5497|5579|696|58949|44006|51306|663|753|5291|5339|67|558173|568709|57548|77|5823|638|5952|663|4502947|673|5116|536653|5499|559333|56152|5886|59051|63829|66|46029|698|5183|5274|53548|5663|69596|5807|47096|52547|76|5388|54|679|5612|66667|694|7554|5867|675|4833987|563682|5979|491051|629|5394|5402|5575|27|3.0232|5329|552|5601|695|5965|41332|5417|565|73|58653|42|50849|52|5314|594|658|4309869|5428|574|441547|52|62325|5484|5504|616|666|591239|66|45446|5696|57023|658|674|68884|460243295|642|52553|5485|575|69|5827|641|47006|652|5176|52372|536653|54|48148|5297|5355|672|5696|49026|64785|66|5128|6859|527|5594|28.0001|64|5339|411203|647|535|54167|5681|5927|673276258|42131|5496|5675|43143|5288|57|627|44073|5459|5921|45308|5468|46529|697|5747|671|473951|5668|48181|5333|5743|4910444|678|523519|549|5988|29.04|56|5899|5966|4180953|4220055|54252|59|43733|4409007|54157406|684|5763|45019|63533|5303|5572257|566667|57953|5907|654|4678195|588|472|622|79|5637|5933|674|4811|536|55103121|49184|12|2.000259|5717|41187|5359|5602|59886|43393|5429|5589|5622|447516|683|45082|5269|5779|5894|46124|5626|5702|47756|5828|5971|48016|49118|663|5315|5529|3102167|4111|75|543|4239|5422|5872|4399|44155|5273|5311|45569|5863|59|46157|471598|5673|48115|668|5342|543|49303|320572|41213|622|537|5871|42069|5572|57418|699|44049|5495|578|4555|5622|4627100000000002|5367|5904|47122|48044|5729|632|49245|5479|5601|5891|33|4038|5765|41142|5587|5915|42162|52279|43349|667|688|44495|45042|46944|47609|5997|484219|675|55|5659|58426|49234|3414345|42661|43005|44717|59015|4525|5368|46204|5455|47357|5517|682|48314|49047|5659|350762|5998|41361|42188|5264|5347|43482|44091|5415|5564|4523|5777|46016|64|5434|657|693|47316|4803|5205|49593|56949|36013|5642|4123|43313|567|44132|5378|55798|5636|69|5894|45036|5849|47362|48501|370951|41119|682|5886|42229|43859|44438|45049|52859|5976|46483|47145|48048|85|528|5384|697|49301|380084|5285|5683|41013|5957|42548|5646|43|5713|646|4406|5201|628|5694|45543|5653|5747|46315|47055|5389|5434|5535|578|48029|53333|5607|390121|5656|42|5042|5281|43154|55|5987|44|508|5411|638|648|45505|635|5835|47144|5663|5716|48028|554|5889|49145|5955208|20.1008|5239|5494|566667|5864|420748|512233|55|613|5613|64033|58|619|4329|5321|57356|440181798643|635|5114|645|52|5352|545|45014|5664|5899|46271|5301|5479|55810118|5614|648|5791|5873|47708|5824|48133|52138|5442|689|5687|5892|49201|635|646|694|21.0231|649|6656922|5427|5735|596|41131|57|423|6270508|5866|687|43029|5183|55147706|5777|58154|5907|44169|452|5305|679|5474|5844|46092|5269|5524|644|47034|531|571882|48147|5223|492|54884|5803|68|22.0237|5939|647|411454|57|65627|588|696|596|42067|5134|5277|534|5689|5708|68|5853|5909|43001|44729|59|451278|54|5582|47078|5637|5816|5952|48|507778|542|55|657|86|78|49178|5646|5891|23.0448|41095|55945|5633|42963|43|507|550911655789|683|5809|643|440552|527556|45754|47036|51156576435|52933|57|5964|48029|493447|5716|24.05052|5601|410724|42|50022|5182|79|43153231|553|568|579858|4415|4589|4621052|47022|546981|55108713|5993|480155|5327|49161|686|5202|78|5408|25.0058|5119|5747|413606725|592664|4221839|566667|4384842|693|44446|786229|58006595|454522|460551|5272|5521|5896|47514|48148|526594|533018|5633|496551|26|3.0188|4211|547|68|43|5407|44064|5819663|4573|47329|634|589|49217|5704|27.0642|4113|652|6796|56698973|5797|4425236430000002|458|46304|47671|4821|7692|689|57647555|28.028726|597|411|536|5667|5761|4266|589642|438447|44744|4705|57|58|59|49|537029|5618|29|3.042737|5647|41|43255|56985|449049805|4524|54832|55|581|4686722970453|470543|5663|4806|5189|49037|54|13|2.00176|5564|583|5933|41|53068|5713|597600000000002|422268|648|54|5759|43802|44022|5582|5649|45143|5368|557|467293|5952|684|47263|5772|58|4811|49214|5359|669|58|3104315|5628|5868|41078|69|5477|5695|5832|42875|43187|59|605|624|4419|5497|553700000000002|5654|5955|4603|682|5632|48494|5895|49328|320238|41832|5903|673|42197|5497|43021|5411|5686|44627|5832|5963|45404|76|5535|46337|47|5358|54|48373|5643|5761|49102|63381|529|5385|5547|5664|69|330342|5638|41228|633|5443|596|42028|5403|5519|5733|5876|43056|5662|671|5743|44342|5458|5565|5608|5717|4619|5682|47081|5462|5841|5917|48015|5127|528|5837|49007|5188|5247|5566|5765|340038|5779|412|5302|5642|5822|5913|646|683|42|5155|53772|5446|5531|5672|5862|5913|433411|5455|5514|694|5705|5957|44911|4511|636|5292|5498|5521|644|5782|7700000000002|461612|5501|5843|47037|5169|5256|5335|5672|5851|78|48467|5707|49104|5733|35|40624|685|5718|41156|5412|5516|661|42064|5245|5309|56|696|5828|43|5129|689|5277|532|5848|44561|45|47026|79|518|5371|5478|5785|5932|48|5018|5314|49003|693|5359|5408|644|5639|360065|5164|5838|41|511|5342|5403|659|4211|5525|691|5735|5803|43409|5853|697|45508|46289|47233|5302|5432|5727|5881|48297|5407|5664|5721|49352|5618|674|695|5702|5933|66000000000002|370524|5755|5927|41263|5342|555300000000002|567|42183|5665|5704|692|5962|43034|75|5301|44242|663|5322|5711|5954|4505|5763|5862|46522|5869|47127|5873|4801|5596|5748|49215|5347|5671|73|5762|672|5935|38016|41041|42276|531|68|43003|5115|696|5909|4503|5538|5919|46066|5959|47428|48974|49065|39|40364|43574|5985|44368|45195|5553|5895|5946|47222|48259|5708|49024|678|5109|5991|20|3.0771|41|4245|44207|6311|46481|48469|21.0389|432|463272|656|47154|5612|59729|22.02447|44806|46655|47021|52545|581|4930160660336|23.11470744|699|52847|43036|4480938|452925837|469|479661078|4810189|49470874|24.0742|598823177692|413829932|590056|434966141|45967|46|534|59|4797|485|49|25.412|49|26.08|42301|430008261|45|495881441|27.05|56227181|464264501|58777565|28.155612905976|42881|4471266|458|47392|29.0488|42923|14.00679|5743|41205|53|5718|42247|5591|43417|5527|677|4409|5517|45047|5312|5884|46322|5543|5603|5716|472276|5548|5758|5921|4836|5697|5721|5824|49028|5629|5816|5907|31|402208|559|41998|42165|433|5463|5554|687|57|44421|45654|5721|46184|5201|5666|47306|645|5978|49082|5566|59179|648|320192|5697|41954|42789|5936|43181|5575|5835|5908|44027|45|5154|5684|5927|46068|5573|5628|666|47|517|5346|5412|62000000000004|5831|48364|5828|5957|6992|492336|5314|55923|330038|664|5433|683|5928|686|41464|5803|42114|52858|5557|43691|44043|45147|5479|553|582|689|46349|552|5966|480424|5475|49429|5732|5912|3409174|41234|531|553|5689|42116|4376|5957|674|44006|5304|5425|45|5003|5258|4621|638|5436|5941|671|47|5017|51696|525|694|537|5476|48734|49057|5162|5681|5918|35|40002|5212|5417|571|41011|5885|42416|5544|5754|5947|43497|55733|45057|666|5527|665|462946|5615|5875|47282|5497|56321|5978|48133|54|611|688|5919|665|4985|598|361817|42|5059|5101|5246|5314|661|551|43032|5762|59499|44148|5226|5681|578|46307|5964|47314|672|5614|682|48537|5869|49057|5463|5676|5751|5874|370258|5881|5942|41413|5731|5826|42863|43083|5271|44159|5563|456|46004|5685|47103|53094|5763|48822|49614|38|40315|412|609|42581|5756|596|433|5462|57565|44265|45243|5835|46|552|4723|5995|48|53724|5618|687|49383|5854|390246|53211|578|5828|668|41161|691|4222|43116|5943|44044|5303|5407|691|5672|45072|5226|46449|47468|5757|59863|48243|5449|49012|5312|651|5504|5999|20.0694|476592|21.188369|4326418|455781|22.223|4307378|4988576|23.187556|4373112|441297|24|3.298692|27.5796|29.303195|15.00659|4112|5391|42008|5368|545|687|43471|5635|5899|44271|5431|45875|46134|5832|5952|47444|5674|5778|681|48137|5559|5693|5704|5824|49087|5522|3101836|5749|41036|549|5888|42217|663|5302|5624|77|63|43343|5467|585|77|45696|46108|5351|5422|646|4727|5582|5834|48175|5742|5943|49377|320719|697|41042|5134|5369|688|5728|42189|69|43602|44329|45|5216|5453|46465|5505|659|5603|5918|652|48029|5113|49126|5223|5587|330044|5721|5994|41134|5671|42246|668|43|50824|573|44068|677|5485|5647|59|45342|4655|47407|5545|5766|48732|5846|49076|340317|5419|58371|41042|5439|5532|5806|42138|5586|43119|694|5471|44015|5334|5937|45619|5899|47036|48556|5833|49029|5605|67|5975|35|4|40519|587|41361|42462|5697|5787|5893|43634|5799|44487|5543|5836|45033|51923|5315|79|5572|5778|692|591|46611|58969|47722|5832|5945|662|48045|5276|5358|5623|5982|49031|5558|5896|5931|647|360034|694|5445|5524|41024|5216|5613|5712|78|5864|42644|43017|5282|54573|5764|5948|44103|5319|636|648|664|5555|5735|5812|4513|5447|5551|46011|53114|542|5965|47474|5528|48263|689|573|49079|5329|657|564|5713|588166|370374|5892|4114|655|5596|5993|42717|43463|5674|5837|669|5914|44049|5133|5255|54131|76|7796|578|45356|463|5495|5797|4716|5495|48403|5724|49405|5734|5929|380391|575|682|5804|414412|5856|42002|43155|554|5809|44007|5161|5776|46129|526|47071|48037|5478|49752|5842|39|40586|41639|42188|5283|5584|571|43647|4401|685|5339|5468|4513|54|6719|46037|47015|5212|5399|48341|54|5588|49286|5488|23.435719|24|3.7|588017|25.2748|16.0127|5318|685|551|577|42464|43128|5532|5737|5901|45047|5128|5862|46875|47366|5688|48192|5274|5728|49974|310145|5429|5712|674|41618|629|42028|43188|5347|5629|57278|44949|45097|5201|616|5496|5563|46163|5474|5593|5986|4715|5715|5824|48|568|5726|49223|5532|5889|5922|320604|411|674|5344|42068|682|549|5539|5711|43022|661|5296|5314|5575|44342|45217|5829|644|46519|5656|47021|5123|48|5998|49002|5221|5363|330218|5338|5876|41107|5631|5958|42097|5223|5311|5432|5531|651|5989|43005|5237|5644|44065|69|5188|5674|45337|5558|5863|5951|46069|47255|5677|697|48204|76|559|5841|698|49311|694|79|340741|41424|5993|42097|5586|5709|636|5956|43005|651|5149|5306|663|45399|5512|5752|5912|632|46022|5208|5414|5878|47258|5599|5901|65|48678|35|40666|41503|663|5663|58|43817|44079|45011|5533|5783|46|5072|5688|48333|49222|5318|360703|42046|5687|43254|44084|529|5473|693|5861|45252|5534|5765|46342|5632|47052|5364|5519|59339|48656|5712|37|40017|651|528|5452|41075|42266|434956|594|44181|5765|5962|45|46213|5776|47713|49732|381358|42431|5525|43443|45564|46321|5672|5828|47705|48021|5249|5927|49261|5708|391094|5988|42151|43858|448358|45411|582|46694|47086|5411|5504|48537|49891|17|2|2.001|538|5587|42259|432902|5751|45102|5417|5687|5732|47708|49314|5739|31135|42065|43333|44042|45012|5104|46388|5666|5991|47105|649|5425|49275|5444|320938|42281|43023|5789|44959|699|45015|4692|47501|48798|5902|330342|5696|41213|5878|43333|5458|5882|59|444019|45942|46301|4701|5424|5657|49215|5808|340306|434628|442|451|5276|46909|47103|35|40746|42674|5806|4401300000000004|5628|5975|4501|51|5894|48643|49133|5918|361717|42223|5349|5961|433768|5603|46067|48|54709|371572|5834|42555|43722|44311|5424|45236|46324|639|47352|5459|55138|4935|3800018|41309|42096|528|44311|685|5711|632|45806|5988|46248|47489|58618|48963|49069|39|408|41416|42388|5626|43|5095|5238|5553|5818|44359|5866|45526|5814|46772|47456|5768|482|5335|49059|546|5922|18.00509|5919|41195|5667|5899|42035|43209|44056|5783|45122|47231|5528|48527|49044|5371|687|59583|310266|53849|41241|433|5455|44754|45058|5414|5651|46481|47316|5469|4804|5376|78|5719|5958|49121|5661|679|5808|320382|5493|5712|41692|42|5481|5674|43039|5565|584|653|686|45|5262|5605|46749|5897|5947|47055|5141|4816|5776|49105|5593|33041|5556|41058|5658|5787|42027|5587|587|77|43|5936|44522|586|45163|55884|5714|641|46439|5572|47312|5424|633|56|662|5701|5943|48204|53|5636|49233|5374|34|40372|5452|685|55661|5688|41095|5526|5627|651|42194|5448|44877|45725|47094|546|5948|48063|585|49014|5346|5464|5669|5783|5999|8|35|41018|5839|420813|5787|43225|5361|5416|5734|44133|5573|5936|45268|5748|46161|592|47376|5647|58948|48349|5405|49041|3603241|642|593993|41074|42183|4371|44518|5889|5917|458096|643|5995|4606156|5368|5403|5822|76|47145|5302|588|48615|5756|370232|5513|5733|5998|41919|42283|5574|44034|5501|5742|45779|5976|46258|5565|48645|49019|5508|5741|380806|41936|427|44331|5604|45301|55095|46372|5817|5971|4704|74|5563|594|49412|391666|5812|42|5289|54|43195|5744|44|453642|47356|5835|49999|19.00299|5683|42591|43136|5389|44023|5587|45569|46973|47|482238|5332|5521|5879|49451|57288|310008|41217|661|5536|42|5416|5853|43618|688|44409|45565|692|5718|464628|5619|472609|48089|53|495|652|320699|427642|5853|431|629|648|5498|46671|48497|49802|330537|5995|41824|42991|43333|44239|5361|45868|46877|47101|5935|77|48654|5709|340132|41971|42302|5742|4472|663|45005|53975|46246|47132|5288|591|49372|5424|35|40651|41158|5218|4372|44137|45099|46425|5687|57|609|47135|5457|49044|5426|5575|5922|360232|658|41383|43239|5425|5698|573|46082|592|47147|5492|48333|49571|5834|76|370322|5434|5693|41011|78|42027|43317|5716|586|44999|45258|5639|663|5911|46764|47284|5803|48145|49791|382364|5577|43576|44463|5999|45887|4626|48447|66|5948|49671|391666|42982|43|46782|4747|49427|5999|00.02193|4461|33494|36168|37337|4523|38|46134|39487|211438|33727|3529|36101|4988|379|39|221557|326462|34553|475|485|35188|36484|4796|376675|38332|39|4738|55|230416|4801|31083|4733|576|320259|4189|4395|34|4096|43|3652|4906|37063|38163|39044|4441|240456|31988|32569|33541|46515|340205|35332|36863|387142|3907|4999|250708|514|563|310857|4111|552|34|35582|36|37291|49755|3806|4157|4332|4622|4896|39011|26|3079|32689|33989|34356|4616|549|36181|4573|4884|376185|38043|39618|270234|31489|4803|32162|33235|4538|5585|498|347105|35068|69|38534|393737|280348|4562|4793|31206|33463|5931|4868|35544|4641|4805|37404|38032|572|4267|5925|4778|290691|48889|31716|587|32316|33777|4847|35294|36817|37588|4727|3841|4794|39999|01.00003|58|4313|4742|31297|46|33332|49166|34503|4953|3539|4676|4906|36167|4885|37554|5766|592|4773|3946|21017|311787|4392|4602|34537|4995|35018|413|36654|4839|37596|3807|4321|39|40187|220403|4615|3134|4652|479|4894|3341|34813|35|4037|36305|37026|38024|5475|39075|23|3021|4455|314698|456|32382|4539|33069|57|4197|4476|45|34308|3718|38035|397041|515|240199|43245|31405|4726|32088|33017|34586|351688|4357|4841|36563|37957|38|40584|599|48279|39792|250054|4556|4881|31393|4612|3206|4302|33341|34467|36635|37023|39855|260735|314|3207|36127|46|575|487|377922|4967|270044|31005|4801|320201|596|43965|33817|585|34748|582|35106|4414|38269|39156|4475|280835|31314|33|34353|35856|3798|38296|394874|290029|31649|32098|48498|35461|37695|4729|38815|39315|10|2.0031|563|58075|5982|4144|4212|53278|43206|4489|45|546|59|4602|66|566|673|472|4823|539|549|57|4904|521|562|3102185|41067|515|581|597|4206|545|55673|68|581|66|4339|546|561|4414|556|564|574|585|67|4551|59775|46017|69|514|5457|575|59|475|61|482111|545|58|599|4902|511|562|32004|577|59|41|538|575|4254|672|5809|64|67|433|547|568|4488|451|523|589|460725|57|475|5852|48|509|539|568|582|491|555|591|33049|5573|4201|518|529|543|594|4333|557|4419|5776|4521|64|535|544|5754|4633|4756|48053|581|64|4923|34018|546|4109|541|557|4208|526|55|67|4328|531|549|557|56|66|69|4468|4532|66|575|4603|556|56|57|589|4735|566|575|58601|69|593|48|514|522|547|553|4987|35007|521|543|4113|54|589|591|420219|532|68|5559|571|4328|576|5854|4419|526|4523|5798|46|503|57|47|51|556|563|576|483|585|494|556|562|57222|587|36058|4151|4201|574|598|43147|5451|578|4448|553|56|574|4519|577|596|466667|4726|555|57|4822|69|534|4926|556|37018|525|574|4104|514|576|584|594|4229|544|55|583|599|4321|4458|585|450207|52|464|5747|591|47046|588|48646|598|493|63|38003|521|583|4119|531|554|427|4301|68|542|5854|4421|63|67|69|539|45|519|525|67|553|561|57778|46047|4739|553|57|4806|511|527|68|581|4933|577|39025|578|4194|423400000000001|576|584|66|591|4346|5854|442|53|581|65|596|455|470124|63|48053|519|4918|572|58|11|2.0119|574|65|583|4206|5348|543|4376|582|597|4417|538|541|45|5751|4602|52|5693|4803|68|519|524|4916|68|563|31057|597|4187|4254|585|43|519|524|53|64|442643|533|4513|539|575|4687|4701|518|539|589|32027|564|4101|544|4388|4473|4651|4708|552|4853|5679|49|508|33003|572|594|4169|42054|4333|4456|45252|555|4796|4824|585|4915|55566|34122|582|64|42708|4507|4634|553|57|64|4839|4911|526|578|35007|534|541|594|4186|599|4205|5392|55|58258|64|4319|599|4409|453|5432|57804|592|4697|4953|36025|589|432|568|585|4432|544|589|4524|4625|582|4702|511|56|4816|539|4917|5648|58|3708182|4176|4318|4461|573|597|4535|548|47|4992|38|4006|5325|581|4203|526|539|542|575|4336|452298|59297|4634|544|4977|39204|436|44153|558|58|45|523|4765|577|4861|59|12.0048|567|4228|4346|67|4455|589|4515|542|551|46354|4716|4944|593|31051|4115|587|43|51|44611|4517|554|4797|4826|595|4918|567|321453|55|4275|581|4367|441|53|543|592|45|509|598|4615066667|55|4785|484|499274|33128|4231|4301|555|45762|4629|53514|552|4707|582|4816|4939|34047|4159|573|582|4264|4305|4402|56|579|4529|4667|474|571|48255|53333|5485|571|592|35|4|4053|589|4176|594|4218|558|56764|4342|582|4421|45352|461391|484|3608611|4224|4313|596|4425|451|4663|4795|4881|593|370645|413|578|43253|4531|5752|4617|4761|4868|59|3803|4107|514|69|565233333|4218|527|59|4318|4438|594|4554|4672|49147|568|39|4163|432292|45|479|4918|13.0211|4333|4426|572|45|4692|476|4982|31027|4273|4331|565|4525|568|4748|598|4811|4989|3213|66|4201|4335066667|4436|54|647|4733|3348416|4501|481|596|34125|438011|453444|566|588|479|49086|35157|4269|4337|543|457|460562|5447|577|4878|493|36106|561|4331|44667|451|555|467338|4989|37024|4206|4437|4525|574|4837|38274|6507|4694|4734|549|4931|541|562|39032|4592|4878|14.046|576|4546|46|575|59981|483301|57|31|4078|4217|523|559|56921|45|571|46|4794|492|54497|32038|4471|4584|48|3302046|432|44|5019|51898|4617|558|476155|48|340749|4153|420649|43|456|4662|574|47|5|5|5|5|5|5|5|49|59995|35034|4278|4672|4872|69|4948|594|3622|55|64|43|508|551|4467|46|569|586|598|47|533|487|373252|4456291324|45|528|56|46|4793|48|562|59|492|38|4034|4116|556|58|43462|4628|4757|4817|4971|39066|4227|55|4387|5951|4603|517|4704|53333|15|2.006344|4586|46|544|473|483|4907|31034|4225|4576|4688|4841|4915|554|3205|43054|515|551|57|4534|462989|4726|532|54|58462|4948|3306668|4251|4307|559|4529|54531|586|46|54795|68|592|47|588|4947|340618|4131|42|57|599|4468|4538|569|599|47052|4928|5394|35|4|4002|428|4565|4797|4932|36078|4211|4415|4552|4609|4846|4913|37188|432898|55073|68|4833|4949|38033|42167|4399|4442|4553|4787|4822|536|4909|39083|4361|577|4497|4748|16.03|53|44|509|4676|48|4954|31026|58419|41351|4463|466667|4724|48229|549|56515|581|4908|52|32118|567|576|597|4202|579|4437|595|4572|4707|4817|536|4963|571|33|4043|648|6875|571|4171|421|599|4353|4416|4514|533|5726|4785|34|4185|42|563|44147|4529|548|46073|4708|4906|5197|35053|4198|42799|587|44|568|4609|555|4734|572|64|490622|36362|584|44|5|5|5|5|4521|543|562|4633|546|4804|55|37003|515|599|4215|4312|4565|66|584|4608|47226|586|676|4814|5599|493|38023|559|42|558|566|443564|559|4529|548|554|46849|593|474|62|562|4824|542|4912|39016|581|592|411|56|42147|532|4333|4404|576|581|4634|548|5667|4887|4944|569|584|17|2.00245|4156|42|5093|569|5704|4311|69|532|545|4446|56881|4538|54524|46144|571|58263|47133|596|48|4944|594|31034|557|4258|4311|4427|54191|4539|541|62|67|46|528|4794|77|4869|4947|32016|41219|62|534|543|557|56|421800000000002|538|69|437432|4428|536|553|45|588|4822|532|67|588|49154|52|536|553|33003|4162|4262|4317|4406|541|594|4518|596|46|522|554|587|4702|548|4879|4941|3402|4137|542|4201|519|532|4371|4451|567|4501|558|471|4806|542|597|49|35207|4541|4621|543|48251|592|4909|572|36081|4143|555|5752|4215|4651|56|583|4772|4819|4976|37115|4243|68|4329|4544966667|56|597|4655|572|4964|585|38021|4187|4287|444833|4583|4606|546|484|66|5699|4926|537|39029|413525|584|4344|571|4401|4509|571|4808|572|49968|18|2.0048|416|4426|5715|58748|5993|4541|4606|475|569|4803|521|69|4993|31|4046|4213|43|4442|4531|541|4632|4713|67|4884|498|599|32|40687|4112|523|539|42245|4513|556|46754|476|4806|536|568|49|33068|4192|42|4412|66|4594|47331|4814|557|69|5647|57|626|49688|3404|45|592|4738|35|424|441|4533|548|562|496800000000002|36076|4239|586|4303|5995|4624|4812|57|37153|4302|44|575|45|545|460713|4757|4849|495135|38062|4137|457495|4629|4798|4832|554|4989|3911|67|561|4378|598|4572|465|4796|493121|19|2.0136|420577|4348|583|4443|4534|561|4745|55|491|31|4198|4213|548|582|4512|465|48|501|32043|4146|582|4467|46078|473|33282|433333|4435|597|4563|584|479873|4871|34163|4306|4403|48|4991|35084|4183|4392|36001|562|4287|597|4511|46|4741|4908|371|4239|4357|45|48383|575|38678|4781|4838|55536|4939|3906197|4622|4989|02.00501|3246|33332|4781|34881|36043|4754|39041|4246|211942|32787|33058|4777|4867|34141|35101|36013|4773|37138|4859|38716|48087|498|39951|220229|565|34195|350128|36758|4808|518|37065|4377|39633|230483|31461|34947|35498|36213|3886|39354|4823|240195|32408|33432|35157|36327|37457|4567|381|4999|250288|31438|32366|44086|33616|3414|4435|3511|549|4849|38367|4744|3957|261516|34582|35327|4939|36154|4503|38167|4546|39|4113|2716|47|4903|32734|34779|4999|35927|365|37537|38176|4613|39312|4827|280983|31523|32799|33332|36168|4972|3735|3969|2904099|495|3248440000000002|34113|46|4789|36683|37634|38585|4887|10|2.0581|4653|4776|4833|4962|31022|4238|4356|596|4415|522|4554|46|4754|565|597|3211|4274|436|584|594|4463|4551|58836|489|33081|4601|4798|492|56759|340086|4104|518|4262|4559|574|48058|4957|35|4226|57429|4342|4447|4635|557|571|4991|36189|425|4442|4532|481188|4935|37039|54|4139|4342|67|574|459|47|519|4809|4926|596|383|51|53082|45|537|542|4803|562|584|4954|565|3966|11|2.0245|4321|4639|556|584|597|4793|4963|3161961|47283|4886|32078|4233|58|4309|4606|565|4701|561|4837|4943|33181|5928|4425|574|5901|4532|4616|524|535|4711|562|4831|58|493|34134|4293|43|575|4543|472|35|4091|66|4161|4211|559|4461|45149|52|4721|64|4832|4995|36153|56667|576|4311|569|44|502|548|4558|4624|4888|3710864|425278|4726|4837|497|38078|4358|44898|4936|393031|5575|57|587|45|54|4802|12|2.0032|592|4122|563|585|433922|5529|4473|455|4603|51|4743|496800000000002|31138|4263|460631|566|598|4749|4901|62|559|5664|32009|445|46|574|47082|495|596|3306|59|4185|4271|592|4311|4429|4571|47|34|4099|4124|589|4373|4405233333|499|66|3511|424|598|4632|68|470376|48346|4904|68|36|4138|443|5424|476|67|5753|487|37102|574|426|45|528|59948|4738|4962|38049|4142|4346|586|4549|4658|47125|5312|65|581|592|3909678|41|45|514|4777|4856|13|2|2|2.00148|4105|51|531|596|42|43|51191|599|45|58|4613|486|4917|6864|31|4|4024|4584|4829|568|4916|32|4074|416|42649|434|584|45|553|4632|33088|412|56718|4235|43|442|454|34|4102|516|58|43055|446095|57|4674|475|480856|58|35|446095|450258|55104|469|4757|485|564|49|51|36|404572|579|4124|54|431962|522|4404|456|585|467|4729|4803|588|37|4062|41539|442269|65|45|562|46|4892833333|38|4192|6438|43|533|447|4692|48774|39|4032|45|596|4843|492|14|2.0017|426316|4381|4488|45|506|521|4622|549|4712|487|496|31|4025|415|569|4217|433878|578|45|52|63|4666666667|4726|32|4041|4142|473507|58|4854|4966|33|40438|424|439089|4401|579|4722|481274|34|4003|55|58|4409|5997|45|559|578|4606|5442|59|4793|486|35|4024|4113|4209|571|4318|522|4408|544|551|47|36|4009|543|415|4437|551|462|4837|57297|4947|37013|4262|43|4458|573696|450556|534|54303|564|38|4124|551|56667|4237|43724|44615|584|453|546|4688|4709|561|485|4982|39|4041|43169|442535|537|55633|4754|57|15|2|2|2|2.00238|546|412|569|4201|66|557|4317|52149|591|4461|589|4756|4833|4915|58|31154|4292|4566|767|46|4944|32|418|42482|56|43532|447878|4508|54|4738|4857|492|554|573|67|33|4293|4359|444026|56508|572|599|45|5126|584|46748|47|483|66|587|495|34132|598|4333|55|564|578|4478|5992|4634|543|4779|48|52|4908|350051|56|4143|59|4309|599|4578|4636|4946|3600460000000002|417|446902|4518|4618|4717|4841|56|4999|37|4078|4317|57|44|4638|575|4707|523|4962|38|4248|4581|63|4874|496367|39116|42|439|47|494|62|596|16|2|2|2.0047|41396|424|436|441|536|4667|586|4713|4876|495|592|31|4178|4333|4404|5854|4545|55438|4602|566|4803|320076|4236|715|463819|33037|4112|424|61|559|4441|45|4817|534|4902|34|4156|42773|4336|548|44|581|592|45|522|572|58455|4715|53|558|4966|35145|421945|45|474605|4911|36|41|579|4283|4338|569|47|4823|582|370119|4238|551|582|592|471|38|4183|4542|4613|652|4794|4873|5946|39|41|507|535|575|42253|55|432|57902|461|582|4813|4944|572|17.00003|52|535|419|4314|44023|67|557|45|543|466|47|53067000000002|569|574|4869|579|494496|31027|574|419682|4213|647|441|5808|452|5945|4606|51|4741|48529|4929556|533|541|32079|414804|4203|432|58106|453|572|47|503|58263|484|55|587|496|599|33047|4153778|4231|69|4323|662|571|44|538|4512|462013|588993|594|4708|514|532|684|55914|562|481782|4912|3410786|535166667|5687|577713|58|4202|565|4301|442461|592|45849|5988|46|5961|48405|35|4088|4102|63|586|4201|43636|65|589|4648|56|4722|54|56985|5952|4825|4907|548|36069|589|4237|56127|5812|4322|65|4436|594|4544|46|553|5847|47|54|4808861|58|4926|531|55|593|37074|4206|436|4678|586|4736|4855|38|40464|4197|4297|4408|45|5795|4623|582|65|4741|4834|39087|4212|44043|537|45151|4625|549|4805586|56064|596|18|2.00792|584|4239|4499|4667|3106|4288|59|4652|473|4947|555|320991|4213|4332|568|4462|4589|5931|468372|4922|331|4242|43|53425|4681|4768|57|4808|51735|595|3411|431524|46463|4719|532|4993|35|4092|4259|433333|4539908|4867|4909|361433|551|4416|54|583|4521|54|625|4626|484|37014|4318|564|4554|46112|5714|47817|3853|39082|4251|433333|45|506|518|4877|4930167|19.0166|4324|44|54|4853|31107|46|4708|4957|3200415|4278|4341|55|44|52|475278|4867|33016|476662|48213|3441|54|573|4559|472|483|665|4957|5928|3512|4205|5316|4534|4622|57|49203|3643|451803|4742|4869|37033|446|4646|483701|554|38621|69|492352|392002|43117|4446|486842|03.004528|45176|31294|32108|4245|34372|38332|4896|210143|31|4331|46667|333111|4489|34015|354162|4636|36141|38438|39008|4607|222|4265|588|33694|34999|35|442|4933|37251|231783|32608|34642|56|36912|39956|242467|4701|4825|493|575|333437|46864|35776|3667|37633|3997|250554|31211|324226|33638|36039|4143|4357|4518|37738|4935|38723|260447|31407|32499|33993|3515|4233|4994|37619|596|38257|4861|39351|4641|271666|339|34|3519|39989|280765|32245|33331|34|35226|48056|36298|47|388611|290658|4757|32974|34184|35763|36098|413|4758|49231|37194|38003|415|39999|10.0325|568|4412|59|4501|46|4742|48|4948|31168|58|4451|47|3241|45|33027|4113|4371|586|479584|34096|4669|47|599|4803|35061|59199|428|4471|4587|3611|37272|4416|46738|39|4063|4121|4888|11|2.0088|416|466667|31|4026|556|45211|4833|3284444|4965|33|4267|4443|4688|4842|34|45071|35|4279|4339|592|4425|4655|566|490536|36063|4314|4862|37342|5632|45|5917|4696|4745|561|484|6300000000002|4973|5891|38|401|58|4161|4202|43|539|4503|52418|542|4764|390336|4111|55|63|4313|5488|4454|4567|12|2|2.0163|4817|31|4151|439|4506|48|32168|45|473|56389|66|4843|552|3331|46|474|56|34022|43582|483333|497|35|4014|426|4403|538|576|4534|55|483|36819|4963|372342|4415|4859|384|463859|4875|4969|577|39|4753|494|13.005|4726|31|4001|59444|4291|43527|443621|32122|4397|44364|56079|4851|3308738|4148|584|43|4489|4708|4805|345|5871|593|35|4123|58678|4324|36424|4632|37|41994|49|566|38117|562|578|4574|4613|3905|41167|4479|598|14|2|2.0103|4357|4465|4662|49|59|31|42|44649|45|466825|4709|561|58195|592|3217|4212|45|47|4922|33202|4386|49757|342237|434167|4491|462|578|35177|4308|69|4588|36169|4515|46597|48333|566|371|42103|43008|4873|494267|579|38478|478256|4866|39077|416974|424591|431823|4403|55491|4582|746|4685|4733|498117|592|15|2.0056|575|443|4665|310699|4243|4584|466757|574|4741|4867|491171|582|32072|42038|591|4494|4655|59|483|573|499|33101|427|4389|4651|479075|340153|420531|68|45652|4664|3503611|596|415|4216|595|4303|4457|45|56742|49|52164|594|36|4171|4302|4415|4539|46354|57731|4922|372|567|45|5362|4653|478|498|3803799|436667|457626|4884|4989|39053|57|4321|479|16|2.0007|51755|414|4221|4432|551|45354|68|465077|311|42|503|48753|3213298|561|43|441|467|4862|4986|33167|4258|43|5736|456111|474637|55|34103|533|4277|4438|45|4762|4922|5562|35137|57|427295|4317|44|573|4917|598|360424|583|599|46342|47|4963|372|45|581|464|4828|38079|41|4259|59499|43|577|44174|5721|4997|397685|49422|17|2|2.0311|592|452|69|483011|5719|68|4972|31129|4344|4405|4768|4935|3203|4176|4275|43754|473|3316667|473|3436487|4718|35018|43147|53968|44|4735|367|373|4469|484|494|38763|3905|44139|18|2.01944|447|4536|4812|321146|4267|4363|45|4801|53|33285|43|46|473056|4941|5772|34179|4341|4552|35|4424|574|4647|556|59|492316|36147|4347|373|4643|38184|4213|584|43687|494904|390547|411|4354|19|2.0021|4548|566|473|31084|4486|4513|4636|4926|32143|4288|4492|4714|569|4894|334|3466667|48118|35|4144|3613|4721|5781|37|4002|4176|38078|4155|4389|466667|67|391|443975|48005|04|1.02043|4178|33894|34948|3673594|3735661|210208|31426|4661|4846|3217|33257|35471|36379|451|535|4665|39522|221045|4141|4489|32102|4755|34178|43|4717|35064|4573|4877|230688|3126|4861|32811|33|462|34393|4788|35696|3702|433|4718|38639|549|39641|4954|241126|4805|4971|32115|4283|4907|33426|4654|34235|4624|356045|594|37607|38146|45|39119|4213|250635|31093|32188|33194|4307|4605|4989|34729|3585|36109|597|421|37276|4457|4641|4915|38061|4451|4879|493|3915|4376|4501|4603|260014|4447|4791|31889|32047|4301|442|4705|4851|33103|34348|4584|4724|4808|35626|4943|36054|4709|37843|38467|4739|3986|4967|270037|4196|4705|4908|31127|32603|4908|551|564|33213|4373|34327|4842|35|4|4111|4352|4405|45836|4826|3645|378704|38581|4618|4874|39059|4567|47607|4991|2800365|4331|4551|3223|4544|33057|4273|4332|4615|35147|571|4947|36134|4672|37523|491|38038|4273|4628|39379|4504|290934|543|31107|32183|443|3377|34804|532|35048|36154|4207|37031|44|4912|10|2|2|2|2.019722|4209|430507|514|45|511|4799|4965|31002|447849|4651|4897|32612|538|487|335|474444|34|4102|4271|4321|4414|49|3538334|3616|424|37339|4435|58|3825|486|39|455|47768|48|11|2|2|2.013889|42675|4979|582|3100052|41|531|574|469|470545|4801|511|32021|55|676|4272|463356|56015|479|3316|42435|562|58889|434|3414542|424|55062|453|59|35|4004|4157|4375|4916|557|59419|3604313|4187|435|45|55145|48|37|4047|55|427762|4587|38228|45|50397|581|469481|49|39|401111|526|4192|4242|477226|48487|12|2.0198|4379|452428|468306|4808|5504|4944|3115469|4206|4328|458|47888|4806|32446|4646|4743|33|417|4239|4316|464|4966|34003|41|581|4208|5242|53|557|4502|4669|35024|4111|529|4563|46|5343|4861|57|36501|465|47|4864|37095|42915|62|4428|45|4918|38078|452778|39134|42|48|13|2.0464|456218|311|4284|44|458056|47251|322|4787|33215|4646|4879|3438742|4413|35|4|4082|438|465|58|4854|3633654|47|37171|42|387875|48|397|14|2.0089|4816|31415|45|4692|32349|45|333|4536|4773|3408|412626|35177|456|49876|68|361|37985|389776|39292|45|4794|4861|15|2.0112|4278|4427|488|32|33|427|43|468|4912|3433|4633|494475|35|402|53581|4321|4627|3601|4391|449748|37206|38051|46|4817|3921|48|49654|16|2.09|31064|411979|536|4381|4473|497|32|4543|4655|33073|66|4699|4913|72|34167|59444|35538|466667|4741|360651|43086|4995|372252|4736|4981|383|39068585714|4304|17|2.0516|31069|57|3263|4958|331225|43|447|4876|493251|34214|46|48952|49236|35825|55|376978|39087|4106|5457|4232|4555|18|2|2.0463|4707|31197|441866|4968|3203|417|4201|4452|583|454|332397|558|486796|342|43426|48|534|351614|445705|4642|3649|47|51481|4852|37|4171|42618|4593|4686|4892|38|406|19|2.0533|4669|47835|31681|493600000000004|3250402|4745|4923|33231|573|46393|3401648|4757|3578028|36212|47|4839|3701|4233|496|3873398|391617|05.00716|4894|31108|4201|32037|4715|33525|34333|35|4845|36515|4715|39472|210752|4901|31931|32236|432|3323|4981|34438|4715|3503|4279|4838|4904|36206|567|37103|4203|485|496|586|38026|4158|220273|4317|4497|3101|4188|4504|534|32371|33123|4264|4655|68|345634|48|35057|36495|4756|4847|37617|38022|4183|424|39059|4237|4807|23|30167|4433|4535|497|31|4155|47|4911|32519|4692|48596|33532|4848|34421|4694|36868|37438|45|4869|38228|59|39111|596|444|553|4619|4809|4961|66|240126|4229|596|4416|32272|4441|4509|33348|4898|4932|34263|36011|37179|4421|39017|4671|62|4787|4808|250685|4735|3103|4924|32679|4889|34442|35225|4394|36081|4777|37378|4583|38288|4316|39682|4913|260452|324|4695|33067|4695|4879|34295|354|588|4656|38073|39555|4801|270306|31399|322918|4343|4458|567|34109|4987|35004|4169|57|462|36|37049|4429|386798|4748|4892|393241|491|28054500000000004|31055|4736|4898|33|44|4555|4656|4747|572|34612|4903|36012|54|56|41|561|37004|521|4292|4893|4953|575|38362|4942|39708|29072|31327|4483|4975|32431|4596|333|4483|467|4852|34043|437|4639|3503|64|364761|4952|37237|4709|4863|64|38085|479|4832|3977|10.005|412|31347|4668|32235|4831|332354|34111|35233|4664|361436|4319|4963|37272|38021|4154|45331|4734|4822|4998|39269|447|4656|11.015|46|58600000000004|4754|31198|452|47|4939|32403|537|34078|459|4981|36192|45|56|4621|588|4889|37|4045|45|4814|566|38439|45209|398952|12|2|2|2.0041|31166|57901|4228|551|46|32496|33448|47|494|3582|49|5103|366002|38548|39427|46584|47134|13|2.054427|3115373|57|44|53|4763|32186|4307|4616|4842|3315|45|34|4349|483333|359671|370953|4145|4907|39092|464|14.004532|31855|32604|4996|33768|35534|36409|4601|3813|4655|3911|15|2.07|49|597|31429|4928|59|32487|4718|348701|35|42|4605|379592|38257|4307|486945|39316|4829|16|2.046173|312921|322|3374|37574|4984|3826108|47439|39335|17|2.29|34421|4921|3566|496103|385|395167|18.4362|4498|35|45|3929|447|48|19|2.05472|33802|34447|47403|3500948|36602|47099|3800634|4794|392|4409|06|1.00034|4131|4203|4631|311614|425|4713|3213|4645|4998|33205|4321|4539|4691|34616|35191|4387|37|4415|38134|4332|39061|210051|4475|4821|31222|4403|32552|4622|33322|4603|4732|4837|3405|4153|4235|4415|463|35034|3627|67|4512|4926|37426|4739|38469|39829|220377|4529|4743|4829|4951|31563|32923|33712|34999|35237|4685|4838|496|571|36979|37167|4562|4645|38158|492|3918|230293|4619|31|4256|4319|472|581|4831|32234|556|4668|579|33455|34582|4756|4906|35815|36423|563|4656|37256|4803|38148|4956|39417|471|543|240428|4701|518|536|4859|4906|31|4342|323|4426|4502|33213|4762|4829|34892|491|35338|4571|4731|574|36061|4164|373146|494|38529|554|4655|4954|3974|4997|250013|594|4437|4546|4696|31218|4774|32106|4883|331023|45505|675|4614|4792|4881|4916|34|4198|4384|44|4809|35911|36097|4113|37645|3805|417|4269|4608|4841|39158|4423|4687|4969|26|31896|4982|32037|4654|4784|33008|4187|4207|4731|4889|4946|34027|3503|5434|4651|4923|36524|7|7|37251|45724|4876|38152|4753|4974|39281|457700000000004|4736|556|270286|3307|4205|4737|4852|34176|4291|4825|4997|35724|563|37227|4321|38584|39221|4522|5809|280235|3126|4435|4552|588|32183|4543|4649|4744|33989|34217|559|35668|4716|3688|37212|4398|4615|38039|4137|4202|467|39005|290525|4621|4704|4948|31603|4719|483|32048|4838|3415|453|35|4035|4282|4522|3712|4237|4396|383995|39967|10.10378|3242|33062|4353|4844|49|34232|68|45|4712|3661|3717|4733|4823|38778|74|11|2.1432|325|491358|36565|49744|37068|3853|3972|12.0697|4732|31735|577|32313|4976|34308|476944|36217|4867|37266|38235|4801|13.12|47|34046|42|4308|4837|35|372|448611|4551|38977|14.0527|31731|3218|33486|34118|35002|4192|36383|37628|47955|38834|15.1691|47|35184|36093|413611|378|16.1775|331|42|34011|17.093|32458|4527|4759|34307|38625|18.051787|32158|36|4436|3725|38326|39635|19.3761|572|34229|352|482|07.004574|4611|4917|31091|4279|32099|4128|4206|33256|34475|4616|582|35022|585|456|4641|36193|45|4634|37479|4637|39089|453|4729|210191|4204|4588|4677|598|4878|31551|32761|4906|33773|346202|35|4307|516|545|4484|36751|37037|4462|39139|49341|220236|4316|32|43906|4407|4613|4812|33811|35286|4499|4555|4936|37375|44185|524|3884|39141|4249|4515|230076|31095|32586|4924|33708|34022|4138|4325|4448|4549|4629|5993|4954|35089|4695|36084|37582|4957|38023|4143|39014|4531|240354|591|31311|445|4643|32662|4868|335034|34139|4776|350998|4616|39214|556|46728|4943|250256|4481|4851|32206|458|4721|33449|4825|4908|34277|4885|36324|37221|592|4377|4619|4714|489|380998|4343|39722|260385|3197859|3302|4568|48875|34407|4567|4972|35|36745|482|270712|31|32094|4124|33028|4729|35|4865|36|4747|37004|4188|4212|4412|4585|489|38122|576|4365|4428|4559|4997|39414|4821|4964|282186|33859|35002|4664|4817|4945|37533|38773|290935|597|31585|32993|33196|4475|34291|4812|583|356663|37771|69|4862|4915|10.11|336|3498|3662|587|11.10828|13.1354|08|1.00089|41|4522|31148|4727|320857|33159|4339|34124|4788|35471|365846|4653|4905|3841|39039|4761|210617|4796|31879|4966|32701|33911|340326|35211|4516|4933|36761|4975|382|4943|39236|4382|220383|4929|31291|46287|33|4066|427|4453|451027|4716|34696|475|35957|36797|48235|39177|434|2305|32448|33313|4561|4931|34986|3548|47|36|4279|38023|4689|4799|39478|48055|243|4391|4449|4846|34163|35|4063|4116|4745|36011|4128|4411|37526|3809|43|559|4437|46|4801|250634|32074|4193|432|4612|597|35031|36186|47442|48|37051|4444|4695|38003|584|4129|44627|467|39225|4543|260006|310194|4202|4612|32731|33772|34119|525|3629|4954|37039|553|4428|4624|38604|270752|4976|31139|4442|462|32|4207|4567|483|34437|555|35286|4884|37013|38372|4874|39947|568|28062|31115|4345|591|4513|4656|32122|451|49761|331601|4338|4891|34278|48165|35517|3658|4601|47|37009|38093|4129|458|3956|290052|4294|4347|31972|32577|4708|3352|4768|4891|34162|35481|4791|36543|46667|47|4816|37183|4395|461|38043|415|4356|39175|09|1|1|1.006331|47|4924|31129|4513|59|4778|32294|33466|344733|35077|4454|4742|3611|45|4629|47|48012|38|39034|4143|4539|21006|4829|31127|4241|45793|4838|32585|34063|4343|35151|4354|4686|48|36012|5672|5993|4111|4563|467|37635|493|38|4024|4404|4853|220464|577|4815|31256|4338|321681|4607|33281|45232|49|571|34181|35942|3634|4508|47004|37191|4518|4995|3873|488|68|39145|4842|23|304|585|31902|575|32042|4586|33048|4645|4848|4929|555|359643|36039|4574|37299|4513|38373|4875|39388|457|4794|24|30121|572|4519|466|4731|32071|4222|4495|4506|33401|4747|34081|4744|4956|353585|36683|4719|37|4205|4958|58|39|4092|4196|4325|4451|4679|585|4936|25|30764|68|4836|31408|4524|4949|32392|45|4724|33072|4256|4815|34|4263|4493|35|43|4811|36489|37157|4325|4832|39|4006|4208|526|4433|5709|26|30496|4769|3121|32092|4456|4705|33186|34189|4745|35245|4873|597|361135|4934|37031|67|4534|567|581|38091|496|39132|4441|270362|4781|31107|4269|45|54|32099|4582|33073|34861|35444|4568|577|4787|36068|38323|4465|39369|4442|4704|515|28|301|31455|584|4612|32224|4554|489|331149|66|595|4446|34556|4629|35|4197|4455|572|4747|3633400000000009|4954|37186|4332|44715|4556|38165|4458|39429|53|291074|4175|3249|61|33195|425|45135|34207|4366|351|5721|47414|4914|36122|5388|4327|4843|37186|48549|38|4505|4865|39172|42|4526|4696|0NA|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2|2","sep":"|"}]}]);
const COLONY = [
{"id":"n-1c1faf70","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200324","20200622","20200624","20200722","20200819t063908z","20200924","20201022","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210322","20210406t164605z","20210420","20210524","20210720","20211020","20220224","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","220cv01923rgkas","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","45","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","6week","720","8","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","add","added","adjusted","airdate","album","alias","angeles","arrizo","attend","author","average","avg","az","bergkäse","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","chip8","cir","close","code","coming","comment","compare","confirmed","contestant","country","county","date","description","directed","dividend","divisors","e420","eclipse","element","ep","episode","explorer","expo","factorial","fatalities","firefox","forename","fuel","galaxy","gender","gmsl","greater","guest","high","hometown","id","idenitable","imdb","income","j2000","jan","judge1","larger","latitude","lesser","link","location","longitude","lt59","m201420141016m","macroarea","makes","mean","medicine","month","mt35","multiply","national","nationality","no","north","number","observations","open","ori","parent","passenger","pc","pgim","player","pm","price","programme","qualification","rank","rate","rating","recovered","ref","residence","season","series","smaller","south","sp500","species","state","std","strcity","streetaddr","strstate","subcategory","sum","symbol","test","tiggo","time","title","top","type","ua35","ua46","uncertainty","updated","usd","version","w216518","w259946","winner","wreck","written","wutang","x","y","year","years"]]]],"pyramid":["render.str",["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]],"mem":null},
{"id":"n-64706488","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200324","20200622","20200624","20200722","20200819t063908z","20200924","20201022","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210322","20210406t164605z","20210420","20210524","20210720","20211020","20220224","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","220cv01923rgkas","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","45","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","6week","720","8","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","add","added","adjusted","airdate","album","alias","angeles","arrizo","attend","author","average","avg","az","bergkäse","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","chip8","cir","close","code","coming","comment","compare","confirmed","contestant","country","county","date","description","directed","dividend","divisors","e420","eclipse","element","ep","episode","explorer","expo","factorial","fatalities","firefox","forename","fuel","galaxy","gender","gmsl","greater","guest","high","hometown","id","idenitable","imdb","income","j2000","jan","judge1","larger","latitude","lesser","link","location","longitude","lt59","m201420141016m","macroarea","makes","mean","medicine","month","mt35","multiply","national","nationality","no","north","number","observations","open","ori","parent","passenger","pc","pgim","player","pm","price","programme","qualification","rank","rate","rating","recovered","ref","residence","season","series","smaller","south","sp500","species","state","std","strcity","streetaddr","strstate","subcategory","sum","symbol","test","tiggo","time","title","top","type","ua35","ua46","uncertainty","updated","usd","version","w216518","w259946","winner","wreck","written","wutang","x","y","year","years"]]]],"pyramid":["render.str",["transform.upper",["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]]],"mem":null},
{"id":"n-74d7eaa9","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200324","20200622","20200624","20200722","20200819t063908z","20200924","20201022","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210322","20210406t164605z","20210420","20210524","20210720","20211020","20220224","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","220cv01923rgkas","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","45","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","6week","720","8","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","add","added","adjusted","airdate","album","alias","angeles","arrizo","attend","author","average","avg","az","bergkäse","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","chip8","cir","close","code","coming","comment","compare","confirmed","contestant","country","county","date","description","directed","dividend","divisors","e420","eclipse","element","ep","episode","explorer","expo","factorial","fatalities","firefox","forename","fuel","galaxy","gender","gmsl","greater","guest","high","hometown","id","idenitable","imdb","income","j2000","jan","judge1","larger","latitude","lesser","link","location","longitude","lt59","m201420141016m","macroarea","makes","mean","medicine","month","mt35","multiply","national","nationality","no","north","number","observations","open","ori","parent","passenger","pc","pgim","player","pm","price","programme","qualification","rank","rate","rating","recovered","ref","residence","season","series","smaller","south","sp500","species","state","std","strcity","streetaddr","strstate","subcategory","sum","symbol","test","tiggo","time","title","top","type","ua35","ua46","uncertainty","updated","usd","version","w216518","w259946","winner","wreck","written","wutang","x","y","year","years"]]]],"pyramid":["render.str",["transform.swapCase",["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]]],"mem":null},
{"id":"n-937d9027","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200324","20200622","20200624","20200722","20200819t063908z","20200924","20201022","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210322","20210406t164605z","20210420","20210524","20210720","20211020","20220224","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","220cv01923rgkas","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","45","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","6week","720","8","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","add","added","adjusted","airdate","album","alias","angeles","arrizo","attend","author","average","avg","az","bergkäse","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","chip8","cir","close","code","coming","comment","compare","confirmed","contestant","country","county","date","description","directed","dividend","divisors","e420","eclipse","element","ep","episode","explorer","expo","factorial","fatalities","firefox","forename","fuel","galaxy","gender","gmsl","greater","guest","high","hometown","id","idenitable","imdb","income","j2000","jan","judge1","larger","latitude","lesser","link","location","longitude","lt59","m201420141016m","macroarea","makes","mean","medicine","month","mt35","multiply","national","nationality","no","north","number","observations","open","ori","parent","passenger","pc","pgim","player","pm","price","programme","qualification","rank","rate","rating","recovered","ref","residence","season","series","smaller","south","sp500","species","state","std","strcity","streetaddr","strstate","subcategory","sum","symbol","test","tiggo","time","title","top","type","ua35","ua46","uncertainty","updated","usd","version","w216518","w259946","winner","wreck","written","wutang","x","y","year","years"]]]],"pyramid":["render.str",["transform.lower",["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]]],"mem":null},
{"id":"n-d51f94ac","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200324","20200622","20200624","20200722","20200819t063908z","20200924","20201022","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210322","20210406t164605z","20210420","20210524","20210720","20211020","20220224","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","220cv01923rgkas","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","45","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","6week","720","8","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","add","added","adjusted","airdate","album","alias","angeles","arrizo","attend","author","average","avg","az","bergkäse","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","chip8","cir","close","code","coming","comment","compare","confirmed","contestant","country","county","date","description","directed","dividend","divisors","e420","eclipse","element","ep","episode","explorer","expo","factorial","fatalities","firefox","forename","fuel","galaxy","gender","gmsl","greater","guest","high","hometown","id","idenitable","imdb","income","j2000","jan","judge1","larger","latitude","lesser","link","location","longitude","lt59","m201420141016m","macroarea","makes","mean","medicine","month","mt35","multiply","national","nationality","no","north","number","observations","open","ori","parent","passenger","pc","pgim","player","pm","price","programme","qualification","rank","rate","rating","recovered","ref","residence","season","series","smaller","south","sp500","species","state","std","strcity","streetaddr","strstate","subcategory","sum","symbol","test","tiggo","time","title","top","type","ua35","ua46","uncertainty","updated","usd","version","w216518","w259946","winner","wreck","written","wutang","x","y","year","years"]]]],"pyramid":["render.str",["transform.title",["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]]],"mem":null},
{"id":"n-adb8b33a","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200819t063908z","20200924","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210406t164605z","20210420","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","24sep97","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","720","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","8jun91","added","adjusted","airdate","alias","april","attend","author","avg","az","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","code","comment","confirmed","country","county","date","description","directed","dividend","e420","eclipse","element","episode","explorer","fatalities","firefox","forename","fuel","galaxy","gmsl","high","hubble","id","j2000","jan","judge1","latitude","link","location","longitude","lt59","m201420141016m","macroarea","medicine","month","mt35","national","nationality","north","number","observations","open","ori","parent","passenger","pc","pgim","player","price","programme","qualification","rank","rate","rating","recovered","ref","season","series","south","species","state","std","strcity","streetaddr","strstate","symbol","test","time","title","top","ua35","ua46","uncertainty","updated","usd","version","w259946","winner","wreck","wutang","x","y","year","years"]]]],"pyramid":["render.template",{"lit":[{"slot":0}," is ",{"slot":1},"."]},["sense.after",{"lit":"name"}],["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]],"mem":null},
{"id":"n-235c2a30","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200819t063908z","20200924","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210406t164605z","20210420","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","24sep97","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","720","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","8jun91","added","adjusted","airdate","alias","april","attend","author","avg","az","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","code","comment","confirmed","country","county","date","description","directed","dividend","e420","eclipse","element","episode","explorer","fatalities","firefox","forename","fuel","galaxy","gmsl","high","hubble","id","j2000","jan","judge1","latitude","link","location","longitude","lt59","m201420141016m","macroarea","medicine","month","mt35","national","nationality","north","number","observations","open","ori","parent","passenger","pc","pgim","player","price","programme","qualification","rank","rate","rating","recovered","ref","season","series","south","species","state","std","strcity","streetaddr","strstate","symbol","test","time","title","top","ua35","ua46","uncertainty","updated","usd","version","w259946","winner","wreck","wutang","x","y","year","years"]]]],"pyramid":["render.template",{"lit":[{"slot":0}," is ",{"slot":1},"."]},["sense.after",{"lit":"name"}],["transform.swapCase",["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]]],"mem":null},
{"id":"n-41f95c8e","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200819t063908z","20200924","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210406t164605z","20210420","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","24sep97","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","720","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","8jun91","added","adjusted","airdate","alias","april","attend","author","avg","az","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","code","comment","confirmed","country","county","date","description","directed","dividend","e420","eclipse","element","episode","explorer","fatalities","firefox","forename","fuel","galaxy","gmsl","high","hubble","id","j2000","jan","judge1","latitude","link","location","longitude","lt59","m201420141016m","macroarea","medicine","month","mt35","national","nationality","north","number","observations","open","ori","parent","passenger","pc","pgim","player","price","programme","qualification","rank","rate","rating","recovered","ref","season","series","south","species","state","std","strcity","streetaddr","strstate","symbol","test","time","title","top","ua35","ua46","uncertainty","updated","usd","version","w259946","winner","wreck","wutang","x","y","year","years"]]]],"pyramid":["render.template",{"lit":[{"slot":0}," is ",{"slot":1},"."]},["transform.swapCase",["sense.after",{"lit":"name"}]],["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]],"mem":null},
{"id":"n-43a98618","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200819t063908z","20200924","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210406t164605z","20210420","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","24sep97","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","720","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","8jun91","added","adjusted","airdate","alias","april","attend","author","avg","az","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","code","comment","confirmed","country","county","date","description","directed","dividend","e420","eclipse","element","episode","explorer","fatalities","firefox","forename","fuel","galaxy","gmsl","high","hubble","id","j2000","jan","judge1","latitude","link","location","longitude","lt59","m201420141016m","macroarea","medicine","month","mt35","national","nationality","north","number","observations","open","ori","parent","passenger","pc","pgim","player","price","programme","qualification","rank","rate","rating","recovered","ref","season","series","south","species","state","std","strcity","streetaddr","strstate","symbol","test","time","title","top","ua35","ua46","uncertainty","updated","usd","version","w259946","winner","wreck","wutang","x","y","year","years"]]]],"pyramid":["render.template",{"lit":[{"slot":0}," is ",{"slot":1},"."]},["sense.after",{"lit":"name"}],["transform.upper",["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]]],"mem":null},
{"id":"n-97f03c29","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200819t063908z","20200924","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210406t164605z","20210420","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","24sep97","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","720","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","8jun91","added","adjusted","airdate","alias","april","attend","author","avg","az","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","code","comment","confirmed","country","county","date","description","directed","dividend","e420","eclipse","element","episode","explorer","fatalities","firefox","forename","fuel","galaxy","gmsl","high","hubble","id","j2000","jan","judge1","latitude","link","location","longitude","lt59","m201420141016m","macroarea","medicine","month","mt35","national","nationality","north","number","observations","open","ori","parent","passenger","pc","pgim","player","price","programme","qualification","rank","rate","rating","recovered","ref","season","series","south","species","state","std","strcity","streetaddr","strstate","symbol","test","time","title","top","ua35","ua46","uncertainty","updated","usd","version","w259946","winner","wreck","wutang","x","y","year","years"]]]],"pyramid":["render.template",{"lit":[{"slot":0}," is ",{"slot":1},"."]},["sense.after",{"lit":"name"}],["transform.lower",["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]]],"mem":null},
{"id":"n-a15a6767","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200819t063908z","20200924","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210406t164605z","20210420","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","24sep97","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","720","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","8jun91","added","adjusted","airdate","alias","april","attend","author","avg","az","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","code","comment","confirmed","country","county","date","description","directed","dividend","e420","eclipse","element","episode","explorer","fatalities","firefox","forename","fuel","galaxy","gmsl","high","hubble","id","j2000","jan","judge1","latitude","link","location","longitude","lt59","m201420141016m","macroarea","medicine","month","mt35","national","nationality","north","number","observations","open","ori","parent","passenger","pc","pgim","player","price","programme","qualification","rank","rate","rating","recovered","ref","season","series","south","species","state","std","strcity","streetaddr","strstate","symbol","test","time","title","top","ua35","ua46","uncertainty","updated","usd","version","w259946","winner","wreck","wutang","x","y","year","years"]]]],"pyramid":["render.template",{"lit":[{"slot":0}," is ",{"slot":1},"."]},["sense.after",{"lit":"name"}],["transform.title",["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]]],"mem":null},
{"id":"n-d47f07f7","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200819t063908z","20200924","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210406t164605z","20210420","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","24sep97","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","46","524","58","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","720","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","8jun91","added","adjusted","airdate","alias","april","attend","author","avg","az","birthday","birthplace","bound","breed","capita","carriages","category","cb","china","code","comment","confirmed","country","county","date","description","directed","dividend","e420","eclipse","element","episode","explorer","fatalities","firefox","forename","fuel","galaxy","gmsl","high","hubble","id","j2000","jan","judge1","latitude","link","location","longitude","lt59","m201420141016m","macroarea","medicine","month","mt35","national","nationality","north","number","observations","open","ori","parent","passenger","pc","pgim","player","price","programme","qualification","rank","rate","rating","recovered","ref","season","series","south","species","state","std","strcity","streetaddr","strstate","symbol","test","time","title","top","ua35","ua46","uncertainty","updated","usd","version","w259946","winner","wreck","wutang","x","y","year","years"]]]],"pyramid":["render.template",{"lit":[{"slot":0}," is ",{"slot":1},"."]},["transform.title",["sense.after",{"lit":"name"}]],["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}]],"mem":null},
{"id":"n-ee299212","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of 17.0538":"The name of 17.0538 is Agta-Pahanan.","tell me the name of -2.52347":"The name of -2.52347 is Hangaza.","name the name of -3.95946":"The name of -3.95946 is Ayi (Papua New Guinea).","what is the name of 62.6867":"The name of 62.6867 is Upper Tanana.","tell me the name of 15.9497":"The name of 15.9497 is Lowland Oaxaca Chontal.","name the name of 18.9117":"The name of 18.9117 is Mok.","what is the name of -1.13669":"The name of -1.13669 is Murui Huitoto.","tell me the name of 23.76":"The name of 23.76 is Samatu.","name the name of 31.016":"The name of 31.016 is Hinduri.","what is the name of 26.6":"The name of 26.6 is Makuri Naga.","tell me the name of -9.082238":"The name of -9.082238 is Māngarongaro.","name the name of 18.524":"The name of 18.524 is Yangbye.","what is the name of -3.2913381":"The name of -3.2913381 is Gamela of Viana.","tell me the name of -16.596":"The name of -16.596 is Dyaabugay.","name the name of -7.28798":"The name of -7.28798 is Kamula.","what is the name of 10.2347":"The name of 10.2347 is Miltu.","tell me the name of 6.25838":"The name of 6.25838 is Mbe'.","name the name of 17.7544966667":"The name of 17.7544966667 is Phu Thai.","what is the name of 0.30416":"The name of 0.30416 is Waimaha.","tell me the name of 9.49451":"The name of 9.49451 is Burak.","name the name of -5.11036":"The name of -5.11036 is Morop-Dintere.","what is the name of -2.78048":"The name of -2.78048 is Okiek.","tell me the name of -18.37":"The name of -18.37 is Toka-Leya-Dombe.","name the name of 15.3529":"The name of 15.3529 is Garifuna.","what is the name of 8.81656":"The name of 8.81656 is Bagirmi Fulfulde.","tell me the name of -18.5468":"The name of -18.5468 is Warrgamay.","name the name of -6.7028":"The name of -6.7028 is Samberigi.","what is the name of -5.1263":"The name of -5.1263 is Yombe.","tell me the name of -8.14754":"The name of -8.14754 is Holu.","name the name of -2.55777":"The name of -2.55777 is Shi.","what is the name of 8.67428":"The name of 8.67428 is Eastern Oromo.","tell me the name of 24.1169":"The name of 24.1169 is Lakkia.","name the name of 2.58367":"The name of 2.58367 is Soo.","what is the name of -5.08704":"The name of -5.08704 is Urapmin.","tell me the name of 17.844833":"The name of 17.844833 is Malaweg.","name the name of -3.11695":"The name of -3.11695 is Malol.","what is the name of 34.9077":"The name of 34.9077 is Kiowa Apache.","tell me the name of -16.458173":"The name of -16.458173 is Nasvang.","name the name of -17.6042":"The name of -17.6042 is Lelepa.","what is the name of -5.79405":"The name of -5.79405 is Mutu."}}},
{"id":"n-477dfa01","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"name"}]]],"mem":{"table":{"of 17.0538":"The name of 17.0538 is Agta-Pahanan.","of -2.52347":"The name of -2.52347 is Hangaza.","the name of -3.95946":"The name of -3.95946 is Ayi (Papua New Guinea).","of 62.6867":"The name of 62.6867 is Upper Tanana.","of 15.9497":"The name of 15.9497 is Lowland Oaxaca Chontal.","the name of 18.9117":"The name of 18.9117 is Mok.","of -1.13669":"The name of -1.13669 is Murui Huitoto.","of 23.76":"The name of 23.76 is Samatu.","the name of 31.016":"The name of 31.016 is Hinduri.","of 26.6":"The name of 26.6 is Makuri Naga.","of -9.082238":"The name of -9.082238 is Māngarongaro.","the name of 18.524":"The name of 18.524 is Yangbye.","of -3.2913381":"The name of -3.2913381 is Gamela of Viana.","of -16.596":"The name of -16.596 is Dyaabugay.","the name of -7.28798":"The name of -7.28798 is Kamula.","of 10.2347":"The name of 10.2347 is Miltu.","of 6.25838":"The name of 6.25838 is Mbe'.","the name of 17.7544966667":"The name of 17.7544966667 is Phu Thai.","of 0.30416":"The name of 0.30416 is Waimaha.","of 9.49451":"The name of 9.49451 is Burak.","the name of -5.11036":"The name of -5.11036 is Morop-Dintere.","of -2.78048":"The name of -2.78048 is Okiek.","of -18.37":"The name of -18.37 is Toka-Leya-Dombe.","the name of 15.3529":"The name of 15.3529 is Garifuna.","of 8.81656":"The name of 8.81656 is Bagirmi Fulfulde.","of -18.5468":"The name of -18.5468 is Warrgamay.","the name of -6.7028":"The name of -6.7028 is Samberigi.","of -5.1263":"The name of -5.1263 is Yombe.","of -8.14754":"The name of -8.14754 is Holu.","the name of -2.55777":"The name of -2.55777 is Shi.","of 8.67428":"The name of 8.67428 is Eastern Oromo.","of 24.1169":"The name of 24.1169 is Lakkia.","the name of 2.58367":"The name of 2.58367 is Soo.","of -5.08704":"The name of -5.08704 is Urapmin.","of 17.844833":"The name of 17.844833 is Malaweg.","the name of -3.11695":"The name of -3.11695 is Malol.","of 34.9077":"The name of 34.9077 is Kiowa Apache.","of -16.458173":"The name of -16.458173 is Nasvang.","the name of -17.6042":"The name of -17.6042 is Lelepa.","of -5.79405":"The name of -5.79405 is Mutu."}}},
{"id":"n-ebeb88f6","guard":[["has","name"],["not",["has","date"]],["not",["has","country"]],["not",["has","emissions"]],["not",["has","episode"]],["not",["has","uncertainty"]]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"of"}]]],"mem":{"table":{"17.0538":"The name of 17.0538 is Agta-Pahanan.","2.52347":"The name of -2.52347 is Hangaza.","3.95946":"The name of -3.95946 is Ayi (Papua New Guinea).","62.6867":"The name of 62.6867 is Upper Tanana.","15.9497":"The name of 15.9497 is Lowland Oaxaca Chontal.","18.9117":"The name of 18.9117 is Mok.","1.13669":"The name of -1.13669 is Murui Huitoto.","23.76":"The name of 23.76 is Samatu.","31.016":"The name of 31.016 is Hinduri.","26.6":"The name of 26.6 is Makuri Naga.","9.082238":"The name of -9.082238 is Māngarongaro.","18.524":"The name of 18.524 is Yangbye.","3.2913381":"The name of -3.2913381 is Gamela of Viana.","16.596":"The name of -16.596 is Dyaabugay.","7.28798":"The name of -7.28798 is Kamula.","10.2347":"The name of 10.2347 is Miltu.","6.25838":"The name of 6.25838 is Mbe'.","17.7544966667":"The name of 17.7544966667 is Phu Thai.","0.30416":"The name of 0.30416 is Waimaha.","9.49451":"The name of 9.49451 is Burak.","5.11036":"The name of -5.11036 is Morop-Dintere.","2.78048":"The name of -2.78048 is Okiek.","18.37":"The name of -18.37 is Toka-Leya-Dombe.","15.3529":"The name of 15.3529 is Garifuna.","8.81656":"The name of 8.81656 is Bagirmi Fulfulde.","18.5468":"The name of -18.5468 is Warrgamay.","6.7028":"The name of -6.7028 is Samberigi.","5.1263":"The name of -5.1263 is Yombe.","8.14754":"The name of -8.14754 is Holu.","2.55777":"The name of -2.55777 is Shi.","8.67428":"The name of 8.67428 is Eastern Oromo.","24.1169":"The name of 24.1169 is Lakkia.","2.58367":"The name of 2.58367 is Soo.","5.08704":"The name of -5.08704 is Urapmin.","17.844833":"The name of 17.844833 is Malaweg.","3.11695":"The name of -3.11695 is Malol.","34.9077":"The name of 34.9077 is Kiowa Apache.","16.458173":"The name of -16.458173 is Nasvang.","17.6042":"The name of -17.6042 is Lelepa.","5.79405":"The name of -5.79405 is Mutu."}}},
{"id":"n-fb6b2263","guard":[["not",["hasAny",["154900","160300","160320","160450","160850","18971224","18991129","19041021","19061022","200120","201022","20161024","20170822","20180609t113605z","20181105","20190622","20190624","20200324","20200622","20200624","20200722","20200819t063908z","20200924","20201022","20210113t142428z","20210113t142447z","20210207t162214z","20210207t162231z","20210207t162250z","20210207t162410z","20210207t162440z","20210210t082245z","20210322","20210406t164605z","20210420","20210524","20210720","20211020","20220224","20221222","20230320t183606z","20231129","202324","20240824","2130857017649606","31271886399286575","31707424714509673","322","35446403872995056","36","3656306479605415","3827379129130823","45","46","524","58","6","6009909605957631","60375826e4","60376828e4","6048968214012767","606898020345255","610","611","6119811888147518","612","6128088975419591","61404411e5","619","621","62740291e4","64066227e4","6568281834051394","65895106e4","6599718180856531","66198892e4","67859306e5","67868772e5","67896784e5","6870894039692244","6981245802483882","6week","720","8","8038296358014373","808952309132116","8165482e5","820","829","83056191e4","8384430938961296","8559758748521212","86109911e5","8734524e4","88128704e4","8928108814153203","89399918e4","add","added","adjusted","airdate","album","alias","angeles","apr","april","arrizo","attend","august","author","average","avg","az","bergkäse","birth","birthday","birthplace","bluford","bound","breed","capita","carriages","category","cb","china","chip8","close","coming","comment","compare","confirmed","contestant","country","county","date","death","december","deploy","description","directed","dividend","divisors","douglass","e420","eclipse","element","emu6","end","ep","episodes","expo","f4th","factorial","fatalities","february","firefox","forename","fuel","galaxy","gmsl","greater","greene5960","guest","high","hometown","id","idenitable","imdb","income","internet","j2000","jan","january","judge1","july","jun","larger","latitude","lesser","lexis","link","location","longitude","lt59","m201420141016m","macroarea","makes","mean","medicine","month","mt35","multiply","national","nationality","no","north","nov","november","number","observations","oct","open","ori","overall","parent","passenger","pbra","pc","pgim","player","pm","preterm","price","programme","published","qualification","rank","rate","rating","recovered","ref","release","sep","series","smaller","soccer2122","south","sp500","species","start","state","std","strcity","streetaddr","strstate","subcategory","sum","symbol","temp","test","tiggo","time","title","top","type","ua35","ua46","uncertainty","updated","usd","uses","version","versus","w216518","w259946","winner","wreck","written","wutang","x","y","year","years"]]]],"pyramid":["render.str",["transform.remove",["know.lookup",["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"}],{"lit":1}],{"lit":"fr-tidytuesday-languages-8d80cc"},{"lit":"latitude"},{"lit":"name"}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-internal-calls-10b0d2"},{"lit":"n total"}],{"lit":1}]]],"mem":null},
{"id":"n-7be4c700","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"is"}]]],"mem":{"table":{"the name of 17.0538":"The name of 17.0538 is Agta-Pahanan.","the name of 62.6867":"The name of 62.6867 is Upper Tanana.","the name of -1.13669":"The name of -1.13669 is Murui Huitoto.","the name of 26.6":"The name of 26.6 is Makuri Naga.","the name of -3.2913381":"The name of -3.2913381 is Gamela of Viana.","the name of 10.2347":"The name of 10.2347 is Miltu.","the name of 0.30416":"The name of 0.30416 is Waimaha.","the name of -2.78048":"The name of -2.78048 is Okiek.","the name of 8.81656":"The name of 8.81656 is Bagirmi Fulfulde.","the name of -5.1263":"The name of -5.1263 is Yombe.","the name of 8.67428":"The name of 8.67428 is Eastern Oromo.","the name of -5.08704":"The name of -5.08704 is Urapmin.","the name of 34.9077":"The name of 34.9077 is Kiowa Apache.","the name of -5.79405":"The name of -5.79405 is Mutu."}}},
{"id":"n-01febe04","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of -8.14754":"The name of -8.14754 is Holu."}}},
{"id":"n-094dad34","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of 34.9077":"The name of 34.9077 is Kiowa Apache."}}},
{"id":"n-0bef004a","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of -2.55777":"The name of -2.55777 is Shi."}}},
{"id":"n-12eb0b74","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of 15.3529":"The name of 15.3529 is Garifuna."}}},
{"id":"n-1e6e0f73","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of -7.28798":"The name of -7.28798 is Kamula."}}},
{"id":"n-22a1157c","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of 17.7544966667":"The name of 17.7544966667 is Phu Thai."}}},
{"id":"n-2a541f90","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of -6.7028":"The name of -6.7028 is Samberigi."}}},
{"id":"n-3025a8df","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of -5.08704":"The name of -5.08704 is Urapmin."}}},
{"id":"n-32d1fb88","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of -18.5468":"The name of -18.5468 is Warrgamay."}}},
{"id":"n-39db4ab2","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of 2.58367":"The name of 2.58367 is Soo."}}},
{"id":"n-40c546f5","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of -2.78048":"The name of -2.78048 is Okiek."}}},
{"id":"n-4d985c0e","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of -1.13669":"The name of -1.13669 is Murui Huitoto."}}},
{"id":"n-4e9e6ead","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of -16.458173":"The name of -16.458173 is Nasvang."}}},
{"id":"n-5238c947","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of -5.1263":"The name of -5.1263 is Yombe."}}},
{"id":"n-52bdcafb","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of 18.524":"The name of 18.524 is Yangbye."}}},
{"id":"n-58ec8403","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of -5.11036":"The name of -5.11036 is Morop-Dintere."}}},
{"id":"n-5ecbe8ed","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of 26.6":"The name of 26.6 is Makuri Naga."}}},
{"id":"n-6bc4eaff","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of 10.2347":"The name of 10.2347 is Miltu."}}},
{"id":"n-6ece888f","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of -9.082238":"The name of -9.082238 is Māngarongaro."}}},
{"id":"n-73d63e73","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of 9.49451":"The name of 9.49451 is Burak."}}},
{"id":"n-7708c282","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of 17.844833":"The name of 17.844833 is Malaweg."}}},
{"id":"n-7ae4e759","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of 62.6867":"The name of 62.6867 is Upper Tanana."}}},
{"id":"n-7f494a27","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of -3.2913381":"The name of -3.2913381 is Gamela of Viana."}}},
{"id":"n-830584ea","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of 18.9117":"The name of 18.9117 is Mok."}}},
{"id":"n-86f302b3","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of -5.79405":"The name of -5.79405 is Mutu."}}},
{"id":"n-93e25b11","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of -18.37":"The name of -18.37 is Toka-Leya-Dombe."}}},
{"id":"n-9ea08897","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of -3.95946":"The name of -3.95946 is Ayi (Papua New Guinea)."}}},
{"id":"n-a6fc301f","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of -2.52347":"The name of -2.52347 is Hangaza."}}},
{"id":"n-ab732420","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of 24.1169":"The name of 24.1169 is Lakkia."}}},
{"id":"n-b3876768","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of -17.6042":"The name of -17.6042 is Lelepa."}}},
{"id":"n-b79d0849","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of 8.81656":"The name of 8.81656 is Bagirmi Fulfulde."}}},
{"id":"n-c0ac660d","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of 8.67428":"The name of 8.67428 is Eastern Oromo."}}},
{"id":"n-c310965f","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of 23.76":"The name of 23.76 is Samatu."}}},
{"id":"n-c4391924","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of -16.596":"The name of -16.596 is Dyaabugay."}}},
{"id":"n-c9f683f9","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of 0.30416":"The name of 0.30416 is Waimaha."}}},
{"id":"n-d8b9543e","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of -3.11695":"The name of -3.11695 is Malol."}}},
{"id":"n-e825c2d2","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"name the name of 31.016":"The name of 31.016 is Hinduri."}}},
{"id":"n-f29f68ac","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the name of 17.0538":"The name of 17.0538 is Agta-Pahanan."}}},
{"id":"n-f860f35f","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of 6.25838":"The name of 6.25838 is Mbe'."}}},
{"id":"n-f9e1af4c","guard":[["has","name"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the name of 15.9497":"The name of 15.9497 is Lowland Oaxaca Chontal."}}}
];
const RUN = makeColony(COLONY);
export const examples = [{"q":"what is the name of 17.0538","expect":{"contains":["Agta-Pahanan"],"notRefusal":true}},{"q":"tell me the name of -2.52347","expect":{"contains":["Hangaza"],"notRefusal":true}},{"q":"name the name of -3.95946","expect":{"contains":["Ayi (Papua New Guinea)"],"notRefusal":true}},{"q":"what is the name of 62.6867","expect":{"contains":["Upper Tanana"],"notRefusal":true}},{"q":"tell me the name of 15.9497","expect":{"contains":["Lowland Oaxaca Chontal"],"notRefusal":true}},{"q":"name the name of 18.9117","expect":{"contains":["Mok"],"notRefusal":true}},{"q":"what is the name of -1.13669","expect":{"contains":["Murui Huitoto"],"notRefusal":true}},{"q":"tell me the name of 23.76","expect":{"contains":["Samatu"],"notRefusal":true}},{"q":"name the name of 31.016","expect":{"contains":["Hinduri"],"notRefusal":true}},{"q":"what is the name of 26.6","expect":{"contains":["Makuri Naga"],"notRefusal":true}},{"q":"tell me the name of -9.082238","expect":{"contains":["Māngarongaro"],"notRefusal":true}},{"q":"name the name of 18.524","expect":{"contains":["Yangbye"],"notRefusal":true}},{"q":"what is the name of -3.2913381","expect":{"contains":["Gamela of Viana"],"notRefusal":true}},{"q":"tell me the name of -16.596","expect":{"contains":["Dyaabugay"],"notRefusal":true}},{"q":"name the name of -7.28798","expect":{"contains":["Kamula"],"notRefusal":true}},{"q":"what is the name of 10.2347","expect":{"contains":["Miltu"],"notRefusal":true}},{"q":"tell me the name of 6.25838","expect":{"contains":["Mbe'"],"notRefusal":true}},{"q":"name the name of 17.7544966667","expect":{"contains":["Phu Thai"],"notRefusal":true}},{"q":"what is the name of 0.30416","expect":{"contains":["Waimaha"],"notRefusal":true}},{"q":"tell me the name of 9.49451","expect":{"contains":["Burak"],"notRefusal":true}}];
export const colony = Object.freeze({ cells: COLONY.length, kernel: KERNEL_VERSION });
/** The answer of the first cell of the colony that answers q, or null. */
export function answer(q) { return RUN.answer(String(q ?? '')); }
/** Whether a cell of the colony answers q. */
export function can(q) { return answer(q) !== null; }
