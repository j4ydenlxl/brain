// value-of-id-0aef-neo-g10.mjs: a NEO colony compiled by grow/neo.mjs (grow/NEO.md, "The engine"). The cells are DATA run by the
// kernel of grow/neo-kernel.mjs, inlined verbatim between its markers; the first cell that answers wins.
export const meta = Object.freeze({"id":"value-of-id-0aef-neo-g10","class":"value-of-id-0aef","generation":10,"lane":"neo","grownFrom":["tell me the value of the id MG","what is the value of PT","what is the value of SE","what is the value of NI","what is the value of VA","give the value for PF","give the value for TT","give the value for LB","tell me the value of the id EH","what is the value of BJ","tell me the value of the id IT","give the value for PY","tell me the value of the id RE","what is the value of WS","tell me the value of the id CO","what is the value of GF","what is the value of MS","give the value for BW","tell me the value of the id UG","what is the value of SR"],"version":1});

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
knowLoad([{"id":"crypto-tickers","columns":["crypto ticker"],"n":11071,"cols":[{"f":"0A2A|14|2M|151|2T|1A|2A|2B|3L|2C|2G|2PX|2RT|2ST|2T|2VE|2Z|1BA|2BC|2C|3C|3D|2EL|3Y|2IC|2J|2L|2O|3ND|2R|2T|2X|2Y|3SS|1C|23|2A|3T|4O|2CEL|3N|2D|3C|2E|3N|3S|3T|4H|2H|3C|2ID|2K|2M|2N|2OIN|2P|3T|2Q|2RE|3IA|2S|2T|3A|3IN|3N|2U|2X|3T|2YC|1D|2A|3B|3I|3O|3PAD|3T|3X|2B|2C|3O|2D|3AMS|3Y|2EL|2F|2H|2I|2K|2L|2M|2N|3T|2O|3GE|3N|2P|2R|3X|2S|2T|2UX|2VT|2X|3X|2Z|1E|2C|2G|3GS|3IS|2LIN|2N|3S|3T|2ON|2R|3GO|3M|3O|2S|2T|3H|4C|2UR|2VO|3UM|1FB|2C|3T|2EN|2FC|2G|2IN|3T|2K|2NTY|2O|2P|2RO|4X|2TT|2X|2YON|1G|28|2A|3TA|2B|2ET|3UR|2F|2I|3V1|3X|2LA|3D|2M|2N|2O|3N|3V|2PC|2RO|3S|2S|2T|2V|3C|3E|2X|1HOO|2T|1I|2AI|3T|2B|3B|3K|2C|3O|4DE|4RE|2D|3I|3OC|4G|5E|3T|3US|2E|3N|2G|2I|2LINK|2M|3BOT|3EE|3S|3X|2N|3N|3U|2ON|4E|3T|3Z|2PAD|3E|4PE|3G|3IN|2R|3E|3I|3T|3X|2S|3HIB|2T|3ECH|4K|3K|3N|3RA|3T|2US|2X|1JNA|1K12|2A|2I|3TA|5X|2N|3C|2RO|2T|3IO|1LA|2BEDO|3T|2C|3E|3H|4E|3X|2D|3IN|2EPH|3X|2F|2G|3B|3O|2H|2I|3AS|3C|4E|3EN|3F|3NK|3S|3T|4A|3X|2KI|2LBI|3EY|3IN|2M|3E|2N|2OHA|3T|2P|3A|4CA|3H|4A|5C|4R|3INE|3S|2T|3A|3B|3COM|3D|3MAN|2U|3SD|3X|2V|3A|2WAYS|2X|2Y|1M|2A|3L|3PT|3TEN|2B|3ER|3T|2DC|3G|2E|2F|2G|2IO|3S|2KT|2LT|2M|3O|2N|2O|3GUS|3N|3S|2P|3L|2S|2T|2U|2V|2X|2Y|2ZE|1NA|3L|4OS|2B|2C|3P|3T|2D|3C|3X|3Y|2GEL|3L|4E|3O|2I|3M|4A|2J|3I|2K|3R|2ML|2N|2ON|2RX|2S|3R|2T|3C|3E|4X|3I|4S|3S|2US|2V|2W|2Y|1OG|2K|2P|2S|1P|2AD|2C|3G|2E|3D|3X|2FC|2H|2I|33|3NG|3S|3X|2L|2M|2N|2OD|3LLO|2P|3C|3LE|2RIL|3S|2S|2T|3OGE|2U|2W|2X|3P|3T|2Y|3S|2Z|1QT|3IS|2U|3A|4C|4P|4RI|1R|2A|3TA|3W|2B|3I|4T|3S|3T|3UZ|2C|3A|4DE|4NE|4S|3H|4A|4L|3O|4NA|3T|3X|2DR|3X|2E|3A|3N|4A|3PA|3S|2G|3O|4N|3US|2I|310|3A|420|3X|2K|3EN|4R|3I|3M|3N|2M|3A|3OR|3R|3S|2NA|3M|3O|3X|4M|2O|3N|3R|2PA|4C|2Q|2R|3O|3R|2SL|2T|3C|3E|4M|4ON|4Q|4X|3F|3G|3H|3I|4I|3L|3M|3P|3R|3T|3Y|2V|2W|2X|2Y|1S|2A|3FE2|3N|3P|2C|2D|3EX|2EED|2G|3C|2H|2IA|3MI|2K|3O|2M|2N|3T|2P|3C|3O|2QT|2R|2S|3A|4RA|3T|2T|3A|3O|4N|3R|4A|5L|4O|5C|3X|2UNA|2VA|2W|2Y|1T|2A|2B|2C|3C|2D|2ECH|3M|2F|3I|3S|2H|3E|2ID|2K|3N|2L|3AS|3X|2M|3A|3C|3I|3OS|2N|3T|2OLO|3M|3N|3R|3Z|2P|3AY|2R|3I|3NO|2S|2T|3R|2X|1U|2A|2C|3O|2DC|3F|3IO|3T|3X|2K|2N|3IT|2PC|2R|3A|3O|4RA|4S|3S|3UM|3Y|2SCM|3D|4C|2T|3O|4N|3UMN|1V|2A|3I|3L|4ON|3O|3T|4AR|4LY|3V|3X|2DO|2E|2G|2H|2I|3NOC|3VE|2L|2ME|2N|2O|2R|2S|2T|3M|2XL|3T|1WAX|2C|2M|2NEX|2O|3RK|2R|2S|2T|2X|1X|2C|2E|3L|2GT|2IAL|4V3|3OM|3S|4T|2L|3INU|2N|3T|2PR|2R|2S|3V1|2T|2YS|1YA|1Z|2A|3RT|2BI|2ERO|2IT|2R|2U|3KI|3M|2Y|0B1P|120|21|26|2G|2M|2X|13|191|1A|2AS|2BI|3L|3Y|4FB|4TK|4X|2C|3K|3OIN|4N|2D|3GER|2FC|2G|3S|2I|2JU|2K|3AC|3E|4D|3T|2L|3A|3D|3IN|3LZ|3PHA|3TO|2M|3A|3BOO|2N|3ANA|3C|4A|3D|4EX|3G|3K|3NER|3US|2O|3E|3S|2R|3A|3C|3K|3T|2S|3E|4AI|4D|3H|4C|4OS|3IC|4D|4S|3K|3T|2T|3H|3S|2X|3S|2Y|2ZED|1B|21|2ANK|2B|2C|3C|3G|3T|2DC|3T|2F|3T|2G|3C|2I|2K|2L|2N|2O|3S|2P|2R|2S|2T|3C|3F|1C|2A|3C|3P|3T|3U|2B|2COIN|2D|3N|3T|2EO|2F|2G|2H|3A|3C|3T|2I|3O|3TY|2L|2MC|41|2N|3A|3T|3X|2O|3IN|3Q|2P|3T|2R|3O|2S|2T|2UBE|3G|2V|3B|2X|2Y|2ZERO|1D|2AY|2B|2C|3C|2G|2ID|2L|2OG|3T|2P|3I|2R|2X|2Y|1EA|3CH|3I|3M|4MW|3N|4S|3ST|3T|2BE|2C|3H|3O|2D|2E|3P|3R|3T|4LE|4S|2FE|3I|3TM|3X|3Y|2G|2L|3A|3R|3T|2M|3D|2N|3D|4OG|3G|3JI|3T|3V1|3X|3ZI|2P|3E|3R|4O|2RN|3RY|2S|3A|3T|4C|2TA|3BOX|3F|3H|4ER|3R|3S|3T|3U|2X|2Y|3OND|2Z|3OGE|1F|2C|3H|2DT|2EX|2G|2HT|2I|3C|2LOKI|3Y|2T|3C|2X|1GB|3P|2C|2G|2LD|2ONE|2PT|2S|2VT|1HAO|3T|3X|2BD|2C|2IG|3RE|3VE|2O|2P|3C|1IAO|2B|3I|3L|3O|2C|3O|3S|2D|3AO|3COM|3EN|3I|3P|3R|3Z|2FI|4F|2G|3HAN|3SB|3UP|2H|3U|2IS|2KI|2LL|2M|2ND|3EM|3GO|3O|3S|3TEX|3U|2O|3B|3C|3FI|3P|3S|3T|2P|3C|3X|2R|3B|3D|2S|3KIT|3T|2T|316|3AIR|3B|3C|4AR|5T|4CA|4I|4M|4NY|3F|3G|3HER|3L|3M|3N|4EW|3O|4K|4RB|3RA|4UE|3S|4D|4Z|3T|4O|3USD|3X|3Z|2UT|2VE|2X|3B|3I|2ZA|3Z|1J|2K|1KBT|2C|2ING|2K|2N|2PT|2R|3W|2S|2T|2X|1LA|3CK|3DE|3NK|3S|4T|3ZE|5X|4R|2C|3T|2D|2ENDR|3RF|3S|2F|2HC|2I|3D|3N|4K|4U|3TZ|5P|2K|3C|3D|3S|2N|3M|2OB|3C|4K|5N|5S|4M|4X|3K|3ODY|4MT|3X|2P|2RY|2S|3T|2T|3C|3G|3V|2U|3E|4M|4S|3I|3R|4T|3T|2V|33|2WA|2X|3M|2Y|2Z|3D|3E|1M|2AGA|3RS|2BO|2C|2DA|2E|3X|2F|2G|2H|2I|3C|2K|2ON|2P|2T|2W|2X|3T|3X|1NA|3NA|2B|3CAT|4H|3DOG|3H|3P|3TC|3X|2C|2D|2F|2IX|2K|2N|2P|3L|2R|3TX|2S|3D|3OLD|3X|2T|3E|3N|3Y|2U|2X|1OA|3I|3RD|3T|2BA|4I|3C|3O|3S|3T|2C|2DA|4V2|3EN|3HI|3O|3YP|2E|2G|3EY|2JAK|3I|2K|3I|3U|2LD|3I|3T|4T|2MB|4C|4M|3E|42|4OW|4S|3K|2N|3A|3D|4LY|3E|4S|3IX|3K|4H|3O|3TE|3US|2O|3B|3FI|3K|3M|3NS|3P|3ST|5O|3T|2R|3A|3ED|3G|3ING|3K|3UTO|2S|3E|3ON|5C|3S|3T|3U|2T|3C|3S|3TO|3X|2U|3NCE|3TS|2W|3E|2X|3ETH|3T|3X|3Y|2YS|2ZO|1P|2AD|3Y|2D|2EPEF|3T|2INKY|2L|3C|2N|2RIVA|3O|2S|2T|3C|2X|1Q|2C|2QQ|2T|3X|1R|234P|2ACE|3IN|3NA|4D|3T|4T|3Z|2C|3P|3T|2D|3D|3G|2EE|4D|3PE|3TT|5A|3W|2G|3E|3X|2I|3A|3C|4K|5S|3DGE|3GHT|3K|3SE|3T|4TO|3UM|3X|2K|3L|2MV|2N|3K|3X|2O|3CK|3GG|3NZ|2RR|2T|3R|3X|2UNE|3SH|3V|2WL|2X|2Y|3LL|2Z|3E|3N|1S|2AFE|4U|2B|2C|3H|3M|3PAD|5Y|3S|3V|2E|3ND|2FM|2G|3G|3S|2HARE|3IB|2I|2KT|2L|2OL|3V|2P|3M|3T|2R|2SB|2T|3AR|3C|3K|3N|3S|3Y|2V|2W|3AP|2X|2Y|3S|1T|21|22|2A|3D|3F|3MA|2B|3L|3S|2C|32|3A|4S|4T|3B|4R|3C|3D|3E|4X|3F|3GO|3H|4D|3INU|4X|3K|3L|3M|4T|3N|3P|4AY|4X|3R|4ED|4Y|3S|4T|3T|3US|3V|4B|3Z|2D|3X|2E|3X|2F|3A|2G|2H|2K|2L|3C|2M|3G|3I|3K|2NT|4V2|3YX|2O|3P|2P|3L|2Q|2R|3FLY|3L|3M|3N|3S|4T|2S|3C|3E|3G|2T|3F|3OLD|3R|3Y|2U|2V|2W|2X|3C|2Y|3C|2Z|3C|3N|1U|2B|3O|3U|2C|3K|4S|2D|3DHA|3G|2FF|4ET|2GG|3S|2ILD|2K|2LL|4C|4S|5H|2MN|3P|2N|3DL|3I|3NY|2RGER|3N|4NY|4S|4Z|3P|3RRD|2SD|4C|3Y|2T|2X|2Y|3I|2ZZ|1V3A|2C|2M|2ND|2O|2T|1WB|2F|2J|2K|2N|2O|2S|2T|32|2X|1X|2A|2BT|2C|2F|2H|2K|2MI|2R|2T|3B|2X|2Y|1YC|2G|2TE|4S|3HER|3S|3Z|1Z|2ENIQ|2KY|2L|2NT|2R|3X|2X|2Z|3ONE|0C2|20|25|2H6|2X|13|198|1A|2AVE|2B|3O|3S|2CH|4E|3TUS|2DC|3INU|3N|3X|2F|2G|3A|2H|2I|3D|3R|3Z|2KE|4W|2L|3C|3I|3L|3O|2M|3C|3EL|3LY|3P|2N|3CER|3D|4Y|3N|3TI|4O|3YA|2PD|3O|3P|3S|3T|3V|3Y|2R|3AT|3BO|5N|3D|4S|3E|4S|3O|3PE|3R|4OT|3T|2S|3H|4T|3INU|4O|3PER|3T|4LE|2T|3AI|3BOY|3C|4EO|4H|3E|3HAT|3MAN|3O|3PAY|3S|3T|3WIF|3X|3Z|2U|2VA|4DA|3E|3O|2W|3CEO|1B|2ABY|3NK|3T|2C|2D|3C|3G|2E|3T|4H|2FT|2G|2IXP|2K|2M|2NT|2OT|2P|2RL|3T|2S|3L|3N|2T|2U|3CKS|3K|2X|2Y|1C|210|2A|3KE|3R|3SH|2C|3X|2D|2E|2GDS|2H|3G|2I|3N|2L|2N|2O|3IN|3MM|4P|3S|2P|2RB|2T|3N|2V2|2X|3C|3X|1DAI|2EX|2L|2N|2OGE|2PT|2RX|2T|2X|2Y|1EDEX|2EK|2FS|2JI|2L|3EB|3L|3O|3R|3T|2M|2N|3NZ|3T|4RA|3X|2RE|4S|2SC|2T|3H|3I|3US|2UR|2X|1F|2C|2D|2F|2G|2I|2L365|3ASH|3O|2T|3Y|2X|3Q|3T|1GA|2G|2L|3D|2O|2PT|2S|2T|2U|1HA|3D|4S|3IN|3L|3MP|5Z|3N|4CE|4GE|3O|3PZ|3RM|4S|4T|3SH|3T|2B|3R|2C|2D|2ECK|5R|3DDA|3EL|4MS|4SE|3Q|3R|4RY|3SS|3X|2FN|3T|3U|3X|2H|2I|3CA|4KS|3EF|3HUA|3I|3LD|4I|4L|3NU|3P|4S|3RP|2K|3N|2LT|2MB|3PZ|2N|3G|2O|3KE|3NK|5Y|3OF|3PPY|3W|3Y|2P|2R|3P|2S|3B|2T|2UB|3CHU|4K|2VF|2W|2X|2Y|2Z|1IC|2F|2M|2N|3D|3NI|3U|3X|2OTX|2PHC|2R|3C|4LE|4US|3US|2TI|3Y|2V|3IT|2X|3100|1J|2C|2R|2T|1KB|3TC|2C|2EK|3TH|2P|2T|2USD|1L|2A|3M|3SS|3Y|2B|3R|2CT|2D|3X|2EAR|3G|3O|3V|2FI|2H|2ICK|3FF|3MB|3N|4K|4T|3PS|3Q|3ST|2M|3RS|2N|3Y|2O|3AK|3RE|3UD|4T|2PX|2R|3TY|2S|2T|2U|3B|3D|2V|3A|3X|2X|2Y|1MA|2C|3C|3T|3X|2DX|2ERGE|2FI|2IT|2K|3R|2L|2M|2N|2OS|2P|3CO|2Q|2S|3N|2T|3C|2Z|1NAB|3ME|2B|3C|2C|3L|3T|2D|3L|2ETA|2F|3I|2G|2HT|2L|2MT|2N|3S|2O|2RG|2S|2T|3M|3R|2US|2X|2YD|3T|3X|1O|22|2AL|2B|3E|2C|3K|3O|2DAI|3EG|4O|4X|3I|3Y|2E|2FI|4X|2G|3E|4N|3I|3S|2I|3NBT|4G|4SL|4YE|2KE|2L|3A|3L|4AR|4E|4G|3R|3T|3X|2M|3B|4O|3E|3FI|3M|3P|4D|3T|2NE|3G|3I|3J|3K|3S|3V|3X|2OHA|3K|3L|3P|2PE|3I|4UM|3S|2Q|2R|3AL|3E|4G|4UM|3GI|5B|3N|3X|2S|3HI|3M|4IC|3P|3S|3T|3X|2T|3I|2U|3NOS|3P|2V|3A|4L|3ER|4X|3IR|3N|2W|3RIE|2X|2Y|2ZP|1P|2AD|3N|3Y|2C|3OIN|2D|2ET|3X|2H|2I|3GGY|2L|3O|2N|2O|3O|4L|3S|2R|3OP|3X|2S|2T|2U|2X|2Y|1QST|2T|1R|28|2A|3B|3CER|4K|3DLE|3FT|3IG|3MER|3VE|2B|3N|2C|2D|3C|3N|4C|3S|3T|4S|2E|38|3A|4L|4M|3D|4I|5T|4O|3ED|3MAT|3O|3P|4E|3S|3V|4A|2F|3I|2GO|2H|3T|2I3X|3ME|2L|2M|3S|2NCHY|3K|2O|3AT|3B|3CO|3GE|3ID|3N|4A|4K|3WD|4N|3X|2P|3S|3T|2S|3P|2T|3B|3M|3S|2U|3X|2V|3USD|3Y|2W|3D|3NY|2X|2YN|3P|4T|3STL|1S|2AC|3I|2C|2EN|2H|2IX|2M|3IC|2NO|3P|2OV|2P|3N|3R|2Q|2R|2S|2TC|3L|3R|2USHI|2WAP|2X|1T|2AG|3SK|2C|3N|2E|2F|2G|2I|3C|2K|3N|2L|3S|3X|2N|2O|2P|3L|3T|2R|3T|2S|3I|2T|2W|2X|3C|2Y|1UAN|2BE|4B|2CK|2DOS|2E|3X|2LO|3T|2MINU|2NI|2RA|3E|3I|4O|3RY|2SD|4C|4T|3T|2T|3E|2Z|1V|2A|3G|3ULT|2C|3C|3OIN|2G|2IP|2NC|3G|3T|2P|3T|2R|2S|3HOT|2T|3C|3X|2X|3CRV|3FXS|1W|2AR|2BTC|2D|2EB|3X|2IF|3S|2N|2R|2S|2T|2V|2X|3T|1X|2A|2C|3ELL|2G|2O|2P|3AD|2T|1YBA|3ER|5C|5D|3ONK|3R|2C|3E|3LE|4UB|3ON|2DER|2FI|2G|2L|2MT|2OP|2P|2RS|3US|2S|2T|1ZC|2F|2GOAT|2OL|2R|3X|2USD|2Z|0D11|12O|2T|13D|14RK|1AB|2C|3ASH|4T|3C|42|3H|3KIE|3S|3XI|2D|3A|3I|2F|3I|3T|2G|3O|3T|2I|3LY|5S|3MO|3N|3Q|3SY|2L|3I|2M|3EX|3O|2N|3A|3K|2O|31|3ACT|3B|3P|3SOL|3VC|3X|2PP|4SY|4T|4X|3S|2R|3A|3B|3C|3E|3ICO|4K|3K|4EN|3T|3X|2S|3C|3H|4D|4G|2T|3A|3P|3X|2V|3E|3IS|3P|2W|3G|4S|3N|2X|3X|2Y|3TA|1B|2A|2C|2D|2EAR|3T|2I|3C|3X|2L|2OE|3X|2R|2TC|3N|2UND|3Y|2X|2Y|2Z|1C|2A|3R|4D|3SH|3U|2B|2C|3T|2HF|2IP|2K|2LOUD|2N|3T|4R|2OIN|2R|3E|3N|2S|2T|3O|2X|2Y|1D|2AM|3O|2D|3D|2F|2IM|2K|2L|2N|2OS|2R|3ST|3T|2S|2X|1EA|3I|3L|2B|3ASE|3T|2C|3HAT|3I|3L|3ODE|2DE|2ED|3M|3P|4G|3R|3X|3Z|2FC|3I|45|4DO|4L|4T|3LA|4CT|4Y|3T|3X|3Y|2G|3A|3EN|5R|3O|4V|51|2HUB|2I|2K|2L|3FI|3OT|3TA|5C|2M|3IR|3OS|2NT|2OD|3R|2P|3O|3TH|2Q|2RC|3I|3O|3P|2S|3I|3O|3U|2TF|3H|2UR|3S|2V|3O|3T|3VE|3X|2X|3A|3E|3G|3IO|3M|3NET|3O|3T|4F|4V1|1F|2A|2B|3T|2C|2D|2G|3L|2H|2I|3AT|3O|3S|2L|2ND|4R|2P|2SG|2T|2X|2Y|3N|1G|2B|2C|3L|2D|3C|2H|2I|2LD|3N|2M|3E|3S|3T|3V|2N|3X|2OLD|3RE|2P|3T|2TX|2VC|2X|1HLT|2N|2P|2R|2S|2T|2V|2X|1IA|3BLO|3M|4ND|2BBLE|2C|3E|4M|2D|2E|3M|3SEL|2FI|3X|2G|3EX|3G|3I|4C|4F|3S|2KO|2LI|2M|3E|3O|2N|3ERO|3GER|4O|3O|3U|3W|2O|3NE|2P|3A|2S|3K|2T|2VA|3ER|3I|3O|3X|2W|2YAR|1JED|1K|2A|2C|2D|2EY|2KT|2S|2UMA|1LA|3NCE|2C|2ISK|2LR|2O|2PD|3T|2R|2T|3A|2X|3V|2Y|3COP|1MA|3IL|2C|3C|3H|2D|2G|2IND|2L|3G|2OD|3ON|2S|2T|3C|3R|2X|1N8|2A|2ET|2F|3LX|3T|2N|2O|3DE|3TES|2S|2T|3X|2VDA|2X|3C|2Y|1OBBY|3O|2C|3C|3K|3T|2D|3100|3I|3O|2E|2FI|2G|3A|4I|4LD|3B|3C|3E|420|4C|5O|4D|4GF|4P|4RA|4S|4TH|4X|4Y|3GY|3IRA|3MI|3O|3PAD|3RMY|3S|3Y|3Z|2JO|2KI|2LA|3LUR|3Z|2M|3E|3I|2N|3A|4LD|3G|3K|3S|3U|4T|2OH|3R|2PE|2R|3A|3K|4L|2S|3E|3HIB|2T|3C|3R|2UGH|2V|3I|2WS|1P|2AD|3Y|2DBC|2ET|3X|2I|3E|2LTR|2N|2P|2R|2S|2T|2X|2Y|1QQQ|1RA|3C|4E|4O|5O|3FTC|3GON|4Y|3M|3W|2B|2C|3T|2E|3AM|5S|3P|2F|2G|3N|2IFT|3NK|3P|3V|2KC|3T|2M|38|2OGGY|3NE|3P|4S|2P|3U|2S|2T|2XNE|2Z|1S|2B|2C|3P|3VR|2D|2FR|2G|2H|3ARE|3IB|2K|2LA|2R|3UN|2T|3R|2UN|2YNC|1T|21|2A|2B|2C|3T|2EM|3P|2G|2H|2N|2O|3P|3RO|2R|3C|2SLA|2X|1UA|3L|2B|3BZ|3I|2C|3ATO|3K|4D|4ER|2DE|2EL|3T|2G|3E|2KE|3O|2MMY|2N|3G|2O|3T|2SD|3K|3T|2X|2ZCE|1V|2C|2DX|2F|2G|2I|2P|3N|2RS|2S|2T|3C|2X|1WARS|2C|2EB|2T|2Z|1X|2A|2B|2C|3T|2D|2F|2G|3M|2H|2L|2N|2O|2R|2S|2T|1YC|2DX|2M|2N|3A|3EX|3MT|3O|2P|2ST|2T|1ZAR|2CC|2DD|2G|2I|2OO|0E21|2C|18|1A|2C|2G|3LE|3S|2I|2RN|3TH|2SYF|2T|2URIC|1B3|2A|3SE|2C|2EN|3T|2IT|2K|2OX|2S|3C|3T|2T|3C|2YT|2Z|1C|2A|3SH|2C|2D|2ELL|2G|2H|3O|3T|2LD|3IP|2O|3B|3C|4H|3FI|3IN|3M|3X|2P|2R|2S|2T|3E|2U|1DAT|2C|2DA|3IE|2E|3L|3N|3XA|2FI|2G|3E|4W|3T|2I|2LC|2N|3S|2OGE|2R|3C|2T|2U|3C|3M|3X|2X|1ER|2TH|1FBAI|2C|2FT|2I|3L|2K|2L|2X|1G|2AME|3S|3Z|2C|3C|2DC|2EM|2G|3C|3MAN|3P|3Y|2I|2LD|2O|3LD|2R|3N|2S|2T|2X|1HASH|2IVE|2RT|1IFI|2M|1JAC|2S|1KG|2N|2O|2S|2T|3A|1L|2A|3C|3D|3MA|3ND|2C|3ASH|2D|3A|2E|3C|3N|3S|3T|2F|3I|2G|2I|3C|3TE|3X|4IR|2K|2LA|3I|2M|3O|4N|3T|2ON|4GD|5T|2P|2S|2T|3C2|2U|2V|3N|2X|2Y|1M|2AID|3R|3X|2B|3ER|3R|2C|32|2D|2IGR|2L|2OJI|3N|3T|4I|2P|3C|3H|3IRE|3R|2RX|2T|2U|2V|2X|1NA|2C|3D|3N|3S|3X|2DCEX|2E|3DEX|2G|3T|2IGMA|2J|2K|2NO|2O|2Q|3AI|2RG|3X|2S|2T|3C|3ER|3R|4C|4P|4Y|3T|2U|2V|3ION|2X|1OC|2N|3C|2S|3C|3DAC|4T|3T|2TH|2X|1PAN|4US|2ETS|2IC|3K|4O|3X|2K|2S|2TT|2X|2Y|1Q|2C|2L|2M|2O|2PAY|2T|2U|3AD|4L|3I|4L|2X|2Z|1RA|37|2B|2C|320|2D|2E|3AL|2G|2IS|2K|2O|3N|2R|3OR|2SDL|2T|3H|4A|2W|2Y|2Z|1S|2AI|2BC|2CE|3ROW|2D|2G|3C|2H|3IB|2N|3C|2P|3R|2S|2T|3ATE|2W|2Z|1T|24|2ALON|2BS|3T|2C|2E|2FETH|2G|3M|3P|2H|32|3A|4X|3B|4N|3D|3ER|3F|4AI|4I|3I|4X|3M|3O|4S|3P|4AD|4LO|4OS|5W|4R|4Y|3S|3V|3W|3X|3Y|2I|2K|3N|2L|2M|2N|3A|2P|3OS|2R|3L|3NT|2S|3C|2T|2X|2Y|2Z|1UC|3OIN|3X|2L|2M|2NO|2RC|3E|3N|3OE|3S|3T|3U|3X|2SD|1V|2A|3N|3ULT|2C|3C|3OIN|2DC|2E|3AI|3D|3NC|4T|3R|4Y|2IL|2MOS|2N|2O|3AI|3L|3S|2R|3ICE|3T|3Y|2T|2U|2X|2Y|2Z|1WC|2IF|2ON|2T|3T|1XA|2B|2C|3C|3L|2D|2E|3N|2FI|2GO|2IP|3T|2LT|2M|3R|2N|3T|2O|3S|2P|3O|2RD|3N|2TN|3P|3RA|2Y|2ZO|1YE|3S|1Z|2C|2ETH|2I|2M|2T|2Y|0F16|2C|12C|2K|13|17|19|1AB|3A|3RIC|2CE|3T|4OM|4R|2DO|2G|2I|3R|4C|4G|2KE|4AI|3T|2ME|4C|3ILY|2N|3360|3C|3D|3G|3V|3X|3Z|2R|3A|3CA|3M|4A|4C|4S|2ST|2T|3HER|4OM|2V|3R|2YD|3RE|2ZZ|1B|2A|2B|2G|2N|3B|2URN|2X|1C|22|2C|2D|2F|2H|2K|2L|2N|2OIN|3N|2P|2Q|2S|2T|3C|1DC|2LS|2M|2O|2R|2T|2USD|2X|2Z|1EAR|2ED|2G|3V1|2I|2LIX|52|2N|3OMY|2R|3C|3MA|3T|3ZAN|2SS|2T|3CH|2VR|2X|2Y|1F|21|2A|2C|3T|2M|2N|2UEL|2YI|1GC|2D|2T|2Z|1HM|1I|2BO|3RE|2C|2D|3A|3LE|3O|2ELD|2F|3TY|2G|2H|2II|2L|3DA|3ES|3L|3M|3ST|2N|3A|4LE|3C|3D|3E|3GER|3K|3N|3OM|3S|3U|2O|2RA|3E|3O|3U|2S|3H|3T|2T|3C|3FI|3T|2U|2WA|2X00|1JB|2C|2T|1K|2GARY|2PEPE|2X|1L|2AG|3ME|3P|3S|4H|5C|2C|2D|3C|3T|2EPE|3TA|3X|2G|2IC|3GHT|3K|3NU|3P|3X|4X|2L|3W|2M|3C|2N|2O|3AT|3KI|5M|5X|3OF|4R|3RK|5Y|3T|3VM|3W|4P|3YX|2P|2R|3BRG|3S|2S|2T|2UID|3RRY|3T|3X|4B|4T|3Z|2VR|2X|2Y|2Z|1M|2B|2C|2E|3X|2G|2L|2T|1N|2B|2C|3T|3Y|2D|3Z|2F|2K|2L|2O|2P|2SA|2TB|2X|2Z|1O|2A|3M|2C|3V|2DL|2F|3O|2GE|2IN|2L|3D|3O|2MO|2N|3E|3S|3T|3Z|2OD|4C|3M|3X|2PA|2R|3A|3CE|5C|3E|4X|3K|3M|3S|3T|4H|5B|2TA|3O|2UR|2X|3AI|3D|3E|3F|3T|3V2|3Y|1P|2AD|2C|2FT|2IS|1R|2A|3C|3X|3Z|2C|2D|3X|2E|3C|4NX|3D|3E|4D|4LA|3L|3N|4S|2F|2GST|3X|2IC|3N|2K|3T|2LONG|2M|2N|3T|2OG|4E|5X|4GY|3NK|4T|3YO|3ZE|2P|2R|2SP|3T|2TC|3N|3S|2V|2WC|2XETH|2Z|3SS|1S|2BT|2C|3C|2HN|2M|2N|2T|3C|2W|1T|2B|2C|2G|2I|2K|2M|3O|2N|2O|2P|2R|3B|3C|2S|2T|2UM|2VT|2W|2X|3T|1UBAO|2CK|2D|2EL|2FU|2JIN|2KU|2L|2MO|2N|3C|4H|3D|4C|4P|4X|4Z|3K|2R|3U|3Y|4X|2S|3DC|3E|3ION|3O|2TC|3URE|2ZE|3N|3Z|1VT|1WATCH|2B|2C|2T|2W|1X|2B|2C|2DX|2F|2I|2P|2S|2T|2Y|1YD|2N|2P|2Z|3NFT|0G1X|13|150|1999|1AC|2D|2FA|3I|2GA|2I|3A|3N|4S|2J|2KH|2L|3A|4TA|4V1|4X|5Y|3EON|3I|3O|3T|2M|3B|4IT|4L|3E|4C|4FI|4IN|4R|4X|3I|3MA|2N|3A|2P|3C|2RD|3I|3K|3T|4S|3U|4DA|3WIF|3Y|2S|3DAO|3G|3P|3TRO|2T|3E|3SBY|2U|2ZE|1B|2A|2C|3R|2D|2E|3X|2G|2IT|2K|2L|2O|3T|3Y|2PT|3U|2RC|2T|3C|2URN|2X|3T|2YTE|1C|2AKE|2C|2ME|2N|2OIN|3TI|2R|2W|1DAO|2C|3C|2DY|2E|2L|2O|3GE|2R|3T|2S|3C|2T|2X|1E|2A|3R|2C|3KO|2EQ|2GE|2IST|2KKO|2LATO|3O|2M|3A|3G|3INI|3S|3Z|2N|3E|3I|4E|4X|3S|4LR|3X|2O|3D|4B|3J|3L|3N|2P|2R|3A|3O|2S|3E|2T|3A|3H|3X|2X|2ZY|1F|2AL|3RM2|2CE|3S|2I|2LY|2N|2T|2UN|2X|2Y|1G|2AVAX|2C|3M|2G|2H|2M|2OLD|2P|3T|2R|2S|2T|3K|4N|1HA|2C|3OLD|2D|2NY|2O|3ST|5M|3UL|2ST|3Y|2T|2UB|2X|1IAC|2B|2C|3T|2F|3T|2G|3A|3X|2M|3MER|2N|3GER|3OA|3UX|3ZA|2O|3T|2V|3E|2Z|1JC|1KF|2I|1LA|3X|2C|3H|2D|3R|3S|3X|3Y|2E|3EC|2F|3T|2I|3DE|3NK|4T|2M|3R|2N|2OBAL|4E|3S|2Q|2R|2S|2T|2X|2YPH|1M|2A|3C|3T|2B|3L|2C|3N|3OIN|2EE|3X|2FAM|2I|2L|2M|3T|2NG|3T|2PD|2R|3X|2S|2T|3O|3T|2USD|2X|1N|2BT|2C|2D|2FT|2G|2J|2NX|2O|3ME|2R|2S|2T|3O|2US|2X|2Y|1O|2A|3L|4S|3T|2B|2C|2D|3E|3L|3S|3Z|2ETH|2F|3F|3X|2G|3O|3U|2IN|2KU|2L|3C|3D|4EN|4X|4Y|3F|3OS|2M|32|3A|3D|3T|2NE|2O|3CH|3D|3GLY|3N|2PX|2RA|3EC|2S|3S|3T|2T|3EM|3G|3X|2V|3I|3T|2W39|2YOO|2Z|1P|2AWS|2BP|2CX|2KR|2L|3X|2N|2O|2PT|2S|2TG|2U|3INU|2X|1Q|1R|2ACY|3IL|4N|3PE|3V|3YLL|2BE|3T|2C|2E|3ARN|3EN|5T|3G|3LF|3XIT|3Y|2FT|2G|2ID|4Z|3MEX|3N|2L|3C|2M|3D|2N|3D|2O|3K|4KY|4X|3N|3W|4TH|2P|3L|2S|2T|2UM|4PY|2V|3E|2W|3I|2X|1S|21|2C|2E|2HIBA|2I|2KY|2M|2PI|2R|2TBSC|3C|3ETH|3S|4OL|3T|2WAP|3IFT|2X|2Y|3S|1T|2A6|3I|3VI|2BOT|2C|3OIN|2E|2F|3O|2H|2IB|2K|2N|2ON|2R|2SE|2X|1UAC|3P|3R|4D|2C|3CI|2E|3SS|2I|3LD|3SE|2LF|2M|2N|3S|2P|2SD|4T|2T|1VC|2E|2R|2T|1W|2D|2GW|2T|1X|2A|2C|2E|2T|1YEN|2M|3NET|3REW|2RO|2SR|1ZB|2E|2IL|2LR|2ONE|2T|2X|0H2O|3N|13O|1ABIBI|2C|3HI|2HA|2I|3R|2KA|3KA|3U|2L|3F|3LO|3O|2M|3I|3S|4TR|2N|3A|3D|4Y|3U|2O|2PI|2RAM|3D|3E|3RYP|3T|2SH|4AI|4T|3UI|2T|3AY|3CHY|3I|2US|2VOC|3Y|2WK|2Y|3YA|2Z|3E|1B|2AR|4X|2B|2C|2D|3C|2E|2IT|2N|2O|3T|2RS|2T|3C|2X|1C|2C|2T|2XP|1D|2AC|3O|2G|2N|2RN|2V|2X|1E|2AL|3RT|5R|3T|3VEN|2C|3T|4A|2DG|4E|2EL|2FI|2GG|3IC|2LIOS|3L|4O|3MET|3PS|2MAN|3ULE|2P|2R|3A|3B|3MES|3O|4ES|2T|3A|3H|2X|3C|2Z|1F|2I|3L|2T|1GET|2HG|2O|3LD|2PT|2S|2T|1H|2EM|2GTTG|1I|2BAKC|4YC|3IKI|3S|2D|3U|2ENS3|54|2FI|3LUF|2GH|2H|2KARI|2LL|2MAYC|3E|2NA|3T|3U|2OD|4BS|2PP|2RE|2T|3BTC|3OP|2VE|2X|1K|2B|2C|2DOGE|3X|2G|2N|1LC|2D|3Y|2M|2N|2P|3R|3T|2S|2T|2X|1MC|2D|2KR|2N|3D|3G|2P|2Q|2R|3N|2ST|2T|3T|2X|1NB|2C|3N|2S|3T|2T|3R|2X|2Y|2ZO|1O|2A|2BA|3BES|3O|2CAI|2D|3L|2GE|2ICHI|2KA|3K|2L|3A|3D|4EX|3Y|2ME|3I|2N|3EY|3K|3OR|2OF|3K|3P|2P|3PY|3R|2RD|3SE|3US|2S|3HI|3KY|3TAI|2T|3N|3T|2USE|2W|3L|1P|2AD|3Y|2B|2C|2L|2N|2O|2T|2X|2Y|1QR|2T|2X|1RB|3E|2CC|2D|3G|2M|2O|2TS|1SC|2F|2N|2P|2S|2T|2UI|4TE|1T|2A|2B|2C|2D|3F|2E|3R|2M|3L|3OON|2N|2O|2R|2T|2X|2Z|1UAHUA|2B|3II|2C|2DI|2GE|3O|2H|2M|3AI|3P|2ND|3NY|3T|2R|2S|3D|3H|3KY|3L|2T|1VC|3O|2E|32|2H|2I|2N|3T|2T|1WC|2L|2T|1XA|2C|2D|2RO|2T|2X|3H|1YBN|3RID|2C|2DRA|4O|5P|2GH|2N|2P|3E|4R|5D|5S|4S|3R|2S|2T|2VE|1Z|2D|2M|2N|2T|0I0C|17|19C|1AG|2I|2M|1B|2ANK|3T|2ETH|3UR|2FK|3N|3R|2G|2IT|2NB|2P|2S|2TC|1C|2A|3P|3SH|2B|2C|2E|2G|2H|3I|3N|3X|2LICK|2N|2OB|3M|3N|4S|3O|3S|2P|2SA|3T|2T|2X|1D|2AC|3P|2C|2EA|3FI|3X|2H|3UB|2IA|3CE|2K|2LE|2M|2NA|2O|3L|3RU|2RT|3X|2T|3T|2V|2X|3M|3S|2YP|1EC|2TH|1F|2C|2IT|2LT|2T|2UM|3ND|2X|1G1|2CH|2G|2I|2NIS|2TT|2U|3P|1HC|2F|2T|1IC|1JC|2Z|1LA|2C|3T|2K|2T|2V|1MBTC|2C|2E|2G|3NAI|3Z|2I|2L|2MO|2O|2P|3ACT|3CH|4N|3ER|3S|3T|2S|3T|2T|2U|2VR|2X|1N|2ARI|2B|2C|3AKE|3NT|3P|2D|3EX|3I|4A|3U|3Y|2E|3RY|3S|3T|3X|2F|3C|3I|4NI|3LR|3O|3RA|3T|4T|3X|2G|2J|2K|2N|3BC|3OU|2O|2P|2RT|2S|3ANE|3C|3N|3P|3R|3T|4AR|3UR|5C|2T|3D|3ER|5N|3L|3O|3R|3X|2U|3INU|3KO|3S|2V|3C|3I|4C|3OX|3X|2X|3M|3T|1O|2C|2EN|3X|2I|2N|3C|3X|3Z|2P|2SHIB|3T|2T|3W|3X|2U|3X|2V|3T|2WN|1P3|2AD|2C|2DN|2L|2MB|2OR|2SX|2T|2UX|2V|3OLD|2X|1Q|250|2C|2N|2Q|2T|1RA|2C|2ENA|2IS|2L|2ON|2T|2YDE|1SA|2DT|2G|2H|3I|3ND|2IKC|2KR|3Y|2L|3AMI|3M|2P|2R|2SP|2T|3EP|1TA|3M|2C|2EM|2F|2G|3R|2HEUM|2L|3R|2M|2OC|2R|2SB|2U|2X|2Z|1UNGO|2S|3D|2X|1VAR|2C|2I|3P|2N|2Y|2Z|1W|2T|1X|2C|2P|2S|2T|1YKYK|1ZA|2E|3R|2I|2X|2ZY|0J8T|19BC|1ACK|3S|3Y|2DE|4C|2IHO|2KE|2M|2N|3E|2R|3ED|3Y|2SMY|2WS|2Y|1BOT|2S|2X|1C|2B|2C|2G|2O|2R|2T|1DC|1ED|3ALS|2ET|2FE|3F|2LLY|2M|2N|2RRY|2SUS|2T|3TON|2UR|2W|3EL|2X|1FI|3N|3VE|1GLP|2N|1IAOZI|2B|2F|2M|2ND|2O|2ZZ|1K|2C|2L|1LP|1M|2C|2PT|2T|2Z|1NB|2GL|2S|2T|2X|2Y|1OB|3S|2E|3Y|2HM|2INT|2JO|2K|3ER|2LT|2NES|2OPS|2Y|3S|3T|1P|2AW|2D|2EG|2GC|2YC|3X|1RIT|2T|1SE|2M|2OL|2T|1T|2C|2O|2S|2T|2X|1UDGE|2GNI|2I|3CE|2L|3B|3D|2MBO|3P|2N|3O|2P|3I|2R|2SDC|4T|2V|1VL|2Y|1W|2L|0K21|2G|1AAS|2BOSU|3Y|2C|3Y|2G|2I|3KEN|3NET|2KA|3I|2L|3A|4M|3DI|3I|3LY|3M|2M|3PAY|2N|3G3N|4AL|2P|3U|2R|3ATE|3EN|3MA|5D|3T|2S|3TA|2T|3A|4NA|3Z|2U|2VA|2WA|2YI|1B3|2C|2D|2OND|3T|3X|2R|2T|3C|2X|1C|2AKE|3L|3SH|3T|2CM|3PAD|2H|2S|2T|1DA|3G|2C|2G|2IA|2OE|3GE|2X|1EANU|2C|2D|2EP|3S|2I|2K|3E|4C|2L|3PIE|2MA|2N|3NEL|3SHI|2P|2RMIT|2TAN|2X|2Y|3C|4AT|3FI|3T|1FC|2I|2R|2T|2X|1GC|2O|2T|1HM|1I|2AN|2BA|3SHI|2CK|4S|2F|2KO|2LLER|3T|2M|3BO|3CHI|2N|3D|3E|3G|493|4B|4F|4U|4Y|3T|3U|2RA|3BY|3O|2SC|3HU|2TA|3SU|3TI|4Y|2WI|2ZUNA|1KO|2T|1LAP|3Y|2C|2D|2EE|3VA|2IMA|3ST|2K|3S|2O|3N|2P|2T|2UB|2V|1MA|2C|2D|2L|2ON|2X|1NC|3L|2DC|3M|3X|2FT|2G|3N|2IGHT|3NE|2J|2OB|3T|3W|3X|2S|2T|3O|2W|1OBE|3O|2DA|2GE|2I|3N|4B|3P|2JI|2K|3O|2L|3ION|2M|3O|3P|2N|3G|3O|2RE|4C|3RA|2TO|2Y|2Z|1P3R|24R|2AD|3PA|2C|2HI|2L|2OP|1RAK|3TOS|2B|2C|2D|2EDS|3ST|2IDA|3PTO|2L|2M|2N|2O|3M|4E|3NE|2P|2RX|2T|2U|2X|1S2|2C|2H|3IB|2M|2N|2P|2S|2T|2WAP|2YS|1T|2C|2K|2N|2O|3N|2S|2T|2X|1UB|3E|3O|4S|2E|2JI|2KU|2MA|3U|2NCI|2R|3O|3T|2S|3A|3D|3H|2V|1VERSE|2I|2NT|2T|1WAI|3TT|2D|2ENTA|2H|2IK|2S|2T|1XA|2C|2USD|1YCC|2L|2OKO|2TE|2UB|2VE|1ZC|2EN|0L2|2DAO|13P|2USD|17|1A|2B|3RA|3S|3X|2CE|2DA|3YF|4S|2EEB|2I|3KA|2KE|2LA|2MB|4O|2NA|3C|3D|4B|4S|3E|2O|2R|3IX|3O|3RY|2S|2T|3TE|3X|2UNCH|2VA|4X|3E|3ITA|2W|2X|2YER|2Z|3IO|1BA|2C|2K|2L|3OCK|2R|2T|3C|2XC|1C|24|2ASH|2C|2D|2G|2K|2MG|3S|2P|2R|3O|2S|3N|2T|2WP|2X|1DC|2FI|2M|2N|2O|3GE|2X|3G|2Z|1EA|3D|3F|3G|3N|3SH|2D|3U|2E|3T|2G|3O|2IA|2LE|2MC|3D|3N|3O|4N|2N|3D|4A|4S|3FI|3IN|2O|3S|3X|2PA|3EN|2SS|4F|2T|2U|2V|3E|4LG|4R|5J|3L|2X|3I|2Z|3GI|1F|2C|2G|2I|2NTY|2T|2W|1GBT|4Q|2C|3Y|2D|2O|3LD|3T|2R|2X|1HB|2C|2D|2INU|2T|1IB|3ERA|5O|3FX|3RA|4E|2C|3K|3O|2D|3ER|2EN|2F|33|3E|3T|2GER|3HT|3MA|3O|2KE|4C|2LA|2ME|4X|3O|3X|2NA|3DA|3EA|3G|3K|4A|4C|4FI|3Q|3U|3X|2ON|2PC|3S|2Q|3D|3R|3UI|2R|2S|3A|2T|3E|3H|4O|3ION|3T|2V|3E|2XX|2Z|3A|4RD|3D|1K|27|2C|2D|2N|2SM|2T|2U|2Y|1LAND|2G|2ION|1M|2AO|2C|3H|2EOW|2R|2T|2WR|2XC|2Y|1N|2C|2D|3RY|3X|2K|3C|2L|2R|2T|2X|1OA|3N|2BS|2C|3C|3G|3I|3K|3O|3US|2DE|2F|3I|2G|2IS|2KA|3R|2L|3A|3C|2N|3G|4FU|2OK|4S|3M|3N|4G|3P|4Y|3T|4EX|2PES|2RD|4S|4Z|3Y|2ST|2T|3ES|4U|3TO|4Y|3US|2UD|2V|3E|4LY|2WB|2X|2YAL|1P|2C|2I|2K|2L|2NT|2OOL|2T|2V|2Y|1Q|28|2BTC|2D|3N|3R|3X|2R|2TY|1RC|2G|2N|1SC|2D|3OGE|2ETH|2HARE|2K|2P|2S|2T|3AR|2V|2WAP|1T|2A|2B|3C|3TC|3X|2C|3C|3D|3H|3P|3R|3U|3X|2D|2E|3X|2G|2H|3N|2K|2NM|2O|3V1|42|2PC|2R|3BT|2S|2T|2X|2Z|1UA|2C|3A|3HOW|3K|4Y|5B|3Y|2DO|2FC|3FY|5G|2IGI|3S|2LU|2M|3A|3I|2N|3A|4R|4T|3C|4H|3E|4S|3G|3R|2PIN|2S|3D|3H|2T|2X|3O|3Y|1VG|2IP|2L|2M|2N|2X|1WC|2F|1X|2C|2F|2T|3O|1YB|2C|2F|3E|2K|2L|2M|2N|3K|3X|2O|2QD|2RA|2TX|2UM|2VE|2X|3E|1Z|0M1|12O|187|1AC|2DANA|3C|3OG|2EP|2F|2G|3A|3E|3IC|5F|5K|5V|4K|3NET|2HA|2I|3A|3D|3L|2KE|3I|2LL|4Y|2MAI|2N|3A|3C|3DOX|3E|3GA|3NA|3TA|4LE|2P|3C|3E|3R|3S|2R3|3CO|3E|3I|4O|3K|3LEY|3MAJ|3O|3S|44|4C|4H|3T|4K|3U|3V|4IN|3X|3YJ|2S|3A|3K|3P|3Q|3S|3TER|3YA|2T|3A|3CH|3E|3H|3IC|5X|3PAD|2U|2V|3IA|2W|2X|3I|3R|3X|2Y|3P|2ZC|3I|3ZE|1B|28|2ASE|2CASH|3C|2E|3T|2F|2I|3T|2L|3C|3K|2M|2N|2ONK|3T|3X|2P|2RS|2S|2T|3C|3X|2X|1C|2ADE|3P|3R|3SH|3T20|3U|2B|2C|2D|2ELO|3UR|2F|2G|2H|3C|2I|3V|2LB|2N|2O|32|2P|3C|2RC|3N|3T|2S|2T|2U|3SD|2V|1DA|3I|3O|2B|2C|3L|2DN|2F|2H|2I|3CE|2M|2N|2R|2S|2T|3K|2U|3S|2X|3H|1E|2AN|2B|2C|3H|4A|3I|2D|3I|4A|4C|5O|4T|2E|3D|3R|3T|2F|3A|2GA|2L|3B|3D|3I|3LO|3O|4S|3T|2M|3E|4AI|4ME|4S|4T|2NGO|3LO|2OW|4G|4IF|2PAD|2R|3CE|4U|3I|3KLE|2SA|3G|3H|3SI|2T|3A|4C|5R|4F|4G|4L|4N|5O|4PK|4Q|4S|4T|4V|4X|3EOR|4R|3FI|3H|3I|4S|3M|3O|4LD|3RO|2U|2V|3R|2W|3TWO|2X|3C|3P|2ZZ|1F|21|2AM|2C|2ER|3T|2G|2I|2O|2PS|2S|2T|3U|2UND|2X|1G|2AMES|3R|2D|2G|3T|2KL|2LC|3D|2N|2O|3D|2P|3T|2T|2UL|2X|1HAM|2C|2LX|2P|2T|2UNT|1I|2A|2B|3O|3R|2C|3E|3KEY|3RO|2DAI|4S|3N|2E|2F|2G|3MIG|2KS|2L|3E|4I|3K|42|3LI|3O|2M|3I|4R|3O|2N|3A|3C|3D|4EX|4S|3E|4X|3I|4ON|3O|3S|3T|4ME|4YS|3U|4TE|3X|2O|3DIO|3TA|2R|3C|2S|3A|3HKA|3S|3T|2T|3C|3H|3X|2V|3A|3RS|2X|2Y|1JT|1KC|2EY|2ONG|2R|2T|2USD|1L|2A|2D|2GC|2ITE|2K|2N|3K|2OKY|2S|2T|3C|3PX|2XC|1M|2A|3I|3ON|3PS|2C|2ETA|2F|2G|2IT|2NXT|2O|2PRO|2S|3C|3S|2T|3M|2UI|2VG|2X|3IV|3VI|2Y|1N|2B|2C|2D|3CC|3E|2E|3T|2FT|4S|2G|3O|2I|2M|2R|3B|3CH|2S|3T|2TC|3G|3L|3O|3P|2V|3M|2W|2X|2Y|2Z|1O|2AC|3R|3T|2B|3I|4C|4E|4LE|3U|3X|3Y|2C|3HI|3O|2D|3A|4I|3C|3EL|4X|3UM|3X|2E|3TA|2F|3I|3OLD|2G|3U|3X|2H|2I|3N|2JO|2K|2L|3A|3K|2M|3A|2N|3A|4V|3ETA|4Y|3F|3G|420|3I|4E|3K|4E|5Y|4U|3O|3S|4T|5A|3T|4E|2O|3I|3LYA|3N|4C|4D|4ED|5R|5Y|4R|3O|3V|3X|2PS|2RA|3E|3OS|3PH|3RA|3SE|2S|2T|3A|3G|3I|3O|2UTAI|2V|3D|3E|4R|4Y|4Z|3ON|3R|2W|3A|2Z|1P|23|2AY|2C|2D|2G|2H|2I|2L|3US|3X|2M|2RO|2S|2T|2WR|2X|3T|1QL|2ST|1R|2BOB|2CH|3R|2F|3OX|2HB|2I|2K|2N|3A|2P|3EPE|2S|3A|2T|2UN|2V|2X|3B|2Y|1SA|2B|2C|3P|3T|2D|2G|3O|2HD|3IB|4P|2N|2OL|3T|2P|2Q|2R|2T|3O|2U|2WAP|1T|2A|2B|3C|2C|3MN|3N|2D|2EL|2G|2H|3D|3N|2IX|2K|2L|3M3|3X|2N|2O|2P|2R|3A|3C|3G|3M|3X|2S|3H|2T|2V|3T|2W|2X|3LT|2Y|2Z|1U|2BI|2DOL2|3RA|2E|2LTI|5V|2MU|2N|3CH|3ITY|2RA|2SD|3E|3IC|3K|3T|2T|3E|2U|2ZZ|1V|2C|2D|3G|2EDA|2G|2I|2L|2P|2RS|2U|2X|1W|2AR|3T|2C|3C|1X|2C|2M|2NT|2RP|2T|3C|2W|2X|2Z|1YB|2C|3E|2DFS|2ID|2L|3O|2NE|2O|3BU|2RA|3IA|3O|4O|2ST|2T|3H|3V|1ZC|2G|2K|2M|2R|2X|0N0031|11|13DR|17|18V|1ABOX|2C|2DA|2FT|2H|2KA|2LS|2M|3E|4C|3I|3O|2N|3A|4S|3J|3O|2O|3S|2P|2RCO|2S|32|3H|3SR|3TR|2T|3ION|2UT|2V|3C|3I|4A|4B|3X|3Y|2WA|2X|2ZAR|1BABSC|3I|3R|2C|2IT|2L|3U|2NG|2OT|3X|2P|2R|2S|2T|1C|2ASH|2C|2DT|2O|3P|3R|4AI|3V|2P|2R|2T|1D|2AU|2C|2LC|2N|2OGE|2R|2X|1EAL|3R|3T|2BL|3U|2C|2ER|3T|2F|2I|2KI|3O|4IN|4S|2MO|3S|2O|3G|3K|3M|3N|3S|3X|2PT|2RD|3F|3O|3VE|2SS|3T|2T|3C|3KO|3Z|41|2U|3ROS|3TR|5O|2VA|3ER|2W|3B|3G|3M|3O|4S|3S|3TON|2X|3A|3BOX|4T|3M|3O|3T|4EX|3XO|2ZHA|1FAI|2CR|2D|2E|2N|2P|2T|311|3ART|3B|4S|3D|3E|3I|3L|3N|3P|3S|3T|3X|4HI|3Y|4P|2UP|2XC|2Y|1GA|2C|2IN|2L|2M|3I|1HCT1|2T|1IBI|2C|3E|4C|2F|3T|4SY|2HAO|2I|3FI|2K|2M|3FA|2N|3JA|5Z|3KY|3O|3U|2OB|3X|2T|3O|3RO|5E|5G|2X|2ZA|1KA|2C|3LC|2N|2T|1LC|32|2G|2INK|2S|2X|1MB|3TC|2C|2D|2H|2K|3R|2R|2S|3P|2T|2X|1NB|2C|2I|2N|2T|1OA|3H|2BL|2DE|3IS|3L|2IA|3S|3Z|2KA|3U|2LA|2M|2NE|2O|3T|2R|3A|3D|3MIE|2S|3N|3O|2TE|2V|3A|2W|2X|3B|1PAS|2C|2ER|2ICK|2LC|2M|2T|2X|3S|1RB|2C|3H|2FB|2G|3Y|2K|2M|2N|2O|2P|2S|2V|3E|2X|1S2DRP|2BT|2D|3X|2FW|2H|2I|2K|2P|2R|2S|2TE|2UR|4E|1T|2B|3C|2C|3C|2D|2G|2K|2M|2O|2R|3N|2S|2VRK|2WK|2X|2Y|1U|2A|2B|3IS|2DE|4S|2KE|2LS|2M|3I|2R|2SA|3D|2T|3GV2|3S|2X|1VA|2C|2DX|2G|2IR|2L|2OY|2S|3T|2T|2X|2ZN|1WC|3N|2P|2S|1XC|2D|3T|2E|2M|3C|2N|2RA|2S|2T|3I|3T|4Y|1YAN|4TE|2BBLE|2C|3REC|2E|3X|2M|2N|2X|2ZO|1ZC|2DX|2E|2L|2O|0O3|14DX|1AK|2S|3C|3IS|2TH|2X|1BEMA|2I|3TS|2OT|2ROK|2S|3R|2T|3C|2X|1C|2AI|3VU|2B|2C|2D|2E|3AN|5T|2ICAT|2L|2N|2P|2T|3A|4X|3I|3O|4C|4IN|2W|2X|1DC|2DZ|2E|2GN|2IN|2MC|2N|3T|2S|2X|2YS|1F|2BC|2C|3R|2E|2N|1G|2CINU|2D|2GY|2N|2O|3D|2SM|3P|2T|2V|2Y|2Z|1H|2ANDY|2M|2O|1ICOIN|2L|3D|2N|2O|1JA|2X|1K|2B|2G|2LP|2OIN|2S|3E|2T|1LAND|3S|2DSF|2E|3A|2IVE|2OID|2T|2V|2XA|2Y|3MP|1M|2A|3X|2C|2D|2EGA|2G|3C|2I|3C|2MI|2NI|4A|4X|3OM|2T|2V1|2X|1N|2AM|2C|2DO|2E|3S|3X|2G|3AS|2I|3ON|3T|2L|3INE|3Y|2NO|2OT|2S|3TON|2T|2US|2X|1OE|2GI|2KI|3S|2RC|3T|2T|2W|1P|2A|3IG|2C|3T|2EN|4GO|4RI|4X|3PE|3S|3T|3X|2HX|2INU|3UM|2MND|2N|3N|2P|2S|3C|3EC|2T|3C|4M|3I|4G|4ON|2U|3L|2V|1RACLE|3I|4X|3O|3RE|2B|3IS|3K|3R|3S|3T|2C|3A|2D|3I|42|4FI|3S|2E|3O|3T|2GA|3T|2I|3GIN|3ON|2LY|2M|3E|2N|3J|2O|3C|3P|3X|2S|2T|2V|2YX|1S|276|2A|3K|2C|2EA|4N|3TH|2F|2HI|2K|2L|2MO|2QTH|2S|2T|2WAP|1T|2B|2HR|2K|2N|2O|2SEA|2X|1UCHI|2D|2R|2SD|4C|3E|2T|1VC|2N|2O|2R|1WC|2D|2L|2N|1X|2AI|2B|3T|2D|2EN|2M|2S|2T|2Y|32|3C|1YS|1ZG|2K|2MPC|2O|3NE|2P|0P202|2PS|13D|1404|1AAL|2BLO|2C|3E|3M|4AN|3OCA|3T|2D|2F|2GE|2I|3D|3NT|2K|2L|3AI|3ET|3G|3LA|3M|4Y|2M|3P|2N|3D|4A|5I|4O|5P|3GE|3IC|3O|2PA|3ER|3I|3PAY|2R|3A|4B|4L|5L|4S|4W|3ETO|3I|3LAY|3MA|3Q|3T|2S|3C|3G|3L|3S|2T|3EX|3H|2VIA|3O|2W|3S|3TH|2XEX|3G|3U|3W|2Y|3B|3CON|3N|3P|3S|3T|3U|3X|2ZZI|1BAR|3SE|2C|2ET|2IRB|2L|3K|2Q|2R|3V1|2T|2X|3V1|1C|2C|3M|2E|2H|3S|2I|2L|2M|2N|3T|2O|3IN|2R|2S|3P|2X|1D|2A|3TA|2C|2D|2EX|2F|2OG|4E|2T|2X|1EA|3CHY|3K|3R|4L|3S|2C|3L|2EL|3PA|4O|4S|2FI|2G|3S|2IPEI|2KC|3O|2L|2M|2NC|3DLE|3G|4YX|3IS|3TA|2OPLE|3S|2PC|3E|42|4AI|4D|4E|4F|4GA|4MO|4PI|4RA|4W|4X|3I|3PA|4ER|3S|2R|3A|3C|3I|3L|3P|3RY|3U|3X|2SA|2T|3F|3G|3H|3L|3N|3O|3S|3T|2USD|2X|1FI|3D|2L|2R|2T|2Y|1G|2ALA|2C|2EN|2F7T|2L|2N|2OLD|2ROK|2T|3S|2U|2X|1HA|3E|3LA|2B|3D|2C|3R|2I|3BA|2L|2M|2N|3X|2O|3NON|3ON|3RE|2R|2S|2T|3C|3R|2V|2X|1I|2AS|2B|2CA|3KLE|3O|2E|2F|2G|3E|4ON|3GY|3S|2KA|3O|2LOT|2N|3CHI|3E|3G|3K|4X|3MO|3O|3U|2O|2P|3A|3I|3L|3T|2RATE|3I|3L|2S|3T|2T|3CH|2VN|3X|2X|3EL|5V|2ZA|3ZA|1JM|1KB|2C|2D|2F|2G|2N|2OIN|2T|1LA|3AS|3C|4E|3I|3N|4ET|3T|4C|4O|3Y|4C|2B|3T|2C|3U|4C|2D|2E|3B|3O|3RF|3X|2F|2G|3R|2I|2M|3T|2NC|3X|2OT|2Q|2R|2S|3ARB|3B|3D|3PAD|3X|2T|3C|3X|4YZ|2U|3G|4CN|3RA|3S1|3TUS|2X|3Y|2Y|1MA|2E|3ER|2G|3T|2M|2NT|2ON|2PY|2TN|1NC|2D|3C|3R|2FT|2G|3N|2K|2L|2ODE|2T|2X|2Y|1OA|3I|2C|3C|3KET|3O|2D|3IUM|3O|2E|2G|3AI|2INTS|2K|3EM|4R|3O|3T|2L|3A|4R|3C|3I|4S|3K|4ER|3L|3NX|3S|3VEN|3X|3Y|4X|2M|2N|3D|3KE|3YO|3ZU|2O|3DL|3H|3L|4X|5T|4Z|3P|2P|3C|4AT|3E|3K|3O|2R|3A|3K|4E|3T|43|4AL|4O|4U|4X|2S|3EX|3I|3Q|3S|3T|4C|2T|3S|3TER|2U|2WELL|4R|3R|1P|2AD|3Y|2BLZ|2C|2I|3ZZA|2L|2M|2N|2OVR|2P|2R|2S|2T|2Y|1QT|1RA|3RE|2B|2C|3H|3L|3M|3Y|2DS|3X|2E|3D|3M|4E|4IA|3S|2FT|2G|2I|3A|3DE|3MAL|4E|3NT|5S|3SM|5A|3X|2L|2M|3X|2NT|2O|3B|3C|3D|3GE|3M|3OF|3P|4C|4S|3S|3T|4EO|4O|5N|3UD|3XI|2P|3S|3T|2Q|2S|2T|3C|3G|2V|3C|3S|2X|3Y|2Y|1S1|2B|2C|2D|2EUD|2F|2G|2I|3LOC|2K|2L|3IP|2M|2OL|2P|3S|2T|3AKE|3N|2UB|2WAP|2Y|3OP|1T|2A|3S|2C|2D|2ERIA|2F|2H|2I|2N|2O|3N|3Y|2P|2R|2T|2U|2X|1UFETH|3F|4IN|2GAI|3L|2LI|3SE|2MA|3BAA|3LX|3P|2N|3CH|3DIX|4U|3K|2PA|3S|2RA|3E|3R|3SE|2SD|3H|4I|3SY|2T|2X|1VFYBO|2P|2T|2U|1WAR|2H|2INGS|2ON|2R|2T|1X|2B|2C|2G|2I|2L|2P|2T|1YC|2E|2I|2LNT|3ON|2M|3E|2N|2P|2Q|2R|3AM|3K|3O|2T|3H|2USD|1ZM|2P|2T|0Q1S|12C|1A|2C|2NX|2RK|2SH|2U|1BAO|2C|2IT|2K|2T|2U|2X|2Z|1C|2H|2N|2O|2X|1DC|2ROP|2T|2X|1FI|1I|2E|2SWAP|1KC|2NTL|1LC|2INDO|1MALL|1NT|3R|3U|2X|1OBI|2M|2OB|2RA|3PO|1QBC|2Q|3F|1R|2DO|2K|2L|2P|2T|2X|1SLV|2P|2R|1TC|3ON|2F|2L|2O|2UM|2Z|1UA|3CK|3M|3NT|3RTZ|3SA|2B|3E|2ICK|3DD|3N|4T|3Z|2O|2ROZ|2SD|1VT|1WAN|3RK|2C|2LA|1XC|0R1|12R|134P|2FI|2T|14RE|1AB|3BIT|3I|2C|3A|3EFI|3ING|2D|3AR|3I|4O|3R|2FT|2GE|2I|3D|4ER|3F|3L|3N|4C|4I|3SE|3T|3ZER|2K|3E|3U|2M|3A|3EN|3P|2NKER|2P|3TOR|2RE|3I|2STA|2TING|4O|3S|2VE|4N|2WG|2Y|3S|2ZE|3OR|1B|2C|2D|3T|2IES|3F|3S|3T|2LS|3Z|2N|3B|2P|2R|2T|3C|2UNNY|2W|2X|3S|2Y|1C|220|2C|3C|2G|2H|2KT|2M|2N|2OIN|2T|2X|1D|2C|2D|2EX|2F|2GX|2N|3T|2O|2PX|2R|2S|2T|2X|1EA|3CH|3L|4M|5S|4Y|3P|4ER|3U|2BL|3US|2C|3OM|2D|3C|4O|3DIT|3FEG|3I|3LC|3N|3O|2E|3F|3LT|2F|3I|3UND|2GENT|2HAB|2I|3GN|2KT|42|2L|3AY|3I|3VT|2M|3CO|3E|3IT|2N|3A|3BTC|3C|3E|4C|3Q|3S|3T|4BE|2P|3O|3UX|2Q|2S|3T|2T|3A|4IL|3H|42|3IRE|2U|3NI|2V|33L|3A|3E|3O|4AI|4N|3U|3V|2W|2X|1F|2CTR|2D|3B|2G|2I|2KJ|2L|2OX|2R|2T|2UEL|2X|1GC|2EN|2OLD|2P|2T|1HEA|2INO|2OC|2P|1IA|2B|3BIT|2C|3E|3H|3K|2DE|4MY|2F|33|3I|2GEL|2K|2L|2M|3BIT|2N|3G|4X|3IA|3U|2O|2P|3AX|3O|3T|4O|2SE|4P|3ITA|2TE|3O|3Z|2YA|2ZE|1JV|1KC|2I|2N|2R|2T|1LB|2C|2M|2OOP|2T|2X|2Y|1MATIC|2C|2ESH|2OB|2PL|2RK|2S|2T|2V|1NB|3W|2C|2D|3R|3X|2S|2T|3B|2X|1OAD|3R|2B|3ET|3IN|2C|3K|42|4ET|4I|4Y|3O|2DAI|2E|2G|2I|2K|3O|2LS|2ME|2ND|3IN|2O|3BEE|3K|3M|3ST|3T|4S|2S|3E|3N|3X|2T|3TY|2UND|3P|3SH|3TE|2VI|2W|3AN|2X|2Y|3A|4L|1PB|2C|2D|2G|2ILL|2K|2L|2M|2S|2T|3R|2UT|2ZX|1RB|2C|2T|1SC|2ETH|2F|2IN|2PN|2R|3V|2S3|2T|3K|2UN|2V|2WETH|1T2|2B|2C|2E|2H|2M|2T|1UBIT|3X|3Y|4EX|2C|2FF|2G|3Z|2LER|2NE|3Y|2P|3X|2SD|3H|3T|2UF|2X|1VC|2F|2LNG|3T|2M|2N|2O|2P|2R|2ST|2T|2X|1WA|3S|2D|2E|2N|2S|1XCG|2D|2O|2T|1YC|3N|2IU|2O|3MA|3SHI|2Z|1ZR|0S2K|14F|18C|1ABAI|3LE|3R|2C1|2F|3E|4S|4T|4X|3LE|3TP|3UU|2I|3L|3TA|4O|2K|3AI|4TA|3E|2L|3D|3E|3LY|3MON|3T|2M|3A|3O|2N|3A|3D|4G|4Y|3I|3JI|3SHU|3TA|4OS|2O|2P|3E|3P|4C|2R|3CO|3OS|2S|2T|32|3A|3OX|4Z|3S|3T|3X|2UBER|3CE|3NA|2V3|3G|3M|1B|2A|3BE|2C|3C|2E|2F|2GO|2IO|2OX|2R|3T|2SC|2T|3C|1C|2A|3LE|3M|3NS|3P|4E|3R|4AB|3SH|3T|2C|3P|2DS|2FX|2H|3O|2IA|3X|2K|2L|3P|2M|2N|3R|3SOL|2O|3IN|3NE|3OBY|3R|4E|3T|4TY|2P|3T|2RAP|3EAM|3IBE|4V|3L|3M|3PT|3T|2S|3X|2T|3K|2Y|1D|2A|3I|3O|2C|3RV|2EX|2L|2N|2O|3G|4E|3PE|2P|2RN|2S|2T|2USD|2X|1EA|3L|4N|3M|3N|3T|2BA|2C|3O|4ND|3RT|3T|2ED|4S|4V|4X|3LE|3N|3R|2FA|2G|2I|3LOR|2KAI|2L|3F|3LC|2M|2N|3ATE|3C|3D|3NO|3SE|4I|4O|5R|3T|2ON|3R|3S|2PA|2Q|2R|3G|3O|3P|3SH|3V|4E|2SSIA|2TH|42|4ER|3S|2X|3Y|1FARM|2C|3P|2D|2F|2G|2I|3N|3T|2L|3OKI|2M|2P|2R|3C|2T|3MX|3Y|2U|3EL|3ND|2X|1G|2B|2DX|2E|2LY|2N|2O|3LD|2P|3T|2R|3OK|2T|1HA|3CK|3DE|3K|4E|3MAN|3N|4G|3RBI|4D|5S|4E|5S|4K|4PE|3UN|2B4|2D|3W|2E|3B|3ESH|3I|3LL|3N|3PE|3RA|3ZMU|2FL|3T|2G|2I|3A|3B|405|42|4AC|5I|5Y|4GF|4IC|4K|4L|4O|4TC|4U|3CO|3DO|3ELD|3FT|3H|3K|3L|4L|5D|3NA|4JA|4O|4T|3P|3T|3V|2K|2L|3D|2ND|2O|3E|3N|3P|4X|3RTY|3W|2PING|2R|3AP|3ED|4K|3OOM|2S|2UB|2VR|2X|1I|2B|3A|2C|2DE|3US|2ERRA|2FT|3U|2G|3N|4A|5T|3T|3U|2L|3K|4R|4T|3LY|3O|3V2|4A|4ER|2MP|4LE|2N|3E|3G|4LE|3S|4O|3X|2P|3HER|4ON|2R|2S|3A|3C|3HI|2U|3UU|2V|2X|2Z|3E|1JCX|1KB|2C|3S|2EB|3T|3Y|2I|3D|3LL|3N|4S|2L|3AY|2M|2PEPE|2R|3B|3IMP|3P|3T|3Y|2T|2U|3LL|2Y|3FT|3M|3RIM|3X|1LA|3M|2B|2C|3L|2EEP|3RF|52|3X|2G|2ICE|5C|3M|4E|3NG|4K|2M|2N|3D|3V2|2OKI|3RK|3TH|2P|3V1|2R|3R|3S|2S|3T|2T|2VX|2X|1MA|3C|3RS|4T|5B|5O|3T|2BR|2C|3W|2D|2ETA|2F|2G|2H|2I|3LE|5K|5Y|2L|3Y|2M|2OG|3KE|3L|4E|3N|3ON|2PF|3L|2R|3AT|3T|4R|2SR|2T|3F|3Y|2U|3DGE|1N|2ACK|3KES|3P|2B|2C|3T|2D|2E|3K|4E|3T|2FTS|2GLS|2IP|3TCH|2K|2L|2M|2N|2OB|3OP|5Y|3V|3W|2PC|3S|2RG|3K|2S|3T|3Y|2T|3R|3VT|2X|2Y|1O|2AI|3K|3R|2BA|3B|3ER|2C|3A|3C|4ER|3KS|3OLA|2DA|3O|2FI|2HOT|2IL|2J|2KU|2L|310|3A|4MA|5B|4PE|4R|5E|4V|3C|4EX|3E|4X|3ID|3KIT|3O|3PAD|3R|3S|4CC|3VE|3X|2M|3A|3M|2N|3AR|3G|3IC|5O|3NE|2ON|2P|2R|3A|2T|3A|2UL|4O|4S|3ND|3RCE|2V|3E|3I|2Y|1P|28DE|2A|3CE|3I|4N|3NK|3RKO|4TA|3T|3Y|2C|3IE|3T|2D|3R|3X|2E|3C|3EDY|3LL|3ND|5C|3PE|3X|2F|3C|2G|3BB|2H|3ERE|3R|4I|3TX|3YNX|2I|3CE|3DER|5Y|3KE|3N|3RIT|3Z|2K|3L|3TR|2LA|2M|2N|3D|2O|3K|3L|3NGE|3ODY|4L|3RE|4T|3TS|3X|2RING|3KL|3T|4S|4Z|2S|2T|2UME|3RDO|4S|2WN|2X|3C|2Y|3RO|1QAT|2G|2L|2R|2T|3S|2UA|4D|4WK|3ID|52|1RBP|2C|3OIN|3X|2EUR|2G|2K|2LTY|2M|2N|3T|2P|2T|2WD|2X|1S|2B|2C|2D|2E|2G|3T|2H|3IB|4P|2LX|2S|2T|3C|2U|2V|2WP|2X|1T|2A|3BLZ|3C|4K|5S|4S|3K|4E|3LIN|3MP|3PT|3R|4C|4K|4L|5Y|4P|4S|5H|4T|5A|3SH|3T|4E|5R|4S|3X|2BU|2C|3N|2D|3YDX|2EAK|3EM|5D|4P|3LLA|3MX|3N|3P|4G|4H|4R|4S|3TH|3WIE|3X|2F|3X|2G|2HR|2I|3C|3K|3MA|4E|3NG|4J|2JUNO|2K|3BNB|3K|2LE|2MAN|3X|2ND|3EAR|2O|3GE|3N|4E|4K|5S|3P|3R|4E|4J|4M|4Y|3S|4MO|3X|2P|3L|3T|2Q|2R|3AKS|4X|4Y|3D|4Y|3EAM|3I|4P|3K|3M|3NGR|3ONG|3P|3S|3X|2S|3OL|3R|3W|2T|2U|3ART|3D|3SDT|2V|2X|2YL|4E|2Z|3EN|3U|1U|2BAWU|3S|2CR|2DO|2GAR|2I|3A|3P|2KU|2M|3MER|3O|2N|3C|3DAE|3EX|3I|3NY|3OLD|3V1|2P|3E|4R|5C|2R|3E|3F|3V|2SD|4E|3HI|2TEKU|4R|2ZUME|1VD|2N|2PN|2S|2T|2X|2Y|1WA|3CH|3G|3MP|3P|4P|4Z|3RM|5M|3SH|3Y|2C|3H|2D|3AO|2EAT|3EP|4T|3TH|2FL|3TC|2G|2H|2IFT|3M|3N|4G|3RL|5X|3SE|3TCH|2M|2OLE|3P|3T|2P|3R|4S|2RV|2T|3H|3S|2U|2YFTT|1X|2C|2DT|2M|2P|2S|2UT|1YA|2BC|3L|3TC|2C|2L|3O|2M|2N|3C|4C|4O|3LEV|3R|3TH|3X|2POOL|2S|1ZCB|0T23|199|1AAS|2B|3OO|2C|2D|2F|2GR|2I|3L|3YO|2J|2K|3I|2LAO|3IS|3K|2MA|2N|3G|4O|3K|2O|3NU|2P|3C|3T|2RA|4L|3I|3OT|3P|2S|3H|3TE|2T|3A|3E|3SU|2U|3C|3M|3R|2VA|2X|1BAC|3NK|3R|2B|2C|3C|3X|2E|2IS|2L|2T|3C|2X|1CANDY|3P|3T|2C|2G2|3C|2H|3AIN|3B|3TRX|2NH|3X|2O|2P|2R|2S|2T|2X|2Y|1D|2E|2FB|3Y|2P|2ROP|2S|2X|1EA|3M|2C|3AR|3H|3RA|2D|3DY|2E|3R|2K|2L|3E|3L|4ER|3O|4S|2M|3CO|3P|2N|3D|4IE|3ET|3FI|3NET|3SHI|3T|2P|2R|3A|4R|3N|3RA|3Z|2S|3LA|5I|3T|4A|2T|3HER|4YS|3RA|3U|1FBX|2C|2I|2L|3OW|2S|2T|2UEL|1GAME|2C|3C|2PT|2T|1H|2ALES|2C|2E|39|3CA|3DAO|3MIS|3N|3O|4S|3TA|3X|2G|2ING|2L|2N|3X|2O|3L|3R|2P|2R|3T|3Y|2S|2T|2UG|2X|1I|2A|3NHE|2C|2DAL|3E|2E|2FI|2G|3ER|5C|3RES|2IM|2K|3I|2M|3E|3I|2N|3C|3KU|3U|3Y|2OX|2P|3INU|3S|4Y|2T|3A|4N|5O|5X|3C|3I|3TY|2USD|2X|1KA|2B|2C|2G|2ING|4U|2MN|2N|2O|2P|2R|2S|3T|2T|2X|2Y|1LC|2M|2N|2OS|2P|2W|1ME|3D|2N|3T|2ON|2RW|2T|3G|1N|2B|2C|2DC|2GBL|2S|3R|2T|1OA|3D|2B|2C|2DAY|2K|3A|4U|3C|3E|4N|3KI|3O|3U|2L|2M|3B|3I|3OE|3S|2N|3E|3I|4C|3NEL|3S|3UP|2OB|3LS|3N|4F|2PC|3G|3IA|3N|2R|3E|3G|3I|4I|3N|2S|3A|3C|3DIS|3HE|4I|2T|3EM|3M|3O|2WER|3N|2X|2YBOX|2Z|1P|2AD|3Y|2C|3ASH|2G|2T|2V|2Y|1QRT|1R3|2A|3C|4E|4N|3DE|5X|3ID|3K|3NQ|4S|3T|3VA|3XIA|4X|2B|3T|3V1|2C|3B|3L|3T|2DC|3L|3S|3T|2EAT|3E|4B|3MP|3T|2G|3I|2I|3A|4S|3BE|4L|3CK|3G|3NI|3O|3PAD|3VIA|3X|2K|2L|2MX|2NDZ|2OLL|3P|3SS|3VE|3Y|2P|2R|2SCT|3T|2TL|3T|2U|3CE|3E|3F|3MP|3ST|3TH|2V|3C|3L|2WP|2X|3C|3WIN|2YB|3C|3X|1SA|2C|3T|2D|2E|2F|2G|2HARE|3P|2L|2N|2R|2UGT|3KA|2X|1T|2C|2K|2M|2N|2T|2U|2V|1UBE|2CKER|2DA|2F|2LIP|2NA|3E|2P|2R|3BO|5S|3T|2S|3D|2T|2ZLA|1VK|2NT|2RS|1W|2C|2D|2EE|4TY|3LVE|3P|2IN|3ST|2LV|2OGE|2T|1X|220|2A|3G|3U|2BIT|2G|2L|2T|1YBG|4S|2C|3OON|2PE|2RANT|3ION|2T|1ZC|2KI|0U8D|1AEC|2T|1BA|2C|2DN|2EX|2I|3Q|2Q|2T|3C|2X|3N|3S|3T|1C|2A|3P|3SH|2G|2H|2JL|2N|2O|3IN|3N|3RE|2T|2X|1DO|3O|2T|1EC|2DC|2NC|2T|3L|1FARM|2C|2FYI|2I|2O|3C|2R|2T|1GAS|2C|2OLD|2T|1HP|1IM|2N|2P|2S|1JENNY|1KG|1LT|3C|3GG|3IMA|3RA|2X|1M|2A|3D|3MI|2B|3R|2C|2I|2K|2MA|2O|2T|2X|2Y|1NAT|2B|3NK|2C|3L|3X|2D|3B|3EAD|3G|3X|2F|3I|2I|3BOT|3C|4E|3DX|3FY|3M|3Q|4UE|3T|4ED|4S|4Y|3VRS|3X|2M|3D|2N|2O|3B|2P|2Q|3T|2R|3C|2S|2W|1OP|2S|1P|2C|3G|3O2|4IN|2DOG|2EUR|2I|2LOAD|2O|2P|2R|3O|2S|2TOS|2UNK|3SD|2X|1QC|1R|2AC|3LS|2FA|2O|2QA|2S|2US|2X|1SAT|2C|3C|3OIN|2DA|4P|3B|4C|3C|3D|3E|4BT|4X|3FL|3G|4LO|3H|3I|3J|3K|3M|3N|3O|3P|3Q|3R|3S|4B|3T|4V|4Z|3U|3V|3X|3Y|3Z|2E|2G|2HARK|3I|4BA|2K|2N|3BT|3OTA|2P|3LUS|2T|3C|3X|2V|2X|1T|2BAI|2C|2G|2H|2I|3L|2K|2NP|2T|2U|2X|1USD|2U|1VT|1W3S|2U|1X|2OS|2P|1ZX|0VAAVE|2B|2DA|3ER|2I|3OT|2L|3AS|3I|4D|3OR|3UE|2N|3A|3CAT|3RY|3T|3Y|2PE|3OR|2RA|3IUS|3K|2ULT|1BCH|2ETH|2G|2IT|2K|2NB|3T|2SC|3WAP|2T|3C|1C|2AKE|2F|2G|2HF|2K|2NT|2ORE|2X|1DG|2L|2O|3GE|3T|2R|2V|2X|2Z|1EC|32|2E|3D|3N|2G|3A|4S|3E|2IL|2KTOR|2LA|3O|4D|4X|2MP|2N|3A|3OM|3T|4I|3US|2O|2R|3A|3I|4C|3SA|4E|3TEX|3VE|2ST|2T|3H|3ME|3TER|2UR|2X|3T|1FIL|2OX|2T|1GO|2X|1HC|1I|2A|2B|3E|3LO|2C|3A|3EX|2D|3A|3T|3Y|4A|4X|3Z|2EW|2G|2K|3KY|2M|2N|3CI|3U|2OR|2P|3ER|3S|2RAL|3ES|2S|3IO|5N|3R|2T|3A|4E|4L|3E|3RA|3Y|2U|2VID|3O|2X|2Z|1KNF|1LC|2S|2T|3C|3X|3Y|2UNA|2X|3PAD|1MATIC|2C|2E|2INT|2PX|2S|2T|1NDC|3T|2ES|2LNK|2M|2N|2O|2T|3W|2X|3AU|3LU|2Y|1OCARE|3O|2DKA|2ISE|2L|3LAR|3R|3T|4A|4V1|52|4Z|2NE|2OT|2T|2W|2X|3EL|2Y|3A|1P|2AD|2K|2ND|2P|2R|3C|1R|2A|2C|2GW|2H|2L|2M|2N|2O|3OM|2P|2S|3C|3E|3W|2T|3X|3Y|2X|1SC|2D|2G|2HARE|2L|2O|2P|2TA|2UI|2X|2YS|1T|2C|2G|2HO|2L|2M|2N|2OS|2RO|3X|2S|2U|3SD|2X|2Y|1UC|2LC|2NI|2ZZ|1V|2I|2S|1X|2L|2RP|2T|2V|1YBE|2FI|2NC|1ZT|0W1|22|12E|13C|2M|2S|2W|18BIT|1AB|3I|2CO|2D|3A|2G|3E|3G|3MI|5T|3ON|2I|3F|4U|3T|2L|3K|3LET|4Y|3V|2M|3PL|2N|3A|3D|3NA|2R|3P|4ED|3S|2S|3ABI|3H|3SIE|3TR|2TER|2VES|2XE|3L|3P|2Y|1BB|3C|2CH|2ESC|3T|4H|2IND|2N|3B|2OND|4ES|2S|2T|3C|2X|1CA|3NTO|2C|3X|2ELL|4O|2FG|2G|2OIN|3RE|2S|3OV|2T|2USD|1DC|2OG|4E|3T|2R|2X|1E|2ALTH|3PON|3R|2B|33|34|35|3AI|3C|3D|2C|3O|2D|2ETH|2FI|2GEN|3LD|2LA|3D|3L|3T|3UPS|2MIX|2N|2OS|2ST|2T|3H|4V1|4W|2VE|2WE|2X|3O|1FAI|2IL|2LOW|2O|2T|2USE|2X|1GC|2HOST|2L|2O|2P|2R|3T|2T|1HALE|5S|2BAR|2EAT|3E|4L|3N|3X|2IRL|3TE|2L|2O|3REN|2T|2X|1IB|2C|3C|2F|3I|3S|4A|2GO|2KEN|3I|2LC|3D|4C|2N|3E|3G|4S|3K|3N|3R|4Y|3T|4ER|2OTX|2S|3C|3E|3H|3TA|2T|3CH|2X|1JEWEL|2XN|1KAVA|2C|2D|1LD|2F|2ITI|2K|3N|2O|2UNA|4C|2XT|1MATIC|2B|2C|2EMO|2F|2NT|2OXY|2T|2W|2X|3WOM|1NCG|2D|3R|2EAR|3ON|3T|2K|2RZ|2T|2XM|2YC|2Z|1OA|2D|2FM|2ID|2J|3AK|52|2KT|2L|3F|4OF|4Y|2M|3B|4AT|3E|4N|3I|2N|3DER|3E|2O|3D|3F|4Y|3L|3NK|3O|4OO|3P|2P|2R|3K|3LD|3M|3X|2W|3S|2ZX|1PC|2E|2I|2LS|2OKT|2P|2R|1QT|1RC|2K|2LD|2ONG|3SE|2T|2X|2Z|1SB|3ABY|3S|2CRT|2DOGE|2G|2HIB|2I|2M|2PP|2TETH|3OR|3R|2X|1T|2AO|2C|2F|3T|3UEL|2G|2K|2L|2N|2ON|2T|2WOOL|1UST|1WB|2D|3OGE|2EMIX|2F|2Y|1X|2DAI|2T|3Z|1YNN|2S|1ZEC|3NIQ|2M|2RD|0X2|2Y2|142|17C|2DAO|2R|18X|1ACT|2H|2I|2MP|2NK|2P|2R|2S|2T|2UC|3R|3T|2VA|2YA|1BASE|2B|2C|2E|2G|2I|2L|2N|2OND|3T|2P|2S|2T|3C|3S|2X|2Y|1C|2AD|3L|3SH|4TR|2E|3L|3PT|2F|3X|2G|2H|3F|2I|2LR|2M|2N|2O|3M|2P|3O|2R|3E|3X|2T|2UR|2V|2XT|1D|2AG|3I|3O|3TA|2B|2C|3E|2EF2|4I|3N|2G|2N|3A|2OGE|3T|2P|2Q|1EC|2D|2L|3S|2M|2N|3D|3IX|3O|2P|2RS|2S|2T|3A|3H|1FC|2I|3T|2LOKI|2T|3C|2UND|2YI|1G|2B|2C|2EM|2LI|2OLD|2PT|2R|2T|1HI|2T|2V|1I|2ASI|2D|3O|3R|2L|2N|3U|2O|3S|3T|2V|1JEWEL|2O|1KI|1LA|3B|2B|2C|2D|2M|2N|2Q|2R|2T|1MARK|3S|2C|3C|2ETA|2G|2N|2O|3N|2P|2R|3G|2S|2T|2V|2X|2Y|1NA|2B|2C|2FT|2G|2K|2L|2N|2O|2S|2T|2V|2X|1ODEX|2LO|2R|2T|2V|2X|1P|2A|3T|3Y|2B|2C|2D|2E|3T|2H|3X|2L|3A|3L|2M|2N|3D|3ET|2O|3KE|2R|3ESS|3O|4T|3T|2S|3T|2T|3P|3X|2X|2Y|1QC|2N|2R|2UOK|1RA|3I|3Y|2C|2D|2E|2ISE|2L|3M|2P|32|40|3C|3H|2T|2UN|4E|1SAUCE|2C|2D|2EED|2GD|2H|3IB|2I|2LR|2N|2P|3C|3EC|3T|2R|2T|3AR|3C|2USHI|1T|23|2AG|3L|2C|2K|2M|2O|2P|2R|3A|3EME|2TB20|2USD|2X|2Z|1UC|2I|2N|2P|3S|1VC|2E|2G|2P|2R|2S|1WC|2G|2IN|2P|2T|1X|2A|2X|1Y|2M|2O|2Z|0Y2K|1AC|3HT|2E|2G|2K|3S|3U|2M|3A|3V1|42|2OYAO|2P|2RL|2W|2XIS|2Y|1BC|2O|1CC|2E|2O|2T|1DF|2OGE|2R|1EC|2E|3D|2FI|2L|2ON|2S|3P|2TI|3U|1FARM|2BETA|3T|2DAI|2F|3C|3I|4I|2I|3E|3I|4I|3VE|2L|2O|2PRO|2TE|2V|2X|1GG|1IELD|5X|2KES|2N|3BI|1LC|2D|3Y|1MC|2S|1O|2BASE|2C|3O|2D|2LO|2OSHI|2P|2SHI|2TD|3O|2U|3C|3RAI|2VI|2YOW|1PIE|1SAFE|2EC|2R|1TA|2N|1U|2ANG|2CJ|3T|2DI|2GE|2KI|3KY|2M|3MI|4Y|2P|2RI|2SE|2ZU|1VS|1YAVAX|2E|2FI|0Z3|1ABAKU|2FI|2I|3F|2M|3ZAM|2NO|2P|2RP|3X|2SH|2T|1B|2C|2IT|2U|1CC|31|2G|2HN|2L|2N|2O|3N|3R|2R|2ULT|2X|1DEX|2R|1EC|3D|2D|3X|2E|2FI|3U|2IT|2L|3IX|2N|3C|3F|3I|4Q|4TH|2ON|2P|3H|2R|3O|4B|4EX|2S|3T|2T|32|3A|3RIX|2UM|3S|2XI|1F|2L|2M|1GD|2EM|1IG|2K|2L|2NC|3U|2P|3T|2RVE|2X|2ZY|1JLT|1K|2BOB|2DOGE|2F|2HIVE|2ID|2LAB|2ML|2P|3AD|3EPE|2S|3HIB|3P|2T|2Z|1LA|2DA|2K|2OT|2Q|2W|1MBE|2N|2T|1ND|2E|2N|2T|2X|2Y|2Z|1OA|2C|2DI|2E|2I|2NE|3O|3X|2O|3M|4ER|3N|3T|2RA|3O|3T|1P|2AE|3Y|2C|2R|3O|2T|3C|1RC|2O|2X|1SC|2E|1T|2C|2G|2X|1UC|2KI|2M|2NA|2R|3R|2SD|2T|2ZALU|3UAI|1VC|1WAP|1XC|2T|1YD|2N|2R|3O|2TARA|1Z|2C|2Z","sep":"|"}]},{"id":"fr-tidytuesday-countries-585efe","columns":["alpha 2"],"n":249,"cols":[{"s":"AW|AF|AO|AI|AX|AL|AD|AE|AR|AM|AS|AQ|TF|AG|AU|AT|AZ|BI|BE|BJ|BQ|BF|BD|BG|BH|BS|BA|BL|BY|BZ|BM|BO|BR|BB|BN|BT|BV|BW|CF|CA|CC|CH|CL|CN|CI|CM|CD|CG|CK|CO|KM|CV|CR|CU|CW|CX|KY|CY|CZ|DE|DJ|DM|DK|DO|DZ|EC|EG|ER|EH|ES|EE|ET|FI|FJ|FK|FR|FO|FM|GA|GB|GE|GG|GH|GI|GN|GP|GM|GW|GQ|GR|GD|GL|GT|GF|GU|GY|HK|HM|HN|HR|HT|HU|ID|IM|IN|IO|IE|IR|IQ|IS|IL|IT|JM|JE|JO|JP|KZ|KE|KG|KH|KI|KN|KR|KW|LA|LB|LR|LY|LC|LI|LK|LS|LT|LU|LV|MO|MF|MA|MC|MD|MG|MV|MX|MH|MK|ML|MT|MM|ME|MN|MP|MZ|MR|MS|MQ|MU|MW|MY|YT|NA|NC|NE|NF|NG|NI|NU|NL|NO|NP|NR|NZ|OM|PK|PA|PN|PE|PH|PW|PG|PL|PR|KP|PT|PY|PS|PF|QA|RE|RO|RU|RW|SA|SD|SN|SG|GS|SH|SJ|SB|SL|SV|SM|SO|PM|RS|SS|ST|SR|SK|SI|SE|SZ|SX|SC|SY|TC|TD|TG|TH|TJ|TK|TM|TL|TO|TT|TN|TR|TV|TW|TZ|UG|UA|UM|UY|US|UZ|VA|VC|VE|VG|VI|VN|VU|WF|WS|YE|ZA|ZM|ZW","sep":"|"}]},{"id":"fr-tidytuesday-country-regions-f74767","columns":["country iso2"],"n":248,"cols":[{"s":"DZ|EG|LY|MA|SD|TN|EH|IO|BI|KM|DJ|ER|ET|TF|KE|MG|MW|MU|YT|MZ|RE|RW|SC|SO|SS|UG|TZ|ZM|ZW|AO|CM|CF|TD|CG|CD|GQ|GA|ST|BW|SZ|LS||ZA|BJ|BF|CV|CI|GM|GH|GN|GW|LR|ML|MR|NE|NG|SH|SN|SL|TG|AI|AG|AW|BS|BB|BQ|VG|KY|CU|CW|DM|DO|GD|GP|HT|JM|MQ|MS|PR|BL|KN|LC|MF|VC|SX|TT|TC|VI|BZ|CR|SV|GT|HN|MX|NI|PA|AR|BO|BV|BR|CL|CO|EC|FK|GF|GY|PY|PE|GS|SR|UY|VE|BM|CA|GL|PM|US|KZ|KG|TJ|TM|UZ|CN|HK|MO|KP|JP|MN|KR|TW|BN|KH|ID|LA|MY|MM|PH|SG|TH|TL|VN|AF|BD|BT|IN|IR|MV|NP|PK|LK|AM|AZ|BH|CY|GE|IQ|IL|JO|KW|LB|OM|QA|SA|PS|SY|TR|AE|YE|BY|BG|CZ|HU|PL|MD|RO|RU|SK|UA|AX|GG|JE|DK|EE|FO|FI|IS|IE|IM|LV|LT|NO|SJ|SE|GB|AL|AD|BA|HR|GI|GR|VA|IT|MT|ME|MK|PT|SM|RS|SI|ES|AT|BE|FR|DE|LI|LU|MC|NL|CH|AU|CX|CC|HM|NZ|NF|FJ|NC|PG|SB|VU|GU|KI|MH|FM|NR|MP|PW|UM|AS|CK|PF|NU|PN|WS|TK|TO|TV|WF","sep":"|"}]}]);
const COLONY = [
{"id":"n-09410ba5","guard":[["has","value"]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"for"}]]],"mem":{"table":{"PF":"The value of PF is የፈረንሳይ ፖሊኔዢያ.","TT":"The value of TT is ትሪናዳድ እና ቶቤጎ.","LB":"The value of LB is ሊባኖስ.","PY":"The value of PY is ፓራጓይ.","BW":"The value of BW is ቦትስዋና.","AL":"The value of AL is አልባኒያ.","KN":"The value of KN is ቅዱስ ኪትስ እና ኔቪስ.","CN":"The value of CN is ቻይና.","GU":"The value of GU is ጉዋም.","VI":"The value of VI is የአሜሪካ ቨርጂን ደሴቶች.","KR":"The value of KR is ደቡብ ኮሪያ.","SB":"The value of SB is ሰሎሞን ደሴት.","EC":"The value of EC is ኢኳዶር.","IR":"The value of IR is ኢራን.","NF":"The value of NF is ኖርፎልክ ደሴት.","NO":"The value of NO is ኖርዌይ.","IN":"The value of IN is ህንድ.","DO":"The value of DO is ዶመኒካን ሪፑብሊክ.","JE":"The value of JE is ጀርሲ.","ES":"The value of ES is ስፔን.","SA":"The value of SA is ሳውድአረቢያ.","CL":"The value of CL is ቺሊ.","PS":"The value of PS is የፍልስጤም ግዛት.","BY":"The value of BY is ቤላሩስ.","CX":"The value of CX is ክሪስማስ ደሴት.","LR":"The value of LR is ላይቤሪያ.","BH":"The value of BH is ባህሬን.","SX":"The value of SX is ሲንት ማርተን.","CR":"The value of CR is ኮስታሪካ.","GS":"The value of GS is ደቡብ ጆርጂያ እና የደቡብ ሳንድዊች ደሴቶች.","CG":"The value of CG is ኮንጎ ብራዛቪል.","SO":"The value of SO is ሱማሌ.","SC":"The value of SC is ሲሼልስ."}}},
{"id":"n-0de826ad","guard":[["has","my"],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of MY is ማሌዢያ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]]],"mem":null},
{"id":"n-18b7a4d0","guard":[["has","my"],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of MY is ማሌዢያ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]]],"mem":null},
{"id":"n-2d654954","guard":[["has","do"],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of DO is ዶመኒካን ሪፑብሊክ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]]],"mem":null},
{"id":"n-40ec2691","guard":[["has","us"],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of US is ዩናይትድ ስቴትስ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]]],"mem":null},
{"id":"n-8daf04b5","guard":[["has","by"],["words<=",5],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BY is ቤላሩስ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]]],"mem":null},
{"id":"n-ad92ca91","guard":[["has","us"],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of US is ዩናይትድ ስቴትስ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]]],"mem":null},
{"id":"n-c0f12f6b","guard":[["has","do"],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of DO is ዶመኒካን ሪፑብሊክ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]]],"mem":null},
{"id":"n-d13bc1f7","guard":[["has","by"],["words<=",5],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BY is ቤላሩስ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]]],"mem":null},
{"id":"n-02fec22d","guard":[["hasAny",["item number","ni","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of NI is ኒካራጓ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-04b7d092","guard":[["hasAny",["item number","nth","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of SZ is ሱዋዚላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-0a31ae90","guard":[["hasAny",["hu","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of HU is ሀንጋሪ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-1e268af0","guard":[["hasAny",["aq","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of AQ is አንታርክቲካ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-23686891","guard":[["hasAny",["item number","kn","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of KN is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-2794f3ed","guard":[["hasAny",["dj","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of DJ is ጂቡቲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-27a6e4e0","guard":[["hasAny",["item number","nth","sy"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of SY is ሲሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-301f142e","guard":[["hasAny",["item number","nth","se"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of SE is ስዊድን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-383b3946","guard":[["hasAny",["by","item number","nth"]],["words<=",5],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BY is ቤላሩስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-3bc4475f","guard":[["hasAny",["item number","nth","sa"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of SA is ሳውድአረቢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-4252ef1e","guard":[["hasAny",["item number","my","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of MY is ማሌዢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-51d134d8","guard":[["hasAny",["item number","nth","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of VA is ቫቲካን ከተማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-5404efbc","guard":[["hasAny",["item number","je","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of JE is ጀርሲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-557e7037","guard":[["hasAny",["item number","nth","py"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of PY is ፓራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-5b1ff67e","guard":[["hasAny",["item number","lb","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of LB is ሊባኖስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-68a0e39c","guard":[["hasAny",["item number","nth","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of TZ is ታንዛኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-6e14dbdd","guard":[["hasAny",["item number","nth","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of SM is ሳን ማሪኖ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-6f1ca01a","guard":[["hasAny",["ch","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of CH is ስዊዘርላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-752859c8","guard":[["hasAny",["item number","nth","pa"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of PA is ፓናማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-796bbbf8","guard":[["hasAny",["bw","item number","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BW is ቦትስዋና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-7e1a0232","guard":[["hasAny",["item number","nth","ve"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of VE is ቬንዙዌላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-8e915329","guard":[["hasAny",["item number","kr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of KR is ደቡብ ኮሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-947cf89c","guard":[["hasAny",["ck","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of CK is ኩክ ደሴቶች."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-97ae8f1c","guard":[["hasAny",["item number","nf","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of NF is ኖርፎልክ ደሴት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-9962909e","guard":[["hasAny",["cd","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of CD is ኮንጎ-ኪንሻሳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-9ba2bb9f","guard":[["hasAny",["item number","nth","ug"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of UG is ዩጋንዳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-9ba2e127","guard":[["hasAny",["it","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of IT is ጣሊያን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-9c093686","guard":[["hasAny",["do","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of DO is ዶመኒካን ሪፑብሊክ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-9ed3bf6d","guard":[["hasAny",["item number","nth","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of WS is ሳሞአ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-a36dbeb3","guard":[["hasAny",["item number","nth","ro"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of RO is ሮሜኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-a839ad25","guard":[["hasAny",["item number","nth","re"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of RE is ሪዩኒየን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-ab0584d0","guard":[["hasAny",["bi","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BI is ብሩንዲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-ad6444a2","guard":[["hasAny",["al","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of AL is አልባኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-ad8048a3","guard":[["hasAny",["item number","nth","us"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of US is ዩናይትድ ስቴትስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-b560fef7","guard":[["hasAny",["cn","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of CN is ቻይና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-bea6d2e3","guard":[["hasAny",["item number","ms","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of MS is ሞንትሴራት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-c149d1d8","guard":[["hasAny",["cg","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of CG is ኮንጎ ብራዛቪል."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-c93aa3aa","guard":[["hasAny",["item number","nth","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of SR is ሱሪናም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-c9f3db53","guard":[["hasAny",["item number","nth","pf"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of PF is የፈረንሳይ ፖሊኔዢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-ce0f1201","guard":[["hasAny",["item number","lv","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of LV is ላትቪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-d04d3cf7","guard":[["hasAny",["hr","item number","nth"]],["has","what"],["has","is"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of HR is ክሮኤሽያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-d20044cc","guard":[["hasAny",["item number","nth","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of SK is ስሎቫኪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-ddeb28d6","guard":[["hasAny",["item number","ng","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of NG is ናይጄሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-df19f8e0","guard":[["hasAny",["item number","no","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of NO is ኖርዌይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-df27fa75","guard":[["hasAny",["ir","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of IR is ኢራን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e049f142","guard":[["hasAny",["ao","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of AO is አንጐላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e05ca77b","guard":[["hasAny",["item number","lr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of LR is ላይቤሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e1266d1b","guard":[["hasAny",["bh","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BH is ባህሬን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e7c22f89","guard":[["hasAny",["item number","ls","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of LS is ሌሶቶ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e9a18797","guard":[["hasAny",["item number","nth","ps"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of PS is የፍልስጤም ግዛት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-ee8320f8","guard":[["hasAny",["item number","nth","tv"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of TV is ቱቫሉ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-f118060d","guard":[["hasAny",["gu","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of GU is ጉዋም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-f19e1509","guard":[["hasAny",["item number","nth","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of YE is የመን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-f65a7278","guard":[["hasAny",["item number","ma","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of MA is ሞሮኮ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-f6b3ef5a","guard":[["hasAny",["item number","nth","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of UY is ኡራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-f89fdc2a","guard":[["hasAny",["item number","kz","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of KZ is ካዛኪስታን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-fd0dfc93","guard":[["hasAny",["item number","nr","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of NR is ናኡሩ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-fd6a20a5","guard":[["hasAny",["eh","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of EH is ምዕራባዊ ሳህራ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-05b01860","guard":[["has","tt"],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ትሪናዳድ እና ቶቤጎ."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-0a83a84d","guard":[["has","sc"],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሼልስ."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-0c356dd9","guard":[["has","sb"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሰሎሞን ደሴት."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-1e74300b","guard":[["has","gs"],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ጆርጂያ እና የደቡብ ሳንድዊች ደሴቶች."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-20e92b1b","guard":[["has","ec"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢኳዶር."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-2321e990","guard":[["has","sx"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲንት ማርተን."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-28214664","guard":[["has","vi"],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የአሜሪካ ቨርጂን ደሴቶች."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-3191390c","guard":[["has","sc"],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሼልስ."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-4ad4cbed","guard":[["hasAny",["camel case","camelcase","it","item number","lower camel case","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of IT is ጣሊያን."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-4eab688b","guard":[["hasAny",["by","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["words<=",5],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BY is ቤላሩስ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-60e86e85","guard":[["has","cl"],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቺሊ."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-692837fb","guard":[["has","cr"],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮስታሪካ."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-69d482d8","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","us"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of US is ዩናይትድ ስቴትስ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-720b6b38","guard":[["has","cx"],["has","for"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሪስማስ ደሴት."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-7eba5ded","guard":[["has","ec"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢኳዶር."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-852da3e7","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","us"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of US is ዩናይትድ ስቴትስ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-87921ac1","guard":[["has","es"],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስፔን."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-8ec4893f","guard":[["hasAny",["class name","do","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of DO is ዶመኒካን ሪፑብሊክ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-8f06c813","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","my","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of MY is ማሌዢያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-922f9eaf","guard":[["has","sb"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሰሎሞን ደሴት."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-9c400dca","guard":[["has","cr"],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮስታሪካ."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a1666a65","guard":[["has","sx"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲንት ማርተን."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a5dd7d23","guard":[["has","es"],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስፔን."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a7e5de83","guard":[["has","cl"],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቺሊ."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-b42ad732","guard":[["hasAny",["class name","item number","my","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of MY is ማሌዢያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-cac0f0ec","guard":[["has","gs"],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ጆርጂያ እና የደቡብ ሳንድዊች ደሴቶች."]},["sense.wordAt",{"lit":3}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-cc38bcf4","guard":[["has","cx"],["has","for"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሪስማስ ደሴት."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-d0c4796c","guard":[["hasAny",["by","camel case","camelcase","item number","lower camel case","nth"]],["words<=",5],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BY is ቤላሩስ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-d29719d2","guard":[["hasAny",["camel case","camelcase","do","item number","lower camel case","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of DO is ዶመኒካን ሪፑብሊክ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-d29c0475","guard":[["has","vi"],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የአሜሪካ ቨርጂን ደሴቶች."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-e86cb525","guard":[["has","tt"],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ትሪናዳድ እና ቶቤጎ."]},["sense.wordAt",{"lit":3}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-ff50526c","guard":[["hasAny",["class name","it","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of IT is ጣሊያን."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-0311aabd","guard":[["hasAny",["bh","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባህሬን."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0745b52e","guard":[["hasAny",["ai","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጉይላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-0796a784","guard":[["hasAny",["each word","item number","nth","split into words","us"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of US is ዩናይትድ ስቴትስ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-0a0e72f9","guard":[["hasAny",["gb","item number","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩናይትድ ኪንግደም."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-0a4195f7","guard":[["hasAny",["no","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርዌይ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0a5b7b87","guard":[["hasAny",["ni","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0e605c0f","guard":[["hasAny",["bh","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባህሬን."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0e97782a","guard":[["hasAny",["nr","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-10b571d9","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-110b4169","guard":[["hasAny",["item number","nth","sc"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሼልስ."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-126d52ba","guard":[["hasAny",["ao","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-13bb1e0e","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-14bb5c7e","guard":[["hasAny",["dk","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዴንማርክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-14d1f505","guard":[["hasAny",["kz","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-157e1739","guard":[["hasAny",["no","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርዌይ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-17fe7fb8","guard":[["hasAny",["eg","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ግብጽ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-187ab4af","guard":[["hasAny",["io","item number","nth"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የብሪታኒያ ህንድ ውቂያኖስ ግዛት."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-19b04b9b","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1af580a0","guard":[["hasAny",["item number","nth","om"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኦማን."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-1c0cbfbf","guard":[["hasAny",["item number","mg","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዳጋስካር."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-1dfeb755","guard":[["hasAny",["item number","mg","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዳጋስካር."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-1e9fd99b","guard":[["hasAny",["ps","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1f23d35f","guard":[["hasAny",["bw","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1f9cd73b","guard":[["hasAny",["ck","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኩክ ደሴቶች."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1fa70fce","guard":[["hasAny",["item number","normalise","normalize","nth","simplify the text","us"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of US is ዩናይትድ ስቴትስ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-21414adb","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-235b946f","guard":[["hasAny",["each word","it","item number","nth","split into words"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of IT is ጣሊያን."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-24a1fd8e","guard":[["hasAny",["ms","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-2b6d0b6d","guard":[["hasAny",["cf","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዕከላዊ አፍሪካ ሪፑብሊክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-2cfb8604","guard":[["hasAny",["kr","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-2def3262","guard":[["hasAny",["iq","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራቅ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-2df7ac5a","guard":[["hasAny",["cr","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮስታሪካ."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-3159b739","guard":[["hasAny",["co","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮሎምቢያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-3454b87c","guard":[["hasAny",["al","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-347c8397","guard":[["hasAny",["cn","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-35a85986","guard":[["hasAny",["gp","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋደሉፕ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-35f7933d","guard":[["hasAny",["io","item number","nth"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የብሪታኒያ ህንድ ውቂያኖስ ግዛት."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-364e7e59","guard":[["hasAny",["cl","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቺሊ."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-38d52abb","guard":[["hasAny",["ir","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3b096146","guard":[["hasAny",["pf","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ፖሊኔዢያ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3cdc6c31","guard":[["hasAny",["ht","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀይቲ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-3def2f96","guard":[["hasAny",["es","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስፔን."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-40c547ee","guard":[["hasAny",["item number","nth","tt"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ትሪናዳድ እና ቶቤጎ."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-425bd192","guard":[["hasAny",["ao","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-44c10bcf","guard":[["hasAny",["py","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4639c073","guard":[["hasAny",["item number","nth","pt"]],["has","what"],["has","the"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፖርቱጋል."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-47bbd907","guard":[["hasAny",["bj","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቤኒን."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-47c2d50d","guard":[["hasAny",["item number","nth","vi"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የአሜሪካ ቨርጂን ደሴቶች."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-47feaf51","guard":[["hasAny",["item number","mv","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልዲቭስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-4860d102","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-49a0951b","guard":[["hasAny",["ck","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኩክ ደሴቶች."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4a8537cc","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4aacc360","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4d617e78","guard":[["hasAny",["reverse order","reversed","se","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5011a500","guard":[["hasAny",["iq","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራቅ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-522b16bf","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5811bf13","guard":[["hasAny",["item number","nth","om"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኦማን."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-5e7dfb88","guard":[["hasAny",["ma","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5ec5ab6b","guard":[["hasAny",["gu","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5fb74287","guard":[["hasAny",["gb","item number","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩናይትድ ኪንግደም."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-6383e6dd","guard":[["hasAny",["item number","nc","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒው ካሌዶኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-64311c8d","guard":[["hasAny",["bi","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-6856eb4b","guard":[["hasAny",["do","each word","item number","nth","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of DO is ዶመኒካን ሪፑብሊክ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-6a755634","guard":[["hasAny",["item number","mo","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማካኡ ልዩ የአስተዳደር ክልል ቻይና."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-6d526520","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-6d62494a","guard":[["hasAny",["item number","nth","sx"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲንት ማርተን."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-6e2dc307","guard":[["hasAny",["gf","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ጉዊአና."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-7000f454","guard":[["hasAny",["eg","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ግብጽ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-70a5539e","guard":[["hasAny",["cf","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዕከላዊ አፍሪካ ሪፑብሊክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-71256341","guard":[["hasAny",["nf","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-7142026c","guard":[["hasAny",["ms","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-718f7e47","guard":[["hasAny",["gt","item number","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋቲማላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-72fc5282","guard":[["hasAny",["hr","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","is"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-73eefc8e","guard":[["hasAny",["fo","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፋሮ ደሴቶች."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-7545ccdf","guard":[["hasAny",["gf","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ጉዊአና."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-78239d69","guard":[["hasAny",["gs","item number","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ጆርጂያ እና የደቡብ ሳንድዊች ደሴቶች."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-7d59b317","guard":[["hasAny",["bb","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባርቤዶስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-7e504a83","guard":[["hasAny",["ec","item number","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢኳዶር."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-7fc87875","guard":[["hasAny",["ht","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀይቲ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-8004095b","guard":[["hasAny",["each word","item number","my","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of MY is ማሌዢያ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-816810b4","guard":[["hasAny",["item number","nth","sb"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሰሎሞን ደሴት."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-81dad3f6","guard":[["hasAny",["ba","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦስኒያ እና ሄርዞጎቪኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-82ac62f1","guard":[["hasAny",["cn","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-836e17ef","guard":[["hasAny",["nf","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-83fa97a7","guard":[["hasAny",["gt","item number","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋቲማላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-84195598","guard":[["hasAny",["kz","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-8467b1ee","guard":[["hasAny",["item number","mt","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልታ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-85a59629","guard":[["hasAny",["each word","item number","my","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of MY is ማሌዢያ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-8668333f","guard":[["hasAny",["reverse order","reversed","sa","shortest","shortest one","shortest word"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-8b47b803","guard":[["hasAny",["kn","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-8be3fe6e","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-8e1650b9","guard":[["hasAny",["hu","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀንጋሪ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-91bf76da","guard":[["hasAny",["hu","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀንጋሪ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-9290798e","guard":[["hasAny",["ma","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-92d48481","guard":[["hasAny",["it","item number","normalise","normalize","nth","simplify the text"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of IT is ጣሊያን."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-98d17f92","guard":[["hasAny",["each word","it","item number","nth","split into words"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of IT is ጣሊያን."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-98e50b16","guard":[["hasAny",["lb","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-9ba666d9","guard":[["hasAny",["py","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-9ce77a0b","guard":[["hasAny",["item number","mt","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልታ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a0051f41","guard":[["hasAny",["kr","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a1fcc941","guard":[["hasAny",["item number","nth","td"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻድ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a2fd595b","guard":[["hasAny",["do","item number","normalise","normalize","nth","simplify the text"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of DO is ዶመኒካን ሪፑብሊክ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-a30aabee","guard":[["hasAny",["by","item number","normalise","normalize","nth","simplify the text"]],["words<=",5],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BY is ቤላሩስ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-a324086f","guard":[["hasAny",["bw","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a3998d33","guard":[["hasAny",["bb","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባርቤዶስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a4368b7a","guard":[["hasAny",["item number","nth","pt"]],["has","what"],["has","the"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፖርቱጋል."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a4dad81a","guard":[["hasAny",["dk","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዴንማርክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a647c1f3","guard":[["hasAny",["do","each word","item number","nth","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of DO is ዶመኒካን ሪፑብሊክ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-a903320b","guard":[["hasAny",["kn","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-aa2798f0","guard":[["hasAny",["hr","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","is"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ab3d75da","guard":[["hasAny",["item number","my","normalise","normalize","nth","simplify the text"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of MY is ማሌዢያ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-ac4b73a1","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ac54d460","guard":[["hasAny",["cg","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ ብራዛቪል."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ac634e4b","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-acadcba1","guard":[["hasAny",["each word","item number","nth","split into words","us"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of US is ዩናይትድ ስቴትስ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-ad01c3be","guard":[["hasAny",["co","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮሎምቢያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-ad4ff72d","guard":[["hasAny",["ae","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የተባበሩት ዓረብ ኤምሬትስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-af07d89a","guard":[["hasAny",["by","each word","item number","nth","split into words"]],["words<=",5],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BY is ቤላሩስ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-b1950359","guard":[["hasAny",["fo","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፋሮ ደሴቶች."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-b490f04a","guard":[["hasAny",["bj","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቤኒን."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-b824b0cf","guard":[["hasAny",["gp","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋደሉፕ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-ba0709fc","guard":[["hasAny",["je","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ba346051","guard":[["hasAny",["ir","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-bcb9d74b","guard":[["hasAny",["item number","mv","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልዲቭስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-bd3cd6fb","guard":[["hasAny",["ni","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-c02d9fa1","guard":[["hasAny",["gn","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጊኒ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-c0d981cf","guard":[["hasAny",["pa","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓናማ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-c4ca7d49","guard":[["hasAny",["pf","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ፖሊኔዢያ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-c670c0c6","guard":[["hasAny",["pa","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓናማ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-c9f5301c","guard":[["hasAny",["reverse order","reversed","se","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ca1b6067","guard":[["hasAny",["cg","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ ብራዛቪል."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-cb09d246","guard":[["hasAny",["et","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢትዮጵያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-cd2cca58","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ce6b3bc9","guard":[["hasAny",["item number","nth","td"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻድ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-cebdb62b","guard":[["hasAny",["gn","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጊኒ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-cf14af49","guard":[["hasAny",["lr","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d08f50e3","guard":[["hasAny",["gu","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d252baa7","guard":[["hasAny",["item number","nc","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒው ካሌዶኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-d8b469bb","guard":[["hasAny",["reverse order","reversed","shortest","shortest one","shortest word","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-daef32da","guard":[["hasAny",["reverse order","reversed","sa","shortest","shortest one","shortest word"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-de51d980","guard":[["hasAny",["ae","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የተባበሩት ዓረብ ኤምሬትስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-e2efdf2a","guard":[["hasAny",["je","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-e5c9f0f0","guard":[["hasAny",["lr","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-e5e6cdea","guard":[["hasAny",["lb","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ea5b6696","guard":[["hasAny",["by","each word","item number","nth","split into words"]],["words<=",5],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of BY is ቤላሩስ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-ea9a8b41","guard":[["hasAny",["ba","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦስኒያ እና ሄርዞጎቪኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-ef3b7d59","guard":[["hasAny",["item number","mo","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማካኡ ልዩ የአስተዳደር ክልል ቻይና."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-f1984a94","guard":[["hasAny",["et","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢትዮጵያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-f3e4dcd6","guard":[["hasAny",["ps","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-f4dc5e24","guard":[["hasAny",["bi","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-f84320e1","guard":[["hasAny",["al","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["render.list",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-fa1446a7","guard":[["hasAny",["nr","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["render.and",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-fa69e804","guard":[["hasAny",["ai","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጉይላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-fad7d093","guard":[["hasAny",["cx","item number","nth"]],["has","for"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሪስማስ ደሴት."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-00d2cbe1","guard":[["hasAny",["item number","nth","ps","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-02a152d3","guard":[["hasAny",["item number","kr","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-03505c09","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sc"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሼልስ."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-04abbf17","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","sy"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-04ad9fdf","guard":[["hasAny",["cd","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ-ኪንሻሳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-06541a72","guard":[["hasAny",["item number","nth","pa","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓናማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-084df304","guard":[["hasAny",["item number","nth","pa","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓናማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0ac15cd3","guard":[["hasAny",["item number","nth","reverse order","reversed","se","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0b5a5f74","guard":[["hasAny",["item number","ms","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0b5dd39a","guard":[["hasAny",["item number","ma","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0beef26a","guard":[["hasAny",["co","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮሎምቢያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-103e60d2","guard":[["hasAny",["item number","kz","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-178cbb17","guard":[["hasAny",["item number","nr","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1f81c59b","guard":[["hasAny",["item number","nth","py","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-23b594ca","guard":[["hasAny",["bh","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባህሬን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-2493a437","guard":[["hasAny",["item number","nc","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒው ካሌዶኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-2745c452","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-27e2c8c0","guard":[["hasAny",["class name","es","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስፔን."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-2c81eada","guard":[["hasAny",["camel case","camelcase","es","item number","lower camel case","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስፔን."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-2ea3cf4a","guard":[["hasAny",["item number","nth","ps","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-2f9b8520","guard":[["hasAny",["dj","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጂቡቲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-30e3e2f6","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-346309b6","guard":[["hasAny",["gu","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3500d86f","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-373af2cc","guard":[["hasAny",["bw","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-39b59851","guard":[["hasAny",["ba","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦስኒያ እና ሄርዞጎቪኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-3a871649","guard":[["hasAny",["item number","je","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3aa516e1","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3b15c8d2","guard":[["hasAny",["camel case","camelcase","cl","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቺሊ."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-3c103cb0","guard":[["hasAny",["item number","nf","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3d0f3adb","guard":[["hasAny",["item number","ng","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናይጄሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3d8c4190","guard":[["hasAny",["eh","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ምዕራባዊ ሳህራ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3efd9d80","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኡራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-402e9c94","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-41b84b24","guard":[["hasAny",["item number","kn","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-427806f8","guard":[["hasAny",["gb","item number","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩናይትድ ኪንግደም."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-42a47889","guard":[["hasAny",["item number","mt","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልታ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-44a2357b","guard":[["hasAny",["item number","no","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርዌይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-46e2d0cf","guard":[["hasAny",["hu","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀንጋሪ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4a1e6113","guard":[["hasAny",["item number","nth","om"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኦማን."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-4b3a9e0d","guard":[["hasAny",["io","item number","nth"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የብሪታኒያ ህንድ ውቂያኖስ ግዛት."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-4c11389a","guard":[["hasAny",["bi","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4d35c8df","guard":[["hasAny",["item number","kz","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4dd2da2f","guard":[["hasAny",["ir","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-51ade656","guard":[["hasAny",["item number","kr","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5249dcc4","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-55386ab3","guard":[["hasAny",["item number","nth","reverse order","reversed","sa","shortest","shortest one","shortest word"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-57b05bef","guard":[["hasAny",["camel case","camelcase","ec","item number","lower camel case","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢኳዶር."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-5c746057","guard":[["hasAny",["gt","item number","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋቲማላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-5d2cd245","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sb","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሰሎሞን ደሴት."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-63536668","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","vi"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የአሜሪካ ቨርጂን ደሴቶች."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-6c121a73","guard":[["hasAny",["item number","nth","py","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-6c956f7d","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","tv"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቱቫሉ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-6d5a8cac","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-6df9d09e","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sb"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሰሎሞን ደሴት."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-70b3ee83","guard":[["hasAny",["ht","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀይቲ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-72658014","guard":[["hasAny",["al","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-749254b1","guard":[["hasAny",["gu","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-74ef4e33","guard":[["hasAny",["item number","nth","pf","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ፖሊኔዢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-755f1af0","guard":[["hasAny",["cn","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-787ec664","guard":[["hasAny",["item number","ls","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሌሶቶ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-78c72e1a","guard":[["hasAny",["al","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-7986d9b2","guard":[["hasAny",["item number","lb","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-798810ea","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-7bc3aed1","guard":[["hasAny",["hr","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","is"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-7bcea22c","guard":[["hasAny",["item number","nth","td"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻድ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-7e0ad302","guard":[["hasAny",["fo","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፋሮ ደሴቶች."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-8869178d","guard":[["hasAny",["item number","nth","reverse order","reversed","sa","shortest","shortest one","shortest word"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-8884d597","guard":[["hasAny",["ae","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የተባበሩት ዓረብ ኤምሬትስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-8dac233a","guard":[["hasAny",["item number","ma","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-91247329","guard":[["hasAny",["ck","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኩክ ደሴቶች."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-91283eab","guard":[["hasAny",["gf","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ጉዊአና."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-97392b56","guard":[["hasAny",["item number","je","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-984633c1","guard":[["hasAny",["item number","ni","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-98e2bb1d","guard":[["hasAny",["cn","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-99389c24","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","vi"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የአሜሪካ ቨርጂን ደሴቶች."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-9cb552f9","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sx","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲንት ማርተን."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-9d15127b","guard":[["hasAny",["ao","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-9d54cf29","guard":[["hasAny",["item number","no","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርዌይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-9fff9425","guard":[["hasAny",["ao","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a04b1775","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","tt"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ትሪናዳድ እና ቶቤጎ."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-a057cd12","guard":[["hasAny",["bw","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a05fae30","guard":[["hasAny",["camel case","camelcase","cr","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮስታሪካ."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-a5f00a19","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","tt","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ትሪናዳድ እና ቶቤጎ."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-a810f575","guard":[["hasAny",["cg","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ ብራዛቪል."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a87d8a6d","guard":[["hasAny",["item number","nth","re","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሪዩኒየን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a8f11dfc","guard":[["hasAny",["item number","nth","reverse order","reversed","se","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a98e174b","guard":[["hasAny",["bi","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-aca05aca","guard":[["hasAny",["item number","nth","pf","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ፖሊኔዢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-addf5fa5","guard":[["hasAny",["item number","ms","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ae41e640","guard":[["hasAny",["dk","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዴንማርክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-b0162708","guard":[["hasAny",["item number","nf","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-b0315dad","guard":[["hasAny",["hu","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀንጋሪ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-b2e2a6ed","guard":[["hasAny",["item number","nth","reverse order","reversed","ro","shortest","shortest one","shortest word"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሮሜኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-b4566dd5","guard":[["hasAny",["item number","nr","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-b7af3892","guard":[["hasAny",["et","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢትዮጵያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-babd21a2","guard":[["hasAny",["iq","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራቅ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-c54baded","guard":[["hasAny",["class name","cr","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮስታሪካ."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-c6148995","guard":[["hasAny",["camel case","camelcase","gs","item number","lower camel case","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ጆርጂያ እና የደቡብ ሳንድዊች ደሴቶች."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-c73c3a81","guard":[["hasAny",["class name","cx","item number","nth","pascal case","pascalcase","upper camel case"]],["has","for"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሪስማስ ደሴት."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-c8b3ecd3","guard":[["hasAny",["a to z","alphabetical","alphabetize","aq","item number","nth","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንታርክቲካ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-c9b567f2","guard":[["hasAny",["gn","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጊኒ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-cf6068d7","guard":[["hasAny",["item number","ni","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d1b19dd2","guard":[["hasAny",["cl","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቺሊ."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-d21ecbc3","guard":[["hasAny",["gp","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋደሉፕ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-d2c82adc","guard":[["hasAny",["item number","lr","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d33f9952","guard":[["hasAny",["hr","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","is"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d36a6627","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d54fd319","guard":[["hasAny",["eg","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ግብጽ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-d69d6daf","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","ug"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩጋንዳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d7555472","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sc","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሼልስ."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-d77ff1fd","guard":[["hasAny",["item number","lb","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d78b71c3","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","ve"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቬንዙዌላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d7ebeab2","guard":[["hasAny",["cg","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ ብራዛቪል."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d7f10209","guard":[["hasAny",["item number","lr","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d903d364","guard":[["hasAny",["camel case","camelcase","cx","item number","lower camel case","nth"]],["has","for"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሪስማስ ደሴት."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-dc43767d","guard":[["hasAny",["ch","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊዘርላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-dfebea02","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-e0313144","guard":[["hasAny",["item number","mv","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልዲቭስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e16b629b","guard":[["hasAny",["ck","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኩክ ደሴቶች."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-e23e656d","guard":[["hasAny",["ai","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጉይላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e2452983","guard":[["hasAny",["cf","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዕከላዊ አፍሪካ ሪፑብሊክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e3dffd84","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-e50fb688","guard":[["hasAny",["item number","mo","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማካኡ ልዩ የአስተዳደር ክልል ቻይና."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e7327cb3","guard":[["hasAny",["item number","lv","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላትቪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-e9afd1b4","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sx"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲንት ማርተን."]},["sense.wordAt",{"lit":3}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-eab79ca8","guard":[["hasAny",["item number","kn","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-eac04458","guard":[["hasAny",["ir","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ebdec20a","guard":[["hasAny",["bb","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባርቤዶስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-ec1f52fa","guard":[["hasAny",["bh","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባህሬን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ec771d14","guard":[["hasAny",["aq","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንታርክቲካ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ee8fe416","guard":[["hasAny",["class name","ec","item number","nth","pascal case","pascalcase","upper camel case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢኳዶር."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-ef4abf81","guard":[["hasAny",["item number","mg","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዳጋስካር."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-f010d3c8","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-f27a3c20","guard":[["hasAny",["class name","gs","item number","nth","pascal case","pascalcase","upper camel case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ጆርጂያ እና የደቡብ ሳንድዊች ደሴቶች."]},["sense.wordAt",{"lit":3}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-f2a4335a","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-f654ea4a","guard":[["hasAny",["bj","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቤኒን."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-f6d54167","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-fa99979e","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ffc28665","guard":[["hasAny",["item number","nth","pt"]],["has","what"],["has","the"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፖርቱጋል."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-015a84e2","guard":[["hasAny",["item number","nth","ro"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሮሜኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-01eda3f2","guard":[["hasAny",["camel case","camelcase","eh","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ምዕራባዊ ሳህራ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0315d318","guard":[["hasAny",["item number","nth","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-037079c5","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-04ab162d","guard":[["hasAny",["item number","nth","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-04b733e3","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pa","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓናማ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-05952619","guard":[["hasAny",["item number","ls","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሌሶቶ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-05e5ae3f","guard":[["hasAny",["camel case","camelcase","item number","kz","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-066466a7","guard":[["hasAny",["gu","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-06913dd0","guard":[["hasAny",["hu","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀንጋሪ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-06b04205","guard":[["hasAny",["item number","nth","ps"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-07297360","guard":[["hasAny",["item number","nth","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-07572dc4","guard":[["hasAny",["item number","nth","pf"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ፖሊኔዢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-07c3519c","guard":[["hasAny",["al","camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-07c68d7a","guard":[["hasAny",["cg","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ ብራዛቪል."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-08d4cb79","guard":[["hasAny",["item number","kn","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-0945ac81","guard":[["hasAny",["bi","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-0a295606","guard":[["hasAny",["item number","lb","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-0a41b368","guard":[["hasAny",["item number","kr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-0aa5b07c","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","ls","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሌሶቶ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0c60516c","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0c9cd53d","guard":[["hasAny",["each word","es","item number","nth","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስፔን."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-0cad236c","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","sk","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0e9a1c19","guard":[["hasAny",["cx","each word","item number","nth","split into words"]],["has","for"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሪስማስ ደሴት."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-0ec40b9c","guard":[["hasAny",["camel case","camelcase","cg","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ ብራዛቪል."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0ee9a8be","guard":[["hasAny",["camel case","camelcase","co","item number","lower camel case","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮሎምቢያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-0ffabe27","guard":[["hasAny",["hr","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-1015f44d","guard":[["hasAny",["camel case","camelcase","gf","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ጉዊአና."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-10657bb6","guard":[["hasAny",["item number","ls","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሌሶቶ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-119f3395","guard":[["hasAny",["item number","je","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-11c055fb","guard":[["hasAny",["item number","kz","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-11ccd868","guard":[["hasAny",["class name","dk","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዴንማርክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-12022b60","guard":[["hasAny",["class name","item number","ma","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1235c606","guard":[["hasAny",["camel case","camelcase","ck","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኩክ ደሴቶች."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-126a89c3","guard":[["hasAny",["class name","co","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮሎምቢያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-13027778","guard":[["hasAny",["item number","nth","sy"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-1376839d","guard":[["hasAny",["ch","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊዘርላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-14f73eed","guard":[["hasAny",["cd","class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ-ኪንሻሳ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-16acd75d","guard":[["hasAny",["al","class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-16c3c604","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","se","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-17595d7a","guard":[["hasAny",["hu","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀንጋሪ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-18116bcb","guard":[["hasAny",["item number","nth","py"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-19abc434","guard":[["hasAny",["item number","nth","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-19b83e2a","guard":[["hasAny",["cl","item number","normalise","normalize","nth","simplify the text"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቺሊ."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-1a3f12a1","guard":[["hasAny",["item number","nf","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-1a4d6d4d","guard":[["hasAny",["class name","gu","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1b3cf470","guard":[["hasAny",["class name","item number","je","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1ba4568a","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","td"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻድ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-1c4a8d2d","guard":[["hasAny",["ck","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኩክ ደሴቶች."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-1cee996a","guard":[["hasAny",["al","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-1d20f6e0","guard":[["hasAny",["item number","nth","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-1f248094","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1ffdd3ee","guard":[["hasAny",["ck","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኩክ ደሴቶች."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-20c38099","guard":[["hasAny",["class name","eg","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ግብጽ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-22c7ded8","guard":[["hasAny",["cl","each word","item number","nth","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቺሊ."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-22f7e48a","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mg","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዳጋስካር."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-23d94eaf","guard":[["hasAny",["class name","hr","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","what"],["has","is"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-23e0268b","guard":[["hasAny",["camel case","camelcase","gn","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጊኒ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-240722fb","guard":[["hasAny",["item number","nth","ro"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሮሜኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-2417bea5","guard":[["hasAny",["camel case","camelcase","hr","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","is"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-241e2cf4","guard":[["hasAny",["item number","nth","ug"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩጋንዳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-24795c74","guard":[["hasAny",["cr","item number","normalise","normalize","nth","simplify the text"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮስታሪካ."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-256dc121","guard":[["hasAny",["class name","item number","mo","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማካኡ ልዩ የአስተዳደር ክልል ቻይና."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-257b46a5","guard":[["hasAny",["item number","nth","ps"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-261c0c2a","guard":[["hasAny",["item number","nth","sy"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-26416983","guard":[["hasAny",["camel case","camelcase","dk","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዴንማርክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-2667120d","guard":[["hasAny",["item number","kz","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-2691ee06","guard":[["hasAny",["item number","lv","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላትቪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-27dd64af","guard":[["hasAny",["item number","nth","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-27fea7b4","guard":[["hasAny",["each word","item number","nth","split into words","sx"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲንት ማርተን."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-284a112d","guard":[["hasAny",["eh","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ምዕራባዊ ሳህራ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-293ebb62","guard":[["hasAny",["cd","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ-ኪንሻሳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-2a6b3306","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","ro","shortest","shortest one","shortest word","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሮሜኒያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-2ac4abf5","guard":[["hasAny",["cl","each word","item number","nth","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቺሊ."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-2b0e04fa","guard":[["hasAny",["item number","nth","ve"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቬንዙዌላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-2b2f6c5b","guard":[["hasAny",["cn","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-2ba13f56","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","sm","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-2bb0c42a","guard":[["hasAny",["bj","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቤኒን."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-2bd52952","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","ma","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-2f053dd5","guard":[["hasAny",["ao","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-30d8bac1","guard":[["hasAny",["class name","iq","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራቅ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-319da2b2","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-327278ad","guard":[["hasAny",["ch","class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊዘርላንድ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-332e7a84","guard":[["hasAny",["item number","nf","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-35451bd4","guard":[["hasAny",["ao","class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-35c795b2","guard":[["hasAny",["item number","nth","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኡራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-364caa5d","guard":[["hasAny",["each word","item number","nth","split into words","tt"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ትሪናዳድ እና ቶቤጎ."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-367f11ab","guard":[["hasAny",["item number","nth","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-375ca3b3","guard":[["hasAny",["bi","camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-38b235d3","guard":[["hasAny",["item number","nth","sa"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-38f48242","guard":[["hasAny",["gu","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-3a080bee","guard":[["hasAny",["ir","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-3be304dd","guard":[["hasAny",["class name","item number","nf","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3c37b3ed","guard":[["hasAny",["class name","item number","mg","nth","pascal case","pascalcase","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዳጋስካር."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-3c6f43e6","guard":[["hasAny",["bw","class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3cb549cd","guard":[["hasAny",["item number","nf","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-3dba2312","guard":[["hasAny",["ck","class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኩክ ደሴቶች."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3f25177a","guard":[["hasAny",["each word","item number","nth","split into words","sx"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲንት ማርተን."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-401d6968","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","ps","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-402b3f5f","guard":[["hasAny",["item number","nth","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-40d1be88","guard":[["hasAny",["al","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-40e3a45a","guard":[["hasAny",["class name","item number","lr","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4171100e","guard":[["hasAny",["class name","item number","ls","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሌሶቶ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-417ce036","guard":[["hasAny",["item number","nth","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-420a57b0","guard":[["hasAny",["item number","nth","tv"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቱቫሉ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-43d513d5","guard":[["hasAny",["ch","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊዘርላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-447502b9","guard":[["hasAny",["item number","nth","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-454fec5e","guard":[["hasAny",["ec","item number","normalise","normalize","nth","simplify the text"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢኳዶር."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-45cacb9b","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case","ve"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቬንዙዌላ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-466260ae","guard":[["hasAny",["item number","nth","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-481f2ccc","guard":[["hasAny",["cx","item number","normalise","normalize","nth","simplify the text"]],["has","for"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሪስማስ ደሴት."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-48259ab4","guard":[["hasAny",["bi","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-48d62ad7","guard":[["hasAny",["item number","nth","se"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-4973fecf","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","sa","shortest","shortest one","shortest word"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4a213592","guard":[["hasAny",["ao","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-4b5a8d26","guard":[["hasAny",["item number","ni","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-4b819e43","guard":[["hasAny",["bh","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባህሬን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-4ba4eb60","guard":[["hasAny",["camel case","camelcase","ch","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊዘርላንድ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4d2fb442","guard":[["hasAny",["item number","nth","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-4e39d9c5","guard":[["hasAny",["item number","nth","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-4f80e5b1","guard":[["hasAny",["cn","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-506b7a80","guard":[["hasAny",["class name","gn","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጊኒ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-50aa550e","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","ro","shortest","shortest one","shortest word"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሮሜኒያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5199680a","guard":[["hasAny",["cr","each word","item number","nth","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮስታሪካ."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-51ad81e2","guard":[["hasAny",["class name","gb","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩናይትድ ኪንግደም."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-51df9ce2","guard":[["hasAny",["item number","lv","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላትቪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-52ac4f13","guard":[["hasAny",["bh","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባህሬን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-52ade72c","guard":[["hasAny",["class name","item number","ng","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናይጄሪያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-567d625d","guard":[["hasAny",["camel case","camelcase","cn","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-56cfae82","guard":[["hasAny",["item number","nth","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-57699bbf","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","lr","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-578ba404","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","re","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሪዩኒየን."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-591a2b63","guard":[["hasAny",["bj","camel case","camelcase","item number","lower camel case","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቤኒን."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-59d00962","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","td","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻድ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-5b2d699b","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኡራጓይ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5b4e8557","guard":[["hasAny",["item number","kr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-5be6ae0d","guard":[["hasAny",["cd","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ-ኪንሻሳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-5c4a9301","guard":[["hasAny",["bb","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባርቤዶስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-5ca98b3e","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","se","shortest","shortest one","shortest word","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5cadd4ac","guard":[["hasAny",["cg","class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ ብራዛቪል."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5da31d9e","guard":[["hasAny",["item number","lr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-5e3eebdb","guard":[["hasAny",["ch","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊዘርላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-5eb0985b","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5eb49358","guard":[["hasAny",["item number","nth","pf"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ፖሊኔዢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-5ed3bc03","guard":[["hasAny",["hu","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀንጋሪ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-5ef522c2","guard":[["hasAny",["class name","item number","kn","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-5f3955f8","guard":[["hasAny",["item number","ms","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-5f901755","guard":[["hasAny",["camel case","camelcase","et","item number","lower camel case","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢትዮጵያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-5faf3c6e","guard":[["hasAny",["item number","nth","pf"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ፖሊኔዢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-60aba76f","guard":[["hasAny",["bi","class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-63634d4a","guard":[["hasAny",["class name","item number","kr","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-63caadb0","guard":[["hasAny",["item number","nth","ug"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩጋንዳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-64e521ca","guard":[["hasAny",["camel case","camelcase","iq","item number","lower camel case","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራቅ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-6543cdcd","guard":[["hasAny",["item number","ma","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-65c4b316","guard":[["hasAny",["item number","nth","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-6614019f","guard":[["hasAny",["camel case","camelcase","io","item number","lower camel case","nth"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የብሪታኒያ ህንድ ውቂያኖስ ግዛት."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-67178bd7","guard":[["hasAny",["each word","gs","item number","nth","split into words"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ጆርጂያ እና የደቡብ ሳንድዊች ደሴቶች."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-67183328","guard":[["hasAny",["class name","gf","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ጉዊአና."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-672bb9d3","guard":[["hasAny",["item number","kr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-675d4467","guard":[["hasAny",["camel case","camelcase","ir","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-676448a8","guard":[["hasAny",["ai","camel case","camelcase","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጉይላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-6780dfac","guard":[["hasAny",["camel case","camelcase","item number","lb","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-68168db8","guard":[["hasAny",["camel case","camelcase","item number","je","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-687ca037","guard":[["hasAny",["cx","each word","item number","nth","split into words"]],["has","for"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሪስማስ ደሴት."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-68d7efe4","guard":[["hasAny",["item number","nth","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-693ff0c4","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","py","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-69411bcc","guard":[["hasAny",["gu","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-69a97a35","guard":[["hasAny",["item number","ng","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናይጄሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-6a06aa76","guard":[["hasAny",["camel case","camelcase","item number","kr","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-6a8397d3","guard":[["hasAny",["ck","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኩክ ደሴቶች."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-6a8cd6cf","guard":[["hasAny",["item number","nth","tv"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቱቫሉ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-6ad2f6b3","guard":[["hasAny",["item number","lb","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-6b0ff325","guard":[["hasAny",["cf","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዕከላዊ አፍሪካ ሪፑብሊክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-6c3a2858","guard":[["hasAny",["class name","item number","mv","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልዲቭስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-6d1fb548","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","tv","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቱቫሉ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-6d47b381","guard":[["hasAny",["item number","nth","pa"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓናማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-6e8ff127","guard":[["hasAny",["item number","kz","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-6ed38697","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-70eb34cd","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","py","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-71182050","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-716edaab","guard":[["hasAny",["item number","nth","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-71edd1cb","guard":[["hasAny",["item number","nth","sy"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-73bf6a4a","guard":[["hasAny",["item number","ms","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-74ad4e27","guard":[["hasAny",["item number","nth","ve"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቬንዙዌላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-74f91162","guard":[["hasAny",["item number","nr","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-761a7bbe","guard":[["hasAny",["each word","item number","nth","sc","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሼልስ."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-7682fd7a","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","om"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኦማን."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-76c56d50","guard":[["hasAny",["item number","nth","py"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-7768d27b","guard":[["hasAny",["gs","item number","normalise","normalize","nth","simplify the text"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ጆርጂያ እና የደቡብ ሳንድዊች ደሴቶች."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-78d7b6b1","guard":[["hasAny",["ir","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-78f0f379","guard":[["hasAny",["bi","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-793f3c01","guard":[["hasAny",["item number","nf","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-7a02d39b","guard":[["hasAny",["class name","io","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የብሪታኒያ ህንድ ውቂያኖስ ግዛት."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-7c1560df","guard":[["hasAny",["class name","gp","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋደሉፕ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-7d8ec9c0","guard":[["hasAny",["camel case","camelcase","gb","item number","lower camel case","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩናይትድ ኪንግደም."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-7dd391bd","guard":[["hasAny",["item number","kn","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-7e63f6aa","guard":[["hasAny",["item number","ls","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሌሶቶ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-7f614803","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","ps","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-7fb5d50f","guard":[["hasAny",["camel case","camelcase","hu","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀንጋሪ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-811ce172","guard":[["hasAny",["al","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-81d8cf8c","guard":[["hasAny",["ai","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጉይላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-81fe3452","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","no","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርዌይ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-823bd279","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","tv"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቱቫሉ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-82a879e9","guard":[["hasAny",["eh","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ምዕራባዊ ሳህራ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-8423f06c","guard":[["hasAny",["item number","nth","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-84de5044","guard":[["hasAny",["bw","item number","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-862c5ab2","guard":[["hasAny",["class name","item number","nr","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-87c4bb4d","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-88499961","guard":[["hasAny",["item number","normalise","normalize","nth","simplify the text","sx"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲንት ማርተን."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-8a19bf92","guard":[["hasAny",["item number","lb","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-8a975e83","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-8b33319b","guard":[["hasAny",["item number","nth","re"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሪዩኒየን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-8b46ec91","guard":[["hasAny",["item number","nth","ro"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሮሜኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-8c86ac7d","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-8cc1a664","guard":[["hasAny",["item number","nth","se"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-8cc361ad","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","ug","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩጋንዳ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-8cdc1462","guard":[["hasAny",["hu","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀንጋሪ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-8d20372d","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","ve"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቬንዙዌላ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-8dd66313","guard":[["hasAny",["item number","normalise","normalize","nth","simplify the text","tt"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ትሪናዳድ እና ቶቤጎ."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-8ebb534f","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኡራጓይ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-8f8434d3","guard":[["hasAny",["camel case","camelcase","fo","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፋሮ ደሴቶች."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-8fd4f9ac","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mt","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልታ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-90b7b2db","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","sa","shortest","shortest one","shortest word","upper camel case"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-9182aefa","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","ms","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-93d07abc","guard":[["hasAny",["item number","nth","py"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-9438c673","guard":[["hasAny",["item number","nth","pa"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓናማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-9446fef5","guard":[["hasAny",["item number","nth","sa"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-959d0989","guard":[["hasAny",["item number","nth","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-9638313e","guard":[["hasAny",["dj","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጂቡቲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-96f3545b","guard":[["hasAny",["item number","nth","se"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-976f8936","guard":[["hasAny",["class name","cn","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-981808cb","guard":[["hasAny",["item number","nth","ug"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩጋንዳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-98478048","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","pt","upper camel case"]],["has","what"],["has","the"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፖርቱጋል."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-986be04a","guard":[["hasAny",["each word","item number","nth","sc","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሼልስ."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-99072c88","guard":[["hasAny",["item number","ng","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናይጄሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-9948a4f1","guard":[["hasAny",["item number","nth","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-99adf9dd","guard":[["hasAny",["class name","ht","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀይቲ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-9a835bc6","guard":[["hasAny",["cg","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ ብራዛቪል."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-9b2d0a3e","guard":[["hasAny",["item number","je","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-9c87a6ff","guard":[["hasAny",["each word","item number","nth","sb","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሰሎሞን ደሴት."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-9c9fbc9e","guard":[["hasAny",["cn","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-9cf94d80","guard":[["hasAny",["camel case","camelcase","item number","kn","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-9e318bfb","guard":[["hasAny",["item number","no","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርዌይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-9eaa1d1e","guard":[["hasAny",["item number","je","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-9f0a12f7","guard":[["hasAny",["item number","nth","se"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-9fd81da2","guard":[["hasAny",["camel case","camelcase","gu","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a02c75b1","guard":[["hasAny",["item number","nth","sa"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a0f2cde3","guard":[["hasAny",["item number","nth","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a1b1b33c","guard":[["hasAny",["bh","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባህሬን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-a222a45a","guard":[["hasAny",["item number","nth","pf"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ፖሊኔዢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-a3547d05","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nr","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a3a57edb","guard":[["hasAny",["dj","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጂቡቲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a43771d5","guard":[["hasAny",["item number","normalise","normalize","nth","simplify the text","vi"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የአሜሪካ ቨርጂን ደሴቶች."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-a5938681","guard":[["hasAny",["each word","item number","nth","split into words","vi"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የአሜሪካ ቨርጂን ደሴቶች."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-a6026f4c","guard":[["hasAny",["item number","nth","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-a6514464","guard":[["hasAny",["camel case","camelcase","ht","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀይቲ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-a69f6fa0","guard":[["hasAny",["item number","nth","re"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሪዩኒየን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a6c7b1e8","guard":[["hasAny",["item number","nth","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a78647d9","guard":[["hasAny",["camel case","camelcase","eg","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ግብጽ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-a7e0d8e0","guard":[["hasAny",["class name","item number","nth","pa","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓናማ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a833df90","guard":[["hasAny",["class name","item number","no","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርዌይ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a851e34c","guard":[["hasAny",["cr","each word","item number","nth","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮስታሪካ."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-a8653f80","guard":[["hasAny",["item number","nth","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-a87cd478","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pt"]],["has","what"],["has","the"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፖርቱጋል."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-a89f4564","guard":[["hasAny",["ir","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-a92ab949","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nf","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a93389ed","guard":[["hasAny",["item number","nth","py"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-a95237b0","guard":[["hasAny",["bh","camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባህሬን."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-a9bb28a2","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","ug"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩጋንዳ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-aaca36c2","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","sr","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-aba5b961","guard":[["hasAny",["item number","nth","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-ac541c38","guard":[["hasAny",["item number","nth","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኡራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-acded9f6","guard":[["hasAny",["item number","nth","pa"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓናማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-ae2cb994","guard":[["hasAny",["ba","camel case","camelcase","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦስኒያ እና ሄርዞጎቪኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-af0d8b48","guard":[["hasAny",["class name","ir","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-af19a857","guard":[["hasAny",["aq","class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንታርክቲካ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-af8b02b0","guard":[["hasAny",["item number","lr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-aff794bd","guard":[["hasAny",["item number","nth","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኡራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-b15747c5","guard":[["hasAny",["eh","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ምዕራባዊ ሳህራ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-b2349bbb","guard":[["hasAny",["item number","nth","ps"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-b2545e19","guard":[["hasAny",["ao","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-b28e097e","guard":[["hasAny",["hr","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-b3641318","guard":[["hasAny",["item number","nth","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-b474985b","guard":[["hasAny",["aq","camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንታርክቲካ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-b5d8bd13","guard":[["hasAny",["ir","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-b5e8388b","guard":[["hasAny",["item number","kz","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-b66337e6","guard":[["hasAny",["item number","nth","re"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሪዩኒየን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-b7bb6c83","guard":[["hasAny",["hr","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-ba632405","guard":[["hasAny",["class name","item number","ms","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-bade4b17","guard":[["hasAny",["item number","nth","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-bc2258b3","guard":[["hasAny",["class name","item number","nth","om","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኦማን."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-bc83137c","guard":[["hasAny",["item number","ls","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሌሶቶ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-bdb889ae","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nc","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒው ካሌዶኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-be8b044a","guard":[["hasAny",["item number","nth","ug"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩጋንዳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-bfa1855c","guard":[["hasAny",["item number","nth","ro"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሮሜኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-c04999a4","guard":[["hasAny",["ck","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኩክ ደሴቶች."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-c07e5098","guard":[["hasAny",["camel case","camelcase","dj","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጂቡቲ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-c13dc3ed","guard":[["hasAny",["item number","ma","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-c14a50f1","guard":[["hasAny",["aq","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንታርክቲካ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-c170a545","guard":[["hasAny",["each word","gs","item number","nth","split into words"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ጆርጂያ እና የደቡብ ሳንድዊች ደሴቶች."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-c1af4304","guard":[["hasAny",["cn","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-c279bbf8","guard":[["hasAny",["item number","nth","sa"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-c2a6e429","guard":[["hasAny",["aq","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንታርክቲካ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-c2bdf85c","guard":[["hasAny",["camel case","camelcase","gp","item number","lower camel case","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋደሉፕ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-c4271ae8","guard":[["hasAny",["bw","camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-c5d70434","guard":[["hasAny",["item number","ma","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-c5fa64d1","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","sy","upper camel case"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሪያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-c666a140","guard":[["hasAny",["item number","nth","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-c8089e44","guard":[["hasAny",["bh","class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባህሬን."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-c970d9e9","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","ng","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናይጄሪያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-cc373be2","guard":[["hasAny",["item number","lb","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-cd85de42","guard":[["hasAny",["item number","ng","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናይጄሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-ce87ce27","guard":[["hasAny",["ae","camel case","camelcase","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የተባበሩት ዓረብ ኤምሬትስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-cf9b7151","guard":[["hasAny",["class name","fo","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፋሮ ደሴቶች."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-cff1c1a0","guard":[["hasAny",["item number","nr","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-d01aed86","guard":[["hasAny",["class name","gt","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋቲማላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-d023c3a3","guard":[["hasAny",["cd","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ-ኪንሻሳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-d1556916","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","sy"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሪያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d2277a5e","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","tz","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d22ea667","guard":[["hasAny",["ao","camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d2acd959","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mo","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማካኡ ልዩ የአስተዳደር ክልል ቻይና."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-d2bd9a5b","guard":[["hasAny",["each word","es","item number","nth","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስፔን."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-d2f343c3","guard":[["hasAny",["item number","nth","pa"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓናማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-d312b682","guard":[["hasAny",["item number","nth","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-d331f56c","guard":[["hasAny",["item number","nth","sy"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-d3c5d9a2","guard":[["hasAny",["class name","item number","lv","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላትቪያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d4a3be98","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","re","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሪዩኒየን."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d58f8eeb","guard":[["hasAny",["each word","item number","nth","sb","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሰሎሞን ደሴት."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-d6924bcb","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","lv","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላትቪያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d74aac18","guard":[["hasAny",["item number","nth","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-d7b86108","guard":[["hasAny",["item number","nr","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-d80e7f3c","guard":[["hasAny",["al","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-d8def761","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","ni","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-d8eb71c4","guard":[["hasAny",["item number","lr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-d951fa09","guard":[["hasAny",["each word","ec","item number","nth","split into words"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢኳዶር."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-da601dee","guard":[["hasAny",["class name","eh","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ምዕራባዊ ሳህራ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-dc0580b4","guard":[["hasAny",["class name","item number","lb","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-dc98e8c2","guard":[["hasAny",["item number","no","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርዌይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-dd0eb684","guard":[["hasAny",["item number","kn","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-dd15d3ec","guard":[["hasAny",["item number","nth","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-dd6aac5f","guard":[["hasAny",["each word","ec","item number","nth","split into words"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢኳዶር."]},["sense.wordAt",{"lit":3}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-de7df314","guard":[["hasAny",["item number","nth","tv"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቱቫሉ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-dfeeaaf6","guard":[["hasAny",["hr","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-e087e1f4","guard":[["hasAny",["camel case","camelcase","gt","item number","lower camel case","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋቲማላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-e0ba1814","guard":[["hasAny",["camel case","camelcase","cf","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዕከላዊ አፍሪካ ሪፑብሊክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-e1b20cc5","guard":[["hasAny",["item number","no","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርዌይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-e2ecfabb","guard":[["hasAny",["bw","item number","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-e378f083","guard":[["hasAny",["item number","ni","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-e3d09047","guard":[["hasAny",["cd","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ-ኪንሻሳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-e4ea67ce","guard":[["hasAny",["es","item number","normalise","normalize","nth","simplify the text"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስፔን."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-e556da3e","guard":[["hasAny",["item number","kr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-e55a11c1","guard":[["hasAny",["eh","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ምዕራባዊ ሳህራ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-e61145ef","guard":[["hasAny",["class name","item number","mt","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልታ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-e6332bec","guard":[["hasAny",["item number","nth","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-e66e8b03","guard":[["hasAny",["item number","je","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-e6a0a9f9","guard":[["hasAny",["dj","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጂቡቲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-e6bb8729","guard":[["hasAny",["item number","normalise","normalize","nth","sc","simplify the text"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሲሼልስ."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-e8017e92","guard":[["hasAny",["bw","item number","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-e9785490","guard":[["hasAny",["item number","normalise","normalize","nth","sb","simplify the text"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሰሎሞን ደሴት."]},["sense.wordAt",{"lit":3}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-e9c0e117","guard":[["hasAny",["item number","nth","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኡራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-eaf0e2a6","guard":[["hasAny",["gu","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-eb3838dc","guard":[["hasAny",["item number","ni","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-ebcbe78b","guard":[["hasAny",["item number","no","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርዌይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-ec86c30d","guard":[["hasAny",["class name","item number","nc","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒው ካሌዶኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-ecd2bf93","guard":[["hasAny",["class name","hu","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀንጋሪ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ed1706cd","guard":[["hasAny",["item number","nth","ve"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቬንዙዌላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-edd34dbf","guard":[["hasAny",["item number","ma","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-edf577e2","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pf","reverse order","reversed","shortest","shortest one","shortest word"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ፖሊኔዢያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-eebee337","guard":[["hasAny",["item number","lv","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላትቪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-ef08d80a","guard":[["hasAny",["item number","lv","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላትቪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-f027fd44","guard":[["hasAny",["dj","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጂቡቲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-f0571afc","guard":[["hasAny",["each word","item number","nth","split into words","vi"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የአሜሪካ ቨርጂን ደሴቶች."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-f070a867","guard":[["hasAny",["class name","et","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢትዮጵያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-f0a2bd9a","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","pf","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፈረንሳይ ፖሊኔዢያ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-f0db2962","guard":[["hasAny",["item number","nth","tv"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቱቫሉ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-f117d13b","guard":[["hasAny",["class name","item number","kz","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-f13a7c98","guard":[["hasAny",["item number","nth","ps"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-f1ebf059","guard":[["hasAny",["cg","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ ብራዛቪል."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-f2044012","guard":[["hasAny",["item number","nr","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-f2621a29","guard":[["hasAny",["item number","nth","ve"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቬንዙዌላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-f276c605","guard":[["hasAny",["ch","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊዘርላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-f2f83b0a","guard":[["hasAny",["item number","ms","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-f3fb5231","guard":[["hasAny",["item number","ms","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-f735c4ad","guard":[["hasAny",["each word","item number","nth","split into words","tt"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ትሪናዳድ እና ቶቤጎ."]},["sense.wordAt",{"lit":3}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-f74a43a3","guard":[["hasAny",["item number","ni","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-f78b757f","guard":[["hasAny",["item number","ng","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናይጄሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-f79f480c","guard":[["hasAny",["ae","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የተባበሩት ዓረብ ኤምሬትስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-f7ca01a0","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mv","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልዲቭስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-f8132134","guard":[["hasAny",["cg","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ ብራዛቪል."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-f8284724","guard":[["hasAny",["item number","nth","re"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሪዩኒየን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-f8b67f73","guard":[["hasAny",["item number","lr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-fa129da8","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","sz","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-fab95793","guard":[["hasAny",["camel case","camelcase","cd","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ-ኪንሻሳ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-fad60904","guard":[["hasAny",["ao","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-fb69e1d0","guard":[["hasAny",["bi","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}]]],"mem":null},
{"id":"n-fbda1cba","guard":[["hasAny",["item number","kn","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-fcad6525","guard":[["hasAny",["ba","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦስኒያ እና ሄርዞጎቪኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-fd1b2b5f","guard":[["hasAny",["bw","item number","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-fe671725","guard":[["hasAny",["class name","dj","item number","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጂቡቲ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-fe6e9553","guard":[["hasAny",["bh","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባህሬን."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["know.find",{"lit":"fr-tidytuesday-country-regions-f74767"},{"lit":"country iso2"}]]],"mem":null},
{"id":"n-fe9f2f21","guard":[["hasAny",["class name","item number","ni","nth","pascal case","pascalcase","reverse order","reversed","shortest","shortest one","shortest word","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ff01fa21","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","reverse order","reversed","shortest","shortest one","shortest word","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-ff8f9dff","guard":[["hasAny",["bb","camel case","camelcase","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ባርቤዶስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-00bafb8c","guard":[["hasAny",["bi","each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ብሩንዲ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-013042bb","guard":[["hasAny",["gn","item number","normalise","normalize","nth","simplify the text"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጊኒ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-0133c25f","guard":[["hasAny",["ba","each word","item number","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦስኒያ እና ሄርዞጎቪኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-013e9f09","guard":[["hasAny",["item number","mv","normalise","normalize","nth","simplify the text"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልዲቭስ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-02c4d85a","guard":[["hasAny",["item number","lr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላይቤሪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-05b7cab4","guard":[["hasAny",["each word","iq","item number","nth","split into words"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራቅ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-075b4beb","guard":[["hasAny",["item number","nth","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-07ef5719","guard":[["hasAny",["each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኡራጓይ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-087152fb","guard":[["hasAny",["ba","each word","item number","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦስኒያ እና ሄርዞጎቪኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-097f65df","guard":[["hasAny",["each word","item number","nth","reverse order","reversed","sa","shortest","shortest one","shortest word","split into words"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0a2918f4","guard":[["hasAny",["gb","item number","normalise","normalize","nth","simplify the text"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩናይትድ ኪንግደም."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-0b4ab5ba","guard":[["hasAny",["al","item number","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0c269acc","guard":[["hasAny",["item number","normalise","normalize","nth","re","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሪዩኒየን."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0f287944","guard":[["hasAny",["gu","item number","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጉዋም."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0fb01733","guard":[["hasAny",["each word","item number","ma","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1135780e","guard":[["hasAny",["each word","item number","ng","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናይጄሪያ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-125e0aaa","guard":[["hasAny",["each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-15233710","guard":[["hasAny",["each word","item number","lv","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላትቪያ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1765b063","guard":[["hasAny",["each word","item number","ms","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1791829e","guard":[["hasAny",["each word","et","item number","nth","split into words"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢትዮጵያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-18048816","guard":[["hasAny",["item number","lv","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ላትቪያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-1abb1d44","guard":[["hasAny",["each word","item number","kz","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ካዛኪስታን."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1b23c7b0","guard":[["hasAny",["each word","iq","item number","nth","split into words"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራቅ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-1c296987","guard":[["hasAny",["al","each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1dec11ea","guard":[["hasAny",["item number","mt","normalise","normalize","nth","simplify the text"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልታ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-1e8cc8c7","guard":[["hasAny",["each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1efcc4e6","guard":[["hasAny",["item number","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text","ye"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የመን."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1fe73693","guard":[["hasAny",["each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኡራጓይ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-20611bb7","guard":[["hasAny",["each word","item number","nth","pt","split into words"]],["has","what"],["has","the"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፖርቱጋል."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-223fb8ad","guard":[["hasAny",["cd","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኮንጎ-ኪንሻሳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-2311f28a","guard":[["hasAny",["io","item number","normalise","normalize","nth","simplify the text"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የብሪታኒያ ህንድ ውቂያኖስ ግዛት."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-231a5871","guard":[["hasAny",["al","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-231ae831","guard":[["hasAny",["item number","je","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጀርሲ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-23ad52ec","guard":[["hasAny",["each word","item number","nth","py","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ፓራጓይ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-244e85fc","guard":[["hasAny",["each word","item number","nth","reverse order","reversed","se","shortest","shortest one","shortest word","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊድን."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-24e4f692","guard":[["hasAny",["item number","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-250acd5b","guard":[["hasAny",["item number","ms","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞንትሴራት."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-25a586a8","guard":[["hasAny",["each word","item number","mt","nth","split into words"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልታ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-25e7e17b","guard":[["hasAny",["each word","item number","nth","om","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኦማን."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-27caada0","guard":[["hasAny",["item number","nth","va"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቫቲካን ከተማ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-29b2a185","guard":[["hasAny",["eg","item number","normalise","normalize","nth","simplify the text"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ግብጽ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-29e3c7e1","guard":[["hasAny",["ht","item number","normalise","normalize","nth","simplify the text"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሀይቲ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-2b111000","guard":[["hasAny",["each word","io","item number","nth","split into words"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የብሪታኒያ ህንድ ውቂያኖስ ግዛት."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-2ba33b54","guard":[["hasAny",["each word","item number","mt","nth","split into words"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማልታ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-2cbd36e2","guard":[["hasAny",["item number","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text","sz"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱዋዚላንድ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-2cfd35bd","guard":[["hasAny",["item number","kr","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-2de1d9a1","guard":[["hasAny",["item number","kn","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-30b5b9b1","guard":[["hasAny",["item number","nth","ws"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳሞአ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-30d08c47","guard":[["hasAny",["each word","item number","nth","re","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሪዩኒየን."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-30fe946c","guard":[["hasAny",["et","item number","normalise","normalize","nth","simplify the text"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢትዮጵያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-31b624cf","guard":[["hasAny",["item number","nth","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-31baa9d7","guard":[["hasAny",["ch","item number","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስዊዘርላንድ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-329dfb89","guard":[["hasAny",["item number","lb","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሊባኖስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-33376493","guard":[["hasAny",["dj","each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጂቡቲ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-339320e1","guard":[["hasAny",["ir","item number","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራን."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-33c353f3","guard":[["hasAny",["item number","nth","uy"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኡራጓይ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-35f2a54f","guard":[["hasAny",["cn","each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቻይና."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-364bfb89","guard":[["hasAny",["item number","mo","normalise","normalize","nth","simplify the text"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማካኡ ልዩ የአስተዳደር ክልል ቻይና."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-3743e472","guard":[["hasAny",["each word","item number","ni","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-37532117","guard":[["hasAny",["item number","nth","ug"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ዩጋንዳ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-376ccca1","guard":[["hasAny",["each word","item number","nc","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒው ካሌዶኒያ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-37a8bfa7","guard":[["hasAny",["fo","item number","normalise","normalize","nth","simplify the text"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፋሮ ደሴቶች."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null},
{"id":"n-3aaa3135","guard":[["hasAny",["each word","item number","ma","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሞሮኮ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3b3d5abb","guard":[["hasAny",["ai","each word","item number","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጉይላ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-3bef9fef","guard":[["hasAny",["cf","each word","item number","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማዕከላዊ አፍሪካ ሪፑብሊክ."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-3cb9ee9a","guard":[["hasAny",["each word","item number","nr","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ናኡሩ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3d43a182","guard":[["hasAny",["each word","item number","kr","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ደቡብ ኮሪያ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3d5f3155","guard":[["hasAny",["bw","item number","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቦትስዋና."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-3db7c07c","guard":[["hasAny",["each word","item number","nth","reverse order","reversed","sa","shortest","shortest one","shortest word","split into words"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳውድአረቢያ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3dce1c45","guard":[["hasAny",["item number","kn","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ቅዱስ ኪትስ እና ኔቪስ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-3efd7748","guard":[["hasAny",["each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","sm","split into words"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3fa026a9","guard":[["hasAny",["dj","item number","nth"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጂቡቲ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-3febd31b","guard":[["hasAny",["aq","each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንታርክቲካ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-40eea44d","guard":[["hasAny",["each word","item number","nf","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኖርፎልክ ደሴት."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-410ff2f1","guard":[["hasAny",["item number","ni","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኒካራጓ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-42b436cc","guard":[["hasAny",["each word","item number","mo","nth","split into words"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ማካኡ ልዩ የአስተዳደር ክልል ቻይና."]},["transform.nthStr",["sense.words"],{"lit":4}],["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-4307b0fc","guard":[["hasAny",["item number","nth","sm"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሳን ማሪኖ."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-431e8b78","guard":[["hasAny",["item number","nth","ps"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is የፍልስጤም ግዛት."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.nthStr",["know.find",{"lit":"fr-tidytuesday-countries-585efe"},{"lit":"alpha 2"}],{"lit":1}]],"mem":null},
{"id":"n-4334aaab","guard":[["hasAny",["ao","each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አንጐላ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-44a4d0f5","guard":[["hasAny",["hr","item number","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text"]],["has","what"],["has","is"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ክሮኤሽያ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-45c039f1","guard":[["hasAny",["item number","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text","sr"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ሱሪናም."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-481f0704","guard":[["hasAny",["item number","normalise","normalize","nth","reverse order","reversed","shortest","shortest one","shortest word","simplify the text","sk"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ስሎቫኪያ."]},["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-48881b5f","guard":[["hasAny",["dj","each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ጂቡቲ."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-48accdcc","guard":[["hasAny",["al","each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is አልባኒያ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-48cf3cef","guard":[["hasAny",["each word","item number","nth","reverse order","reversed","shortest","shortest one","shortest word","split into words","tz"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ታንዛኒያ."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-4951cd28","guard":[["hasAny",["iq","item number","normalise","normalize","nth","simplify the text"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ኢራቅ."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.norm",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":2}]],"mem":null}
];
const RUN = makeColony(COLONY);
export const examples = [{"q":"tell me the value of the id MG","expect":{"contains":["ማዳጋስካር"],"notRefusal":true}},{"q":"what is the value of PT","expect":{"contains":["ፖርቱጋል"],"notRefusal":true}},{"q":"what is the value of SE","expect":{"contains":["ስዊድን"],"notRefusal":true}},{"q":"what is the value of NI","expect":{"contains":["ኒካራጓ"],"notRefusal":true}},{"q":"what is the value of VA","expect":{"contains":["ቫቲካን ከተማ"],"notRefusal":true}},{"q":"give the value for PF","expect":{"contains":["የፈረንሳይ ፖሊኔዢያ"],"notRefusal":true}},{"q":"give the value for TT","expect":{"contains":["ትሪናዳድ እና ቶቤጎ"],"notRefusal":true}},{"q":"give the value for LB","expect":{"contains":["ሊባኖስ"],"notRefusal":true}},{"q":"tell me the value of the id EH","expect":{"contains":["ምዕራባዊ ሳህራ"],"notRefusal":true}},{"q":"what is the value of BJ","expect":{"contains":["ቤኒን"],"notRefusal":true}},{"q":"tell me the value of the id IT","expect":{"contains":["ጣሊያን"],"notRefusal":true}},{"q":"give the value for PY","expect":{"contains":["ፓራጓይ"],"notRefusal":true}},{"q":"tell me the value of the id RE","expect":{"contains":["ሪዩኒየን"],"notRefusal":true}},{"q":"what is the value of WS","expect":{"contains":["ሳሞአ"],"notRefusal":true}},{"q":"tell me the value of the id CO","expect":{"contains":["ኮሎምቢያ"],"notRefusal":true}},{"q":"what is the value of GF","expect":{"contains":["የፈረንሳይ ጉዊአና"],"notRefusal":true}},{"q":"what is the value of MS","expect":{"contains":["ሞንትሴራት"],"notRefusal":true}},{"q":"give the value for BW","expect":{"contains":["ቦትስዋና"],"notRefusal":true}},{"q":"tell me the value of the id UG","expect":{"contains":["ዩጋንዳ"],"notRefusal":true}},{"q":"what is the value of SR","expect":{"contains":["ሱሪናም"],"notRefusal":true}}];
export const colony = Object.freeze({ cells: COLONY.length, kernel: KERNEL_VERSION });
/** The answer of the first cell of the colony that answers q, or null. */
export function answer(q) { return RUN.answer(String(q ?? '')); }
/** Whether a cell of the colony answers q. */
export function can(q) { return answer(q) !== null; }
