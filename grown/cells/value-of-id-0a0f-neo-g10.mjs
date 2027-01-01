// value-of-id-0a0f-neo-g10.mjs: a NEO colony compiled by grow/neo.mjs (grow/NEO.md, "The engine"). The cells are DATA run by the
// kernel of grow/neo-kernel.mjs, inlined verbatim between its markers; the first cell that answers wins.
export const meta = Object.freeze({"id":"value-of-id-0a0f-neo-g10","class":"value-of-id-0a0f","generation":10,"lane":"neo","grownFrom":["give the value for ssy","tell me the value of the id sba","give the value for mh","tell me the value of the id kaw","give the value for dav","give the value for gsw","tell me the value of the id arn","tell me the value of the id mzn","what is the value of krc","tell me the value of the id anp","give the value for mg","give the value for kkj","give the value for tzm","give the value for jv","tell me the value of the id myv","tell me the value of the id mni","give the value for enm","tell me the value of the id st","what is the value of pms","tell me the value of the id tvl"],"version":1});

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
knowLoad([{"id":"crypto-tickers","columns":["crypto ticker"],"n":11071,"cols":[{"f":"0A2A|14|2M|151|2T|1A|2A|2B|3L|2C|2G|2PX|2RT|2ST|2T|2VE|2Z|1BA|2BC|2C|3C|3D|2EL|3Y|2IC|2J|2L|2O|3ND|2R|2T|2X|2Y|3SS|1C|23|2A|3T|4O|2CEL|3N|2D|3C|2E|3N|3S|3T|4H|2H|3C|2ID|2K|2M|2N|2OIN|2P|3T|2Q|2RE|3IA|2S|2T|3A|3IN|3N|2U|2X|3T|2YC|1D|2A|3B|3I|3O|3PAD|3T|3X|2B|2C|3O|2D|3AMS|3Y|2EL|2F|2H|2I|2K|2L|2M|2N|3T|2O|3GE|3N|2P|2R|3X|2S|2T|2UX|2VT|2X|3X|2Z|1E|2C|2G|3GS|3IS|2LIN|2N|3S|3T|2ON|2R|3GO|3M|3O|2S|2T|3H|4C|2UR|2VO|3UM|1FB|2C|3T|2EN|2FC|2G|2IN|3T|2K|2NTY|2O|2P|2RO|4X|2TT|2X|2YON|1G|28|2A|3TA|2B|2ET|3UR|2F|2I|3V1|3X|2LA|3D|2M|2N|2O|3N|3V|2PC|2RO|3S|2S|2T|2V|3C|3E|2X|1HOO|2T|1I|2AI|3T|2B|3B|3K|2C|3O|4DE|4RE|2D|3I|3OC|4G|5E|3T|3US|2E|3N|2G|2I|2LINK|2M|3BOT|3EE|3S|3X|2N|3N|3U|2ON|4E|3T|3Z|2PAD|3E|4PE|3G|3IN|2R|3E|3I|3T|3X|2S|3HIB|2T|3ECH|4K|3K|3N|3RA|3T|2US|2X|1JNA|1K12|2A|2I|3TA|5X|2N|3C|2RO|2T|3IO|1LA|2BEDO|3T|2C|3E|3H|4E|3X|2D|3IN|2EPH|3X|2F|2G|3B|3O|2H|2I|3AS|3C|4E|3EN|3F|3NK|3S|3T|4A|3X|2KI|2LBI|3EY|3IN|2M|3E|2N|2OHA|3T|2P|3A|4CA|3H|4A|5C|4R|3INE|3S|2T|3A|3B|3COM|3D|3MAN|2U|3SD|3X|2V|3A|2WAYS|2X|2Y|1M|2A|3L|3PT|3TEN|2B|3ER|3T|2DC|3G|2E|2F|2G|2IO|3S|2KT|2LT|2M|3O|2N|2O|3GUS|3N|3S|2P|3L|2S|2T|2U|2V|2X|2Y|2ZE|1NA|3L|4OS|2B|2C|3P|3T|2D|3C|3X|3Y|2GEL|3L|4E|3O|2I|3M|4A|2J|3I|2K|3R|2ML|2N|2ON|2RX|2S|3R|2T|3C|3E|4X|3I|4S|3S|2US|2V|2W|2Y|1OG|2K|2P|2S|1P|2AD|2C|3G|2E|3D|3X|2FC|2H|2I|33|3NG|3S|3X|2L|2M|2N|2OD|3LLO|2P|3C|3LE|2RIL|3S|2S|2T|3OGE|2U|2W|2X|3P|3T|2Y|3S|2Z|1QT|3IS|2U|3A|4C|4P|4RI|1R|2A|3TA|3W|2B|3I|4T|3S|3T|3UZ|2C|3A|4DE|4NE|4S|3H|4A|4L|3O|4NA|3T|3X|2DR|3X|2E|3A|3N|4A|3PA|3S|2G|3O|4N|3US|2I|310|3A|420|3X|2K|3EN|4R|3I|3M|3N|2M|3A|3OR|3R|3S|2NA|3M|3O|3X|4M|2O|3N|3R|2PA|4C|2Q|2R|3O|3R|2SL|2T|3C|3E|4M|4ON|4Q|4X|3F|3G|3H|3I|4I|3L|3M|3P|3R|3T|3Y|2V|2W|2X|2Y|1S|2A|3FE2|3N|3P|2C|2D|3EX|2EED|2G|3C|2H|2IA|3MI|2K|3O|2M|2N|3T|2P|3C|3O|2QT|2R|2S|3A|4RA|3T|2T|3A|3O|4N|3R|4A|5L|4O|5C|3X|2UNA|2VA|2W|2Y|1T|2A|2B|2C|3C|2D|2ECH|3M|2F|3I|3S|2H|3E|2ID|2K|3N|2L|3AS|3X|2M|3A|3C|3I|3OS|2N|3T|2OLO|3M|3N|3R|3Z|2P|3AY|2R|3I|3NO|2S|2T|3R|2X|1U|2A|2C|3O|2DC|3F|3IO|3T|3X|2K|2N|3IT|2PC|2R|3A|3O|4RA|4S|3S|3UM|3Y|2SCM|3D|4C|2T|3O|4N|3UMN|1V|2A|3I|3L|4ON|3O|3T|4AR|4LY|3V|3X|2DO|2E|2G|2H|2I|3NOC|3VE|2L|2ME|2N|2O|2R|2S|2T|3M|2XL|3T|1WAX|2C|2M|2NEX|2O|3RK|2R|2S|2T|2X|1X|2C|2E|3L|2GT|2IAL|4V3|3OM|3S|4T|2L|3INU|2N|3T|2PR|2R|2S|3V1|2T|2YS|1YA|1Z|2A|3RT|2BI|2ERO|2IT|2R|2U|3KI|3M|2Y|0B1P|120|21|26|2G|2M|2X|13|191|1A|2AS|2BI|3L|3Y|4FB|4TK|4X|2C|3K|3OIN|4N|2D|3GER|2FC|2G|3S|2I|2JU|2K|3AC|3E|4D|3T|2L|3A|3D|3IN|3LZ|3PHA|3TO|2M|3A|3BOO|2N|3ANA|3C|4A|3D|4EX|3G|3K|3NER|3US|2O|3E|3S|2R|3A|3C|3K|3T|2S|3E|4AI|4D|3H|4C|4OS|3IC|4D|4S|3K|3T|2T|3H|3S|2X|3S|2Y|2ZED|1B|21|2ANK|2B|2C|3C|3G|3T|2DC|3T|2F|3T|2G|3C|2I|2K|2L|2N|2O|3S|2P|2R|2S|2T|3C|3F|1C|2A|3C|3P|3T|3U|2B|2COIN|2D|3N|3T|2EO|2F|2G|2H|3A|3C|3T|2I|3O|3TY|2L|2MC|41|2N|3A|3T|3X|2O|3IN|3Q|2P|3T|2R|3O|2S|2T|2UBE|3G|2V|3B|2X|2Y|2ZERO|1D|2AY|2B|2C|3C|2G|2ID|2L|2OG|3T|2P|3I|2R|2X|2Y|1EA|3CH|3I|3M|4MW|3N|4S|3ST|3T|2BE|2C|3H|3O|2D|2E|3P|3R|3T|4LE|4S|2FE|3I|3TM|3X|3Y|2G|2L|3A|3R|3T|2M|3D|2N|3D|4OG|3G|3JI|3T|3V1|3X|3ZI|2P|3E|3R|4O|2RN|3RY|2S|3A|3T|4C|2TA|3BOX|3F|3H|4ER|3R|3S|3T|3U|2X|2Y|3OND|2Z|3OGE|1F|2C|3H|2DT|2EX|2G|2HT|2I|3C|2LOKI|3Y|2T|3C|2X|1GB|3P|2C|2G|2LD|2ONE|2PT|2S|2VT|1HAO|3T|3X|2BD|2C|2IG|3RE|3VE|2O|2P|3C|1IAO|2B|3I|3L|3O|2C|3O|3S|2D|3AO|3COM|3EN|3I|3P|3R|3Z|2FI|4F|2G|3HAN|3SB|3UP|2H|3U|2IS|2KI|2LL|2M|2ND|3EM|3GO|3O|3S|3TEX|3U|2O|3B|3C|3FI|3P|3S|3T|2P|3C|3X|2R|3B|3D|2S|3KIT|3T|2T|316|3AIR|3B|3C|4AR|5T|4CA|4I|4M|4NY|3F|3G|3HER|3L|3M|3N|4EW|3O|4K|4RB|3RA|4UE|3S|4D|4Z|3T|4O|3USD|3X|3Z|2UT|2VE|2X|3B|3I|2ZA|3Z|1J|2K|1KBT|2C|2ING|2K|2N|2PT|2R|3W|2S|2T|2X|1LA|3CK|3DE|3NK|3S|4T|3ZE|5X|4R|2C|3T|2D|2ENDR|3RF|3S|2F|2HC|2I|3D|3N|4K|4U|3TZ|5P|2K|3C|3D|3S|2N|3M|2OB|3C|4K|5N|5S|4M|4X|3K|3ODY|4MT|3X|2P|2RY|2S|3T|2T|3C|3G|3V|2U|3E|4M|4S|3I|3R|4T|3T|2V|33|2WA|2X|3M|2Y|2Z|3D|3E|1M|2AGA|3RS|2BO|2C|2DA|2E|3X|2F|2G|2H|2I|3C|2K|2ON|2P|2T|2W|2X|3T|3X|1NA|3NA|2B|3CAT|4H|3DOG|3H|3P|3TC|3X|2C|2D|2F|2IX|2K|2N|2P|3L|2R|3TX|2S|3D|3OLD|3X|2T|3E|3N|3Y|2U|2X|1OA|3I|3RD|3T|2BA|4I|3C|3O|3S|3T|2C|2DA|4V2|3EN|3HI|3O|3YP|2E|2G|3EY|2JAK|3I|2K|3I|3U|2LD|3I|3T|4T|2MB|4C|4M|3E|42|4OW|4S|3K|2N|3A|3D|4LY|3E|4S|3IX|3K|4H|3O|3TE|3US|2O|3B|3FI|3K|3M|3NS|3P|3ST|5O|3T|2R|3A|3ED|3G|3ING|3K|3UTO|2S|3E|3ON|5C|3S|3T|3U|2T|3C|3S|3TO|3X|2U|3NCE|3TS|2W|3E|2X|3ETH|3T|3X|3Y|2YS|2ZO|1P|2AD|3Y|2D|2EPEF|3T|2INKY|2L|3C|2N|2RIVA|3O|2S|2T|3C|2X|1Q|2C|2QQ|2T|3X|1R|234P|2ACE|3IN|3NA|4D|3T|4T|3Z|2C|3P|3T|2D|3D|3G|2EE|4D|3PE|3TT|5A|3W|2G|3E|3X|2I|3A|3C|4K|5S|3DGE|3GHT|3K|3SE|3T|4TO|3UM|3X|2K|3L|2MV|2N|3K|3X|2O|3CK|3GG|3NZ|2RR|2T|3R|3X|2UNE|3SH|3V|2WL|2X|2Y|3LL|2Z|3E|3N|1S|2AFE|4U|2B|2C|3H|3M|3PAD|5Y|3S|3V|2E|3ND|2FM|2G|3G|3S|2HARE|3IB|2I|2KT|2L|2OL|3V|2P|3M|3T|2R|2SB|2T|3AR|3C|3K|3N|3S|3Y|2V|2W|3AP|2X|2Y|3S|1T|21|22|2A|3D|3F|3MA|2B|3L|3S|2C|32|3A|4S|4T|3B|4R|3C|3D|3E|4X|3F|3GO|3H|4D|3INU|4X|3K|3L|3M|4T|3N|3P|4AY|4X|3R|4ED|4Y|3S|4T|3T|3US|3V|4B|3Z|2D|3X|2E|3X|2F|3A|2G|2H|2K|2L|3C|2M|3G|3I|3K|2NT|4V2|3YX|2O|3P|2P|3L|2Q|2R|3FLY|3L|3M|3N|3S|4T|2S|3C|3E|3G|2T|3F|3OLD|3R|3Y|2U|2V|2W|2X|3C|2Y|3C|2Z|3C|3N|1U|2B|3O|3U|2C|3K|4S|2D|3DHA|3G|2FF|4ET|2GG|3S|2ILD|2K|2LL|4C|4S|5H|2MN|3P|2N|3DL|3I|3NY|2RGER|3N|4NY|4S|4Z|3P|3RRD|2SD|4C|3Y|2T|2X|2Y|3I|2ZZ|1V3A|2C|2M|2ND|2O|2T|1WB|2F|2J|2K|2N|2O|2S|2T|32|2X|1X|2A|2BT|2C|2F|2H|2K|2MI|2R|2T|3B|2X|2Y|1YC|2G|2TE|4S|3HER|3S|3Z|1Z|2ENIQ|2KY|2L|2NT|2R|3X|2X|2Z|3ONE|0C2|20|25|2H6|2X|13|198|1A|2AVE|2B|3O|3S|2CH|4E|3TUS|2DC|3INU|3N|3X|2F|2G|3A|2H|2I|3D|3R|3Z|2KE|4W|2L|3C|3I|3L|3O|2M|3C|3EL|3LY|3P|2N|3CER|3D|4Y|3N|3TI|4O|3YA|2PD|3O|3P|3S|3T|3V|3Y|2R|3AT|3BO|5N|3D|4S|3E|4S|3O|3PE|3R|4OT|3T|2S|3H|4T|3INU|4O|3PER|3T|4LE|2T|3AI|3BOY|3C|4EO|4H|3E|3HAT|3MAN|3O|3PAY|3S|3T|3WIF|3X|3Z|2U|2VA|4DA|3E|3O|2W|3CEO|1B|2ABY|3NK|3T|2C|2D|3C|3G|2E|3T|4H|2FT|2G|2IXP|2K|2M|2NT|2OT|2P|2RL|3T|2S|3L|3N|2T|2U|3CKS|3K|2X|2Y|1C|210|2A|3KE|3R|3SH|2C|3X|2D|2E|2GDS|2H|3G|2I|3N|2L|2N|2O|3IN|3MM|4P|3S|2P|2RB|2T|3N|2V2|2X|3C|3X|1DAI|2EX|2L|2N|2OGE|2PT|2RX|2T|2X|2Y|1EDEX|2EK|2FS|2JI|2L|3EB|3L|3O|3R|3T|2M|2N|3NZ|3T|4RA|3X|2RE|4S|2SC|2T|3H|3I|3US|2UR|2X|1F|2C|2D|2F|2G|2I|2L365|3ASH|3O|2T|3Y|2X|3Q|3T|1GA|2G|2L|3D|2O|2PT|2S|2T|2U|1HA|3D|4S|3IN|3L|3MP|5Z|3N|4CE|4GE|3O|3PZ|3RM|4S|4T|3SH|3T|2B|3R|2C|2D|2ECK|5R|3DDA|3EL|4MS|4SE|3Q|3R|4RY|3SS|3X|2FN|3T|3U|3X|2H|2I|3CA|4KS|3EF|3HUA|3I|3LD|4I|4L|3NU|3P|4S|3RP|2K|3N|2LT|2MB|3PZ|2N|3G|2O|3KE|3NK|5Y|3OF|3PPY|3W|3Y|2P|2R|3P|2S|3B|2T|2UB|3CHU|4K|2VF|2W|2X|2Y|2Z|1IC|2F|2M|2N|3D|3NI|3U|3X|2OTX|2PHC|2R|3C|4LE|4US|3US|2TI|3Y|2V|3IT|2X|3100|1J|2C|2R|2T|1KB|3TC|2C|2EK|3TH|2P|2T|2USD|1L|2A|3M|3SS|3Y|2B|3R|2CT|2D|3X|2EAR|3G|3O|3V|2FI|2H|2ICK|3FF|3MB|3N|4K|4T|3PS|3Q|3ST|2M|3RS|2N|3Y|2O|3AK|3RE|3UD|4T|2PX|2R|3TY|2S|2T|2U|3B|3D|2V|3A|3X|2X|2Y|1MA|2C|3C|3T|3X|2DX|2ERGE|2FI|2IT|2K|3R|2L|2M|2N|2OS|2P|3CO|2Q|2S|3N|2T|3C|2Z|1NAB|3ME|2B|3C|2C|3L|3T|2D|3L|2ETA|2F|3I|2G|2HT|2L|2MT|2N|3S|2O|2RG|2S|2T|3M|3R|2US|2X|2YD|3T|3X|1O|22|2AL|2B|3E|2C|3K|3O|2DAI|3EG|4O|4X|3I|3Y|2E|2FI|4X|2G|3E|4N|3I|3S|2I|3NBT|4G|4SL|4YE|2KE|2L|3A|3L|4AR|4E|4G|3R|3T|3X|2M|3B|4O|3E|3FI|3M|3P|4D|3T|2NE|3G|3I|3J|3K|3S|3V|3X|2OHA|3K|3L|3P|2PE|3I|4UM|3S|2Q|2R|3AL|3E|4G|4UM|3GI|5B|3N|3X|2S|3HI|3M|4IC|3P|3S|3T|3X|2T|3I|2U|3NOS|3P|2V|3A|4L|3ER|4X|3IR|3N|2W|3RIE|2X|2Y|2ZP|1P|2AD|3N|3Y|2C|3OIN|2D|2ET|3X|2H|2I|3GGY|2L|3O|2N|2O|3O|4L|3S|2R|3OP|3X|2S|2T|2U|2X|2Y|1QST|2T|1R|28|2A|3B|3CER|4K|3DLE|3FT|3IG|3MER|3VE|2B|3N|2C|2D|3C|3N|4C|3S|3T|4S|2E|38|3A|4L|4M|3D|4I|5T|4O|3ED|3MAT|3O|3P|4E|3S|3V|4A|2F|3I|2GO|2H|3T|2I3X|3ME|2L|2M|3S|2NCHY|3K|2O|3AT|3B|3CO|3GE|3ID|3N|4A|4K|3WD|4N|3X|2P|3S|3T|2S|3P|2T|3B|3M|3S|2U|3X|2V|3USD|3Y|2W|3D|3NY|2X|2YN|3P|4T|3STL|1S|2AC|3I|2C|2EN|2H|2IX|2M|3IC|2NO|3P|2OV|2P|3N|3R|2Q|2R|2S|2TC|3L|3R|2USHI|2WAP|2X|1T|2AG|3SK|2C|3N|2E|2F|2G|2I|3C|2K|3N|2L|3S|3X|2N|2O|2P|3L|3T|2R|3T|2S|3I|2T|2W|2X|3C|2Y|1UAN|2BE|4B|2CK|2DOS|2E|3X|2LO|3T|2MINU|2NI|2RA|3E|3I|4O|3RY|2SD|4C|4T|3T|2T|3E|2Z|1V|2A|3G|3ULT|2C|3C|3OIN|2G|2IP|2NC|3G|3T|2P|3T|2R|2S|3HOT|2T|3C|3X|2X|3CRV|3FXS|1W|2AR|2BTC|2D|2EB|3X|2IF|3S|2N|2R|2S|2T|2V|2X|3T|1X|2A|2C|3ELL|2G|2O|2P|3AD|2T|1YBA|3ER|5C|5D|3ONK|3R|2C|3E|3LE|4UB|3ON|2DER|2FI|2G|2L|2MT|2OP|2P|2RS|3US|2S|2T|1ZC|2F|2GOAT|2OL|2R|3X|2USD|2Z|0D11|12O|2T|13D|14RK|1AB|2C|3ASH|4T|3C|42|3H|3KIE|3S|3XI|2D|3A|3I|2F|3I|3T|2G|3O|3T|2I|3LY|5S|3MO|3N|3Q|3SY|2L|3I|2M|3EX|3O|2N|3A|3K|2O|31|3ACT|3B|3P|3SOL|3VC|3X|2PP|4SY|4T|4X|3S|2R|3A|3B|3C|3E|3ICO|4K|3K|4EN|3T|3X|2S|3C|3H|4D|4G|2T|3A|3P|3X|2V|3E|3IS|3P|2W|3G|4S|3N|2X|3X|2Y|3TA|1B|2A|2C|2D|2EAR|3T|2I|3C|3X|2L|2OE|3X|2R|2TC|3N|2UND|3Y|2X|2Y|2Z|1C|2A|3R|4D|3SH|3U|2B|2C|3T|2HF|2IP|2K|2LOUD|2N|3T|4R|2OIN|2R|3E|3N|2S|2T|3O|2X|2Y|1D|2AM|3O|2D|3D|2F|2IM|2K|2L|2N|2OS|2R|3ST|3T|2S|2X|1EA|3I|3L|2B|3ASE|3T|2C|3HAT|3I|3L|3ODE|2DE|2ED|3M|3P|4G|3R|3X|3Z|2FC|3I|45|4DO|4L|4T|3LA|4CT|4Y|3T|3X|3Y|2G|3A|3EN|5R|3O|4V|51|2HUB|2I|2K|2L|3FI|3OT|3TA|5C|2M|3IR|3OS|2NT|2OD|3R|2P|3O|3TH|2Q|2RC|3I|3O|3P|2S|3I|3O|3U|2TF|3H|2UR|3S|2V|3O|3T|3VE|3X|2X|3A|3E|3G|3IO|3M|3NET|3O|3T|4F|4V1|1F|2A|2B|3T|2C|2D|2G|3L|2H|2I|3AT|3O|3S|2L|2ND|4R|2P|2SG|2T|2X|2Y|3N|1G|2B|2C|3L|2D|3C|2H|2I|2LD|3N|2M|3E|3S|3T|3V|2N|3X|2OLD|3RE|2P|3T|2TX|2VC|2X|1HLT|2N|2P|2R|2S|2T|2V|2X|1IA|3BLO|3M|4ND|2BBLE|2C|3E|4M|2D|2E|3M|3SEL|2FI|3X|2G|3EX|3G|3I|4C|4F|3S|2KO|2LI|2M|3E|3O|2N|3ERO|3GER|4O|3O|3U|3W|2O|3NE|2P|3A|2S|3K|2T|2VA|3ER|3I|3O|3X|2W|2YAR|1JED|1K|2A|2C|2D|2EY|2KT|2S|2UMA|1LA|3NCE|2C|2ISK|2LR|2O|2PD|3T|2R|2T|3A|2X|3V|2Y|3COP|1MA|3IL|2C|3C|3H|2D|2G|2IND|2L|3G|2OD|3ON|2S|2T|3C|3R|2X|1N8|2A|2ET|2F|3LX|3T|2N|2O|3DE|3TES|2S|2T|3X|2VDA|2X|3C|2Y|1OBBY|3O|2C|3C|3K|3T|2D|3100|3I|3O|2E|2FI|2G|3A|4I|4LD|3B|3C|3E|420|4C|5O|4D|4GF|4P|4RA|4S|4TH|4X|4Y|3GY|3IRA|3MI|3O|3PAD|3RMY|3S|3Y|3Z|2JO|2KI|2LA|3LUR|3Z|2M|3E|3I|2N|3A|4LD|3G|3K|3S|3U|4T|2OH|3R|2PE|2R|3A|3K|4L|2S|3E|3HIB|2T|3C|3R|2UGH|2V|3I|2WS|1P|2AD|3Y|2DBC|2ET|3X|2I|3E|2LTR|2N|2P|2R|2S|2T|2X|2Y|1QQQ|1RA|3C|4E|4O|5O|3FTC|3GON|4Y|3M|3W|2B|2C|3T|2E|3AM|5S|3P|2F|2G|3N|2IFT|3NK|3P|3V|2KC|3T|2M|38|2OGGY|3NE|3P|4S|2P|3U|2S|2T|2XNE|2Z|1S|2B|2C|3P|3VR|2D|2FR|2G|2H|3ARE|3IB|2K|2LA|2R|3UN|2T|3R|2UN|2YNC|1T|21|2A|2B|2C|3T|2EM|3P|2G|2H|2N|2O|3P|3RO|2R|3C|2SLA|2X|1UA|3L|2B|3BZ|3I|2C|3ATO|3K|4D|4ER|2DE|2EL|3T|2G|3E|2KE|3O|2MMY|2N|3G|2O|3T|2SD|3K|3T|2X|2ZCE|1V|2C|2DX|2F|2G|2I|2P|3N|2RS|2S|2T|3C|2X|1WARS|2C|2EB|2T|2Z|1X|2A|2B|2C|3T|2D|2F|2G|3M|2H|2L|2N|2O|2R|2S|2T|1YC|2DX|2M|2N|3A|3EX|3MT|3O|2P|2ST|2T|1ZAR|2CC|2DD|2G|2I|2OO|0E21|2C|18|1A|2C|2G|3LE|3S|2I|2RN|3TH|2SYF|2T|2URIC|1B3|2A|3SE|2C|2EN|3T|2IT|2K|2OX|2S|3C|3T|2T|3C|2YT|2Z|1C|2A|3SH|2C|2D|2ELL|2G|2H|3O|3T|2LD|3IP|2O|3B|3C|4H|3FI|3IN|3M|3X|2P|2R|2S|2T|3E|2U|1DAT|2C|2DA|3IE|2E|3L|3N|3XA|2FI|2G|3E|4W|3T|2I|2LC|2N|3S|2OGE|2R|3C|2T|2U|3C|3M|3X|2X|1ER|2TH|1FBAI|2C|2FT|2I|3L|2K|2L|2X|1G|2AME|3S|3Z|2C|3C|2DC|2EM|2G|3C|3MAN|3P|3Y|2I|2LD|2O|3LD|2R|3N|2S|2T|2X|1HASH|2IVE|2RT|1IFI|2M|1JAC|2S|1KG|2N|2O|2S|2T|3A|1L|2A|3C|3D|3MA|3ND|2C|3ASH|2D|3A|2E|3C|3N|3S|3T|2F|3I|2G|2I|3C|3TE|3X|4IR|2K|2LA|3I|2M|3O|4N|3T|2ON|4GD|5T|2P|2S|2T|3C2|2U|2V|3N|2X|2Y|1M|2AID|3R|3X|2B|3ER|3R|2C|32|2D|2IGR|2L|2OJI|3N|3T|4I|2P|3C|3H|3IRE|3R|2RX|2T|2U|2V|2X|1NA|2C|3D|3N|3S|3X|2DCEX|2E|3DEX|2G|3T|2IGMA|2J|2K|2NO|2O|2Q|3AI|2RG|3X|2S|2T|3C|3ER|3R|4C|4P|4Y|3T|2U|2V|3ION|2X|1OC|2N|3C|2S|3C|3DAC|4T|3T|2TH|2X|1PAN|4US|2ETS|2IC|3K|4O|3X|2K|2S|2TT|2X|2Y|1Q|2C|2L|2M|2O|2PAY|2T|2U|3AD|4L|3I|4L|2X|2Z|1RA|37|2B|2C|320|2D|2E|3AL|2G|2IS|2K|2O|3N|2R|3OR|2SDL|2T|3H|4A|2W|2Y|2Z|1S|2AI|2BC|2CE|3ROW|2D|2G|3C|2H|3IB|2N|3C|2P|3R|2S|2T|3ATE|2W|2Z|1T|24|2ALON|2BS|3T|2C|2E|2FETH|2G|3M|3P|2H|32|3A|4X|3B|4N|3D|3ER|3F|4AI|4I|3I|4X|3M|3O|4S|3P|4AD|4LO|4OS|5W|4R|4Y|3S|3V|3W|3X|3Y|2I|2K|3N|2L|2M|2N|3A|2P|3OS|2R|3L|3NT|2S|3C|2T|2X|2Y|2Z|1UC|3OIN|3X|2L|2M|2NO|2RC|3E|3N|3OE|3S|3T|3U|3X|2SD|1V|2A|3N|3ULT|2C|3C|3OIN|2DC|2E|3AI|3D|3NC|4T|3R|4Y|2IL|2MOS|2N|2O|3AI|3L|3S|2R|3ICE|3T|3Y|2T|2U|2X|2Y|2Z|1WC|2IF|2ON|2T|3T|1XA|2B|2C|3C|3L|2D|2E|3N|2FI|2GO|2IP|3T|2LT|2M|3R|2N|3T|2O|3S|2P|3O|2RD|3N|2TN|3P|3RA|2Y|2ZO|1YE|3S|1Z|2C|2ETH|2I|2M|2T|2Y|0F16|2C|12C|2K|13|17|19|1AB|3A|3RIC|2CE|3T|4OM|4R|2DO|2G|2I|3R|4C|4G|2KE|4AI|3T|2ME|4C|3ILY|2N|3360|3C|3D|3G|3V|3X|3Z|2R|3A|3CA|3M|4A|4C|4S|2ST|2T|3HER|4OM|2V|3R|2YD|3RE|2ZZ|1B|2A|2B|2G|2N|3B|2URN|2X|1C|22|2C|2D|2F|2H|2K|2L|2N|2OIN|3N|2P|2Q|2S|2T|3C|1DC|2LS|2M|2O|2R|2T|2USD|2X|2Z|1EAR|2ED|2G|3V1|2I|2LIX|52|2N|3OMY|2R|3C|3MA|3T|3ZAN|2SS|2T|3CH|2VR|2X|2Y|1F|21|2A|2C|3T|2M|2N|2UEL|2YI|1GC|2D|2T|2Z|1HM|1I|2BO|3RE|2C|2D|3A|3LE|3O|2ELD|2F|3TY|2G|2H|2II|2L|3DA|3ES|3L|3M|3ST|2N|3A|4LE|3C|3D|3E|3GER|3K|3N|3OM|3S|3U|2O|2RA|3E|3O|3U|2S|3H|3T|2T|3C|3FI|3T|2U|2WA|2X00|1JB|2C|2T|1K|2GARY|2PEPE|2X|1L|2AG|3ME|3P|3S|4H|5C|2C|2D|3C|3T|2EPE|3TA|3X|2G|2IC|3GHT|3K|3NU|3P|3X|4X|2L|3W|2M|3C|2N|2O|3AT|3KI|5M|5X|3OF|4R|3RK|5Y|3T|3VM|3W|4P|3YX|2P|2R|3BRG|3S|2S|2T|2UID|3RRY|3T|3X|4B|4T|3Z|2VR|2X|2Y|2Z|1M|2B|2C|2E|3X|2G|2L|2T|1N|2B|2C|3T|3Y|2D|3Z|2F|2K|2L|2O|2P|2SA|2TB|2X|2Z|1O|2A|3M|2C|3V|2DL|2F|3O|2GE|2IN|2L|3D|3O|2MO|2N|3E|3S|3T|3Z|2OD|4C|3M|3X|2PA|2R|3A|3CE|5C|3E|4X|3K|3M|3S|3T|4H|5B|2TA|3O|2UR|2X|3AI|3D|3E|3F|3T|3V2|3Y|1P|2AD|2C|2FT|2IS|1R|2A|3C|3X|3Z|2C|2D|3X|2E|3C|4NX|3D|3E|4D|4LA|3L|3N|4S|2F|2GST|3X|2IC|3N|2K|3T|2LONG|2M|2N|3T|2OG|4E|5X|4GY|3NK|4T|3YO|3ZE|2P|2R|2SP|3T|2TC|3N|3S|2V|2WC|2XETH|2Z|3SS|1S|2BT|2C|3C|2HN|2M|2N|2T|3C|2W|1T|2B|2C|2G|2I|2K|2M|3O|2N|2O|2P|2R|3B|3C|2S|2T|2UM|2VT|2W|2X|3T|1UBAO|2CK|2D|2EL|2FU|2JIN|2KU|2L|2MO|2N|3C|4H|3D|4C|4P|4X|4Z|3K|2R|3U|3Y|4X|2S|3DC|3E|3ION|3O|2TC|3URE|2ZE|3N|3Z|1VT|1WATCH|2B|2C|2T|2W|1X|2B|2C|2DX|2F|2I|2P|2S|2T|2Y|1YD|2N|2P|2Z|3NFT|0G1X|13|150|1999|1AC|2D|2FA|3I|2GA|2I|3A|3N|4S|2J|2KH|2L|3A|4TA|4V1|4X|5Y|3EON|3I|3O|3T|2M|3B|4IT|4L|3E|4C|4FI|4IN|4R|4X|3I|3MA|2N|3A|2P|3C|2RD|3I|3K|3T|4S|3U|4DA|3WIF|3Y|2S|3DAO|3G|3P|3TRO|2T|3E|3SBY|2U|2ZE|1B|2A|2C|3R|2D|2E|3X|2G|2IT|2K|2L|2O|3T|3Y|2PT|3U|2RC|2T|3C|2URN|2X|3T|2YTE|1C|2AKE|2C|2ME|2N|2OIN|3TI|2R|2W|1DAO|2C|3C|2DY|2E|2L|2O|3GE|2R|3T|2S|3C|2T|2X|1E|2A|3R|2C|3KO|2EQ|2GE|2IST|2KKO|2LATO|3O|2M|3A|3G|3INI|3S|3Z|2N|3E|3I|4E|4X|3S|4LR|3X|2O|3D|4B|3J|3L|3N|2P|2R|3A|3O|2S|3E|2T|3A|3H|3X|2X|2ZY|1F|2AL|3RM2|2CE|3S|2I|2LY|2N|2T|2UN|2X|2Y|1G|2AVAX|2C|3M|2G|2H|2M|2OLD|2P|3T|2R|2S|2T|3K|4N|1HA|2C|3OLD|2D|2NY|2O|3ST|5M|3UL|2ST|3Y|2T|2UB|2X|1IAC|2B|2C|3T|2F|3T|2G|3A|3X|2M|3MER|2N|3GER|3OA|3UX|3ZA|2O|3T|2V|3E|2Z|1JC|1KF|2I|1LA|3X|2C|3H|2D|3R|3S|3X|3Y|2E|3EC|2F|3T|2I|3DE|3NK|4T|2M|3R|2N|2OBAL|4E|3S|2Q|2R|2S|2T|2X|2YPH|1M|2A|3C|3T|2B|3L|2C|3N|3OIN|2EE|3X|2FAM|2I|2L|2M|3T|2NG|3T|2PD|2R|3X|2S|2T|3O|3T|2USD|2X|1N|2BT|2C|2D|2FT|2G|2J|2NX|2O|3ME|2R|2S|2T|3O|2US|2X|2Y|1O|2A|3L|4S|3T|2B|2C|2D|3E|3L|3S|3Z|2ETH|2F|3F|3X|2G|3O|3U|2IN|2KU|2L|3C|3D|4EN|4X|4Y|3F|3OS|2M|32|3A|3D|3T|2NE|2O|3CH|3D|3GLY|3N|2PX|2RA|3EC|2S|3S|3T|2T|3EM|3G|3X|2V|3I|3T|2W39|2YOO|2Z|1P|2AWS|2BP|2CX|2KR|2L|3X|2N|2O|2PT|2S|2TG|2U|3INU|2X|1Q|1R|2ACY|3IL|4N|3PE|3V|3YLL|2BE|3T|2C|2E|3ARN|3EN|5T|3G|3LF|3XIT|3Y|2FT|2G|2ID|4Z|3MEX|3N|2L|3C|2M|3D|2N|3D|2O|3K|4KY|4X|3N|3W|4TH|2P|3L|2S|2T|2UM|4PY|2V|3E|2W|3I|2X|1S|21|2C|2E|2HIBA|2I|2KY|2M|2PI|2R|2TBSC|3C|3ETH|3S|4OL|3T|2WAP|3IFT|2X|2Y|3S|1T|2A6|3I|3VI|2BOT|2C|3OIN|2E|2F|3O|2H|2IB|2K|2N|2ON|2R|2SE|2X|1UAC|3P|3R|4D|2C|3CI|2E|3SS|2I|3LD|3SE|2LF|2M|2N|3S|2P|2SD|4T|2T|1VC|2E|2R|2T|1W|2D|2GW|2T|1X|2A|2C|2E|2T|1YEN|2M|3NET|3REW|2RO|2SR|1ZB|2E|2IL|2LR|2ONE|2T|2X|0H2O|3N|13O|1ABIBI|2C|3HI|2HA|2I|3R|2KA|3KA|3U|2L|3F|3LO|3O|2M|3I|3S|4TR|2N|3A|3D|4Y|3U|2O|2PI|2RAM|3D|3E|3RYP|3T|2SH|4AI|4T|3UI|2T|3AY|3CHY|3I|2US|2VOC|3Y|2WK|2Y|3YA|2Z|3E|1B|2AR|4X|2B|2C|2D|3C|2E|2IT|2N|2O|3T|2RS|2T|3C|2X|1C|2C|2T|2XP|1D|2AC|3O|2G|2N|2RN|2V|2X|1E|2AL|3RT|5R|3T|3VEN|2C|3T|4A|2DG|4E|2EL|2FI|2GG|3IC|2LIOS|3L|4O|3MET|3PS|2MAN|3ULE|2P|2R|3A|3B|3MES|3O|4ES|2T|3A|3H|2X|3C|2Z|1F|2I|3L|2T|1GET|2HG|2O|3LD|2PT|2S|2T|1H|2EM|2GTTG|1I|2BAKC|4YC|3IKI|3S|2D|3U|2ENS3|54|2FI|3LUF|2GH|2H|2KARI|2LL|2MAYC|3E|2NA|3T|3U|2OD|4BS|2PP|2RE|2T|3BTC|3OP|2VE|2X|1K|2B|2C|2DOGE|3X|2G|2N|1LC|2D|3Y|2M|2N|2P|3R|3T|2S|2T|2X|1MC|2D|2KR|2N|3D|3G|2P|2Q|2R|3N|2ST|2T|3T|2X|1NB|2C|3N|2S|3T|2T|3R|2X|2Y|2ZO|1O|2A|2BA|3BES|3O|2CAI|2D|3L|2GE|2ICHI|2KA|3K|2L|3A|3D|4EX|3Y|2ME|3I|2N|3EY|3K|3OR|2OF|3K|3P|2P|3PY|3R|2RD|3SE|3US|2S|3HI|3KY|3TAI|2T|3N|3T|2USE|2W|3L|1P|2AD|3Y|2B|2C|2L|2N|2O|2T|2X|2Y|1QR|2T|2X|1RB|3E|2CC|2D|3G|2M|2O|2TS|1SC|2F|2N|2P|2S|2T|2UI|4TE|1T|2A|2B|2C|2D|3F|2E|3R|2M|3L|3OON|2N|2O|2R|2T|2X|2Z|1UAHUA|2B|3II|2C|2DI|2GE|3O|2H|2M|3AI|3P|2ND|3NY|3T|2R|2S|3D|3H|3KY|3L|2T|1VC|3O|2E|32|2H|2I|2N|3T|2T|1WC|2L|2T|1XA|2C|2D|2RO|2T|2X|3H|1YBN|3RID|2C|2DRA|4O|5P|2GH|2N|2P|3E|4R|5D|5S|4S|3R|2S|2T|2VE|1Z|2D|2M|2N|2T|0I0C|17|19C|1AG|2I|2M|1B|2ANK|3T|2ETH|3UR|2FK|3N|3R|2G|2IT|2NB|2P|2S|2TC|1C|2A|3P|3SH|2B|2C|2E|2G|2H|3I|3N|3X|2LICK|2N|2OB|3M|3N|4S|3O|3S|2P|2SA|3T|2T|2X|1D|2AC|3P|2C|2EA|3FI|3X|2H|3UB|2IA|3CE|2K|2LE|2M|2NA|2O|3L|3RU|2RT|3X|2T|3T|2V|2X|3M|3S|2YP|1EC|2TH|1F|2C|2IT|2LT|2T|2UM|3ND|2X|1G1|2CH|2G|2I|2NIS|2TT|2U|3P|1HC|2F|2T|1IC|1JC|2Z|1LA|2C|3T|2K|2T|2V|1MBTC|2C|2E|2G|3NAI|3Z|2I|2L|2MO|2O|2P|3ACT|3CH|4N|3ER|3S|3T|2S|3T|2T|2U|2VR|2X|1N|2ARI|2B|2C|3AKE|3NT|3P|2D|3EX|3I|4A|3U|3Y|2E|3RY|3S|3T|3X|2F|3C|3I|4NI|3LR|3O|3RA|3T|4T|3X|2G|2J|2K|2N|3BC|3OU|2O|2P|2RT|2S|3ANE|3C|3N|3P|3R|3T|4AR|3UR|5C|2T|3D|3ER|5N|3L|3O|3R|3X|2U|3INU|3KO|3S|2V|3C|3I|4C|3OX|3X|2X|3M|3T|1O|2C|2EN|3X|2I|2N|3C|3X|3Z|2P|2SHIB|3T|2T|3W|3X|2U|3X|2V|3T|2WN|1P3|2AD|2C|2DN|2L|2MB|2OR|2SX|2T|2UX|2V|3OLD|2X|1Q|250|2C|2N|2Q|2T|1RA|2C|2ENA|2IS|2L|2ON|2T|2YDE|1SA|2DT|2G|2H|3I|3ND|2IKC|2KR|3Y|2L|3AMI|3M|2P|2R|2SP|2T|3EP|1TA|3M|2C|2EM|2F|2G|3R|2HEUM|2L|3R|2M|2OC|2R|2SB|2U|2X|2Z|1UNGO|2S|3D|2X|1VAR|2C|2I|3P|2N|2Y|2Z|1W|2T|1X|2C|2P|2S|2T|1YKYK|1ZA|2E|3R|2I|2X|2ZY|0J8T|19BC|1ACK|3S|3Y|2DE|4C|2IHO|2KE|2M|2N|3E|2R|3ED|3Y|2SMY|2WS|2Y|1BOT|2S|2X|1C|2B|2C|2G|2O|2R|2T|1DC|1ED|3ALS|2ET|2FE|3F|2LLY|2M|2N|2RRY|2SUS|2T|3TON|2UR|2W|3EL|2X|1FI|3N|3VE|1GLP|2N|1IAOZI|2B|2F|2M|2ND|2O|2ZZ|1K|2C|2L|1LP|1M|2C|2PT|2T|2Z|1NB|2GL|2S|2T|2X|2Y|1OB|3S|2E|3Y|2HM|2INT|2JO|2K|3ER|2LT|2NES|2OPS|2Y|3S|3T|1P|2AW|2D|2EG|2GC|2YC|3X|1RIT|2T|1SE|2M|2OL|2T|1T|2C|2O|2S|2T|2X|1UDGE|2GNI|2I|3CE|2L|3B|3D|2MBO|3P|2N|3O|2P|3I|2R|2SDC|4T|2V|1VL|2Y|1W|2L|0K21|2G|1AAS|2BOSU|3Y|2C|3Y|2G|2I|3KEN|3NET|2KA|3I|2L|3A|4M|3DI|3I|3LY|3M|2M|3PAY|2N|3G3N|4AL|2P|3U|2R|3ATE|3EN|3MA|5D|3T|2S|3TA|2T|3A|4NA|3Z|2U|2VA|2WA|2YI|1B3|2C|2D|2OND|3T|3X|2R|2T|3C|2X|1C|2AKE|3L|3SH|3T|2CM|3PAD|2H|2S|2T|1DA|3G|2C|2G|2IA|2OE|3GE|2X|1EANU|2C|2D|2EP|3S|2I|2K|3E|4C|2L|3PIE|2MA|2N|3NEL|3SHI|2P|2RMIT|2TAN|2X|2Y|3C|4AT|3FI|3T|1FC|2I|2R|2T|2X|1GC|2O|2T|1HM|1I|2AN|2BA|3SHI|2CK|4S|2F|2KO|2LLER|3T|2M|3BO|3CHI|2N|3D|3E|3G|493|4B|4F|4U|4Y|3T|3U|2RA|3BY|3O|2SC|3HU|2TA|3SU|3TI|4Y|2WI|2ZUNA|1KO|2T|1LAP|3Y|2C|2D|2EE|3VA|2IMA|3ST|2K|3S|2O|3N|2P|2T|2UB|2V|1MA|2C|2D|2L|2ON|2X|1NC|3L|2DC|3M|3X|2FT|2G|3N|2IGHT|3NE|2J|2OB|3T|3W|3X|2S|2T|3O|2W|1OBE|3O|2DA|2GE|2I|3N|4B|3P|2JI|2K|3O|2L|3ION|2M|3O|3P|2N|3G|3O|2RE|4C|3RA|2TO|2Y|2Z|1P3R|24R|2AD|3PA|2C|2HI|2L|2OP|1RAK|3TOS|2B|2C|2D|2EDS|3ST|2IDA|3PTO|2L|2M|2N|2O|3M|4E|3NE|2P|2RX|2T|2U|2X|1S2|2C|2H|3IB|2M|2N|2P|2S|2T|2WAP|2YS|1T|2C|2K|2N|2O|3N|2S|2T|2X|1UB|3E|3O|4S|2E|2JI|2KU|2MA|3U|2NCI|2R|3O|3T|2S|3A|3D|3H|2V|1VERSE|2I|2NT|2T|1WAI|3TT|2D|2ENTA|2H|2IK|2S|2T|1XA|2C|2USD|1YCC|2L|2OKO|2TE|2UB|2VE|1ZC|2EN|0L2|2DAO|13P|2USD|17|1A|2B|3RA|3S|3X|2CE|2DA|3YF|4S|2EEB|2I|3KA|2KE|2LA|2MB|4O|2NA|3C|3D|4B|4S|3E|2O|2R|3IX|3O|3RY|2S|2T|3TE|3X|2UNCH|2VA|4X|3E|3ITA|2W|2X|2YER|2Z|3IO|1BA|2C|2K|2L|3OCK|2R|2T|3C|2XC|1C|24|2ASH|2C|2D|2G|2K|2MG|3S|2P|2R|3O|2S|3N|2T|2WP|2X|1DC|2FI|2M|2N|2O|3GE|2X|3G|2Z|1EA|3D|3F|3G|3N|3SH|2D|3U|2E|3T|2G|3O|2IA|2LE|2MC|3D|3N|3O|4N|2N|3D|4A|4S|3FI|3IN|2O|3S|3X|2PA|3EN|2SS|4F|2T|2U|2V|3E|4LG|4R|5J|3L|2X|3I|2Z|3GI|1F|2C|2G|2I|2NTY|2T|2W|1GBT|4Q|2C|3Y|2D|2O|3LD|3T|2R|2X|1HB|2C|2D|2INU|2T|1IB|3ERA|5O|3FX|3RA|4E|2C|3K|3O|2D|3ER|2EN|2F|33|3E|3T|2GER|3HT|3MA|3O|2KE|4C|2LA|2ME|4X|3O|3X|2NA|3DA|3EA|3G|3K|4A|4C|4FI|3Q|3U|3X|2ON|2PC|3S|2Q|3D|3R|3UI|2R|2S|3A|2T|3E|3H|4O|3ION|3T|2V|3E|2XX|2Z|3A|4RD|3D|1K|27|2C|2D|2N|2SM|2T|2U|2Y|1LAND|2G|2ION|1M|2AO|2C|3H|2EOW|2R|2T|2WR|2XC|2Y|1N|2C|2D|3RY|3X|2K|3C|2L|2R|2T|2X|1OA|3N|2BS|2C|3C|3G|3I|3K|3O|3US|2DE|2F|3I|2G|2IS|2KA|3R|2L|3A|3C|2N|3G|4FU|2OK|4S|3M|3N|4G|3P|4Y|3T|4EX|2PES|2RD|4S|4Z|3Y|2ST|2T|3ES|4U|3TO|4Y|3US|2UD|2V|3E|4LY|2WB|2X|2YAL|1P|2C|2I|2K|2L|2NT|2OOL|2T|2V|2Y|1Q|28|2BTC|2D|3N|3R|3X|2R|2TY|1RC|2G|2N|1SC|2D|3OGE|2ETH|2HARE|2K|2P|2S|2T|3AR|2V|2WAP|1T|2A|2B|3C|3TC|3X|2C|3C|3D|3H|3P|3R|3U|3X|2D|2E|3X|2G|2H|3N|2K|2NM|2O|3V1|42|2PC|2R|3BT|2S|2T|2X|2Z|1UA|2C|3A|3HOW|3K|4Y|5B|3Y|2DO|2FC|3FY|5G|2IGI|3S|2LU|2M|3A|3I|2N|3A|4R|4T|3C|4H|3E|4S|3G|3R|2PIN|2S|3D|3H|2T|2X|3O|3Y|1VG|2IP|2L|2M|2N|2X|1WC|2F|1X|2C|2F|2T|3O|1YB|2C|2F|3E|2K|2L|2M|2N|3K|3X|2O|2QD|2RA|2TX|2UM|2VE|2X|3E|1Z|0M1|12O|187|1AC|2DANA|3C|3OG|2EP|2F|2G|3A|3E|3IC|5F|5K|5V|4K|3NET|2HA|2I|3A|3D|3L|2KE|3I|2LL|4Y|2MAI|2N|3A|3C|3DOX|3E|3GA|3NA|3TA|4LE|2P|3C|3E|3R|3S|2R3|3CO|3E|3I|4O|3K|3LEY|3MAJ|3O|3S|44|4C|4H|3T|4K|3U|3V|4IN|3X|3YJ|2S|3A|3K|3P|3Q|3S|3TER|3YA|2T|3A|3CH|3E|3H|3IC|5X|3PAD|2U|2V|3IA|2W|2X|3I|3R|3X|2Y|3P|2ZC|3I|3ZE|1B|28|2ASE|2CASH|3C|2E|3T|2F|2I|3T|2L|3C|3K|2M|2N|2ONK|3T|3X|2P|2RS|2S|2T|3C|3X|2X|1C|2ADE|3P|3R|3SH|3T20|3U|2B|2C|2D|2ELO|3UR|2F|2G|2H|3C|2I|3V|2LB|2N|2O|32|2P|3C|2RC|3N|3T|2S|2T|2U|3SD|2V|1DA|3I|3O|2B|2C|3L|2DN|2F|2H|2I|3CE|2M|2N|2R|2S|2T|3K|2U|3S|2X|3H|1E|2AN|2B|2C|3H|4A|3I|2D|3I|4A|4C|5O|4T|2E|3D|3R|3T|2F|3A|2GA|2L|3B|3D|3I|3LO|3O|4S|3T|2M|3E|4AI|4ME|4S|4T|2NGO|3LO|2OW|4G|4IF|2PAD|2R|3CE|4U|3I|3KLE|2SA|3G|3H|3SI|2T|3A|4C|5R|4F|4G|4L|4N|5O|4PK|4Q|4S|4T|4V|4X|3EOR|4R|3FI|3H|3I|4S|3M|3O|4LD|3RO|2U|2V|3R|2W|3TWO|2X|3C|3P|2ZZ|1F|21|2AM|2C|2ER|3T|2G|2I|2O|2PS|2S|2T|3U|2UND|2X|1G|2AMES|3R|2D|2G|3T|2KL|2LC|3D|2N|2O|3D|2P|3T|2T|2UL|2X|1HAM|2C|2LX|2P|2T|2UNT|1I|2A|2B|3O|3R|2C|3E|3KEY|3RO|2DAI|4S|3N|2E|2F|2G|3MIG|2KS|2L|3E|4I|3K|42|3LI|3O|2M|3I|4R|3O|2N|3A|3C|3D|4EX|4S|3E|4X|3I|4ON|3O|3S|3T|4ME|4YS|3U|4TE|3X|2O|3DIO|3TA|2R|3C|2S|3A|3HKA|3S|3T|2T|3C|3H|3X|2V|3A|3RS|2X|2Y|1JT|1KC|2EY|2ONG|2R|2T|2USD|1L|2A|2D|2GC|2ITE|2K|2N|3K|2OKY|2S|2T|3C|3PX|2XC|1M|2A|3I|3ON|3PS|2C|2ETA|2F|2G|2IT|2NXT|2O|2PRO|2S|3C|3S|2T|3M|2UI|2VG|2X|3IV|3VI|2Y|1N|2B|2C|2D|3CC|3E|2E|3T|2FT|4S|2G|3O|2I|2M|2R|3B|3CH|2S|3T|2TC|3G|3L|3O|3P|2V|3M|2W|2X|2Y|2Z|1O|2AC|3R|3T|2B|3I|4C|4E|4LE|3U|3X|3Y|2C|3HI|3O|2D|3A|4I|3C|3EL|4X|3UM|3X|2E|3TA|2F|3I|3OLD|2G|3U|3X|2H|2I|3N|2JO|2K|2L|3A|3K|2M|3A|2N|3A|4V|3ETA|4Y|3F|3G|420|3I|4E|3K|4E|5Y|4U|3O|3S|4T|5A|3T|4E|2O|3I|3LYA|3N|4C|4D|4ED|5R|5Y|4R|3O|3V|3X|2PS|2RA|3E|3OS|3PH|3RA|3SE|2S|2T|3A|3G|3I|3O|2UTAI|2V|3D|3E|4R|4Y|4Z|3ON|3R|2W|3A|2Z|1P|23|2AY|2C|2D|2G|2H|2I|2L|3US|3X|2M|2RO|2S|2T|2WR|2X|3T|1QL|2ST|1R|2BOB|2CH|3R|2F|3OX|2HB|2I|2K|2N|3A|2P|3EPE|2S|3A|2T|2UN|2V|2X|3B|2Y|1SA|2B|2C|3P|3T|2D|2G|3O|2HD|3IB|4P|2N|2OL|3T|2P|2Q|2R|2T|3O|2U|2WAP|1T|2A|2B|3C|2C|3MN|3N|2D|2EL|2G|2H|3D|3N|2IX|2K|2L|3M3|3X|2N|2O|2P|2R|3A|3C|3G|3M|3X|2S|3H|2T|2V|3T|2W|2X|3LT|2Y|2Z|1U|2BI|2DOL2|3RA|2E|2LTI|5V|2MU|2N|3CH|3ITY|2RA|2SD|3E|3IC|3K|3T|2T|3E|2U|2ZZ|1V|2C|2D|3G|2EDA|2G|2I|2L|2P|2RS|2U|2X|1W|2AR|3T|2C|3C|1X|2C|2M|2NT|2RP|2T|3C|2W|2X|2Z|1YB|2C|3E|2DFS|2ID|2L|3O|2NE|2O|3BU|2RA|3IA|3O|4O|2ST|2T|3H|3V|1ZC|2G|2K|2M|2R|2X|0N0031|11|13DR|17|18V|1ABOX|2C|2DA|2FT|2H|2KA|2LS|2M|3E|4C|3I|3O|2N|3A|4S|3J|3O|2O|3S|2P|2RCO|2S|32|3H|3SR|3TR|2T|3ION|2UT|2V|3C|3I|4A|4B|3X|3Y|2WA|2X|2ZAR|1BABSC|3I|3R|2C|2IT|2L|3U|2NG|2OT|3X|2P|2R|2S|2T|1C|2ASH|2C|2DT|2O|3P|3R|4AI|3V|2P|2R|2T|1D|2AU|2C|2LC|2N|2OGE|2R|2X|1EAL|3R|3T|2BL|3U|2C|2ER|3T|2F|2I|2KI|3O|4IN|4S|2MO|3S|2O|3G|3K|3M|3N|3S|3X|2PT|2RD|3F|3O|3VE|2SS|3T|2T|3C|3KO|3Z|41|2U|3ROS|3TR|5O|2VA|3ER|2W|3B|3G|3M|3O|4S|3S|3TON|2X|3A|3BOX|4T|3M|3O|3T|4EX|3XO|2ZHA|1FAI|2CR|2D|2E|2N|2P|2T|311|3ART|3B|4S|3D|3E|3I|3L|3N|3P|3S|3T|3X|4HI|3Y|4P|2UP|2XC|2Y|1GA|2C|2IN|2L|2M|3I|1HCT1|2T|1IBI|2C|3E|4C|2F|3T|4SY|2HAO|2I|3FI|2K|2M|3FA|2N|3JA|5Z|3KY|3O|3U|2OB|3X|2T|3O|3RO|5E|5G|2X|2ZA|1KA|2C|3LC|2N|2T|1LC|32|2G|2INK|2S|2X|1MB|3TC|2C|2D|2H|2K|3R|2R|2S|3P|2T|2X|1NB|2C|2I|2N|2T|1OA|3H|2BL|2DE|3IS|3L|2IA|3S|3Z|2KA|3U|2LA|2M|2NE|2O|3T|2R|3A|3D|3MIE|2S|3N|3O|2TE|2V|3A|2W|2X|3B|1PAS|2C|2ER|2ICK|2LC|2M|2T|2X|3S|1RB|2C|3H|2FB|2G|3Y|2K|2M|2N|2O|2P|2S|2V|3E|2X|1S2DRP|2BT|2D|3X|2FW|2H|2I|2K|2P|2R|2S|2TE|2UR|4E|1T|2B|3C|2C|3C|2D|2G|2K|2M|2O|2R|3N|2S|2VRK|2WK|2X|2Y|1U|2A|2B|3IS|2DE|4S|2KE|2LS|2M|3I|2R|2SA|3D|2T|3GV2|3S|2X|1VA|2C|2DX|2G|2IR|2L|2OY|2S|3T|2T|2X|2ZN|1WC|3N|2P|2S|1XC|2D|3T|2E|2M|3C|2N|2RA|2S|2T|3I|3T|4Y|1YAN|4TE|2BBLE|2C|3REC|2E|3X|2M|2N|2X|2ZO|1ZC|2DX|2E|2L|2O|0O3|14DX|1AK|2S|3C|3IS|2TH|2X|1BEMA|2I|3TS|2OT|2ROK|2S|3R|2T|3C|2X|1C|2AI|3VU|2B|2C|2D|2E|3AN|5T|2ICAT|2L|2N|2P|2T|3A|4X|3I|3O|4C|4IN|2W|2X|1DC|2DZ|2E|2GN|2IN|2MC|2N|3T|2S|2X|2YS|1F|2BC|2C|3R|2E|2N|1G|2CINU|2D|2GY|2N|2O|3D|2SM|3P|2T|2V|2Y|2Z|1H|2ANDY|2M|2O|1ICOIN|2L|3D|2N|2O|1JA|2X|1K|2B|2G|2LP|2OIN|2S|3E|2T|1LAND|3S|2DSF|2E|3A|2IVE|2OID|2T|2V|2XA|2Y|3MP|1M|2A|3X|2C|2D|2EGA|2G|3C|2I|3C|2MI|2NI|4A|4X|3OM|2T|2V1|2X|1N|2AM|2C|2DO|2E|3S|3X|2G|3AS|2I|3ON|3T|2L|3INE|3Y|2NO|2OT|2S|3TON|2T|2US|2X|1OE|2GI|2KI|3S|2RC|3T|2T|2W|1P|2A|3IG|2C|3T|2EN|4GO|4RI|4X|3PE|3S|3T|3X|2HX|2INU|3UM|2MND|2N|3N|2P|2S|3C|3EC|2T|3C|4M|3I|4G|4ON|2U|3L|2V|1RACLE|3I|4X|3O|3RE|2B|3IS|3K|3R|3S|3T|2C|3A|2D|3I|42|4FI|3S|2E|3O|3T|2GA|3T|2I|3GIN|3ON|2LY|2M|3E|2N|3J|2O|3C|3P|3X|2S|2T|2V|2YX|1S|276|2A|3K|2C|2EA|4N|3TH|2F|2HI|2K|2L|2MO|2QTH|2S|2T|2WAP|1T|2B|2HR|2K|2N|2O|2SEA|2X|1UCHI|2D|2R|2SD|4C|3E|2T|1VC|2N|2O|2R|1WC|2D|2L|2N|1X|2AI|2B|3T|2D|2EN|2M|2S|2T|2Y|32|3C|1YS|1ZG|2K|2MPC|2O|3NE|2P|0P202|2PS|13D|1404|1AAL|2BLO|2C|3E|3M|4AN|3OCA|3T|2D|2F|2GE|2I|3D|3NT|2K|2L|3AI|3ET|3G|3LA|3M|4Y|2M|3P|2N|3D|4A|5I|4O|5P|3GE|3IC|3O|2PA|3ER|3I|3PAY|2R|3A|4B|4L|5L|4S|4W|3ETO|3I|3LAY|3MA|3Q|3T|2S|3C|3G|3L|3S|2T|3EX|3H|2VIA|3O|2W|3S|3TH|2XEX|3G|3U|3W|2Y|3B|3CON|3N|3P|3S|3T|3U|3X|2ZZI|1BAR|3SE|2C|2ET|2IRB|2L|3K|2Q|2R|3V1|2T|2X|3V1|1C|2C|3M|2E|2H|3S|2I|2L|2M|2N|3T|2O|3IN|2R|2S|3P|2X|1D|2A|3TA|2C|2D|2EX|2F|2OG|4E|2T|2X|1EA|3CHY|3K|3R|4L|3S|2C|3L|2EL|3PA|4O|4S|2FI|2G|3S|2IPEI|2KC|3O|2L|2M|2NC|3DLE|3G|4YX|3IS|3TA|2OPLE|3S|2PC|3E|42|4AI|4D|4E|4F|4GA|4MO|4PI|4RA|4W|4X|3I|3PA|4ER|3S|2R|3A|3C|3I|3L|3P|3RY|3U|3X|2SA|2T|3F|3G|3H|3L|3N|3O|3S|3T|2USD|2X|1FI|3D|2L|2R|2T|2Y|1G|2ALA|2C|2EN|2F7T|2L|2N|2OLD|2ROK|2T|3S|2U|2X|1HA|3E|3LA|2B|3D|2C|3R|2I|3BA|2L|2M|2N|3X|2O|3NON|3ON|3RE|2R|2S|2T|3C|3R|2V|2X|1I|2AS|2B|2CA|3KLE|3O|2E|2F|2G|3E|4ON|3GY|3S|2KA|3O|2LOT|2N|3CHI|3E|3G|3K|4X|3MO|3O|3U|2O|2P|3A|3I|3L|3T|2RATE|3I|3L|2S|3T|2T|3CH|2VN|3X|2X|3EL|5V|2ZA|3ZA|1JM|1KB|2C|2D|2F|2G|2N|2OIN|2T|1LA|3AS|3C|4E|3I|3N|4ET|3T|4C|4O|3Y|4C|2B|3T|2C|3U|4C|2D|2E|3B|3O|3RF|3X|2F|2G|3R|2I|2M|3T|2NC|3X|2OT|2Q|2R|2S|3ARB|3B|3D|3PAD|3X|2T|3C|3X|4YZ|2U|3G|4CN|3RA|3S1|3TUS|2X|3Y|2Y|1MA|2E|3ER|2G|3T|2M|2NT|2ON|2PY|2TN|1NC|2D|3C|3R|2FT|2G|3N|2K|2L|2ODE|2T|2X|2Y|1OA|3I|2C|3C|3KET|3O|2D|3IUM|3O|2E|2G|3AI|2INTS|2K|3EM|4R|3O|3T|2L|3A|4R|3C|3I|4S|3K|4ER|3L|3NX|3S|3VEN|3X|3Y|4X|2M|2N|3D|3KE|3YO|3ZU|2O|3DL|3H|3L|4X|5T|4Z|3P|2P|3C|4AT|3E|3K|3O|2R|3A|3K|4E|3T|43|4AL|4O|4U|4X|2S|3EX|3I|3Q|3S|3T|4C|2T|3S|3TER|2U|2WELL|4R|3R|1P|2AD|3Y|2BLZ|2C|2I|3ZZA|2L|2M|2N|2OVR|2P|2R|2S|2T|2Y|1QT|1RA|3RE|2B|2C|3H|3L|3M|3Y|2DS|3X|2E|3D|3M|4E|4IA|3S|2FT|2G|2I|3A|3DE|3MAL|4E|3NT|5S|3SM|5A|3X|2L|2M|3X|2NT|2O|3B|3C|3D|3GE|3M|3OF|3P|4C|4S|3S|3T|4EO|4O|5N|3UD|3XI|2P|3S|3T|2Q|2S|2T|3C|3G|2V|3C|3S|2X|3Y|2Y|1S1|2B|2C|2D|2EUD|2F|2G|2I|3LOC|2K|2L|3IP|2M|2OL|2P|3S|2T|3AKE|3N|2UB|2WAP|2Y|3OP|1T|2A|3S|2C|2D|2ERIA|2F|2H|2I|2N|2O|3N|3Y|2P|2R|2T|2U|2X|1UFETH|3F|4IN|2GAI|3L|2LI|3SE|2MA|3BAA|3LX|3P|2N|3CH|3DIX|4U|3K|2PA|3S|2RA|3E|3R|3SE|2SD|3H|4I|3SY|2T|2X|1VFYBO|2P|2T|2U|1WAR|2H|2INGS|2ON|2R|2T|1X|2B|2C|2G|2I|2L|2P|2T|1YC|2E|2I|2LNT|3ON|2M|3E|2N|2P|2Q|2R|3AM|3K|3O|2T|3H|2USD|1ZM|2P|2T|0Q1S|12C|1A|2C|2NX|2RK|2SH|2U|1BAO|2C|2IT|2K|2T|2U|2X|2Z|1C|2H|2N|2O|2X|1DC|2ROP|2T|2X|1FI|1I|2E|2SWAP|1KC|2NTL|1LC|2INDO|1MALL|1NT|3R|3U|2X|1OBI|2M|2OB|2RA|3PO|1QBC|2Q|3F|1R|2DO|2K|2L|2P|2T|2X|1SLV|2P|2R|1TC|3ON|2F|2L|2O|2UM|2Z|1UA|3CK|3M|3NT|3RTZ|3SA|2B|3E|2ICK|3DD|3N|4T|3Z|2O|2ROZ|2SD|1VT|1WAN|3RK|2C|2LA|1XC|0R1|12R|134P|2FI|2T|14RE|1AB|3BIT|3I|2C|3A|3EFI|3ING|2D|3AR|3I|4O|3R|2FT|2GE|2I|3D|4ER|3F|3L|3N|4C|4I|3SE|3T|3ZER|2K|3E|3U|2M|3A|3EN|3P|2NKER|2P|3TOR|2RE|3I|2STA|2TING|4O|3S|2VE|4N|2WG|2Y|3S|2ZE|3OR|1B|2C|2D|3T|2IES|3F|3S|3T|2LS|3Z|2N|3B|2P|2R|2T|3C|2UNNY|2W|2X|3S|2Y|1C|220|2C|3C|2G|2H|2KT|2M|2N|2OIN|2T|2X|1D|2C|2D|2EX|2F|2GX|2N|3T|2O|2PX|2R|2S|2T|2X|1EA|3CH|3L|4M|5S|4Y|3P|4ER|3U|2BL|3US|2C|3OM|2D|3C|4O|3DIT|3FEG|3I|3LC|3N|3O|2E|3F|3LT|2F|3I|3UND|2GENT|2HAB|2I|3GN|2KT|42|2L|3AY|3I|3VT|2M|3CO|3E|3IT|2N|3A|3BTC|3C|3E|4C|3Q|3S|3T|4BE|2P|3O|3UX|2Q|2S|3T|2T|3A|4IL|3H|42|3IRE|2U|3NI|2V|33L|3A|3E|3O|4AI|4N|3U|3V|2W|2X|1F|2CTR|2D|3B|2G|2I|2KJ|2L|2OX|2R|2T|2UEL|2X|1GC|2EN|2OLD|2P|2T|1HEA|2INO|2OC|2P|1IA|2B|3BIT|2C|3E|3H|3K|2DE|4MY|2F|33|3I|2GEL|2K|2L|2M|3BIT|2N|3G|4X|3IA|3U|2O|2P|3AX|3O|3T|4O|2SE|4P|3ITA|2TE|3O|3Z|2YA|2ZE|1JV|1KC|2I|2N|2R|2T|1LB|2C|2M|2OOP|2T|2X|2Y|1MATIC|2C|2ESH|2OB|2PL|2RK|2S|2T|2V|1NB|3W|2C|2D|3R|3X|2S|2T|3B|2X|1OAD|3R|2B|3ET|3IN|2C|3K|42|4ET|4I|4Y|3O|2DAI|2E|2G|2I|2K|3O|2LS|2ME|2ND|3IN|2O|3BEE|3K|3M|3ST|3T|4S|2S|3E|3N|3X|2T|3TY|2UND|3P|3SH|3TE|2VI|2W|3AN|2X|2Y|3A|4L|1PB|2C|2D|2G|2ILL|2K|2L|2M|2S|2T|3R|2UT|2ZX|1RB|2C|2T|1SC|2ETH|2F|2IN|2PN|2R|3V|2S3|2T|3K|2UN|2V|2WETH|1T2|2B|2C|2E|2H|2M|2T|1UBIT|3X|3Y|4EX|2C|2FF|2G|3Z|2LER|2NE|3Y|2P|3X|2SD|3H|3T|2UF|2X|1VC|2F|2LNG|3T|2M|2N|2O|2P|2R|2ST|2T|2X|1WA|3S|2D|2E|2N|2S|1XCG|2D|2O|2T|1YC|3N|2IU|2O|3MA|3SHI|2Z|1ZR|0S2K|14F|18C|1ABAI|3LE|3R|2C1|2F|3E|4S|4T|4X|3LE|3TP|3UU|2I|3L|3TA|4O|2K|3AI|4TA|3E|2L|3D|3E|3LY|3MON|3T|2M|3A|3O|2N|3A|3D|4G|4Y|3I|3JI|3SHU|3TA|4OS|2O|2P|3E|3P|4C|2R|3CO|3OS|2S|2T|32|3A|3OX|4Z|3S|3T|3X|2UBER|3CE|3NA|2V3|3G|3M|1B|2A|3BE|2C|3C|2E|2F|2GO|2IO|2OX|2R|3T|2SC|2T|3C|1C|2A|3LE|3M|3NS|3P|4E|3R|4AB|3SH|3T|2C|3P|2DS|2FX|2H|3O|2IA|3X|2K|2L|3P|2M|2N|3R|3SOL|2O|3IN|3NE|3OBY|3R|4E|3T|4TY|2P|3T|2RAP|3EAM|3IBE|4V|3L|3M|3PT|3T|2S|3X|2T|3K|2Y|1D|2A|3I|3O|2C|3RV|2EX|2L|2N|2O|3G|4E|3PE|2P|2RN|2S|2T|2USD|2X|1EA|3L|4N|3M|3N|3T|2BA|2C|3O|4ND|3RT|3T|2ED|4S|4V|4X|3LE|3N|3R|2FA|2G|2I|3LOR|2KAI|2L|3F|3LC|2M|2N|3ATE|3C|3D|3NO|3SE|4I|4O|5R|3T|2ON|3R|3S|2PA|2Q|2R|3G|3O|3P|3SH|3V|4E|2SSIA|2TH|42|4ER|3S|2X|3Y|1FARM|2C|3P|2D|2F|2G|2I|3N|3T|2L|3OKI|2M|2P|2R|3C|2T|3MX|3Y|2U|3EL|3ND|2X|1G|2B|2DX|2E|2LY|2N|2O|3LD|2P|3T|2R|3OK|2T|1HA|3CK|3DE|3K|4E|3MAN|3N|4G|3RBI|4D|5S|4E|5S|4K|4PE|3UN|2B4|2D|3W|2E|3B|3ESH|3I|3LL|3N|3PE|3RA|3ZMU|2FL|3T|2G|2I|3A|3B|405|42|4AC|5I|5Y|4GF|4IC|4K|4L|4O|4TC|4U|3CO|3DO|3ELD|3FT|3H|3K|3L|4L|5D|3NA|4JA|4O|4T|3P|3T|3V|2K|2L|3D|2ND|2O|3E|3N|3P|4X|3RTY|3W|2PING|2R|3AP|3ED|4K|3OOM|2S|2UB|2VR|2X|1I|2B|3A|2C|2DE|3US|2ERRA|2FT|3U|2G|3N|4A|5T|3T|3U|2L|3K|4R|4T|3LY|3O|3V2|4A|4ER|2MP|4LE|2N|3E|3G|4LE|3S|4O|3X|2P|3HER|4ON|2R|2S|3A|3C|3HI|2U|3UU|2V|2X|2Z|3E|1JCX|1KB|2C|3S|2EB|3T|3Y|2I|3D|3LL|3N|4S|2L|3AY|2M|2PEPE|2R|3B|3IMP|3P|3T|3Y|2T|2U|3LL|2Y|3FT|3M|3RIM|3X|1LA|3M|2B|2C|3L|2EEP|3RF|52|3X|2G|2ICE|5C|3M|4E|3NG|4K|2M|2N|3D|3V2|2OKI|3RK|3TH|2P|3V1|2R|3R|3S|2S|3T|2T|2VX|2X|1MA|3C|3RS|4T|5B|5O|3T|2BR|2C|3W|2D|2ETA|2F|2G|2H|2I|3LE|5K|5Y|2L|3Y|2M|2OG|3KE|3L|4E|3N|3ON|2PF|3L|2R|3AT|3T|4R|2SR|2T|3F|3Y|2U|3DGE|1N|2ACK|3KES|3P|2B|2C|3T|2D|2E|3K|4E|3T|2FTS|2GLS|2IP|3TCH|2K|2L|2M|2N|2OB|3OP|5Y|3V|3W|2PC|3S|2RG|3K|2S|3T|3Y|2T|3R|3VT|2X|2Y|1O|2AI|3K|3R|2BA|3B|3ER|2C|3A|3C|4ER|3KS|3OLA|2DA|3O|2FI|2HOT|2IL|2J|2KU|2L|310|3A|4MA|5B|4PE|4R|5E|4V|3C|4EX|3E|4X|3ID|3KIT|3O|3PAD|3R|3S|4CC|3VE|3X|2M|3A|3M|2N|3AR|3G|3IC|5O|3NE|2ON|2P|2R|3A|2T|3A|2UL|4O|4S|3ND|3RCE|2V|3E|3I|2Y|1P|28DE|2A|3CE|3I|4N|3NK|3RKO|4TA|3T|3Y|2C|3IE|3T|2D|3R|3X|2E|3C|3EDY|3LL|3ND|5C|3PE|3X|2F|3C|2G|3BB|2H|3ERE|3R|4I|3TX|3YNX|2I|3CE|3DER|5Y|3KE|3N|3RIT|3Z|2K|3L|3TR|2LA|2M|2N|3D|2O|3K|3L|3NGE|3ODY|4L|3RE|4T|3TS|3X|2RING|3KL|3T|4S|4Z|2S|2T|2UME|3RDO|4S|2WN|2X|3C|2Y|3RO|1QAT|2G|2L|2R|2T|3S|2UA|4D|4WK|3ID|52|1RBP|2C|3OIN|3X|2EUR|2G|2K|2LTY|2M|2N|3T|2P|2T|2WD|2X|1S|2B|2C|2D|2E|2G|3T|2H|3IB|4P|2LX|2S|2T|3C|2U|2V|2WP|2X|1T|2A|3BLZ|3C|4K|5S|4S|3K|4E|3LIN|3MP|3PT|3R|4C|4K|4L|5Y|4P|4S|5H|4T|5A|3SH|3T|4E|5R|4S|3X|2BU|2C|3N|2D|3YDX|2EAK|3EM|5D|4P|3LLA|3MX|3N|3P|4G|4H|4R|4S|3TH|3WIE|3X|2F|3X|2G|2HR|2I|3C|3K|3MA|4E|3NG|4J|2JUNO|2K|3BNB|3K|2LE|2MAN|3X|2ND|3EAR|2O|3GE|3N|4E|4K|5S|3P|3R|4E|4J|4M|4Y|3S|4MO|3X|2P|3L|3T|2Q|2R|3AKS|4X|4Y|3D|4Y|3EAM|3I|4P|3K|3M|3NGR|3ONG|3P|3S|3X|2S|3OL|3R|3W|2T|2U|3ART|3D|3SDT|2V|2X|2YL|4E|2Z|3EN|3U|1U|2BAWU|3S|2CR|2DO|2GAR|2I|3A|3P|2KU|2M|3MER|3O|2N|3C|3DAE|3EX|3I|3NY|3OLD|3V1|2P|3E|4R|5C|2R|3E|3F|3V|2SD|4E|3HI|2TEKU|4R|2ZUME|1VD|2N|2PN|2S|2T|2X|2Y|1WA|3CH|3G|3MP|3P|4P|4Z|3RM|5M|3SH|3Y|2C|3H|2D|3AO|2EAT|3EP|4T|3TH|2FL|3TC|2G|2H|2IFT|3M|3N|4G|3RL|5X|3SE|3TCH|2M|2OLE|3P|3T|2P|3R|4S|2RV|2T|3H|3S|2U|2YFTT|1X|2C|2DT|2M|2P|2S|2UT|1YA|2BC|3L|3TC|2C|2L|3O|2M|2N|3C|4C|4O|3LEV|3R|3TH|3X|2POOL|2S|1ZCB|0T23|199|1AAS|2B|3OO|2C|2D|2F|2GR|2I|3L|3YO|2J|2K|3I|2LAO|3IS|3K|2MA|2N|3G|4O|3K|2O|3NU|2P|3C|3T|2RA|4L|3I|3OT|3P|2S|3H|3TE|2T|3A|3E|3SU|2U|3C|3M|3R|2VA|2X|1BAC|3NK|3R|2B|2C|3C|3X|2E|2IS|2L|2T|3C|2X|1CANDY|3P|3T|2C|2G2|3C|2H|3AIN|3B|3TRX|2NH|3X|2O|2P|2R|2S|2T|2X|2Y|1D|2E|2FB|3Y|2P|2ROP|2S|2X|1EA|3M|2C|3AR|3H|3RA|2D|3DY|2E|3R|2K|2L|3E|3L|4ER|3O|4S|2M|3CO|3P|2N|3D|4IE|3ET|3FI|3NET|3SHI|3T|2P|2R|3A|4R|3N|3RA|3Z|2S|3LA|5I|3T|4A|2T|3HER|4YS|3RA|3U|1FBX|2C|2I|2L|3OW|2S|2T|2UEL|1GAME|2C|3C|2PT|2T|1H|2ALES|2C|2E|39|3CA|3DAO|3MIS|3N|3O|4S|3TA|3X|2G|2ING|2L|2N|3X|2O|3L|3R|2P|2R|3T|3Y|2S|2T|2UG|2X|1I|2A|3NHE|2C|2DAL|3E|2E|2FI|2G|3ER|5C|3RES|2IM|2K|3I|2M|3E|3I|2N|3C|3KU|3U|3Y|2OX|2P|3INU|3S|4Y|2T|3A|4N|5O|5X|3C|3I|3TY|2USD|2X|1KA|2B|2C|2G|2ING|4U|2MN|2N|2O|2P|2R|2S|3T|2T|2X|2Y|1LC|2M|2N|2OS|2P|2W|1ME|3D|2N|3T|2ON|2RW|2T|3G|1N|2B|2C|2DC|2GBL|2S|3R|2T|1OA|3D|2B|2C|2DAY|2K|3A|4U|3C|3E|4N|3KI|3O|3U|2L|2M|3B|3I|3OE|3S|2N|3E|3I|4C|3NEL|3S|3UP|2OB|3LS|3N|4F|2PC|3G|3IA|3N|2R|3E|3G|3I|4I|3N|2S|3A|3C|3DIS|3HE|4I|2T|3EM|3M|3O|2WER|3N|2X|2YBOX|2Z|1P|2AD|3Y|2C|3ASH|2G|2T|2V|2Y|1QRT|1R3|2A|3C|4E|4N|3DE|5X|3ID|3K|3NQ|4S|3T|3VA|3XIA|4X|2B|3T|3V1|2C|3B|3L|3T|2DC|3L|3S|3T|2EAT|3E|4B|3MP|3T|2G|3I|2I|3A|4S|3BE|4L|3CK|3G|3NI|3O|3PAD|3VIA|3X|2K|2L|2MX|2NDZ|2OLL|3P|3SS|3VE|3Y|2P|2R|2SCT|3T|2TL|3T|2U|3CE|3E|3F|3MP|3ST|3TH|2V|3C|3L|2WP|2X|3C|3WIN|2YB|3C|3X|1SA|2C|3T|2D|2E|2F|2G|2HARE|3P|2L|2N|2R|2UGT|3KA|2X|1T|2C|2K|2M|2N|2T|2U|2V|1UBE|2CKER|2DA|2F|2LIP|2NA|3E|2P|2R|3BO|5S|3T|2S|3D|2T|2ZLA|1VK|2NT|2RS|1W|2C|2D|2EE|4TY|3LVE|3P|2IN|3ST|2LV|2OGE|2T|1X|220|2A|3G|3U|2BIT|2G|2L|2T|1YBG|4S|2C|3OON|2PE|2RANT|3ION|2T|1ZC|2KI|0U8D|1AEC|2T|1BA|2C|2DN|2EX|2I|3Q|2Q|2T|3C|2X|3N|3S|3T|1C|2A|3P|3SH|2G|2H|2JL|2N|2O|3IN|3N|3RE|2T|2X|1DO|3O|2T|1EC|2DC|2NC|2T|3L|1FARM|2C|2FYI|2I|2O|3C|2R|2T|1GAS|2C|2OLD|2T|1HP|1IM|2N|2P|2S|1JENNY|1KG|1LT|3C|3GG|3IMA|3RA|2X|1M|2A|3D|3MI|2B|3R|2C|2I|2K|2MA|2O|2T|2X|2Y|1NAT|2B|3NK|2C|3L|3X|2D|3B|3EAD|3G|3X|2F|3I|2I|3BOT|3C|4E|3DX|3FY|3M|3Q|4UE|3T|4ED|4S|4Y|3VRS|3X|2M|3D|2N|2O|3B|2P|2Q|3T|2R|3C|2S|2W|1OP|2S|1P|2C|3G|3O2|4IN|2DOG|2EUR|2I|2LOAD|2O|2P|2R|3O|2S|2TOS|2UNK|3SD|2X|1QC|1R|2AC|3LS|2FA|2O|2QA|2S|2US|2X|1SAT|2C|3C|3OIN|2DA|4P|3B|4C|3C|3D|3E|4BT|4X|3FL|3G|4LO|3H|3I|3J|3K|3M|3N|3O|3P|3Q|3R|3S|4B|3T|4V|4Z|3U|3V|3X|3Y|3Z|2E|2G|2HARK|3I|4BA|2K|2N|3BT|3OTA|2P|3LUS|2T|3C|3X|2V|2X|1T|2BAI|2C|2G|2H|2I|3L|2K|2NP|2T|2U|2X|1USD|2U|1VT|1W3S|2U|1X|2OS|2P|1ZX|0VAAVE|2B|2DA|3ER|2I|3OT|2L|3AS|3I|4D|3OR|3UE|2N|3A|3CAT|3RY|3T|3Y|2PE|3OR|2RA|3IUS|3K|2ULT|1BCH|2ETH|2G|2IT|2K|2NB|3T|2SC|3WAP|2T|3C|1C|2AKE|2F|2G|2HF|2K|2NT|2ORE|2X|1DG|2L|2O|3GE|3T|2R|2V|2X|2Z|1EC|32|2E|3D|3N|2G|3A|4S|3E|2IL|2KTOR|2LA|3O|4D|4X|2MP|2N|3A|3OM|3T|4I|3US|2O|2R|3A|3I|4C|3SA|4E|3TEX|3VE|2ST|2T|3H|3ME|3TER|2UR|2X|3T|1FIL|2OX|2T|1GO|2X|1HC|1I|2A|2B|3E|3LO|2C|3A|3EX|2D|3A|3T|3Y|4A|4X|3Z|2EW|2G|2K|3KY|2M|2N|3CI|3U|2OR|2P|3ER|3S|2RAL|3ES|2S|3IO|5N|3R|2T|3A|4E|4L|3E|3RA|3Y|2U|2VID|3O|2X|2Z|1KNF|1LC|2S|2T|3C|3X|3Y|2UNA|2X|3PAD|1MATIC|2C|2E|2INT|2PX|2S|2T|1NDC|3T|2ES|2LNK|2M|2N|2O|2T|3W|2X|3AU|3LU|2Y|1OCARE|3O|2DKA|2ISE|2L|3LAR|3R|3T|4A|4V1|52|4Z|2NE|2OT|2T|2W|2X|3EL|2Y|3A|1P|2AD|2K|2ND|2P|2R|3C|1R|2A|2C|2GW|2H|2L|2M|2N|2O|3OM|2P|2S|3C|3E|3W|2T|3X|3Y|2X|1SC|2D|2G|2HARE|2L|2O|2P|2TA|2UI|2X|2YS|1T|2C|2G|2HO|2L|2M|2N|2OS|2RO|3X|2S|2U|3SD|2X|2Y|1UC|2LC|2NI|2ZZ|1V|2I|2S|1X|2L|2RP|2T|2V|1YBE|2FI|2NC|1ZT|0W1|22|12E|13C|2M|2S|2W|18BIT|1AB|3I|2CO|2D|3A|2G|3E|3G|3MI|5T|3ON|2I|3F|4U|3T|2L|3K|3LET|4Y|3V|2M|3PL|2N|3A|3D|3NA|2R|3P|4ED|3S|2S|3ABI|3H|3SIE|3TR|2TER|2VES|2XE|3L|3P|2Y|1BB|3C|2CH|2ESC|3T|4H|2IND|2N|3B|2OND|4ES|2S|2T|3C|2X|1CA|3NTO|2C|3X|2ELL|4O|2FG|2G|2OIN|3RE|2S|3OV|2T|2USD|1DC|2OG|4E|3T|2R|2X|1E|2ALTH|3PON|3R|2B|33|34|35|3AI|3C|3D|2C|3O|2D|2ETH|2FI|2GEN|3LD|2LA|3D|3L|3T|3UPS|2MIX|2N|2OS|2ST|2T|3H|4V1|4W|2VE|2WE|2X|3O|1FAI|2IL|2LOW|2O|2T|2USE|2X|1GC|2HOST|2L|2O|2P|2R|3T|2T|1HALE|5S|2BAR|2EAT|3E|4L|3N|3X|2IRL|3TE|2L|2O|3REN|2T|2X|1IB|2C|3C|2F|3I|3S|4A|2GO|2KEN|3I|2LC|3D|4C|2N|3E|3G|4S|3K|3N|3R|4Y|3T|4ER|2OTX|2S|3C|3E|3H|3TA|2T|3CH|2X|1JEWEL|2XN|1KAVA|2C|2D|1LD|2F|2ITI|2K|3N|2O|2UNA|4C|2XT|1MATIC|2B|2C|2EMO|2F|2NT|2OXY|2T|2W|2X|3WOM|1NCG|2D|3R|2EAR|3ON|3T|2K|2RZ|2T|2XM|2YC|2Z|1OA|2D|2FM|2ID|2J|3AK|52|2KT|2L|3F|4OF|4Y|2M|3B|4AT|3E|4N|3I|2N|3DER|3E|2O|3D|3F|4Y|3L|3NK|3O|4OO|3P|2P|2R|3K|3LD|3M|3X|2W|3S|2ZX|1PC|2E|2I|2LS|2OKT|2P|2R|1QT|1RC|2K|2LD|2ONG|3SE|2T|2X|2Z|1SB|3ABY|3S|2CRT|2DOGE|2G|2HIB|2I|2M|2PP|2TETH|3OR|3R|2X|1T|2AO|2C|2F|3T|3UEL|2G|2K|2L|2N|2ON|2T|2WOOL|1UST|1WB|2D|3OGE|2EMIX|2F|2Y|1X|2DAI|2T|3Z|1YNN|2S|1ZEC|3NIQ|2M|2RD|0X2|2Y2|142|17C|2DAO|2R|18X|1ACT|2H|2I|2MP|2NK|2P|2R|2S|2T|2UC|3R|3T|2VA|2YA|1BASE|2B|2C|2E|2G|2I|2L|2N|2OND|3T|2P|2S|2T|3C|3S|2X|2Y|1C|2AD|3L|3SH|4TR|2E|3L|3PT|2F|3X|2G|2H|3F|2I|2LR|2M|2N|2O|3M|2P|3O|2R|3E|3X|2T|2UR|2V|2XT|1D|2AG|3I|3O|3TA|2B|2C|3E|2EF2|4I|3N|2G|2N|3A|2OGE|3T|2P|2Q|1EC|2D|2L|3S|2M|2N|3D|3IX|3O|2P|2RS|2S|2T|3A|3H|1FC|2I|3T|2LOKI|2T|3C|2UND|2YI|1G|2B|2C|2EM|2LI|2OLD|2PT|2R|2T|1HI|2T|2V|1I|2ASI|2D|3O|3R|2L|2N|3U|2O|3S|3T|2V|1JEWEL|2O|1KI|1LA|3B|2B|2C|2D|2M|2N|2Q|2R|2T|1MARK|3S|2C|3C|2ETA|2G|2N|2O|3N|2P|2R|3G|2S|2T|2V|2X|2Y|1NA|2B|2C|2FT|2G|2K|2L|2N|2O|2S|2T|2V|2X|1ODEX|2LO|2R|2T|2V|2X|1P|2A|3T|3Y|2B|2C|2D|2E|3T|2H|3X|2L|3A|3L|2M|2N|3D|3ET|2O|3KE|2R|3ESS|3O|4T|3T|2S|3T|2T|3P|3X|2X|2Y|1QC|2N|2R|2UOK|1RA|3I|3Y|2C|2D|2E|2ISE|2L|3M|2P|32|40|3C|3H|2T|2UN|4E|1SAUCE|2C|2D|2EED|2GD|2H|3IB|2I|2LR|2N|2P|3C|3EC|3T|2R|2T|3AR|3C|2USHI|1T|23|2AG|3L|2C|2K|2M|2O|2P|2R|3A|3EME|2TB20|2USD|2X|2Z|1UC|2I|2N|2P|3S|1VC|2E|2G|2P|2R|2S|1WC|2G|2IN|2P|2T|1X|2A|2X|1Y|2M|2O|2Z|0Y2K|1AC|3HT|2E|2G|2K|3S|3U|2M|3A|3V1|42|2OYAO|2P|2RL|2W|2XIS|2Y|1BC|2O|1CC|2E|2O|2T|1DF|2OGE|2R|1EC|2E|3D|2FI|2L|2ON|2S|3P|2TI|3U|1FARM|2BETA|3T|2DAI|2F|3C|3I|4I|2I|3E|3I|4I|3VE|2L|2O|2PRO|2TE|2V|2X|1GG|1IELD|5X|2KES|2N|3BI|1LC|2D|3Y|1MC|2S|1O|2BASE|2C|3O|2D|2LO|2OSHI|2P|2SHI|2TD|3O|2U|3C|3RAI|2VI|2YOW|1PIE|1SAFE|2EC|2R|1TA|2N|1U|2ANG|2CJ|3T|2DI|2GE|2KI|3KY|2M|3MI|4Y|2P|2RI|2SE|2ZU|1VS|1YAVAX|2E|2FI|0Z3|1ABAKU|2FI|2I|3F|2M|3ZAM|2NO|2P|2RP|3X|2SH|2T|1B|2C|2IT|2U|1CC|31|2G|2HN|2L|2N|2O|3N|3R|2R|2ULT|2X|1DEX|2R|1EC|3D|2D|3X|2E|2FI|3U|2IT|2L|3IX|2N|3C|3F|3I|4Q|4TH|2ON|2P|3H|2R|3O|4B|4EX|2S|3T|2T|32|3A|3RIX|2UM|3S|2XI|1F|2L|2M|1GD|2EM|1IG|2K|2L|2NC|3U|2P|3T|2RVE|2X|2ZY|1JLT|1K|2BOB|2DOGE|2F|2HIVE|2ID|2LAB|2ML|2P|3AD|3EPE|2S|3HIB|3P|2T|2Z|1LA|2DA|2K|2OT|2Q|2W|1MBE|2N|2T|1ND|2E|2N|2T|2X|2Y|2Z|1OA|2C|2DI|2E|2I|2NE|3O|3X|2O|3M|4ER|3N|3T|2RA|3O|3T|1P|2AE|3Y|2C|2R|3O|2T|3C|1RC|2O|2X|1SC|2E|1T|2C|2G|2X|1UC|2KI|2M|2NA|2R|3R|2SD|2T|2ZALU|3UAI|1VC|1WAP|1XC|2T|1YD|2N|2R|3O|2TARA|1Z|2C|2Z","sep":"|"}]}]);
const COLONY = [
{"id":"n-68730821","guard":[["has","value"]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"for"}]]],"mem":{"table":{"ssy":"The value of ssy is Saho.","mh":"The value of mh is marshall.","dav":"The value of dav is Taita.","gsw":"The value of gsw is alamaneg Suis.","mg":"The value of mg is malgacheg.","kkj":"The value of kkj is Kako.","tzm":"The value of tzm is Central Atlas Tamazight.","jv":"The value of jv is javaneg.","enm":"The value of enm is krennsaozneg.","mwr":"The value of mwr is Marwari.","nus":"The value of nus is Nuer.","ken":"The value of ken is Kenyang.","pau":"The value of pau is palau.","ain":"The value of ain is ainoueg.","an":"The value of an is aragoneg.","ia":"The value of ia is interlingua.","car":"The value of car is karibeg.","zza":"The value of zza is Zaza.","dak":"The value of dak is dakota.","brx":"The value of brx is bodo.","fo":"The value of fo is faeroeg.","es_419":"The value of es_419 is spagnoleg Amerika latin.","bez":"The value of bez is bena.","lui":"The value of lui is luiseno.","sad":"The value of sad is sandawe.","brh":"The value of brh is brahweg.","bfq":"The value of bfq is Badaga.","mfe":"The value of mfe is moriseg.","gl":"The value of gl is galizeg.","nr":"The value of nr is ndebele ar Su.","nd":"The value of nd is ndebele an Norzh.","gur":"The value of gur is Frafra.","bua":"The value of bua is bouriat."}}},
{"id":"n-06203f74","guard":[["hasAny",["item number","nth","tkl"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of tkl is tokelau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-0dee3e80","guard":[["hasAny",["eo","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of eo is esperanteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-0df91490","guard":[["hasAny",["item number","mwr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of mwr is Marwari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-12c0c891","guard":[["hasAny",["item number","nth","pt"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of pt is portugaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-16324f07","guard":[["hasAny",["fa","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of fa is perseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-16a8aa04","guard":[["hasAny",["item number","nr","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of nr is ndebele ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-185d4b6e","guard":[["hasAny",["item number","nth","tn"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of tn is tswana."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-1b461a35","guard":[["hasAny",["item number","nth","zun"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of zun is zuni."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-1c415d12","guard":[["hasAny",["av","item number","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of av is avar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-1ca6220c","guard":[["hasAny",["item number","nth","ty"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ty is tahitianeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-23214be8","guard":[["hasAny",["dav","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of dav is Taita."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-251aef8d","guard":[["hasAny",["awa","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of awa is awadhi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-269fd96d","guard":[["hasAny",["item number","nth","sl"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of sl is sloveneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-27936086","guard":[["hasAny",["item number","kkj","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of kkj is Kako."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-28104d39","guard":[["hasAny",["bqi","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of bqi is Bakhtiari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-29501bcf","guard":[["hasAny",["item number","mfe","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of mfe is moriseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-2badbb16","guard":[["hasAny",["ain","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ain is ainoueg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-2e69df27","guard":[["hasAny",["item number","nth","rof"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of rof is rombo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-2ef26b2b","guard":[["hasAny",["anp","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of anp is Angika."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-30d4191d","guard":[["hasAny",["item number","ki","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ki is kikuyu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-36b647d4","guard":[["hasAny",["fi","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of fi is finneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-3851b427","guard":[["hasAny",["item number","nth","vo"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of vo is volapük."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-39bb231c","guard":[["hasAny",["bfq","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of bfq is Badaga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-3db3551a","guard":[["hasAny",["cho","item number","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of cho is choktaw."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-432aef66","guard":[["hasAny",["item number","ne","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ne is nepaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-459c55b0","guard":[["hasAny",["item number","mzn","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of mzn is Mazanderani."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-45aec4c7","guard":[["hasAny",["item number","nth","sa"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of sa is sanskriteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-462a085c","guard":[["hasAny",["item number","nth","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of uz is ouzbekeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-47ae2afb","guard":[["hasAny",["item number","lui","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of lui is luiseno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-483d40e1","guard":[["hasAny",["bkm","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of bkm is Kom."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-49ed30ef","guard":[["hasAny",["item number","nth","or"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of or is oriya."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],"mem":null},
{"id":"n-525f0af4","guard":[["hasAny",["fo","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of fo is faeroeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-54e15246","guard":[["hasAny",["item number","nth","su"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of su is sundaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-57b1b789","guard":[["hasAny",["item number","ken","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ken is Kenyang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-590bb2f5","guard":[["hasAny",["ale","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ale is aleouteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-5a4c7268","guard":[["hasAny",["io","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of io is ido."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-5b26028a","guard":[["hasAny",["item number","nd","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of nd is ndebele an Norzh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-5c391931","guard":[["hasAny",["item number","lag","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of lag is Langi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-5ceb968c","guard":[["hasAny",["hsb","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of hsb is uhelsorabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-6091b45a","guard":[["hasAny",["hif","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of hif is Fiji Hindi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-616d87f5","guard":[["hasAny",["brx","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of brx is bodo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-61caac03","guard":[["hasAny",["item number","nth","nus"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of nus is Nuer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-66fa4177","guard":[["hasAny",["item number","nth","scn"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of scn is sikilieg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-68ab1506","guard":[["hasAny",["item number","nth","zea"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of zea is zelandeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-7151a185","guard":[["hasAny",["item number","kru","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of kru is kurukh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-74ed63f6","guard":[["hasAny",["bez","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of bez is bena."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-7d0a57c2","guard":[["hasAny",["item number","nth","or"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of or is oriya."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-7f1f8c7a","guard":[["hasAny",["item number","lus","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of lus is lushai."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-83b3941a","guard":[["hasAny",["item number","nap","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of nap is napolitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-896f9c8c","guard":[["hasAny",["ak","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ak is akan."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-89f8ea03","guard":[["hasAny",["item number","krc","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of krc is karatchay-balkar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-8a1f957f","guard":[["hasAny",["item number","nth","sba"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of sba is Ngambay."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-8d0137d4","guard":[["hasAny",["an","item number","nth"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of an is aragoneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-911336ae","guard":[["hasAny",["item number","nth","ter"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ter is tereno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-913b7bc6","guard":[["hasAny",["bua","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of bua is bouriat."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-9178bd9c","guard":[["hasAny",["gl","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of gl is galizeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-92a0ba6d","guard":[["hasAny",["enm","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of enm is krennsaozneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-9493a816","guard":[["hasAny",["car","item number","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of car is karibeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-98278177","guard":[["hasAny",["ar","item number","nth"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ar is arabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-9c6cbb56","guard":[["hasAny",["item number","nth","sad"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of sad is sandawe."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-9c7ae628","guard":[["hasAny",["item number","kab","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of kab is kabileg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-9cdf5bd3","guard":[["hasAny",["item number","nth","ssy"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ssy is Saho."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-a3baaeda","guard":[["hasAny",["item number","myv","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of myv is erza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-a45136dc","guard":[["hasAny",["item number","mg","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of mg is malgacheg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-aa5908e5","guard":[["hasAny",["cps","item number","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of cps is Capiznon."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-aca53c76","guard":[["hasAny",["cad","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of cad is caddo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-aee25ef8","guard":[["hasAny",["item number","nth","peo"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of peo is henberseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-af18092b","guard":[["hasAny",["fan","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of fan is fang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-b0dc169c","guard":[["hasAny",["gsw","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of gsw is alamaneg Suis."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-b21abf81","guard":[["hasAny",["item number","mni","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of mni is manipuri."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-b28df18f","guard":[["hasAny",["frp","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of frp is arpitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-b488117f","guard":[["hasAny",["dak","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of dak is dakota."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-b6f9183b","guard":[["hasAny",["item number","jv","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of jv is javaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-b9f8cd0c","guard":[["hasAny",["item number","nth","rup"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of rup is aroumaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-bc906eeb","guard":[["hasAny",["brh","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of brh is brahweg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-bcbb1963","guard":[["hasAny",["item number","nth","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of zza is Zaza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-bf752b8a","guard":[["hasAny",["cgg","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of cgg is Chiga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-c0a23b4f","guard":[["hasAny",["item number","lb","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of lb is luksembourgeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-c139764b","guard":[["hasAny",["egl","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of egl is Emilian."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-c4a63a9c","guard":[["hasAny",["fur","item number","nth"]],["words<=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of fur is frioulaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-cabc7191","guard":[["hasAny",["item number","kbl","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of kbl is Kanembu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-cc584769","guard":[["hasAny",["an","item number","nth"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of an is aragoneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],"mem":null},
{"id":"n-ce64c0be","guard":[["hasAny",["chy","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of chy is cheyenne."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-cefed590","guard":[["hasAny",["item number","nth","pau"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of pau is palau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-d008dbdc","guard":[["hasAny",["item number","nth","st"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of st is sotho ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-d058128f","guard":[["hasAny",["ia","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ia is interlingua."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-d5f582b6","guard":[["hasAny",["del","item number","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of del is delaware."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-d9940ad0","guard":[["hasAny",["engb","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The value of en_",{"slot":0}," is saozneg Breizh-Veur."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e5108a46","guard":[["hasAny",["item number","nth","tzm"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of tzm is Central Atlas Tamazight."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e5638ac1","guard":[["hasAny",["hak","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of hak is sinaeg Hakka."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e59e3f3e","guard":[["hasAny",["item number","nth","tvl"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of tvl is tuvalu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e770aaf2","guard":[["hasAny",["bi","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of bi is bislama."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-e929de1b","guard":[["hasAny",["gur","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of gur is Frafra."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-ed60e957","guard":[["hasAny",["item number","kaw","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of kaw is Kawi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-edf23dc7","guard":[["hasAny",["item number","mh","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of mh is marshall."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-ee2bf88c","guard":[["hasAny",["item number","km","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of km is khmer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-f5b95381","guard":[["hasAny",["item number","mk","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of mk is makedoneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-f5d0fd9c","guard":[["hasAny",["arn","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of arn is araoukaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-f917c889","guard":[["hasAny",["item number","nth","pms"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of pms is piemonteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-0186458b","guard":[["hasAny",["ak","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-019c6fd7","guard":[["hasAny",["bkm","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kom."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-021f84b7","guard":[["hasAny",["item number","nth","ty"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tahitianeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-031d4151","guard":[["hasAny",["item number","nth","pms"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-040920a3","guard":[["hasAny",["an","camel case","camelcase","item number","lower camel case","nth"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of an is aragoneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-07f87aa9","guard":[["hasAny",["item number","kab","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-098469cf","guard":[["hasAny",["bi","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-09c57e7c","guard":[["hasAny",["cad","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-0a73f17d","guard":[["hasAny",["hak","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-0ac20f49","guard":[["hasAny",["car","item number","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karibeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-0b49c52c","guard":[["hasAny",["item number","nth","scn"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sikilieg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-0c9fe81e","guard":[["hasAny",["item number","nth","peo"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-0f0451b7","guard":[["hasAny",["item number","nth","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-0f5566af","guard":[["hasAny",["item number","nr","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-13fb51e3","guard":[["hasAny",["item number","nr","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-16117755","guard":[["hasAny",["item number","kkj","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kako."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-16a33f94","guard":[["hasAny",["item number","mk","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-17828970","guard":[["hasAny",["item number","kab","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-1a0e3bd1","guard":[["hasAny",["chy","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is cheyenne."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-1b2b7520","guard":[["hasAny",["item number","nth","sl"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-1da995d9","guard":[["hasAny",["cgg","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Chiga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-1eb1881b","guard":[["hasAny",["item number","lag","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-1efffc9a","guard":[["hasAny",["dav","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Taita."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-224e4363","guard":[["hasAny",["item number","nth","tkl"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tokelau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-25865b95","guard":[["hasAny",["item number","nd","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele an Norzh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-26463e9f","guard":[["hasAny",["item number","kbl","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-26627386","guard":[["hasAny",["bqi","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-2753a5c1","guard":[["hasAny",["gsw","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-28bc6bca","guard":[["hasAny",["ak","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-2c1c66ec","guard":[["hasAny",["an","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of an is aragoneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-2e0dc702","guard":[["hasAny",["ain","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ainoueg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-3266bb6b","guard":[["hasAny",["item number","mh","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-349233f2","guard":[["hasAny",["item number","nth","ter"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tereno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-35d5b4dc","guard":[["hasAny",["anp","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Angika."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-371d3378","guard":[["hasAny",["item number","kaw","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kawi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-3a47bdcb","guard":[["hasAny",["enm","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-3b3ab33d","guard":[["hasAny",["bua","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-3be12c0d","guard":[["hasAny",["item number","nth","sa"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sanskriteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-3c200628","guard":[["hasAny",["enm","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-3cabfb17","guard":[["hasAny",["brh","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-3cdf0dfa","guard":[["hasAny",["item number","lb","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luksembourgeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-4161bca3","guard":[["hasAny",["item number","mzn","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Mazanderani."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-42967747","guard":[["hasAny",["hak","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-44108a61","guard":[["hasAny",["item number","nth","rof"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-47b2cb55","guard":[["hasAny",["item number","nth","pau"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-4d74c411","guard":[["hasAny",["arn","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is araoukaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-524b9534","guard":[["hasAny",["item number","mfe","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-528f1401","guard":[["hasAny",["item number","mh","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-5456a1cf","guard":[["hasAny",["item number","lus","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is lushai."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-54731d23","guard":[["hasAny",["item number","mni","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is manipuri."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-5ca6e77a","guard":[["hasAny",["cps","item number","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Capiznon."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-5d19cc2f","guard":[["hasAny",["hif","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Fiji Hindi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-5f164a29","guard":[["hasAny",["item number","nth","sad"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-60195f7b","guard":[["hasAny",["brh","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-608351cc","guard":[["hasAny",["item number","lui","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luiseno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-60cc201b","guard":[["hasAny",["ia","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-6484e9f5","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","or"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of or is oriya."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-668f0f5f","guard":[["hasAny",["eo","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is esperanteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-673c4fcd","guard":[["hasAny",["item number","nth","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-6b127abe","guard":[["hasAny",["item number","nth","su"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sundaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-6e78b759","guard":[["hasAny",["item number","mwr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-71083271","guard":[["hasAny",["fan","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is fang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-71d40c25","guard":[["hasAny",["item number","nth","pms"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-7258c57e","guard":[["hasAny",["gur","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-754257ff","guard":[["hasAny",["item number","nth","nus"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-760013ac","guard":[["hasAny",["item number","nth","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-7638a861","guard":[["hasAny",["frp","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arpitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-78438d4a","guard":[["hasAny",["fi","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is finneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-78d1da89","guard":[["hasAny",["fur","item number","nth"]],["words<=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is frioulaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-7b189de9","guard":[["hasAny",["item number","nth","peo"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-7f3e3917","guard":[["hasAny",["fo","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is faeroeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-7f853e50","guard":[["hasAny",["item number","nth","sba"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Ngambay."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-803b20cc","guard":[["hasAny",["item number","nth","pau"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-80f10b54","guard":[["hasAny",["item number","ki","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kikuyu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-813161b4","guard":[["hasAny",["item number","nth","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-81449069","guard":[["hasAny",["item number","nth","ssy"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-8181e9e6","guard":[["hasAny",["item number","nth","vo"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is volapük."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-818b9cc4","guard":[["hasAny",["class name","item number","nth","or","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of or is oriya."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],"mem":null},
{"id":"n-8797e704","guard":[["hasAny",["item number","mk","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-87a4b54f","guard":[["hasAny",["item number","lag","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-88b0fcb6","guard":[["hasAny",["item number","nth","tzm"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Central Atlas Tamazight."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-89d9f6a8","guard":[["hasAny",["ia","item number","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-8c06e7f3","guard":[["hasAny",["item number","kbl","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-9004b522","guard":[["hasAny",["cho","item number","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is choktaw."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-910de982","guard":[["hasAny",["es419","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of es_",{"slot":1}," is spagnoleg Amerika latin."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-91b5c8e2","guard":[["hasAny",["item number","nth","st"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sotho ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-949a7a5c","guard":[["hasAny",["item number","nth","sl"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-96430dfc","guard":[["hasAny",["an","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of an is aragoneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]]],"mem":null},
{"id":"n-96eef1ac","guard":[["hasAny",["bez","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bena."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-976133f0","guard":[["hasAny",["item number","nth","pt"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is portugaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-97750711","guard":[["hasAny",["item number","nap","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is napolitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-9a45421b","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","or"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of or is oriya."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]]],"mem":null},
{"id":"n-a0501f85","guard":[["hasAny",["gl","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-a1509c96","guard":[["hasAny",["bfq","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-a43944a7","guard":[["hasAny",["class name","item number","nth","or","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of or is oriya."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]]],"mem":null},
{"id":"n-a9bfd830","guard":[["hasAny",["es419","item number","nth"]]],"pyramid":["render.template",{"lit":["The value of ",{"slot":0},"_",{"slot":1}," is spagnoleg Amerika latin."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-ac1523b5","guard":[["hasAny",["dak","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-ad9de0c9","guard":[["hasAny",["item number","lb","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luksembourgeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-ae09bb50","guard":[["hasAny",["item number","kru","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kurukh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-afa2645e","guard":[["hasAny",["item number","nth","zun"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zuni."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-affcbc33","guard":[["hasAny",["item number","nth","nus"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-b1f36efb","guard":[["hasAny",["gsw","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-b22b5f82","guard":[["hasAny",["item number","nth","tvl"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tuvalu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-b30030b1","guard":[["hasAny",["bqi","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-b30850f0","guard":[["hasAny",["item number","ken","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kenyang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-b3e2f5a9","guard":[["hasAny",["bfq","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-b5cf6842","guard":[["hasAny",["av","item number","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is avar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-b6596f21","guard":[["hasAny",["hsb","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is uhelsorabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-b66a14aa","guard":[["hasAny",["item number","km","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-bb9163d7","guard":[["hasAny",["bua","item number","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-bbc40f3e","guard":[["hasAny",["del","item number","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is delaware."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-bce38f63","guard":[["hasAny",["item number","nth","tzm"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Central Atlas Tamazight."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-bd82a9bd","guard":[["hasAny",["item number","nth","tn"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tswana."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-c1375239","guard":[["hasAny",["item number","jv","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-c47bf085","guard":[["hasAny",["ar","item number","nth"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-c4aecdd1","guard":[["hasAny",["item number","nth","ssy"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-c61ac37f","guard":[["hasAny",["item number","jv","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-c71a46aa","guard":[["hasAny",["awa","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is awadhi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-cbc95996","guard":[["hasAny",["item number","nth","sad"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-cce45ee8","guard":[["hasAny",["item number","mfe","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-cdd2cbe5","guard":[["hasAny",["item number","mg","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is malgacheg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-d22fc93a","guard":[["hasAny",["item number","lui","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luiseno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-d3732502","guard":[["hasAny",["item number","km","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-d40932d1","guard":[["hasAny",["item number","mwr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-d4a444f5","guard":[["hasAny",["ale","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aleouteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-d5c52740","guard":[["hasAny",["item number","nth","rup"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aroumaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-d8edd2ec","guard":[["hasAny",["item number","ne","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-dd413cf8","guard":[["hasAny",["item number","nth","zea"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zelandeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-df22f4bd","guard":[["hasAny",["item number","myv","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is erza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-e0780f93","guard":[["hasAny",["item number","krc","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karatchay-balkar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-e1c36d59","guard":[["hasAny",["cad","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-e4df9190","guard":[["hasAny",["bi","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-e695eac5","guard":[["hasAny",["gur","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-e83e3904","guard":[["hasAny",["brx","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bodo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-ea9e2385","guard":[["hasAny",["an","camel case","camelcase","item number","lower camel case","nth"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of an is aragoneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]]],"mem":null},
{"id":"n-ee949e46","guard":[["hasAny",["item number","nth","rof"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-f0c58ed8","guard":[["hasAny",["dak","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-f3db057b","guard":[["hasAny",["io","item number","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ido."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-f3f6ba8a","guard":[["hasAny",["gl","item number","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-f40210ea","guard":[["hasAny",["egl","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Emilian."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-f75d780e","guard":[["hasAny",["item number","ne","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-fc5c3e3b","guard":[["hasAny",["awa","item number","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is awadhi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-fe45cefb","guard":[["hasAny",["fa","item number","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is perseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-ff1745d7","guard":[["hasAny",["item number","kkj","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kako."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-01deb306","guard":[["hasAny",["class name","fa","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is perseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-02111161","guard":[["hasAny",["arn","capital letters","item number","nth","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is araoukaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-0235c88c","guard":[["hasAny",["capital letters","item number","nth","sba","upper case","uppercase"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Ngambay."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-02b1b15a","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","zun"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zuni."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-02dd1e62","guard":[["hasAny",["class name","item number","mk","nth","pascal case","pascalcase","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-032be982","guard":[["hasAny",["class name","gur","item number","nth","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-03b45ec0","guard":[["hasAny",["camel case","camelcase","item number","kbl","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-03bc6ac5","guard":[["hasAny",["class name","item number","nr","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-0434edc0","guard":[["hasAny",["camel case","camelcase","eo","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is esperanteg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-053e7ae1","guard":[["hasAny",["capital letters","egl","item number","nth","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Emilian."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-0609a5b6","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","pau","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-060c524f","guard":[["hasAny",["capital letters","frp","item number","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arpitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-0610ff98","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","rof","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-06474d6e","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","myv","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is erza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-06b4edde","guard":[["hasAny",["camel case","camelcase","io","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ido."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-06bbdd69","guard":[["hasAny",["chy","invert case","item number","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is cheyenne."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-07034299","guard":[["hasAny",["camel case","camelcase","item number","ki","lower camel case","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kikuyu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-0753d68f","guard":[["hasAny",["ar","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arabeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-078105ad","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sad","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-081df01e","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","ssy"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0837b9d6","guard":[["hasAny",["invert case","item number","kru","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kurukh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-08691746","guard":[["hasAny",["an","each word","item number","nth","split into words"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of an is aragoneg."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-08af06a6","guard":[["hasAny",["chy","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is cheyenne."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-08ca831a","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","ssy","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-08e04f02","guard":[["hasAny",["camel case","camelcase","hak","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-09a48b7a","guard":[["hasAny",["bua","camel case","camelcase","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0a05b1f1","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","ssy"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0b018b35","guard":[["hasAny",["awa","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is awadhi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-0b3f3779","guard":[["hasAny",["cgg","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Chiga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-0b6d3382","guard":[["hasAny",["invert case","item number","nth","swap case","tkl","toggle case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tokelau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-0c040211","guard":[["hasAny",["cad","camel case","camelcase","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0c04c82a","guard":[["hasAny",["camel case","camelcase","item number","kbl","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-0c25740d","guard":[["hasAny",["camel case","camelcase","cgg","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Chiga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-0caec010","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mg","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is malgacheg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0d1fd213","guard":[["hasAny",["capital letters","del","item number","nth","upper case","uppercase"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is delaware."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-0df64280","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","zun"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zuni."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-0e2a4a10","guard":[["hasAny",["capital letters","gl","item number","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-0f216637","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","st","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sotho ar Su."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0f341b53","guard":[["hasAny",["capital letters","item number","lb","nth","upper case","uppercase"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luksembourgeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-1018c21a","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mwr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-106f7695","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mwr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-118f3d55","guard":[["hasAny",["class name","eo","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is esperanteg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-11d3137c","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","pms","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-122412d4","guard":[["hasAny",["bua","camel case","camelcase","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-1240822c","guard":[["hasAny",["ar","camel case","camelcase","item number","lower camel case","nth"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arabeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-1250f7ae","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","pt","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is portugaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-125cf8af","guard":[["hasAny",["capital letters","item number","nth","upper case","uppercase","vo"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is volapük."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-129c6d0e","guard":[["hasAny",["class name","fi","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is finneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-13215a8b","guard":[["hasAny",["camel case","camelcase","hak","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-137306b6","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","vo"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is volapük."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-1378ead2","guard":[["hasAny",["anp","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Angika."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-1396bfe0","guard":[["hasAny",["capital letters","item number","nth","sa","upper case","uppercase"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sanskriteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-143a5e4b","guard":[["hasAny",["class name","item number","krc","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karatchay-balkar."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-14a0c029","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","rof"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-14b2a895","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","lui","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luiseno."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-1583320c","guard":[["hasAny",["camel case","camelcase","item number","jv","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-15e02bb2","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","tn"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tswana."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-163d41c9","guard":[["hasAny",["class name","item number","mg","nth","pascal case","pascalcase","upper camel case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is malgacheg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-165c9064","guard":[["hasAny",["camel case","camelcase","cgg","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Chiga."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-1674de3a","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","lui","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luiseno."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-16ac5e29","guard":[["hasAny",["brh","camel case","camelcase","item number","lower camel case","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-171fac8a","guard":[["hasAny",["class name","item number","mfe","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-17bcbb67","guard":[["hasAny",["class name","item number","lag","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-1828f5d9","guard":[["hasAny",["class name","item number","kkj","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kako."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-18b3fddc","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mh","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-19875ddf","guard":[["hasAny",["camel case","camelcase","gur","item number","lower camel case","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-19bb52cb","guard":[["hasAny",["class name","item number","kru","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kurukh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-1a7dba95","guard":[["hasAny",["capital letters","item number","nth","tn","upper case","uppercase"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tswana."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-1acb604e","guard":[["hasAny",["class name","item number","jv","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-1b843842","guard":[["hasAny",["class name","gsw","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-1c4d55b2","guard":[["hasAny",["camel case","camelcase","frp","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arpitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-1cb871c7","guard":[["hasAny",["arn","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is araoukaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-1d5d9efc","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pms"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-1da53443","guard":[["hasAny",["bkm","invert case","item number","nth","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kom."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-1dc18bfc","guard":[["hasAny",["class name","item number","mzn","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Mazanderani."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-1dc9f23d","guard":[["hasAny",["item number","no vowels","nth","remove vowels","tvl","without vowels"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tuvalu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.noVowels",["sense.lastWord"]]],"mem":null},
{"id":"n-1dcac83d","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","rup"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aroumaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-1e90057e","guard":[["hasAny",["capital letters","item number","nth","rof","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-1ef30505","guard":[["hasAny",["ak","camel case","camelcase","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-1f01c7d1","guard":[["hasAny",["brh","camel case","camelcase","item number","lower camel case","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-1f31c704","guard":[["hasAny",["capital letters","item number","nth","upper case","uppercase","zun"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zuni."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-2005c9ac","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","zea"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zelandeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2035e7a8","guard":[["hasAny",["invert case","item number","nth","swap case","toggle case","tzm"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Central Atlas Tamazight."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-20a8d6a1","guard":[["hasAny",["anp","capital letters","item number","nth","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Angika."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-215f4703","guard":[["hasAny",["camel case","camelcase","eo","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is esperanteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-2233c24d","guard":[["hasAny",["capital letters","item number","nth","su","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sundaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-22637834","guard":[["hasAny",["capital letters","fan","item number","nth","upper case","uppercase"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is fang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-22c711b3","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","ssy"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-22c979ab","guard":[["hasAny",["camel case","camelcase","item number","kaw","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kawi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-231241ff","guard":[["hasAny",["ak","capital letters","item number","nth","upper case","uppercase"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-23208d4e","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","tvl","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tuvalu."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-237a033c","guard":[["hasAny",["bqi","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-23edb3b6","guard":[["hasAny",["brh","capital letters","item number","nth","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-23f92bf1","guard":[["hasAny",["bfq","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2443d08d","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","tvl"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tuvalu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-24588abb","guard":[["hasAny",["class name","item number","myv","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is erza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-24dfcff9","guard":[["hasAny",["capital letters","item number","kkj","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kako."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-26053398","guard":[["hasAny",["class name","item number","mh","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-264b0a86","guard":[["hasAny",["awa","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is awadhi."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-26b3cea9","guard":[["hasAny",["awa","camel case","camelcase","item number","lower camel case","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is awadhi."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-26f21c20","guard":[["hasAny",["class name","item number","nd","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele an Norzh."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-270d9d6a","guard":[["hasAny",["invert case","item number","nr","nth","swap case","toggle case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-27fb6d96","guard":[["hasAny",["bi","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2820a7f9","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","ty"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tahitianeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-28361bdd","guard":[["hasAny",["chy","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is cheyenne."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-283c8696","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","ter","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tereno."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2846183b","guard":[["hasAny",["class name","item number","nth","nus","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-28a14064","guard":[["hasAny",["capital letters","item number","nth","rup","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aroumaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-28e1f2e6","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sl"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-290e05b8","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","scn","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sikilieg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-29549769","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sl"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-296b4097","guard":[["hasAny",["brx","camel case","camelcase","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bodo."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-29ef25a1","guard":[["hasAny",["eo","invert case","item number","nth","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is esperanteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-2a07e43d","guard":[["hasAny",["bua","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2a0b0bc9","guard":[["hasAny",["bi","camel case","camelcase","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2b491155","guard":[["hasAny",["fi","invert case","item number","nth","swap case","toggle case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is finneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-2b5bf2df","guard":[["hasAny",["bi","capital letters","item number","nth","upper case","uppercase"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-2c457073","guard":[["hasAny",["invert case","item number","mzn","nth","swap case","toggle case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Mazanderani."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-2cf345fb","guard":[["hasAny",["ak","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2d20be6f","guard":[["hasAny",["bez","camel case","camelcase","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bena."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-2d4f2a91","guard":[["hasAny",["capital letters","item number","nth","upper case","uppercase","zea"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zelandeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-2daa3ad2","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pt"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is portugaleg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2dd6f329","guard":[["hasAny",["class name","gl","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-2df453ed","guard":[["hasAny",["class name","fo","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is faeroeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-2e2dbd67","guard":[["hasAny",["camel case","camelcase","gl","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-2e454086","guard":[["hasAny",["class name","item number","ne","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-2e6c9875","guard":[["hasAny",["gsw","invert case","item number","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-2f5550ef","guard":[["hasAny",["camel case","camelcase","dav","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Taita."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2f79e6ff","guard":[["hasAny",["invert case","item number","nd","nth","swap case","toggle case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele an Norzh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-2fa24570","guard":[["hasAny",["capital letters","hif","item number","nth","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Fiji Hindi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-2fabc0f6","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","rof","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-301b8ded","guard":[["hasAny",["cad","camel case","camelcase","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-30221d0e","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","rup","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aroumaneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-306dc0b7","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sa"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sanskriteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-3093bd6b","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","tzm"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Central Atlas Tamazight."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-30e71806","guard":[["hasAny",["capital letters","fi","item number","nth","upper case","uppercase"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is finneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-313576d7","guard":[["hasAny",["class name","item number","ken","nth","pascal case","pascalcase","upper camel case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kenyang."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-316c3c45","guard":[["hasAny",["invert case","item number","krc","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karatchay-balkar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-31fc5290","guard":[["hasAny",["capital letters","dak","item number","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-3300f0c9","guard":[["hasAny",["cps","invert case","item number","nth","swap case","toggle case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Capiznon."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-350e5eba","guard":[["hasAny",["ale","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aleouteg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-36627766","guard":[["hasAny",["bez","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bena."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-366a30ba","guard":[["hasAny",["capital letters","item number","mg","nth","upper case","uppercase"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is malgacheg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-36d1f5e0","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","zun"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zuni."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-372daca9","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3764595b","guard":[["hasAny",["bua","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-37a31674","guard":[["hasAny",["each word","item number","nth","or","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of or is oriya."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-38055ab0","guard":[["hasAny",["invert case","item number","lag","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-38ef0d77","guard":[["hasAny",["invert case","item number","kbl","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-399d20e2","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nap","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is napolitaneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-39dc36ef","guard":[["hasAny",["class name","item number","mfe","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3a762a8b","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mzn","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Mazanderani."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3ab07571","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mfe","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3b2b1442","guard":[["hasAny",["camel case","camelcase","del","item number","lower camel case","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is delaware."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3be1b34d","guard":[["hasAny",["capital letters","item number","nth","upper case","uppercase","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-3c16b5af","guard":[["hasAny",["capital letters","item number","mh","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-3cc6a007","guard":[["hasAny",["camel case","camelcase","item number","krc","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karatchay-balkar."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3d5c8439","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mk","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3d769042","guard":[["hasAny",["camel case","camelcase","item number","lag","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3d8a6958","guard":[["hasAny",["camel case","camelcase","car","item number","lower camel case","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karibeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-3dcbf9cf","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","rup"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aroumaneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3edd8aea","guard":[["hasAny",["class name","item number","km","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-3f424c14","guard":[["hasAny",["class name","enm","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3fbf6402","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","tn","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tswana."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-3ff7ca4f","guard":[["hasAny",["invert case","item number","nth","st","swap case","toggle case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sotho ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-40184a5b","guard":[["hasAny",["invert case","item number","nth","swap case","toggle case","tvl"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tuvalu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-40db5622","guard":[["hasAny",["invert case","io","item number","nth","swap case","toggle case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ido."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-40fd1106","guard":[["hasAny",["invert case","item number","nth","rof","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-41819ecc","guard":[["hasAny",["class name","item number","lui","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luiseno."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-42354f97","guard":[["hasAny",["class name","item number","ki","nth","pascal case","pascalcase","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kikuyu."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4289eee3","guard":[["hasAny",["ain","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ainoueg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-42b0a2d4","guard":[["hasAny",["hak","invert case","item number","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-431a1114","guard":[["hasAny",["camel case","camelcase","fo","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is faeroeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-436a6aed","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","st"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sotho ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-43af1837","guard":[["hasAny",["class name","item number","km","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-43d26512","guard":[["hasAny",["cad","camel case","camelcase","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-455f8cf2","guard":[["hasAny",["capital letters","cps","item number","nth","upper case","uppercase"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Capiznon."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-4589ef72","guard":[["hasAny",["camel case","camelcase","fur","item number","lower camel case","nth"]],["words<=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is frioulaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-458dcf0d","guard":[["hasAny",["ale","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aleouteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-45bbf183","guard":[["hasAny",["camel case","camelcase","cps","item number","lower camel case","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Capiznon."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-46421a05","guard":[["hasAny",["arn","invert case","item number","nth","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is araoukaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-464e50fe","guard":[["hasAny",["av","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is avar."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-466ee80e","guard":[["hasAny",["class name","hak","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-46adf21e","guard":[["hasAny",["ain","invert case","item number","nth","swap case","toggle case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ainoueg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-46ccf739","guard":[["hasAny",["bez","camel case","camelcase","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bena."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-46d1477b","guard":[["hasAny",["class name","item number","kkj","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kako."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-477a4ba3","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sa","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sanskriteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-477ba06e","guard":[["hasAny",["gl","invert case","item number","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-48389906","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pt"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is portugaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-4858d650","guard":[["hasAny",["camel case","camelcase","item number","lag","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-489a6644","guard":[["hasAny",["capital letters","item number","ne","nth","upper case","uppercase"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-493f4427","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","zun"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zuni."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-49676348","guard":[["hasAny",["bua","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-4aa65818","guard":[["hasAny",["class name","item number","kbl","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-4af8945b","guard":[["hasAny",["class name","egl","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Emilian."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4c453af7","guard":[["hasAny",["bfq","camel case","camelcase","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-4d02025f","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","ne","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4d18290b","guard":[["hasAny",["camel case","camelcase","car","item number","lower camel case","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karibeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4d743158","guard":[["hasAny",["ale","invert case","item number","nth","swap case","toggle case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aleouteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-4da20e2b","guard":[["hasAny",["ale","camel case","camelcase","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aleouteg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4da620ef","guard":[["hasAny",["class name","egl","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Emilian."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-4e69e1db","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","su"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sundaneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4e8b64e4","guard":[["hasAny",["camel case","camelcase","chy","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is cheyenne."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-4ed5c505","guard":[["hasAny",["class name","item number","myv","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is erza."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4ee43525","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","lui","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luiseno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-4ef1d3a3","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sl","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4eff3979","guard":[["hasAny",["camel case","camelcase","gur","item number","lower camel case","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4f9ecbde","guard":[["hasAny",["invert case","item number","nth","pau","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-503a9e72","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","peo","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-508806dc","guard":[["hasAny",["ar","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-518bd620","guard":[["hasAny",["anp","camel case","camelcase","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Angika."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-51a5ff39","guard":[["hasAny",["brh","class name","item number","nth","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-524fb0c2","guard":[["hasAny",["invert case","item number","nth","pt","swap case","toggle case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is portugaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-52529a53","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pau"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-5326f587","guard":[["hasAny",["camel case","camelcase","gl","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-53ce3150","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-54cab2a5","guard":[["hasAny",["class name","item number","nap","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is napolitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-54ea6352","guard":[["hasAny",["camel case","camelcase","dak","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-5503536f","guard":[["hasAny",["class name","eo","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is esperanteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-555d84f1","guard":[["hasAny",["invert case","item number","kab","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-557c1545","guard":[["hasAny",["camel case","camelcase","enm","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-55bcef7c","guard":[["hasAny",["bez","invert case","item number","nth","swap case","toggle case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bena."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-55bf6fc5","guard":[["hasAny",["class name","frp","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arpitaneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-56016802","guard":[["hasAny",["cho","invert case","item number","nth","swap case","toggle case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is choktaw."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-57259314","guard":[["hasAny",["ia","invert case","item number","nth","swap case","toggle case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-57ae9564","guard":[["hasAny",["av","camel case","camelcase","item number","lower camel case","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is avar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-57bfffb6","guard":[["hasAny",["capital letters","item number","kab","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-587547b8","guard":[["hasAny",["camel case","camelcase","fan","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is fang."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-587c508f","guard":[["hasAny",["fo","invert case","item number","nth","swap case","toggle case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is faeroeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-5996ae0e","guard":[["hasAny",["awa","camel case","camelcase","item number","lower camel case","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is awadhi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-59b1adae","guard":[["hasAny",["ar","camel case","camelcase","item number","lower camel case","nth"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-5a0d5448","guard":[["hasAny",["capital letters","item number","nth","nus","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-5a2d975a","guard":[["hasAny",["camel case","camelcase","item number","km","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-5a408670","guard":[["hasAny",["ale","camel case","camelcase","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aleouteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-5aa3bed8","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sl","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-5b6c1b69","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","scn","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sikilieg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-5b86ab37","guard":[["hasAny",["class name","cps","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Capiznon."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-5bfbb2ff","guard":[["hasAny",["class name","item number","nr","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-5c4bb2f1","guard":[["hasAny",["camel case","camelcase","item number","jv","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-5c9cbcef","guard":[["hasAny",["invert case","item number","mfe","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-5d6a079d","guard":[["hasAny",["capital letters","item number","kru","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kurukh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-5d84fdb7","guard":[["hasAny",["camel case","camelcase","ia","item number","lower camel case","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-5dd66b70","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nr","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-5e3fd971","guard":[["hasAny",["camel case","camelcase","cho","item number","lower camel case","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is choktaw."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-5ebb0c3b","guard":[["hasAny",["hif","invert case","item number","nth","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Fiji Hindi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-5ecd9a33","guard":[["hasAny",["invert case","item number","nth","su","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sundaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-5ef64858","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","rof"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-5f954cc0","guard":[["hasAny",["bfq","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-5fdab3f6","guard":[["hasAny",["camel case","camelcase","gsw","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-5ffd5cbc","guard":[["hasAny",["camel case","camelcase","fo","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is faeroeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-60d4a934","guard":[["hasAny",["arn","camel case","camelcase","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is araoukaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-61156b4d","guard":[["hasAny",["capital letters","item number","kbl","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-611dcecf","guard":[["hasAny",["invert case","item number","lui","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luiseno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-623d5dfa","guard":[["hasAny",["item number","myv","no vowels","nth","remove vowels","without vowels"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is erza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.noVowels",["sense.lastWord"]]],"mem":null},
{"id":"n-62c4e893","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","ne","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-63e205be","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sad","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-641721c6","guard":[["hasAny",["class name","item number","mk","nth","pascal case","pascalcase","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-64abe48c","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","peo"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-65892aa5","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-65c3c559","guard":[["hasAny",["capital letters","cgg","item number","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Chiga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-65e7ff9f","guard":[["hasAny",["bqi","camel case","camelcase","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-662bd377","guard":[["hasAny",["capital letters","fur","item number","nth","upper case","uppercase"]],["words<=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is frioulaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-667a9a09","guard":[["hasAny",["cad","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-66eea746","guard":[["hasAny",["capital letters","item number","mni","nth","upper case","uppercase"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is manipuri."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-67782974","guard":[["hasAny",["ain","camel case","camelcase","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ainoueg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-678ebb9f","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mh","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-67a220bc","guard":[["hasAny",["bez","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bena."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-6846d9d4","guard":[["hasAny",["camel case","camelcase","fur","item number","lower camel case","nth"]],["words<=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is frioulaneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-68ab2d3a","guard":[["hasAny",["capital letters","item number","mfe","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-68d98d50","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","tzm"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Central Atlas Tamazight."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-69c2ced1","guard":[["hasAny",["capital letters","item number","nth","sl","upper case","uppercase"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-6a46c659","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pms"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-6a6b3320","guard":[["hasAny",["bua","camel case","camelcase","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6a9f5f93","guard":[["hasAny",["brx","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bodo."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6aec81fd","guard":[["hasAny",["class name","item number","lag","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6af12e60","guard":[["hasAny",["camel case","camelcase","cps","item number","lower camel case","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Capiznon."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6b06fd4b","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6b67dc32","guard":[["hasAny",["dak","invert case","item number","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-6c43a990","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","peo"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6c4b32bf","guard":[["hasAny",["class name","dav","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Taita."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6d9038f9","guard":[["hasAny",["awa","camel case","camelcase","item number","lower camel case","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is awadhi."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6dc91bf2","guard":[["hasAny",["class name","hak","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6ddc678d","guard":[["hasAny",["camel case","camelcase","fa","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is perseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-6e7cf391","guard":[["hasAny",["class name","item number","mni","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is manipuri."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6ee64f95","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","rof"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6f4a8f39","guard":[["hasAny",["camel case","camelcase","item number","ken","lower camel case","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kenyang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-6fccf2ac","guard":[["hasAny",["invert case","item number","kkj","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kako."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-6fee55ae","guard":[["hasAny",["ale","capital letters","item number","nth","upper case","uppercase"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aleouteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-6ff9d76f","guard":[["hasAny",["camel case","camelcase","item number","lb","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luksembourgeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-71647c55","guard":[["hasAny",["capital letters","eo","item number","nth","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is esperanteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-71e9806a","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nap","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is napolitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-72207aaf","guard":[["hasAny",["class name","item number","mh","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-72cb5f9a","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-72e305f6","guard":[["hasAny",["class name","item number","mg","nth","pascal case","pascalcase","upper camel case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is malgacheg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-734803e5","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nr","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-73870acd","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mni","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is manipuri."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-73b750cd","guard":[["hasAny",["class name","item number","lb","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luksembourgeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-73cff574","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mfe","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-73e09807","guard":[["hasAny",["capital letters","car","item number","nth","upper case","uppercase"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karibeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-7460b001","guard":[["hasAny",["camel case","camelcase","enm","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-74ca6d32","guard":[["hasAny",["camel case","camelcase","fi","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is finneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-752fc064","guard":[["hasAny",["bkm","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kom."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-7615d84f","guard":[["hasAny",["class name","item number","kab","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-762e981c","guard":[["hasAny",["capital letters","item number","nth","ter","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tereno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-765d8e36","guard":[["hasAny",["enm","invert case","item number","nth","swap case","toggle case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-76953987","guard":[["hasAny",["camel case","camelcase","ia","item number","lower camel case","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-76e7149d","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","vo"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is volapük."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-76fa1962","guard":[["hasAny",["dav","invert case","item number","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Taita."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-77ceac13","guard":[["hasAny",["class name","fur","item number","nth","pascal case","pascalcase","upper camel case"]],["words<=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is frioulaneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7843e4a7","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","pau","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-79e9e250","guard":[["hasAny",["class name","ia","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-7a0fee04","guard":[["hasAny",["class name","del","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is delaware."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7a133cde","guard":[["hasAny",["brh","class name","item number","nth","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7aab09a4","guard":[["hasAny",["camel case","camelcase","gsw","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7ac750db","guard":[["hasAny",["capital letters","item number","nth","upper case","uppercase","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-7ae6b676","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mg","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is malgacheg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-7ae9de1f","guard":[["hasAny",["camel case","camelcase","ia","item number","lower camel case","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-7bb83090","guard":[["hasAny",["class name","item number","lus","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is lushai."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-7bbd6fda","guard":[["hasAny",["class name","dak","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7c3601a1","guard":[["hasAny",["camel case","camelcase","item number","ken","lower camel case","nth"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kenyang."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7ca3a5f1","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pms"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7d2b2b56","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sba","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Ngambay."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-7d94c758","guard":[["hasAny",["capital letters","io","item number","nth","upper case","uppercase"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ido."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-7df01998","guard":[["hasAny",["egl","invert case","item number","nth","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Emilian."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-7eab1480","guard":[["hasAny",["class name","item number","krc","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karatchay-balkar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-7ed04623","guard":[["hasAny",["class name","item number","kbl","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7f020f7e","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7f0bbc1f","guard":[["hasAny",["class name","enm","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7f14a3f9","guard":[["hasAny",["ak","invert case","item number","nth","swap case","toggle case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-7feefcb1","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","scn"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sikilieg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-802ddb53","guard":[["hasAny",["camel case","camelcase","item number","kbl","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-80de282b","guard":[["hasAny",["class name","fo","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is faeroeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-81308b6e","guard":[["hasAny",["camel case","camelcase","egl","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Emilian."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-82100ee4","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","zea"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zelandeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-82845d6d","guard":[["hasAny",["capital letters","item number","lus","nth","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is lushai."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-829affa6","guard":[["hasAny",["ar","capital letters","item number","nth","upper case","uppercase"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-82a1b788","guard":[["hasAny",["class name","hak","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-82ea3a00","guard":[["hasAny",["camel case","camelcase","hak","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8321b534","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sl"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-834aee35","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","myv","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is erza."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-838241ce","guard":[["hasAny",["bua","capital letters","item number","nth","upper case","uppercase"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-838d805e","guard":[["hasAny",["capital letters","dav","item number","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Taita."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-83bb231a","guard":[["hasAny",["class name","dav","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Taita."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-8459b1ed","guard":[["hasAny",["invert case","item number","nth","ssy","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-846bc83b","guard":[["hasAny",["capital letters","item number","krc","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karatchay-balkar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-84dfc5b0","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-84f5e5c7","guard":[["hasAny",["capital letters","item number","nth","tkl","upper case","uppercase"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tokelau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-850c7523","guard":[["hasAny",["capital letters","ia","item number","nth","upper case","uppercase"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-853e3d8a","guard":[["hasAny",["class name","hsb","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is uhelsorabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-85a47a75","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","ssy","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-85c13987","guard":[["hasAny",["class name","item number","lus","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is lushai."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-85e4ef89","guard":[["hasAny",["camel case","camelcase","fan","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is fang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-86018fb2","guard":[["hasAny",["class name","item number","km","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-86df93bb","guard":[["hasAny",["class name","item number","kab","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-875228fd","guard":[["hasAny",["invert case","item number","nth","pms","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-87945f35","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","lus","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is lushai."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-87fdbd9d","guard":[["hasAny",["brx","camel case","camelcase","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bodo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-8820957f","guard":[["hasAny",["ain","capital letters","item number","nth","upper case","uppercase"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ainoueg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-88b57498","guard":[["hasAny",["capital letters","item number","nth","ty","upper case","uppercase"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tahitianeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-89250b76","guard":[["hasAny",["class name","gl","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8937b05e","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","pms","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8948cd37","guard":[["hasAny",["camel case","camelcase","gsw","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8990a75b","guard":[["hasAny",["capital letters","item number","nth","tzm","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Central Atlas Tamazight."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-89a9b8bf","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","vo"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is volapük."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-8a89e8d2","guard":[["hasAny",["class name","fa","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is perseg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8b647f6c","guard":[["hasAny",["camel case","camelcase","item number","kru","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kurukh."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8ba36c1c","guard":[["hasAny",["class name","item number","jv","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-8ce76e06","guard":[["hasAny",["class name","cps","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Capiznon."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-8d567867","guard":[["hasAny",["capital letters","item number","jv","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-8d7ccf9f","guard":[["hasAny",["av","camel case","camelcase","item number","lower camel case","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is avar."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8da74a36","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sad"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8dbdb713","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","tvl"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tuvalu."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8e3aaa2f","guard":[["hasAny",["class name","item number","lui","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luiseno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-8efa3d80","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mfe","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8efa92f0","guard":[["hasAny",["capital letters","item number","nth","st","upper case","uppercase"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sotho ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-8efe768d","guard":[["hasAny",["cgg","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Chiga."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8f02c0a9","guard":[["hasAny",["anp","invert case","item number","nth","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Angika."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-8f588640","guard":[["hasAny",["bqi","camel case","camelcase","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8f8c2e55","guard":[["hasAny",["brx","capital letters","item number","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bodo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-8fe926fb","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mk","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-8ff51a30","guard":[["hasAny",["invert case","item number","nth","scn","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sikilieg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-9030073d","guard":[["hasAny",["awa","invert case","item number","nth","swap case","toggle case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is awadhi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-9047717a","guard":[["hasAny",["class name","fur","item number","nth","pascal case","pascalcase","upper camel case"]],["words<=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is frioulaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-9058e16c","guard":[["hasAny",["ak","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-90e883fc","guard":[["hasAny",["bez","capital letters","item number","nth","upper case","uppercase"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bena."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-91c7e842","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nr","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-92dbaf80","guard":[["hasAny",["class name","gsw","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-92f98ab2","guard":[["hasAny",["invert case","item number","nth","swap case","toggle case","vo"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is volapük."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-94240400","guard":[["hasAny",["camel case","camelcase","item number","km","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-94b02f5d","guard":[["hasAny",["bkm","camel case","camelcase","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kom."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-94c53421","guard":[["hasAny",["cgg","invert case","item number","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Chiga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-94f0360b","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mk","nth"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-94f22d12","guard":[["hasAny",["cad","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-95e9889a","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","nus"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-9648f825","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","vo"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is volapük."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-96b14953","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","su","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sundaneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-98acb8f3","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","tzm","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Central Atlas Tamazight."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-99395554","guard":[["hasAny",["av","invert case","item number","nth","swap case","toggle case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is avar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-9942a84e","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","ter"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tereno."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-99d6d0eb","guard":[["hasAny",["class name","item number","mfe","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-9afb638a","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","pt","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is portugaleg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-9cdb6538","guard":[["hasAny",["fan","invert case","item number","nth","swap case","toggle case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is fang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-9d5adccb","guard":[["hasAny",["camel case","camelcase","item number","kab","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-9e49da5f","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","lus","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is lushai."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-9f045eb8","guard":[["hasAny",["class name","item number","kru","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kurukh."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-a05b24c7","guard":[["hasAny",["class name","item number","mwr","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-a0fe9f40","guard":[["hasAny",["camel case","camelcase","dak","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-a14af06a","guard":[["hasAny",["invert case","item number","km","nth","swap case","toggle case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-a14ef542","guard":[["hasAny",["class name","item number","mwr","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-a17b3ada","guard":[["hasAny",["camel case","camelcase","gur","item number","lower camel case","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-a18b04b3","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mwr","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-a2347449","guard":[["hasAny",["capital letters","item number","km","nth","upper case","uppercase"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-a2640ca2","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mni","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is manipuri."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-a2b5453f","guard":[["hasAny",["invert case","item number","nap","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is napolitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-a3a329f6","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","nus"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-a4582952","guard":[["hasAny",["camel case","camelcase","fa","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is perseg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-a49411a0","guard":[["hasAny",["camel case","camelcase","item number","kab","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-a4bb7f67","guard":[["hasAny",["capital letters","item number","nd","nth","upper case","uppercase"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele an Norzh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-a4e55a90","guard":[["hasAny",["bqi","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-a5f4279d","guard":[["hasAny",["av","capital letters","item number","nth","upper case","uppercase"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is avar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-a5f608a2","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","zea"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zelandeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-a6133045","guard":[["hasAny",["hsb","invert case","item number","nth","swap case","toggle case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is uhelsorabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-a6274157","guard":[["hasAny",["camel case","camelcase","egl","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Emilian."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-a6f3daea","guard":[["hasAny",["capital letters","fo","item number","nth","upper case","uppercase"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is faeroeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-a8b88d2d","guard":[["hasAny",["capital letters","item number","ken","nth","upper case","uppercase"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kenyang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-a904fd9d","guard":[["hasAny",["invert case","item number","nth","swap case","toggle case","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-a945d6d3","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","ty","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tahitianeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-a95651a1","guard":[["hasAny",["capital letters","item number","nap","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is napolitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-aa07f7d7","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","ty","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tahitianeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-aa1f21a5","guard":[["hasAny",["camel case","camelcase","item number","kab","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-aa95446d","guard":[["hasAny",["invert case","item number","mk","nth","swap case","toggle case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-aade6488","guard":[["hasAny",["item number","no vowels","nth","remove vowels","tkl","without vowels"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tokelau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.noVowels",["sense.lastWord"]]],"mem":null},
{"id":"n-ab040c79","guard":[["hasAny",["invert case","item number","jv","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-aba22a55","guard":[["hasAny",["camel case","camelcase","gl","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-acf72b4f","guard":[["hasAny",["class name","item number","nth","nus","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-adbbda63","guard":[["hasAny",["class name","item number","nap","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is napolitaneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ae340b2c","guard":[["hasAny",["bi","invert case","item number","nth","swap case","toggle case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-ae6738fa","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","zea"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zelandeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-aecf67bc","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","pms","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-af1f9b17","guard":[["hasAny",["class name","gur","item number","nth","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-af3367ed","guard":[["hasAny",["alphabetize the letters","anp","item number","letters in order","nth","sort the letters"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Angika."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.sortLetters",["sense.lastWord"]]],"mem":null},
{"id":"n-af507dc5","guard":[["hasAny",["invert case","item number","lus","nth","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is lushai."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-af61b689","guard":[["hasAny",["capital letters","item number","mwr","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-afd916b3","guard":[["hasAny",["capital letters","cho","item number","nth","upper case","uppercase"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is choktaw."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-b042ac93","guard":[["hasAny",["camel case","camelcase","item number","kaw","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kawi."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-b0ca90a8","guard":[["hasAny",["capital letters","item number","nth","peo","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-b127bf58","guard":[["hasAny",["class name","item number","nd","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele an Norzh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-b23f7ad1","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sa","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sanskriteg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-b275afd2","guard":[["hasAny",["class name","io","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ido."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-b307495d","guard":[["hasAny",["bua","invert case","item number","nth","swap case","toggle case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-b364cb49","guard":[["hasAny",["av","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is avar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-b38da44d","guard":[["hasAny",["invert case","item number","kaw","nth","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kawi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-b3ee23b4","guard":[["hasAny",["class name","item number","mh","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-b49718bd","guard":[["hasAny",["invert case","item number","mwr","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-b4a3d10f","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sa"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sanskriteg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-b5569d41","guard":[["hasAny",["capital letters","hak","item number","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-b5c180e2","guard":[["hasAny",["car","invert case","item number","nth","swap case","toggle case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karibeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-b632e589","guard":[["hasAny",["camel case","camelcase","fi","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is finneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-b6a44970","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pau"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-b6c2573d","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","tkl","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tokelau."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-b7efc69f","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","tzm","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Central Atlas Tamazight."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-b82c7578","guard":[["hasAny",["capital letters","enm","item number","nth","upper case","uppercase"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-b83b1a32","guard":[["hasAny",["bi","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-b8528192","guard":[["hasAny",["class name","item number","mk","nth","pascal case","pascalcase","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-b938cd9a","guard":[["hasAny",["invert case","item number","mg","nth","swap case","toggle case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is malgacheg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-b9617f41","guard":[["hasAny",["invert case","item number","nth","swap case","ter","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tereno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-b974756d","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","nus"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-b9856953","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","rof","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-b99fbc84","guard":[["hasAny",["camel case","camelcase","item number","kkj","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kako."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-b9bf4159","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-b9c2e49c","guard":[["hasAny",["capital letters","item number","ki","nth","upper case","uppercase"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kikuyu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-ba165d61","guard":[["hasAny",["class name","hsb","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is uhelsorabeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ba629e2e","guard":[["hasAny",["class name","gsw","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ba8c5a66","guard":[["hasAny",["camel case","camelcase","dak","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-ba9cbd1d","guard":[["hasAny",["invert case","item number","ne","nth","swap case","toggle case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-baba1452","guard":[["hasAny",["brx","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bodo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-bb1b9a27","guard":[["hasAny",["capital letters","item number","nth","ssy","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-bb202be2","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nd","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele an Norzh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-bb455281","guard":[["hasAny",["class name","gl","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-bb765192","guard":[["hasAny",["capital letters","chy","item number","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is cheyenne."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-bb81730c","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","su","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sundaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-bbcd399d","guard":[["hasAny",["class name","hif","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Fiji Hindi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-bbd29e2c","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","pau","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-bbe79a18","guard":[["hasAny",["capital letters","gsw","item number","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-bc78d9d9","guard":[["hasAny",["capital letters","item number","lag","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-bd19ca4a","guard":[["hasAny",["class name","item number","ki","nth","pascal case","pascalcase","upper camel case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kikuyu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-bdd28c1e","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sad"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-be0c96eb","guard":[["hasAny",["class name","gur","item number","nth","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-be166aa2","guard":[["hasAny",["invert case","item number","nth","sad","swap case","toggle case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-be783ce1","guard":[["hasAny",["arn","camel case","camelcase","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is araoukaneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-be88bb8e","guard":[["hasAny",["ak","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-be96e370","guard":[["hasAny",["invert case","item number","lb","nth","swap case","toggle case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luksembourgeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-bf3e8514","guard":[["hasAny",["camel case","camelcase","hsb","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is uhelsorabeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-bf43b653","guard":[["hasAny",["bi","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-bf5d8674","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","ter"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tereno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-c01a1853","guard":[["hasAny",["invert case","item number","nth","swap case","toggle case","zun"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zuni."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-c0a42772","guard":[["hasAny",["bqi","capital letters","item number","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-c0ec708d","guard":[["hasAny",["bkm","camel case","camelcase","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kom."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-c0ff5cb5","guard":[["hasAny",["cho","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is choktaw."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-c1e5d206","guard":[["hasAny",["gur","invert case","item number","nth","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-c282101e","guard":[["hasAny",["capital letters","item number","mzn","nth","upper case","uppercase"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Mazanderani."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-c2fb743a","guard":[["hasAny",["frp","invert case","item number","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arpitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-c39fd2eb","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pau"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-c43f2b0e","guard":[["hasAny",["bfq","capital letters","item number","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-c4769439","guard":[["hasAny",["brh","invert case","item number","nth","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-c4863c99","guard":[["hasAny",["class name","fan","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is fang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-c4cad3d0","guard":[["hasAny",["camel case","camelcase","item number","lag","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-c50a4d15","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sba"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Ngambay."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-c529ac7b","guard":[["hasAny",["cad","capital letters","item number","nth","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-c5ee9bb8","guard":[["hasAny",["camel case","camelcase","item number","lb","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luksembourgeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-c5f4a797","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","tzm"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Central Atlas Tamazight."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-c60f5383","guard":[["hasAny",["bqi","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-c66f6b58","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","tkl"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tokelau."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-c68465b5","guard":[["hasAny",["invert case","item number","ki","nth","swap case","toggle case"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kikuyu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-c76af9fd","guard":[["hasAny",["camel case","camelcase","item number","kkj","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kako."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-c7e797e8","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","ty"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tahitianeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-c85f6601","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","tvl","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tuvalu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-c8996451","guard":[["hasAny",["capital letters","item number","nth","sad","upper case","uppercase"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-c8adeff6","guard":[["hasAny",["class name","hif","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Fiji Hindi."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-c8e92a1e","guard":[["hasAny",["class name","item number","kbl","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-c9dbba13","guard":[["hasAny",["ak","camel case","camelcase","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ca64dc8f","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mzn","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Mazanderani."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-cb6a9a1b","guard":[["hasAny",["capital letters","item number","nth","pau","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-cb8e511a","guard":[["hasAny",["class name","item number","lb","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luksembourgeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-cc0dfd6d","guard":[["hasAny",["capital letters","item number","myv","nth","upper case","uppercase"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is erza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-cc0ee671","guard":[["hasAny",["invert case","item number","nth","peo","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-cc1ff174","guard":[["hasAny",["capital letters","fa","item number","nth","upper case","uppercase"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is perseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-cc8c8425","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","su"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sundaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-cc935bca","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-ccca405f","guard":[["hasAny",["class name","item number","ne","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ccde397b","guard":[["hasAny",["brh","camel case","camelcase","item number","lower camel case","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-cd2dcf6b","guard":[["hasAny",["cho","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is choktaw."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-cdc65531","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","tn","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tswana."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-cdea0a8d","guard":[["hasAny",["anp","camel case","camelcase","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Angika."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ce31685e","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sad","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-cef0adcc","guard":[["hasAny",["bi","camel case","camelcase","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-cf8d137b","guard":[["hasAny",["invert case","item number","nth","sba","swap case","toggle case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Ngambay."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-cf94ed02","guard":[["hasAny",["arn","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is araoukaneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-cfb52da8","guard":[["hasAny",["alphabetize the letters","egl","item number","letters in order","nth","sort the letters"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Emilian."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.sortLetters",["sense.lastWord"]]],"mem":null},
{"id":"n-d0111952","guard":[["hasAny",["car","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karibeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d05b217b","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","tzm","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Central Atlas Tamazight."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d0b32f3d","guard":[["hasAny",["capital letters","hsb","item number","nth","upper case","uppercase"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is uhelsorabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-d0bfbbe8","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sba","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Ngambay."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d11ad4d4","guard":[["hasAny",["camel case","camelcase","io","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ido."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-d1c416b6","guard":[["hasAny",["ain","camel case","camelcase","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ainoueg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d2b82341","guard":[["hasAny",["an","each word","item number","nth","split into words"]],["words<=",5],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of an is aragoneg."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-d343d5aa","guard":[["hasAny",["bfq","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d35ce0b2","guard":[["hasAny",["bqi","camel case","camelcase","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-d374a85b","guard":[["hasAny",["camel case","camelcase","item number","km","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-d4825977","guard":[["hasAny",["brh","class name","item number","nth","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-d5351717","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","peo","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d58d6813","guard":[["hasAny",["capital letters","item number","nth","scn","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sikilieg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-d60bcbe7","guard":[["hasAny",["camel case","camelcase","del","item number","lower camel case","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is delaware."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-d65daa6e","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","st","upper camel case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sotho ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-d6e2c841","guard":[["hasAny",["camel case","camelcase","item number","jv","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d89dfb46","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","ter","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tereno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-d8a32ad1","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","mh","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-d92597fd","guard":[["hasAny",["bfq","camel case","camelcase","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d9d14b40","guard":[["hasAny",["camel case","camelcase","item number","lb","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luksembourgeg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d9de6234","guard":[["hasAny",["class name","enm","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-daaa9a47","guard":[["hasAny",["class name","item number","kaw","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kawi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-dabb7c1e","guard":[["hasAny",["invert case","item number","nth","sl","swap case","toggle case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-db2e228c","guard":[["hasAny",["capital letters","item number","kaw","nth","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kawi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-db3ab826","guard":[["hasAny",["camel case","camelcase","item number","krc","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karatchay-balkar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-db5ad240","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-db9b4e91","guard":[["hasAny",["class name","item number","nr","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-dd43fea8","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sba"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Ngambay."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-dd4cd614","guard":[["hasAny",["bi","camel case","camelcase","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-dd85efa9","guard":[["hasAny",["cad","invert case","item number","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-dde993f3","guard":[["hasAny",["class name","item number","mni","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is manipuri."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-ddee3b5e","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-de3bccd7","guard":[["hasAny",["brx","invert case","item number","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bodo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-df1be1e2","guard":[["hasAny",["class name","item number","mzn","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Mazanderani."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-dfc5bfdf","guard":[["hasAny",["class name","item number","ken","nth","pascal case","pascalcase","upper camel case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kenyang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-e079a6d3","guard":[["hasAny",["invert case","item number","nth","swap case","toggle case","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-e0c7b02b","guard":[["hasAny",["invert case","item number","nth","sa","swap case","toggle case"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sanskriteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-e1307530","guard":[["hasAny",["del","invert case","item number","nth","swap case","toggle case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is delaware."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-e1bdfa0f","guard":[["hasAny",["invert case","item number","nth","nus","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-e24feed6","guard":[["hasAny",["capital letters","item number","lui","nth","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luiseno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-e2f49e0a","guard":[["hasAny",["invert case","item number","ken","nth","swap case","toggle case"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kenyang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-e30d6fb5","guard":[["hasAny",["bkm","capital letters","item number","nth","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kom."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-e3949e43","guard":[["hasAny",["ain","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ainoueg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-e3ff2fbe","guard":[["hasAny",["class name","del","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is delaware."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-e427417e","guard":[["hasAny",["anp","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Angika."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-e42741f7","guard":[["hasAny",["camel case","camelcase","frp","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arpitaneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-e429c203","guard":[["hasAny",["class name","frp","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arpitaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-e464523d","guard":[["hasAny",["capital letters","item number","nr","nth","upper case","uppercase"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-e4a32e1e","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","ssy","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-e4cc7710","guard":[["hasAny",["invert case","item number","nth","swap case","tn","toggle case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tswana."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-e4ddb8d9","guard":[["hasAny",["class name","item number","ne","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-e6135786","guard":[["hasAny",["bfq","camel case","camelcase","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-e76f329c","guard":[["hasAny",["each word","item number","nth","or","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of or is oriya."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]]],"mem":null},
{"id":"n-e7ecadf5","guard":[["hasAny",["camel case","camelcase","hif","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Fiji Hindi."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-e8053e9c","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","sad"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-e8a77b9e","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","tkl"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tokelau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-e93f5076","guard":[["hasAny",["class name","fan","item number","nth","pascal case","pascalcase","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is fang."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-e9d163d2","guard":[["hasAny",["awa","capital letters","item number","nth","upper case","uppercase"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is awadhi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-ea303954","guard":[["hasAny",["fa","invert case","item number","nth","swap case","toggle case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is perseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-ebf063ef","guard":[["hasAny",["class name","dak","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-ebfbbb79","guard":[["hasAny",["camel case","camelcase","item number","kkj","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kako."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ec11f3ec","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","ne","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ed13658f","guard":[["hasAny",["cad","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-ee937785","guard":[["hasAny",["camel case","camelcase","item number","ki","lower camel case","nth"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kikuyu."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ef13e521","guard":[["hasAny",["class name","item number","nth","nus","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ef1cc827","guard":[["hasAny",["camel case","camelcase","hsb","item number","lower camel case","nth"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is uhelsorabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-ef4dd951","guard":[["hasAny",["class name","fi","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is finneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ef5eb20e","guard":[["hasAny",["class name","ia","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-efc08be5","guard":[["hasAny",["camel case","camelcase","cho","item number","lower camel case","nth"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is choktaw."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-efc41a07","guard":[["hasAny",["bkm","item number","no vowels","nth","remove vowels","without vowels"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kom."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.noVowels",["sense.lastWord"]]],"mem":null},
{"id":"n-efccf31c","guard":[["hasAny",["car","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karibeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-efe39d71","guard":[["hasAny",["ak","camel case","camelcase","item number","lower camel case","nth"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f1165430","guard":[["hasAny",["invert case","item number","myv","nth","swap case","toggle case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is erza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-f13a372c","guard":[["hasAny",["class name","dak","item number","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f1ed5075","guard":[["hasAny",["class name","item number","mwr","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f2070aab","guard":[["hasAny",["capital letters","item number","nth","pt","upper case","uppercase"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is portugaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-f2936de4","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","peo"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f33d8820","guard":[["hasAny",["class name","item number","lb","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luksembourgeg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f37ecbc6","guard":[["hasAny",["invert case","item number","nth","swap case","toggle case","zea"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is zelandeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-f3985524","guard":[["hasAny",["bfq","invert case","item number","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-f49e8b65","guard":[["hasAny",["camel case","camelcase","item number","kru","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kurukh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-f4a6cc91","guard":[["hasAny",["invert case","item number","mh","nth","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-f50323ff","guard":[["hasAny",["invert case","item number","nth","swap case","toggle case","ty"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tahitianeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-f51a6287","guard":[["hasAny",["bqi","invert case","item number","nth","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-f5270ce3","guard":[["hasAny",["camel case","camelcase","hif","item number","lower camel case","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Fiji Hindi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-f54a14c7","guard":[["hasAny",["class name","ia","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f586bbea","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","tn"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tswana."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f60b908b","guard":[["hasAny",["capital letters","item number","nth","tvl","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tuvalu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-f61d46f0","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","tkl","upper camel case"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tokelau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-f63b3ce2","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","scn"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sikilieg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-f6ad8e0c","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nd","nth"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele an Norzh."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f77fbff1","guard":[["hasAny",["class name","item number","lui","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is luiseno."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f78ceef4","guard":[["hasAny",["invert case","item number","mni","nth","swap case","toggle case"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is manipuri."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-f78e1c4c","guard":[["hasAny",["class name","item number","lag","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f7f10627","guard":[["hasAny",["class name","item number","kkj","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kako."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f82ca7c8","guard":[["hasAny",["bkm","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kom."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f84c2a68","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","upper camel case","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f8a136f9","guard":[["hasAny",["capital letters","gur","item number","nth","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-fa07ca33","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","st"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sotho ar Su."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-fa5bd1c4","guard":[["hasAny",["class name","item number","kaw","nth","pascal case","pascalcase","upper camel case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kawi."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-fae59907","guard":[["hasAny",["camel case","camelcase","enm","item number","lower camel case","nth"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-fb0c935e","guard":[["hasAny",["invert case","item number","nth","rup","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aroumaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-fb515675","guard":[["hasAny",["capital letters","item number","nth","pms","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-fd5ce1be","guard":[["hasAny",["fur","invert case","item number","nth","swap case","toggle case"]],["words<=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is frioulaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-fd710ea6","guard":[["hasAny",["class name","io","item number","nth","pascal case","pascalcase","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ido."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-fd7fb096","guard":[["hasAny",["class name","item number","kab","nth","pascal case","pascalcase","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-fd8f3dda","guard":[["hasAny",["awa","class name","item number","nth","pascal case","pascalcase","upper camel case"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is awadhi."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-fdb109c5","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","rup","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aroumaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.pascal",["sense.lastWord"]]],"mem":null},
{"id":"n-fdf9aa21","guard":[["hasAny",["capital letters","item number","mk","nth","upper case","uppercase"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-fe09e0ab","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","sl","upper camel case"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-fe92fb73","guard":[["hasAny",["camel case","camelcase","dav","item number","lower camel case","nth"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Taita."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.camel",["sense.lastWord"]]],"mem":null},
{"id":"n-fecc06dc","guard":[["hasAny",["ar","invert case","item number","nth","swap case","toggle case"]],["has","tell"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is arabeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-ff22b446","guard":[["hasAny",["class name","item number","jv","nth","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ffa4ba94","guard":[["hasAny",["class name","item number","nth","pascal case","pascalcase","peo","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-ffb47919","guard":[["hasAny",["camel case","camelcase","chy","item number","lower camel case","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is cheyenne."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0002a88e","guard":[["hasAny",["each word","gl","item number","nth","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0041b5e0","guard":[["hasAny",["each word","item number","nth","split into words","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-018d9ff8","guard":[["hasAny",["bqi","each word","item number","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-022e6719","guard":[["hasAny",["es419","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"_",{"slot":2}," is spagnoleg Amerika latin."]},["sense.wordAt",{"lit":3}],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-031be9b6","guard":[["hasAny",["cho","each word","item number","nth","split into words"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is choktaw."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-033ca0af","guard":[["hasAny",["anp","each word","item number","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Angika."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0342c79f","guard":[["hasAny",["av","each word","item number","nth","split into words"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is avar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-038372b5","guard":[["hasAny",["each word","item number","ken","nth","split into words"]],["words<=",5]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kenyang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-03b7113d","guard":[["hasAny",["each word","item number","nth","split into words","tvl"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tuvalu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-03bfb361","guard":[["hasAny",["each word","item number","nth","sba","split into words"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Ngambay."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-03dd59fc","guard":[["hasAny",["del","each word","item number","nth","split into words"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is delaware."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-048a4c6a","guard":[["hasAny",["each word","item number","nth","nus","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-060132e0","guard":[["hasAny",["each word","item number","lus","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is lushai."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-065f86f0","guard":[["hasAny",["each word","item number","krc","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karatchay-balkar."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-071a541b","guard":[["hasAny",["ale","each word","item number","nth","split into words"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is aleouteg."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0762e7ee","guard":[["hasAny",["each word","item number","lag","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-079e77e4","guard":[["hasAny",["each word","item number","ne","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is nepaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-07fba796","guard":[["hasAny",["each word","item number","nth","split into words","tn"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tswana."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0813ca8d","guard":[["hasAny",["dav","each word","item number","nth","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Taita."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-08bebd02","guard":[["hasAny",["each word","item number","nth","sa","split into words"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sanskriteg."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-09470916","guard":[["hasAny",["each word","item number","kaw","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kawi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-098e5ce3","guard":[["hasAny",["each word","item number","nr","nth","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-098f738c","guard":[["hasAny",["cho","each word","item number","nth","split into words"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is choktaw."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-09959f59","guard":[["hasAny",["item number","nth","reverse order","reversed","shortest","shortest one","shortest word","ty"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tahitianeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.words"]]]],"mem":null},
{"id":"n-0a4da345","guard":[["hasAny",["each word","item number","kaw","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kawi."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0a80e078","guard":[["hasAny",["each word","item number","nth","sba","split into words"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Ngambay."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0b30aeac","guard":[["hasAny",["item number","mh","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0b953c40","guard":[["hasAny",["each word","item number","nth","sl","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sloveneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-0bbb745c","guard":[["hasAny",["each word","item number","nth","split into words","st"]],["has","value"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sotho ar Su."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0bd419d2","guard":[["hasAny",["each word","gl","item number","nth","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0bfa40f3","guard":[["hasAny",["a to z","alphabetical","alphabetize","item number","km","nth","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-0c4ccda4","guard":[["hasAny",["each word","item number","mfe","nth","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0cadcd32","guard":[["hasAny",["each word","ia","item number","nth","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is interlingua."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-0cc2f730","guard":[["hasAny",["car","each word","item number","nth","split into words"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karibeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-0d338e53","guard":[["hasAny",["each word","item number","kaw","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kawi."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0d547cf8","guard":[["hasAny",["a to z","alphabetical","alphabetize","hak","item number","nth","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-0d982dcb","guard":[["hasAny",["item number","nth","pms","reverse order","reversed","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-0e4059d3","guard":[["hasAny",["each word","item number","nth","sad","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-0e6d105f","guard":[["hasAny",["each word","item number","ki","nth","split into words"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kikuyu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-0ec90854","guard":[["hasAny",["each word","item number","kab","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kabileg."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0eda7551","guard":[["hasAny",["each word","fi","item number","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is finneg."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-0f056501","guard":[["hasAny",["each word","item number","km","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-107dffbb","guard":[["hasAny",["fa","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is perseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-10a3b923","guard":[["hasAny",["cps","each word","item number","nth","split into words"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Capiznon."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-10c8a348","guard":[["hasAny",["each word","fan","item number","nth","split into words"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is fang."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-113e96aa","guard":[["hasAny",["anp","each word","item number","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Angika."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-11adfa59","guard":[["hasAny",["item number","km","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is khmer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-11bb1293","guard":[["hasAny",["bez","each word","item number","nth","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bena."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-1258efab","guard":[["hasAny",["ak","each word","item number","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-12a7d429","guard":[["hasAny",["each word","item number","nth","rof","split into words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is rombo."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-13bf72ec","guard":[["hasAny",["each word","item number","mni","nth","split into words"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is manipuri."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-14206493","guard":[["hasAny",["item number","mwr","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Marwari."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-14e3526d","guard":[["hasAny",["bkm","each word","item number","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kom."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-1522fc68","guard":[["hasAny",["a to z","alphabetical","alphabetize","item number","nth","pau","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-17954364","guard":[["hasAny",["a to z","alphabetical","alphabetize","item number","nth","shortest","shortest one","shortest word","zza"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Zaza."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-1853ca81","guard":[["hasAny",["ain","each word","item number","nth","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ainoueg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-188d1258","guard":[["hasAny",["each word","item number","kru","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kurukh."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-197758d2","guard":[["hasAny",["dak","each word","item number","nth","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is dakota."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-1a0c9f9b","guard":[["hasAny",["each word","gsw","item number","nth","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-1a9cbb37","guard":[["hasAny",["each word","eo","item number","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is esperanteg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-1ab259f6","guard":[["hasAny",["each word","item number","nap","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is napolitaneg."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-1ac87321","guard":[["hasAny",["each word","item number","kbl","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kanembu."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-1b61d64f","guard":[["hasAny",["a to z","alphabetical","alphabetize","item number","nr","nth","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-1c5bc902","guard":[["hasAny",["cps","each word","item number","nth","split into words"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Capiznon."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-1c83723a","guard":[["hasAny",["gl","item number","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is galizeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1e03f263","guard":[["hasAny",["each word","gsw","item number","nth","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is alamaneg Suis."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-1ee51d0d","guard":[["hasAny",["item number","lag","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Langi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-1f30fd26","guard":[["hasAny",["each word","item number","mzn","nth","split into words"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Mazanderani."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-1f739d6f","guard":[["hasAny",["each word","item number","ki","nth","split into words"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is kikuyu."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-1fe422aa","guard":[["hasAny",["each word","item number","nth","pt","split into words"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is portugaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-20793b9b","guard":[["hasAny",["a to z","alphabetical","alphabetize","brh","item number","nth","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is brahweg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-207b25af","guard":[["hasAny",["a to z","ak","alphabetical","alphabetize","item number","nth","shortest","shortest one","shortest word"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is akan."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-20e28f65","guard":[["hasAny",["each word","item number","nth","peo","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is henberseg."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-212ea135","guard":[["hasAny",["each word","item number","mh","nth","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-21e3240a","guard":[["hasAny",["bua","each word","item number","nth","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-235dca5c","guard":[["hasAny",["a to z","alphabetical","alphabetize","item number","nth","shortest","shortest one","shortest word","ssy"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-23a89df3","guard":[["hasAny",["each word","item number","krc","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karatchay-balkar."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-251d0b31","guard":[["hasAny",["each word","fi","item number","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is finneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-2579c19a","guard":[["hasAny",["each word","item number","nth","split into words","ter"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tereno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-25cdb645","guard":[["hasAny",["a to z","alphabetical","alphabetize","item number","mfe","nth","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is moriseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-2606f514","guard":[["hasAny",["each word","item number","lus","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is lushai."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-264be415","guard":[["hasAny",["each word","io","item number","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ido."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-26feaf1a","guard":[["hasAny",["cad","each word","item number","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is caddo."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-2790edde","guard":[["hasAny",["each word","item number","nth","sad","split into words"]],["has","value"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sandawe."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-28081dc9","guard":[["hasAny",["each word","item number","nth","split into words","ter"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tereno."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-281ab38a","guard":[["hasAny",["each word","item number","nth","split into words","tn"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tswana."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-281c5696","guard":[["hasAny",["a to z","alphabetical","alphabetize","item number","jv","nth","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is javaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.sortStrs",["sense.content"]]]],"mem":null},
{"id":"n-294854a8","guard":[["hasAny",["each word","item number","nth","split into words","ssy"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Saho."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-2948e421","guard":[["hasAny",["item number","nr","nth","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ndebele ar Su."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-29f81b4b","guard":[["hasAny",["each word","enm","item number","nth","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is krennsaozneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-2af9abcd","guard":[["hasAny",["each word","item number","nth","split into words","uz"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ouzbekeg."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-2b02a87e","guard":[["hasAny",["each word","item number","nth","pau","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is palau."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-2bf6a9fb","guard":[["hasAny",["each word","item number","mh","nth","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is marshall."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-2c7791ea","guard":[["hasAny",["bqi","each word","item number","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Bakhtiari."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-2cac58e3","guard":[["hasAny",["each word","hak","item number","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-2d0aa1e5","guard":[["hasAny",["each word","egl","item number","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Emilian."]},["render.and",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-2d683c20","guard":[["hasAny",["bkm","each word","item number","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Kom."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-2da5158f","guard":[["hasAny",["each word","fi","item number","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is finneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-2db853af","guard":[["hasAny",["each word","item number","mk","nth","split into words"]],["has","what"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is makedoneg."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-2ea7a73c","guard":[["hasAny",["each word","item number","nth","pt","split into words"]],["has","id"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is portugaleg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-2eb7bdba","guard":[["hasAny",["bfq","each word","item number","nth","split into words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Badaga."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-2ee54018","guard":[["hasAny",["es419","item number","nth","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"_",{"slot":2}," is spagnoleg Amerika latin."]},["aggregate.shortest",["sense.content"]],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-2f52381e","guard":[["hasAny",["bua","each word","item number","nth","split into words"]],["has","give"],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bouriat."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-2f9cc459","guard":[["hasAny",["bi","each word","item number","nth","split into words"]],["has","value"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is bislama."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-30db2f4f","guard":[["hasAny",["each word","item number","nth","pms","split into words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is piemonteg."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null},
{"id":"n-3130becd","guard":[["hasAny",["each word","item number","nth","split into words","su"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sundaneg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-3279f905","guard":[["hasAny",["item number","nth","nus","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Nuer."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]]],"mem":null},
{"id":"n-3398f7f1","guard":[["hasAny",["car","each word","item number","nth","split into words"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is karibeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-341819a8","guard":[["hasAny",["each word","item number","nth","split into words","ty"]],["has","value"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is tahitianeg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-342f139f","guard":[["hasAny",["each word","fa","item number","nth","split into words"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is perseg."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-351d68f2","guard":[["hasAny",["each word","hif","item number","nth","split into words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Fiji Hindi."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-353f76e0","guard":[["hasAny",["each word","fan","item number","nth","split into words"]],["has","id"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is fang."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-35b7c5f7","guard":[["hasAny",["each word","gur","item number","nth","split into words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is Frafra."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-35ca9b61","guard":[["hasAny",["each word","hak","item number","nth","split into words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is sinaeg Hakka."]},["render.list",["transform.words",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]]],["sense.lastWord"]],"mem":null}
];
const RUN = makeColony(COLONY);
export const examples = [{"q":"give the value for ssy","expect":{"contains":["Saho"],"notRefusal":true}},{"q":"tell me the value of the id sba","expect":{"contains":["Ngambay"],"notRefusal":true}},{"q":"give the value for mh","expect":{"contains":["marshall"],"notRefusal":true}},{"q":"tell me the value of the id kaw","expect":{"contains":["Kawi"],"notRefusal":true}},{"q":"give the value for dav","expect":{"contains":["Taita"],"notRefusal":true}},{"q":"give the value for gsw","expect":{"contains":["alamaneg Suis"],"notRefusal":true}},{"q":"tell me the value of the id arn","expect":{"contains":["araoukaneg"],"notRefusal":true}},{"q":"tell me the value of the id mzn","expect":{"contains":["Mazanderani"],"notRefusal":true}},{"q":"what is the value of krc","expect":{"contains":["karatchay-balkar"],"notRefusal":true}},{"q":"tell me the value of the id anp","expect":{"contains":["Angika"],"notRefusal":true}},{"q":"give the value for mg","expect":{"contains":["malgacheg"],"notRefusal":true}},{"q":"give the value for kkj","expect":{"contains":["Kako"],"notRefusal":true}},{"q":"give the value for tzm","expect":{"contains":["Central Atlas Tamazight"],"notRefusal":true}},{"q":"give the value for jv","expect":{"contains":["javaneg"],"notRefusal":true}},{"q":"tell me the value of the id myv","expect":{"contains":["erza"],"notRefusal":true}},{"q":"tell me the value of the id mni","expect":{"contains":["manipuri"],"notRefusal":true}},{"q":"give the value for enm","expect":{"contains":["krennsaozneg"],"notRefusal":true}},{"q":"tell me the value of the id st","expect":{"contains":["sotho ar Su"],"notRefusal":true}},{"q":"what is the value of pms","expect":{"contains":["piemonteg"],"notRefusal":true}},{"q":"tell me the value of the id tvl","expect":{"contains":["tuvalu"],"notRefusal":true}}];
export const colony = Object.freeze({ cells: COLONY.length, kernel: KERNEL_VERSION });
/** The answer of the first cell of the colony that answers q, or null. */
export function answer(q) { return RUN.answer(String(q ?? '')); }
/** Whether a cell of the colony answers q. */
export function can(q) { return answer(q) !== null; }
