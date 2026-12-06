// canton-of-name-0708-neo-g10.mjs: a NEO colony compiled by grow/neo.mjs (grow/NEO.md, "The engine"). The cells are DATA run by the
// kernel of grow/neo-kernel.mjs, inlined verbatim between its markers; the first cell that answers wins.
export const meta = Object.freeze({"id":"canton-of-name-0708-neo-g10","class":"canton-of-name-0708","generation":10,"lane":"neo","grownFrom":["what is the canton of Niederlenz","give the canton for Mauensee","give the canton for Alt St. Johann","what is the canton of Oberbüren","give the canton for Oftringen 2","what is the canton of Damphreux","tell me the canton of the name Otelfingen","tell me the canton of the name Satigny","give the canton for Davos Frauenkirch","tell me the canton of the name Les Planchettes","what is the canton of Caux","give the canton for Charrat","give the canton for Sedrun","give the canton for Corseaux","what is the canton of Feusisberg","tell me the canton of the name Boncourt","give the canton for Kestenholz","what is the canton of Crissier 1","what is the canton of Schwadernau","tell me the canton of the name Rüedisbach"],"version":1});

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
knowLoad([{"id":"corpora-us-cities","columns":["US city"],"n":1000,"cols":[{"f":"0Jacksonville|0Columbus|0Portland|0Kansas City|0Cleveland|0Arlington|1urora|0Newark|0Lincoln|0Madison|0Glendale|0Richmond|1ochester|0Fayetteville|0Jackson|0Springfield|1alem|0Lancaster|0Peoria|1asadena|0Alexandria|0Lakewood|0Bellevue|0Columbia|1harleston|0Roseville|0Midland|0Concord|0Lafayette|0Beaumont|0Wilmington|1estminster|0Fairfield|0Everett|0Norwalk|0Albany|0Roswell|0Lawrence|0San Marcos|0Greenville|0Bloomington|0Troy|0Medford|0Auburn|0Decatur|0Union City|0Apple Valley|0St. Cloud|0Mansfield|0Brentwood|1artlett|0Smyrna|0Dublin|0Wheaton|0Burlington|0Levittown|0Plainfield|0Middletown|0Danville|0Abilene|1kron|1lafaya|3meda|2bany|6|3uquerque|2exandria|2hambra|2iso Viejo|2len|5town|2oha|2pharetta|2tadena|4monte Springs|3oona|1marillo|2es|1naheim|2chorage|2derson|2keny|2n Arbor|3andale|2telope|3ioch|1pex|2opka|2ple Valley|5ton|1rcadia|2den-Arcade|2ecibo|2lington|9|9 Heights|2vada|1shburn|3eville|2pen Hill|1tascocita|2hens-Clarke County|2lanta|2tleboro|1uburn|2gusta-Richmond County|2rora|2stin|1vondale|1zusa|0Bakersfield|2ldwin Park|3timore|2rnstable Town|3tlett|2ton Rouge|3tle Creek|2yamon|3onne|3town|1eaumont|3vercreek|6ton|2dford|2l Air South|3l Gardens|4eville|6ue|4flower|4ingham|2nd|3tonville|2rkeley|3wyn|2thesda|4lehem|1illings|3oxi|2nghamton|2rmingham|2smarck|1lacksburg|3ine|2oomington|b|2ue Springs|1oca Raton|2ise City|2lingbrook|2nita Springs|2ssier City|3ton|2thell|2ulder|3ntiful|2wie|3ling Green|2ynton Beach|2zeman|1radenton|3ndon|2entwood|2idgeport|3stol|2ockton|3ken Arrow|3okhaven|5line|6yn Park|4mfield|3wnsville|2yan|1uckeye|2ena Park|2ffalo|7 Grove|2rbank|3ien|3ke|3leson|4ington|3nsville|0Caguas|2ldwell|2marillo|3bridge|3den|2nton|2pe Coral|2rlsbad|3mel|4ichael|3olina|3rollton|3son|6 City|3y|2sa Grande|4s Adobes|3per|3tle Rock|4ro Valley|2talina Foothills|3hedral City|3onsville|1edar Hill|6Park|6Rapids|2ntennial|4reville|2res|3ritos|1hampaign|3ndler|3pel Hill|3rleston|5otte|9sville|3ttanooga|2eektowaga|3sapeake|4terfield|3yenne|2icago|4o|5pee|3no|5 Hills|2ula Vista|1icero|2ncinnati|2trus Heights|1larksville|2earwater|3veland|9 Heights|2ifton|2ovis|1oachella|2conut Creek|2eur d'Alene|2llege Station|4ierville|3orado Springs|3ton|3umbia|8|6us|8|2mmerce City|3pton|2ncord|7|3roe|3way|2on Rapids|2ral Gables|6Springs|3ona|3pus Christi|3vallis|2sta Mesa|2uncil Bluffs|4try Club|2vina|1ranston|1upertino|2tler Bay|2yahoga Falls|1ypress|0Dale City|3las|3y City|2nbury|3ville|2venport|3ie|4s|2yton|6a Beach|1eKalb|2Soto|2arborn|8 Heights|2catur|2erfield Beach|2lano|3ray Beach|3tona|2nton|3ver|2s Moines|4Plaines|2troit|1iamond Bar|1oral|2than|2wners Grove|5y|1raper|1ublin|3uque|2luth|2ndalk|3woody|2rham|0Eagan|2st Hartford|6onolulu|5Lansing|6os Angeles|5Orange|5Providence|4vale|2u Claire|1den Prairie|2ina|4burg|2mond|1l Cajon|4entro|3Dorado Hills|3Monte|3Paso|2gin|2izabeth|2k Grove|3hart|2licott City|2mhurst|2yria|1ncinitas|2id|2terprise|1rie|1scondido|1uclid|2gene|2less|1vanston|5ville|2erett|0Fairfield|2ll River|2rgo|3mington|a Hills|2yetteville|1ederal Way|1indlay|2shers|1lagstaff|2int|2orence-Graham|4in|5ssant|3wer Mound|1olsom|2nd du Lac|3tana|2rt Collins|5Lauderdale|5Myers|5Pierce|5Smith|5Wayne|6orth|2untain Valley|8ebleau|1ramingham|3nklin|2ederick|3eport|3mont|3sno|2isco|1ullerton|0Gainesville|3thersburg|2lveston|2rden Grove|6a|3land|3y|2stonia|1eorgetown|2rmantown|1ilbert|3roy|1len Burnie|4dale|5ora|4view|1oodyear|1rand Forks|6Island|6Junction|6Prairie|6Rapids|3pevine|2eat Falls|3eley|4n Bay|5sboro|5ville|5wood|3sham|1uaynabo|2lfport|0Hacienda Heights|3kensack|2ltom City|2milton|3mond|3pton|2nford|2rlingen|3risburg|6onburg|3tford|2ttiesburg|2verhill|2wthorne|2yward|1emet|3pstead|2nderson|9ville|2speria|1ialeah|2cksville|2gh Point|4land|8s Ranch|2llsboro|3o|1oboken|2ffman Estates|2llywood|2mestead|2nolulu|2over|2uston|1untersville|4ington|a Beach|bPark|4sville|2tchinson|0Idaho Falls|1ndependence|3ianapolis|4o|2glewood|1owa City|1rondequoit|2vine|5g|0Jackson|7ville|2nesville|1efferson City|9ville|2rsey City|1ohns Creek|5on City|2liet|2nesboro|2plin|1upiter|2rupa Valley|0Kalamazoo|2nnapolis|3sas City|1earny|2ller|2ndale Lakes|6l|3ner|5wick|3osha|3t|4wood|2ttering|1illeen|2ngsport|2rkland|2ssimmee|1noxville|1okomo|0La Crosse|3Habra|3Mesa|4irada|2cey|2fayette|2guna Niguel|2ke Charles|5Elsinore|5Forest|5Havasu City|5Ridge|4land|4ville|4wood|8|8|8|2ncaster|3sing|2redo|3go|2s Cruces|4Vegas|2uderhill|2wrence|8|3ton|2yton|1eague City|2e's Summit|3sburg|2hi|4gh Acres|2nexa|2vittown|2wisville|2xington-Fayette|1incoln|3den|2ttle Rock|6ton|2vermore|3onia|1odi|2gan|2mbard|3poc|2ng Beach|4mont|4view|2rain|2s Angeles|2uisville/Jefferson County|2veland|2well|1ubbock|1ynchburg|3n|3wood|0Macon-Bibb County|2dera|3ison|2lden|2nchester|3hattan|3sfield|3teca|2ple Grove|2rgate|3icopa|4etta|3ysville|2yaguez|1cAllen|2Kinney|2Lean|1edford|2lbourne|2mphis|2nifee|3tor|2rced|3iden|5ian|2sa|3quite|2tairie|3huen Town|1iami|5 Beach|6Gardens|2ddletown|3land|3west City|2lford|3lcreek|3pitas|3waukee|2nneapolis|5tonka|3ot|2ramar|2shawaka|3sion|7 Viejo|4oula|6ri City|1obile|2desto|2line|2nroe|3tebello|5rey Park|4gomery|2ore|2reno Valley|3gan Hill|2unt Pleasant|7rospect|6Vernon|5ain View|1uncie|2rfreesboro|3ray|4ieta|0Nampa|2pa|3erville|2shua|4ville-Davidson|2tional City|1ew Bedford|5raunfels|6itain|6unswick|4Haven|4Orleans|4Rochelle|4York|3ark|6|3port Beach|8News|3ton|1iagara Falls|1oblesville|2rfolk|3mal|5n|3th Bethesda|6Charleston|6Highlands|6Las Vegas|8uderdale|7ittle Rock|6Miami|b Beach|6Port|6Richland Hills|3walk|2vato|3i|0O'Fallon|1ak Lawn|4Park|3land|7 Park|1cala|2eanside|1dessa|1gden|1klahoma City|1lathe|2ympia|1maha|1ntario|1range|2em|2land Park|6o|2o Valley|1shkosh|1verland Park|1wensboro|1xnard|0Palatine|3m Bay|6each Gardens|5Coast|5Desert|5Harbor|5Springs|4dale|3o Alto|2radise|4mount|3ker|3ma|2sadena|3co|3saic|2terson|2wtucket|1eabody|3rl City|5and|2mbroke Pines|2nsacola|2oria|2rris|3th Amboy|2taluma|1flugerville|1harr|2iladelphia|2oenix|1ico Rivera|2ne Bluff|5Hills|4llas Park|2ttsburg|9h|5field|1lacentia|3infield|3no|4tation|2easanton|2ymouth|1ocatello|2inciana|2mona|3pano Beach|2nce|3tiac|2rt Arthur|5Charlotte|5Orange|5St. Lucie|4age|4erville|4land|4smouth|2tomac|2way|1rovidence|4o|1ueblo|0Quincy|0Racine|2leigh|2ncho Cordova|8ucamonga|7Palos Verdes|7Santa Margarita|2pid City|1eading|2dding|3lands|3mond|3ondo Beach|3wood City|2no|3ton|2ston|2vere|1ialto|2chardson|4land|4mond|2o Rancho|2verside|5ton|5view|1oanoke|2chester|9 Hills|3k Hill|4ford|4lin|4ville|4wall|4y Mount|2gers|2hnert Park|2semead|4ville|3well|2und Rock|2wland Heights|4ett|2yal Oak|0Sacramento|2ginaw|2lem|3ina|6s|3t Lake City|2mmamish|2n Angelo|6tonio|4Bernardino|5runo|5uenaventura (Ventura)|4Clemente|4Diego|4Francisco|4Jacinto|5ose|5uan|4Leandro|5uis Obispo|4Marcos|6teo|4Rafael|6mon|4Tan Valley|3dy|5 Springs|3ford|3ta Ana|6Barbara|6Clara|aita|7ruz|6Fe|6Maria|7onica|6Rosa|4ee|2rasota|2vannah|2yreville|1chaumburg|3enectady|2ottsdale|2ranton|1eattle|2vern|1hawnee|2eboygan|2oreline|2reveport|1ierra Vista|2lver Spring|2mi Valley|2oux City|6Falls|1kokie|1myrna|1omerville|2uth Bend|6Gate|6Hill|6Jordan|6San Francisco|6Valley|6Whittier|5aven|5field|1parks|2okane|7 Valley|2ring|6 Hill|7Valley|6dale|6field|b|b|b|1t. Charles|5lair Shores|6oud|4George|4Joseph|4Louis|9 Park|4Paul|5eters|aburg|2amford|3te College|2erling Heights|2illwater|2ockton|2ratford|3ongsville|1uffolk|2gar Land|2mmerville|2nnyvale|3rise|7 Manor|2rprise|1yracuse|0Tacoma|2llahassee|2marac|3iami|3pa|2unton|2ylor|6sville|1emecula|3pe|4le|2rre Haute|2xas City|1he Hammocks|4Villages|4Woodlands|2ornton|3usand Oaks|1igard|2nley Park|2tusville|1oledo|2ms River|2nawanda|2peka|2rrance|2wn 'n' Country|3son|1racy|2enton|2oy|2ujillo Alto|1uckahoe|3son|2lare|3sa|2rlock|2scaloosa|3tin|1win Falls|1yler|0Union City|3versity|1pland|1rbana|5dale|1tica|0Vacaville|2ldosta|3lejo|2ncouver|1ictoria|6ville|2neland|2rginia Beach|2salia|3ta|0Waco|2ipahu|2ldorf|3nut Creek|3tham|2rner Robins|3ren|3wick|2shington|2terbury|5loo|3sonville|2ukegan|5sha|3watosa|1ellington|2sley Chapel|3t Allis|5Babylon|5Covina|5Des Moines|5Hartford|7ven|5Jordan|5Lafayette|5New York|5Palm Beach|5Sacramento|6eneca|5Valley City|4field|4land|4minster|4on|2ymouth Town|1heaton|2ite Plains|4tier|1ichita|7 Falls|2lmington|3son|2nston-Salem|1oodbury|4land|2rcester|1ylie|2oming|0Yakima|1onkers|2rba Linda|3k|2ungstown|1uba City|2caipa|2ma","sep":"|"}]},{"id":"crypto-tickers","columns":["crypto ticker"],"n":11071,"cols":[{"f":"0A2A|14|2M|151|2T|1A|2A|2B|3L|2C|2G|2PX|2RT|2ST|2T|2VE|2Z|1BA|2BC|2C|3C|3D|2EL|3Y|2IC|2J|2L|2O|3ND|2R|2T|2X|2Y|3SS|1C|23|2A|3T|4O|2CEL|3N|2D|3C|2E|3N|3S|3T|4H|2H|3C|2ID|2K|2M|2N|2OIN|2P|3T|2Q|2RE|3IA|2S|2T|3A|3IN|3N|2U|2X|3T|2YC|1D|2A|3B|3I|3O|3PAD|3T|3X|2B|2C|3O|2D|3AMS|3Y|2EL|2F|2H|2I|2K|2L|2M|2N|3T|2O|3GE|3N|2P|2R|3X|2S|2T|2UX|2VT|2X|3X|2Z|1E|2C|2G|3GS|3IS|2LIN|2N|3S|3T|2ON|2R|3GO|3M|3O|2S|2T|3H|4C|2UR|2VO|3UM|1FB|2C|3T|2EN|2FC|2G|2IN|3T|2K|2NTY|2O|2P|2RO|4X|2TT|2X|2YON|1G|28|2A|3TA|2B|2ET|3UR|2F|2I|3V1|3X|2LA|3D|2M|2N|2O|3N|3V|2PC|2RO|3S|2S|2T|2V|3C|3E|2X|1HOO|2T|1I|2AI|3T|2B|3B|3K|2C|3O|4DE|4RE|2D|3I|3OC|4G|5E|3T|3US|2E|3N|2G|2I|2LINK|2M|3BOT|3EE|3S|3X|2N|3N|3U|2ON|4E|3T|3Z|2PAD|3E|4PE|3G|3IN|2R|3E|3I|3T|3X|2S|3HIB|2T|3ECH|4K|3K|3N|3RA|3T|2US|2X|1JNA|1K12|2A|2I|3TA|5X|2N|3C|2RO|2T|3IO|1LA|2BEDO|3T|2C|3E|3H|4E|3X|2D|3IN|2EPH|3X|2F|2G|3B|3O|2H|2I|3AS|3C|4E|3EN|3F|3NK|3S|3T|4A|3X|2KI|2LBI|3EY|3IN|2M|3E|2N|2OHA|3T|2P|3A|4CA|3H|4A|5C|4R|3INE|3S|2T|3A|3B|3COM|3D|3MAN|2U|3SD|3X|2V|3A|2WAYS|2X|2Y|1M|2A|3L|3PT|3TEN|2B|3ER|3T|2DC|3G|2E|2F|2G|2IO|3S|2KT|2LT|2M|3O|2N|2O|3GUS|3N|3S|2P|3L|2S|2T|2U|2V|2X|2Y|2ZE|1NA|3L|4OS|2B|2C|3P|3T|2D|3C|3X|3Y|2GEL|3L|4E|3O|2I|3M|4A|2J|3I|2K|3R|2ML|2N|2ON|2RX|2S|3R|2T|3C|3E|4X|3I|4S|3S|2US|2V|2W|2Y|1OG|2K|2P|2S|1P|2AD|2C|3G|2E|3D|3X|2FC|2H|2I|33|3NG|3S|3X|2L|2M|2N|2OD|3LLO|2P|3C|3LE|2RIL|3S|2S|2T|3OGE|2U|2W|2X|3P|3T|2Y|3S|2Z|1QT|3IS|2U|3A|4C|4P|4RI|1R|2A|3TA|3W|2B|3I|4T|3S|3T|3UZ|2C|3A|4DE|4NE|4S|3H|4A|4L|3O|4NA|3T|3X|2DR|3X|2E|3A|3N|4A|3PA|3S|2G|3O|4N|3US|2I|310|3A|420|3X|2K|3EN|4R|3I|3M|3N|2M|3A|3OR|3R|3S|2NA|3M|3O|3X|4M|2O|3N|3R|2PA|4C|2Q|2R|3O|3R|2SL|2T|3C|3E|4M|4ON|4Q|4X|3F|3G|3H|3I|4I|3L|3M|3P|3R|3T|3Y|2V|2W|2X|2Y|1S|2A|3FE2|3N|3P|2C|2D|3EX|2EED|2G|3C|2H|2IA|3MI|2K|3O|2M|2N|3T|2P|3C|3O|2QT|2R|2S|3A|4RA|3T|2T|3A|3O|4N|3R|4A|5L|4O|5C|3X|2UNA|2VA|2W|2Y|1T|2A|2B|2C|3C|2D|2ECH|3M|2F|3I|3S|2H|3E|2ID|2K|3N|2L|3AS|3X|2M|3A|3C|3I|3OS|2N|3T|2OLO|3M|3N|3R|3Z|2P|3AY|2R|3I|3NO|2S|2T|3R|2X|1U|2A|2C|3O|2DC|3F|3IO|3T|3X|2K|2N|3IT|2PC|2R|3A|3O|4RA|4S|3S|3UM|3Y|2SCM|3D|4C|2T|3O|4N|3UMN|1V|2A|3I|3L|4ON|3O|3T|4AR|4LY|3V|3X|2DO|2E|2G|2H|2I|3NOC|3VE|2L|2ME|2N|2O|2R|2S|2T|3M|2XL|3T|1WAX|2C|2M|2NEX|2O|3RK|2R|2S|2T|2X|1X|2C|2E|3L|2GT|2IAL|4V3|3OM|3S|4T|2L|3INU|2N|3T|2PR|2R|2S|3V1|2T|2YS|1YA|1Z|2A|3RT|2BI|2ERO|2IT|2R|2U|3KI|3M|2Y|0B1P|120|21|26|2G|2M|2X|13|191|1A|2AS|2BI|3L|3Y|4FB|4TK|4X|2C|3K|3OIN|4N|2D|3GER|2FC|2G|3S|2I|2JU|2K|3AC|3E|4D|3T|2L|3A|3D|3IN|3LZ|3PHA|3TO|2M|3A|3BOO|2N|3ANA|3C|4A|3D|4EX|3G|3K|3NER|3US|2O|3E|3S|2R|3A|3C|3K|3T|2S|3E|4AI|4D|3H|4C|4OS|3IC|4D|4S|3K|3T|2T|3H|3S|2X|3S|2Y|2ZED|1B|21|2ANK|2B|2C|3C|3G|3T|2DC|3T|2F|3T|2G|3C|2I|2K|2L|2N|2O|3S|2P|2R|2S|2T|3C|3F|1C|2A|3C|3P|3T|3U|2B|2COIN|2D|3N|3T|2EO|2F|2G|2H|3A|3C|3T|2I|3O|3TY|2L|2MC|41|2N|3A|3T|3X|2O|3IN|3Q|2P|3T|2R|3O|2S|2T|2UBE|3G|2V|3B|2X|2Y|2ZERO|1D|2AY|2B|2C|3C|2G|2ID|2L|2OG|3T|2P|3I|2R|2X|2Y|1EA|3CH|3I|3M|4MW|3N|4S|3ST|3T|2BE|2C|3H|3O|2D|2E|3P|3R|3T|4LE|4S|2FE|3I|3TM|3X|3Y|2G|2L|3A|3R|3T|2M|3D|2N|3D|4OG|3G|3JI|3T|3V1|3X|3ZI|2P|3E|3R|4O|2RN|3RY|2S|3A|3T|4C|2TA|3BOX|3F|3H|4ER|3R|3S|3T|3U|2X|2Y|3OND|2Z|3OGE|1F|2C|3H|2DT|2EX|2G|2HT|2I|3C|2LOKI|3Y|2T|3C|2X|1GB|3P|2C|2G|2LD|2ONE|2PT|2S|2VT|1HAO|3T|3X|2BD|2C|2IG|3RE|3VE|2O|2P|3C|1IAO|2B|3I|3L|3O|2C|3O|3S|2D|3AO|3COM|3EN|3I|3P|3R|3Z|2FI|4F|2G|3HAN|3SB|3UP|2H|3U|2IS|2KI|2LL|2M|2ND|3EM|3GO|3O|3S|3TEX|3U|2O|3B|3C|3FI|3P|3S|3T|2P|3C|3X|2R|3B|3D|2S|3KIT|3T|2T|316|3AIR|3B|3C|4AR|5T|4CA|4I|4M|4NY|3F|3G|3HER|3L|3M|3N|4EW|3O|4K|4RB|3RA|4UE|3S|4D|4Z|3T|4O|3USD|3X|3Z|2UT|2VE|2X|3B|3I|2ZA|3Z|1J|2K|1KBT|2C|2ING|2K|2N|2PT|2R|3W|2S|2T|2X|1LA|3CK|3DE|3NK|3S|4T|3ZE|5X|4R|2C|3T|2D|2ENDR|3RF|3S|2F|2HC|2I|3D|3N|4K|4U|3TZ|5P|2K|3C|3D|3S|2N|3M|2OB|3C|4K|5N|5S|4M|4X|3K|3ODY|4MT|3X|2P|2RY|2S|3T|2T|3C|3G|3V|2U|3E|4M|4S|3I|3R|4T|3T|2V|33|2WA|2X|3M|2Y|2Z|3D|3E|1M|2AGA|3RS|2BO|2C|2DA|2E|3X|2F|2G|2H|2I|3C|2K|2ON|2P|2T|2W|2X|3T|3X|1NA|3NA|2B|3CAT|4H|3DOG|3H|3P|3TC|3X|2C|2D|2F|2IX|2K|2N|2P|3L|2R|3TX|2S|3D|3OLD|3X|2T|3E|3N|3Y|2U|2X|1OA|3I|3RD|3T|2BA|4I|3C|3O|3S|3T|2C|2DA|4V2|3EN|3HI|3O|3YP|2E|2G|3EY|2JAK|3I|2K|3I|3U|2LD|3I|3T|4T|2MB|4C|4M|3E|42|4OW|4S|3K|2N|3A|3D|4LY|3E|4S|3IX|3K|4H|3O|3TE|3US|2O|3B|3FI|3K|3M|3NS|3P|3ST|5O|3T|2R|3A|3ED|3G|3ING|3K|3UTO|2S|3E|3ON|5C|3S|3T|3U|2T|3C|3S|3TO|3X|2U|3NCE|3TS|2W|3E|2X|3ETH|3T|3X|3Y|2YS|2ZO|1P|2AD|3Y|2D|2EPEF|3T|2INKY|2L|3C|2N|2RIVA|3O|2S|2T|3C|2X|1Q|2C|2QQ|2T|3X|1R|234P|2ACE|3IN|3NA|4D|3T|4T|3Z|2C|3P|3T|2D|3D|3G|2EE|4D|3PE|3TT|5A|3W|2G|3E|3X|2I|3A|3C|4K|5S|3DGE|3GHT|3K|3SE|3T|4TO|3UM|3X|2K|3L|2MV|2N|3K|3X|2O|3CK|3GG|3NZ|2RR|2T|3R|3X|2UNE|3SH|3V|2WL|2X|2Y|3LL|2Z|3E|3N|1S|2AFE|4U|2B|2C|3H|3M|3PAD|5Y|3S|3V|2E|3ND|2FM|2G|3G|3S|2HARE|3IB|2I|2KT|2L|2OL|3V|2P|3M|3T|2R|2SB|2T|3AR|3C|3K|3N|3S|3Y|2V|2W|3AP|2X|2Y|3S|1T|21|22|2A|3D|3F|3MA|2B|3L|3S|2C|32|3A|4S|4T|3B|4R|3C|3D|3E|4X|3F|3GO|3H|4D|3INU|4X|3K|3L|3M|4T|3N|3P|4AY|4X|3R|4ED|4Y|3S|4T|3T|3US|3V|4B|3Z|2D|3X|2E|3X|2F|3A|2G|2H|2K|2L|3C|2M|3G|3I|3K|2NT|4V2|3YX|2O|3P|2P|3L|2Q|2R|3FLY|3L|3M|3N|3S|4T|2S|3C|3E|3G|2T|3F|3OLD|3R|3Y|2U|2V|2W|2X|3C|2Y|3C|2Z|3C|3N|1U|2B|3O|3U|2C|3K|4S|2D|3DHA|3G|2FF|4ET|2GG|3S|2ILD|2K|2LL|4C|4S|5H|2MN|3P|2N|3DL|3I|3NY|2RGER|3N|4NY|4S|4Z|3P|3RRD|2SD|4C|3Y|2T|2X|2Y|3I|2ZZ|1V3A|2C|2M|2ND|2O|2T|1WB|2F|2J|2K|2N|2O|2S|2T|32|2X|1X|2A|2BT|2C|2F|2H|2K|2MI|2R|2T|3B|2X|2Y|1YC|2G|2TE|4S|3HER|3S|3Z|1Z|2ENIQ|2KY|2L|2NT|2R|3X|2X|2Z|3ONE|0C2|20|25|2H6|2X|13|198|1A|2AVE|2B|3O|3S|2CH|4E|3TUS|2DC|3INU|3N|3X|2F|2G|3A|2H|2I|3D|3R|3Z|2KE|4W|2L|3C|3I|3L|3O|2M|3C|3EL|3LY|3P|2N|3CER|3D|4Y|3N|3TI|4O|3YA|2PD|3O|3P|3S|3T|3V|3Y|2R|3AT|3BO|5N|3D|4S|3E|4S|3O|3PE|3R|4OT|3T|2S|3H|4T|3INU|4O|3PER|3T|4LE|2T|3AI|3BOY|3C|4EO|4H|3E|3HAT|3MAN|3O|3PAY|3S|3T|3WIF|3X|3Z|2U|2VA|4DA|3E|3O|2W|3CEO|1B|2ABY|3NK|3T|2C|2D|3C|3G|2E|3T|4H|2FT|2G|2IXP|2K|2M|2NT|2OT|2P|2RL|3T|2S|3L|3N|2T|2U|3CKS|3K|2X|2Y|1C|210|2A|3KE|3R|3SH|2C|3X|2D|2E|2GDS|2H|3G|2I|3N|2L|2N|2O|3IN|3MM|4P|3S|2P|2RB|2T|3N|2V2|2X|3C|3X|1DAI|2EX|2L|2N|2OGE|2PT|2RX|2T|2X|2Y|1EDEX|2EK|2FS|2JI|2L|3EB|3L|3O|3R|3T|2M|2N|3NZ|3T|4RA|3X|2RE|4S|2SC|2T|3H|3I|3US|2UR|2X|1F|2C|2D|2F|2G|2I|2L365|3ASH|3O|2T|3Y|2X|3Q|3T|1GA|2G|2L|3D|2O|2PT|2S|2T|2U|1HA|3D|4S|3IN|3L|3MP|5Z|3N|4CE|4GE|3O|3PZ|3RM|4S|4T|3SH|3T|2B|3R|2C|2D|2ECK|5R|3DDA|3EL|4MS|4SE|3Q|3R|4RY|3SS|3X|2FN|3T|3U|3X|2H|2I|3CA|4KS|3EF|3HUA|3I|3LD|4I|4L|3NU|3P|4S|3RP|2K|3N|2LT|2MB|3PZ|2N|3G|2O|3KE|3NK|5Y|3OF|3PPY|3W|3Y|2P|2R|3P|2S|3B|2T|2UB|3CHU|4K|2VF|2W|2X|2Y|2Z|1IC|2F|2M|2N|3D|3NI|3U|3X|2OTX|2PHC|2R|3C|4LE|4US|3US|2TI|3Y|2V|3IT|2X|3100|1J|2C|2R|2T|1KB|3TC|2C|2EK|3TH|2P|2T|2USD|1L|2A|3M|3SS|3Y|2B|3R|2CT|2D|3X|2EAR|3G|3O|3V|2FI|2H|2ICK|3FF|3MB|3N|4K|4T|3PS|3Q|3ST|2M|3RS|2N|3Y|2O|3AK|3RE|3UD|4T|2PX|2R|3TY|2S|2T|2U|3B|3D|2V|3A|3X|2X|2Y|1MA|2C|3C|3T|3X|2DX|2ERGE|2FI|2IT|2K|3R|2L|2M|2N|2OS|2P|3CO|2Q|2S|3N|2T|3C|2Z|1NAB|3ME|2B|3C|2C|3L|3T|2D|3L|2ETA|2F|3I|2G|2HT|2L|2MT|2N|3S|2O|2RG|2S|2T|3M|3R|2US|2X|2YD|3T|3X|1O|22|2AL|2B|3E|2C|3K|3O|2DAI|3EG|4O|4X|3I|3Y|2E|2FI|4X|2G|3E|4N|3I|3S|2I|3NBT|4G|4SL|4YE|2KE|2L|3A|3L|4AR|4E|4G|3R|3T|3X|2M|3B|4O|3E|3FI|3M|3P|4D|3T|2NE|3G|3I|3J|3K|3S|3V|3X|2OHA|3K|3L|3P|2PE|3I|4UM|3S|2Q|2R|3AL|3E|4G|4UM|3GI|5B|3N|3X|2S|3HI|3M|4IC|3P|3S|3T|3X|2T|3I|2U|3NOS|3P|2V|3A|4L|3ER|4X|3IR|3N|2W|3RIE|2X|2Y|2ZP|1P|2AD|3N|3Y|2C|3OIN|2D|2ET|3X|2H|2I|3GGY|2L|3O|2N|2O|3O|4L|3S|2R|3OP|3X|2S|2T|2U|2X|2Y|1QST|2T|1R|28|2A|3B|3CER|4K|3DLE|3FT|3IG|3MER|3VE|2B|3N|2C|2D|3C|3N|4C|3S|3T|4S|2E|38|3A|4L|4M|3D|4I|5T|4O|3ED|3MAT|3O|3P|4E|3S|3V|4A|2F|3I|2GO|2H|3T|2I3X|3ME|2L|2M|3S|2NCHY|3K|2O|3AT|3B|3CO|3GE|3ID|3N|4A|4K|3WD|4N|3X|2P|3S|3T|2S|3P|2T|3B|3M|3S|2U|3X|2V|3USD|3Y|2W|3D|3NY|2X|2YN|3P|4T|3STL|1S|2AC|3I|2C|2EN|2H|2IX|2M|3IC|2NO|3P|2OV|2P|3N|3R|2Q|2R|2S|2TC|3L|3R|2USHI|2WAP|2X|1T|2AG|3SK|2C|3N|2E|2F|2G|2I|3C|2K|3N|2L|3S|3X|2N|2O|2P|3L|3T|2R|3T|2S|3I|2T|2W|2X|3C|2Y|1UAN|2BE|4B|2CK|2DOS|2E|3X|2LO|3T|2MINU|2NI|2RA|3E|3I|4O|3RY|2SD|4C|4T|3T|2T|3E|2Z|1V|2A|3G|3ULT|2C|3C|3OIN|2G|2IP|2NC|3G|3T|2P|3T|2R|2S|3HOT|2T|3C|3X|2X|3CRV|3FXS|1W|2AR|2BTC|2D|2EB|3X|2IF|3S|2N|2R|2S|2T|2V|2X|3T|1X|2A|2C|3ELL|2G|2O|2P|3AD|2T|1YBA|3ER|5C|5D|3ONK|3R|2C|3E|3LE|4UB|3ON|2DER|2FI|2G|2L|2MT|2OP|2P|2RS|3US|2S|2T|1ZC|2F|2GOAT|2OL|2R|3X|2USD|2Z|0D11|12O|2T|13D|14RK|1AB|2C|3ASH|4T|3C|42|3H|3KIE|3S|3XI|2D|3A|3I|2F|3I|3T|2G|3O|3T|2I|3LY|5S|3MO|3N|3Q|3SY|2L|3I|2M|3EX|3O|2N|3A|3K|2O|31|3ACT|3B|3P|3SOL|3VC|3X|2PP|4SY|4T|4X|3S|2R|3A|3B|3C|3E|3ICO|4K|3K|4EN|3T|3X|2S|3C|3H|4D|4G|2T|3A|3P|3X|2V|3E|3IS|3P|2W|3G|4S|3N|2X|3X|2Y|3TA|1B|2A|2C|2D|2EAR|3T|2I|3C|3X|2L|2OE|3X|2R|2TC|3N|2UND|3Y|2X|2Y|2Z|1C|2A|3R|4D|3SH|3U|2B|2C|3T|2HF|2IP|2K|2LOUD|2N|3T|4R|2OIN|2R|3E|3N|2S|2T|3O|2X|2Y|1D|2AM|3O|2D|3D|2F|2IM|2K|2L|2N|2OS|2R|3ST|3T|2S|2X|1EA|3I|3L|2B|3ASE|3T|2C|3HAT|3I|3L|3ODE|2DE|2ED|3M|3P|4G|3R|3X|3Z|2FC|3I|45|4DO|4L|4T|3LA|4CT|4Y|3T|3X|3Y|2G|3A|3EN|5R|3O|4V|51|2HUB|2I|2K|2L|3FI|3OT|3TA|5C|2M|3IR|3OS|2NT|2OD|3R|2P|3O|3TH|2Q|2RC|3I|3O|3P|2S|3I|3O|3U|2TF|3H|2UR|3S|2V|3O|3T|3VE|3X|2X|3A|3E|3G|3IO|3M|3NET|3O|3T|4F|4V1|1F|2A|2B|3T|2C|2D|2G|3L|2H|2I|3AT|3O|3S|2L|2ND|4R|2P|2SG|2T|2X|2Y|3N|1G|2B|2C|3L|2D|3C|2H|2I|2LD|3N|2M|3E|3S|3T|3V|2N|3X|2OLD|3RE|2P|3T|2TX|2VC|2X|1HLT|2N|2P|2R|2S|2T|2V|2X|1IA|3BLO|3M|4ND|2BBLE|2C|3E|4M|2D|2E|3M|3SEL|2FI|3X|2G|3EX|3G|3I|4C|4F|3S|2KO|2LI|2M|3E|3O|2N|3ERO|3GER|4O|3O|3U|3W|2O|3NE|2P|3A|2S|3K|2T|2VA|3ER|3I|3O|3X|2W|2YAR|1JED|1K|2A|2C|2D|2EY|2KT|2S|2UMA|1LA|3NCE|2C|2ISK|2LR|2O|2PD|3T|2R|2T|3A|2X|3V|2Y|3COP|1MA|3IL|2C|3C|3H|2D|2G|2IND|2L|3G|2OD|3ON|2S|2T|3C|3R|2X|1N8|2A|2ET|2F|3LX|3T|2N|2O|3DE|3TES|2S|2T|3X|2VDA|2X|3C|2Y|1OBBY|3O|2C|3C|3K|3T|2D|3100|3I|3O|2E|2FI|2G|3A|4I|4LD|3B|3C|3E|420|4C|5O|4D|4GF|4P|4RA|4S|4TH|4X|4Y|3GY|3IRA|3MI|3O|3PAD|3RMY|3S|3Y|3Z|2JO|2KI|2LA|3LUR|3Z|2M|3E|3I|2N|3A|4LD|3G|3K|3S|3U|4T|2OH|3R|2PE|2R|3A|3K|4L|2S|3E|3HIB|2T|3C|3R|2UGH|2V|3I|2WS|1P|2AD|3Y|2DBC|2ET|3X|2I|3E|2LTR|2N|2P|2R|2S|2T|2X|2Y|1QQQ|1RA|3C|4E|4O|5O|3FTC|3GON|4Y|3M|3W|2B|2C|3T|2E|3AM|5S|3P|2F|2G|3N|2IFT|3NK|3P|3V|2KC|3T|2M|38|2OGGY|3NE|3P|4S|2P|3U|2S|2T|2XNE|2Z|1S|2B|2C|3P|3VR|2D|2FR|2G|2H|3ARE|3IB|2K|2LA|2R|3UN|2T|3R|2UN|2YNC|1T|21|2A|2B|2C|3T|2EM|3P|2G|2H|2N|2O|3P|3RO|2R|3C|2SLA|2X|1UA|3L|2B|3BZ|3I|2C|3ATO|3K|4D|4ER|2DE|2EL|3T|2G|3E|2KE|3O|2MMY|2N|3G|2O|3T|2SD|3K|3T|2X|2ZCE|1V|2C|2DX|2F|2G|2I|2P|3N|2RS|2S|2T|3C|2X|1WARS|2C|2EB|2T|2Z|1X|2A|2B|2C|3T|2D|2F|2G|3M|2H|2L|2N|2O|2R|2S|2T|1YC|2DX|2M|2N|3A|3EX|3MT|3O|2P|2ST|2T|1ZAR|2CC|2DD|2G|2I|2OO|0E21|2C|18|1A|2C|2G|3LE|3S|2I|2RN|3TH|2SYF|2T|2URIC|1B3|2A|3SE|2C|2EN|3T|2IT|2K|2OX|2S|3C|3T|2T|3C|2YT|2Z|1C|2A|3SH|2C|2D|2ELL|2G|2H|3O|3T|2LD|3IP|2O|3B|3C|4H|3FI|3IN|3M|3X|2P|2R|2S|2T|3E|2U|1DAT|2C|2DA|3IE|2E|3L|3N|3XA|2FI|2G|3E|4W|3T|2I|2LC|2N|3S|2OGE|2R|3C|2T|2U|3C|3M|3X|2X|1ER|2TH|1FBAI|2C|2FT|2I|3L|2K|2L|2X|1G|2AME|3S|3Z|2C|3C|2DC|2EM|2G|3C|3MAN|3P|3Y|2I|2LD|2O|3LD|2R|3N|2S|2T|2X|1HASH|2IVE|2RT|1IFI|2M|1JAC|2S|1KG|2N|2O|2S|2T|3A|1L|2A|3C|3D|3MA|3ND|2C|3ASH|2D|3A|2E|3C|3N|3S|3T|2F|3I|2G|2I|3C|3TE|3X|4IR|2K|2LA|3I|2M|3O|4N|3T|2ON|4GD|5T|2P|2S|2T|3C2|2U|2V|3N|2X|2Y|1M|2AID|3R|3X|2B|3ER|3R|2C|32|2D|2IGR|2L|2OJI|3N|3T|4I|2P|3C|3H|3IRE|3R|2RX|2T|2U|2V|2X|1NA|2C|3D|3N|3S|3X|2DCEX|2E|3DEX|2G|3T|2IGMA|2J|2K|2NO|2O|2Q|3AI|2RG|3X|2S|2T|3C|3ER|3R|4C|4P|4Y|3T|2U|2V|3ION|2X|1OC|2N|3C|2S|3C|3DAC|4T|3T|2TH|2X|1PAN|4US|2ETS|2IC|3K|4O|3X|2K|2S|2TT|2X|2Y|1Q|2C|2L|2M|2O|2PAY|2T|2U|3AD|4L|3I|4L|2X|2Z|1RA|37|2B|2C|320|2D|2E|3AL|2G|2IS|2K|2O|3N|2R|3OR|2SDL|2T|3H|4A|2W|2Y|2Z|1S|2AI|2BC|2CE|3ROW|2D|2G|3C|2H|3IB|2N|3C|2P|3R|2S|2T|3ATE|2W|2Z|1T|24|2ALON|2BS|3T|2C|2E|2FETH|2G|3M|3P|2H|32|3A|4X|3B|4N|3D|3ER|3F|4AI|4I|3I|4X|3M|3O|4S|3P|4AD|4LO|4OS|5W|4R|4Y|3S|3V|3W|3X|3Y|2I|2K|3N|2L|2M|2N|3A|2P|3OS|2R|3L|3NT|2S|3C|2T|2X|2Y|2Z|1UC|3OIN|3X|2L|2M|2NO|2RC|3E|3N|3OE|3S|3T|3U|3X|2SD|1V|2A|3N|3ULT|2C|3C|3OIN|2DC|2E|3AI|3D|3NC|4T|3R|4Y|2IL|2MOS|2N|2O|3AI|3L|3S|2R|3ICE|3T|3Y|2T|2U|2X|2Y|2Z|1WC|2IF|2ON|2T|3T|1XA|2B|2C|3C|3L|2D|2E|3N|2FI|2GO|2IP|3T|2LT|2M|3R|2N|3T|2O|3S|2P|3O|2RD|3N|2TN|3P|3RA|2Y|2ZO|1YE|3S|1Z|2C|2ETH|2I|2M|2T|2Y|0F16|2C|12C|2K|13|17|19|1AB|3A|3RIC|2CE|3T|4OM|4R|2DO|2G|2I|3R|4C|4G|2KE|4AI|3T|2ME|4C|3ILY|2N|3360|3C|3D|3G|3V|3X|3Z|2R|3A|3CA|3M|4A|4C|4S|2ST|2T|3HER|4OM|2V|3R|2YD|3RE|2ZZ|1B|2A|2B|2G|2N|3B|2URN|2X|1C|22|2C|2D|2F|2H|2K|2L|2N|2OIN|3N|2P|2Q|2S|2T|3C|1DC|2LS|2M|2O|2R|2T|2USD|2X|2Z|1EAR|2ED|2G|3V1|2I|2LIX|52|2N|3OMY|2R|3C|3MA|3T|3ZAN|2SS|2T|3CH|2VR|2X|2Y|1F|21|2A|2C|3T|2M|2N|2UEL|2YI|1GC|2D|2T|2Z|1HM|1I|2BO|3RE|2C|2D|3A|3LE|3O|2ELD|2F|3TY|2G|2H|2II|2L|3DA|3ES|3L|3M|3ST|2N|3A|4LE|3C|3D|3E|3GER|3K|3N|3OM|3S|3U|2O|2RA|3E|3O|3U|2S|3H|3T|2T|3C|3FI|3T|2U|2WA|2X00|1JB|2C|2T|1K|2GARY|2PEPE|2X|1L|2AG|3ME|3P|3S|4H|5C|2C|2D|3C|3T|2EPE|3TA|3X|2G|2IC|3GHT|3K|3NU|3P|3X|4X|2L|3W|2M|3C|2N|2O|3AT|3KI|5M|5X|3OF|4R|3RK|5Y|3T|3VM|3W|4P|3YX|2P|2R|3BRG|3S|2S|2T|2UID|3RRY|3T|3X|4B|4T|3Z|2VR|2X|2Y|2Z|1M|2B|2C|2E|3X|2G|2L|2T|1N|2B|2C|3T|3Y|2D|3Z|2F|2K|2L|2O|2P|2SA|2TB|2X|2Z|1O|2A|3M|2C|3V|2DL|2F|3O|2GE|2IN|2L|3D|3O|2MO|2N|3E|3S|3T|3Z|2OD|4C|3M|3X|2PA|2R|3A|3CE|5C|3E|4X|3K|3M|3S|3T|4H|5B|2TA|3O|2UR|2X|3AI|3D|3E|3F|3T|3V2|3Y|1P|2AD|2C|2FT|2IS|1R|2A|3C|3X|3Z|2C|2D|3X|2E|3C|4NX|3D|3E|4D|4LA|3L|3N|4S|2F|2GST|3X|2IC|3N|2K|3T|2LONG|2M|2N|3T|2OG|4E|5X|4GY|3NK|4T|3YO|3ZE|2P|2R|2SP|3T|2TC|3N|3S|2V|2WC|2XETH|2Z|3SS|1S|2BT|2C|3C|2HN|2M|2N|2T|3C|2W|1T|2B|2C|2G|2I|2K|2M|3O|2N|2O|2P|2R|3B|3C|2S|2T|2UM|2VT|2W|2X|3T|1UBAO|2CK|2D|2EL|2FU|2JIN|2KU|2L|2MO|2N|3C|4H|3D|4C|4P|4X|4Z|3K|2R|3U|3Y|4X|2S|3DC|3E|3ION|3O|2TC|3URE|2ZE|3N|3Z|1VT|1WATCH|2B|2C|2T|2W|1X|2B|2C|2DX|2F|2I|2P|2S|2T|2Y|1YD|2N|2P|2Z|3NFT|0G1X|13|150|1999|1AC|2D|2FA|3I|2GA|2I|3A|3N|4S|2J|2KH|2L|3A|4TA|4V1|4X|5Y|3EON|3I|3O|3T|2M|3B|4IT|4L|3E|4C|4FI|4IN|4R|4X|3I|3MA|2N|3A|2P|3C|2RD|3I|3K|3T|4S|3U|4DA|3WIF|3Y|2S|3DAO|3G|3P|3TRO|2T|3E|3SBY|2U|2ZE|1B|2A|2C|3R|2D|2E|3X|2G|2IT|2K|2L|2O|3T|3Y|2PT|3U|2RC|2T|3C|2URN|2X|3T|2YTE|1C|2AKE|2C|2ME|2N|2OIN|3TI|2R|2W|1DAO|2C|3C|2DY|2E|2L|2O|3GE|2R|3T|2S|3C|2T|2X|1E|2A|3R|2C|3KO|2EQ|2GE|2IST|2KKO|2LATO|3O|2M|3A|3G|3INI|3S|3Z|2N|3E|3I|4E|4X|3S|4LR|3X|2O|3D|4B|3J|3L|3N|2P|2R|3A|3O|2S|3E|2T|3A|3H|3X|2X|2ZY|1F|2AL|3RM2|2CE|3S|2I|2LY|2N|2T|2UN|2X|2Y|1G|2AVAX|2C|3M|2G|2H|2M|2OLD|2P|3T|2R|2S|2T|3K|4N|1HA|2C|3OLD|2D|2NY|2O|3ST|5M|3UL|2ST|3Y|2T|2UB|2X|1IAC|2B|2C|3T|2F|3T|2G|3A|3X|2M|3MER|2N|3GER|3OA|3UX|3ZA|2O|3T|2V|3E|2Z|1JC|1KF|2I|1LA|3X|2C|3H|2D|3R|3S|3X|3Y|2E|3EC|2F|3T|2I|3DE|3NK|4T|2M|3R|2N|2OBAL|4E|3S|2Q|2R|2S|2T|2X|2YPH|1M|2A|3C|3T|2B|3L|2C|3N|3OIN|2EE|3X|2FAM|2I|2L|2M|3T|2NG|3T|2PD|2R|3X|2S|2T|3O|3T|2USD|2X|1N|2BT|2C|2D|2FT|2G|2J|2NX|2O|3ME|2R|2S|2T|3O|2US|2X|2Y|1O|2A|3L|4S|3T|2B|2C|2D|3E|3L|3S|3Z|2ETH|2F|3F|3X|2G|3O|3U|2IN|2KU|2L|3C|3D|4EN|4X|4Y|3F|3OS|2M|32|3A|3D|3T|2NE|2O|3CH|3D|3GLY|3N|2PX|2RA|3EC|2S|3S|3T|2T|3EM|3G|3X|2V|3I|3T|2W39|2YOO|2Z|1P|2AWS|2BP|2CX|2KR|2L|3X|2N|2O|2PT|2S|2TG|2U|3INU|2X|1Q|1R|2ACY|3IL|4N|3PE|3V|3YLL|2BE|3T|2C|2E|3ARN|3EN|5T|3G|3LF|3XIT|3Y|2FT|2G|2ID|4Z|3MEX|3N|2L|3C|2M|3D|2N|3D|2O|3K|4KY|4X|3N|3W|4TH|2P|3L|2S|2T|2UM|4PY|2V|3E|2W|3I|2X|1S|21|2C|2E|2HIBA|2I|2KY|2M|2PI|2R|2TBSC|3C|3ETH|3S|4OL|3T|2WAP|3IFT|2X|2Y|3S|1T|2A6|3I|3VI|2BOT|2C|3OIN|2E|2F|3O|2H|2IB|2K|2N|2ON|2R|2SE|2X|1UAC|3P|3R|4D|2C|3CI|2E|3SS|2I|3LD|3SE|2LF|2M|2N|3S|2P|2SD|4T|2T|1VC|2E|2R|2T|1W|2D|2GW|2T|1X|2A|2C|2E|2T|1YEN|2M|3NET|3REW|2RO|2SR|1ZB|2E|2IL|2LR|2ONE|2T|2X|0H2O|3N|13O|1ABIBI|2C|3HI|2HA|2I|3R|2KA|3KA|3U|2L|3F|3LO|3O|2M|3I|3S|4TR|2N|3A|3D|4Y|3U|2O|2PI|2RAM|3D|3E|3RYP|3T|2SH|4AI|4T|3UI|2T|3AY|3CHY|3I|2US|2VOC|3Y|2WK|2Y|3YA|2Z|3E|1B|2AR|4X|2B|2C|2D|3C|2E|2IT|2N|2O|3T|2RS|2T|3C|2X|1C|2C|2T|2XP|1D|2AC|3O|2G|2N|2RN|2V|2X|1E|2AL|3RT|5R|3T|3VEN|2C|3T|4A|2DG|4E|2EL|2FI|2GG|3IC|2LIOS|3L|4O|3MET|3PS|2MAN|3ULE|2P|2R|3A|3B|3MES|3O|4ES|2T|3A|3H|2X|3C|2Z|1F|2I|3L|2T|1GET|2HG|2O|3LD|2PT|2S|2T|1H|2EM|2GTTG|1I|2BAKC|4YC|3IKI|3S|2D|3U|2ENS3|54|2FI|3LUF|2GH|2H|2KARI|2LL|2MAYC|3E|2NA|3T|3U|2OD|4BS|2PP|2RE|2T|3BTC|3OP|2VE|2X|1K|2B|2C|2DOGE|3X|2G|2N|1LC|2D|3Y|2M|2N|2P|3R|3T|2S|2T|2X|1MC|2D|2KR|2N|3D|3G|2P|2Q|2R|3N|2ST|2T|3T|2X|1NB|2C|3N|2S|3T|2T|3R|2X|2Y|2ZO|1O|2A|2BA|3BES|3O|2CAI|2D|3L|2GE|2ICHI|2KA|3K|2L|3A|3D|4EX|3Y|2ME|3I|2N|3EY|3K|3OR|2OF|3K|3P|2P|3PY|3R|2RD|3SE|3US|2S|3HI|3KY|3TAI|2T|3N|3T|2USE|2W|3L|1P|2AD|3Y|2B|2C|2L|2N|2O|2T|2X|2Y|1QR|2T|2X|1RB|3E|2CC|2D|3G|2M|2O|2TS|1SC|2F|2N|2P|2S|2T|2UI|4TE|1T|2A|2B|2C|2D|3F|2E|3R|2M|3L|3OON|2N|2O|2R|2T|2X|2Z|1UAHUA|2B|3II|2C|2DI|2GE|3O|2H|2M|3AI|3P|2ND|3NY|3T|2R|2S|3D|3H|3KY|3L|2T|1VC|3O|2E|32|2H|2I|2N|3T|2T|1WC|2L|2T|1XA|2C|2D|2RO|2T|2X|3H|1YBN|3RID|2C|2DRA|4O|5P|2GH|2N|2P|3E|4R|5D|5S|4S|3R|2S|2T|2VE|1Z|2D|2M|2N|2T|0I0C|17|19C|1AG|2I|2M|1B|2ANK|3T|2ETH|3UR|2FK|3N|3R|2G|2IT|2NB|2P|2S|2TC|1C|2A|3P|3SH|2B|2C|2E|2G|2H|3I|3N|3X|2LICK|2N|2OB|3M|3N|4S|3O|3S|2P|2SA|3T|2T|2X|1D|2AC|3P|2C|2EA|3FI|3X|2H|3UB|2IA|3CE|2K|2LE|2M|2NA|2O|3L|3RU|2RT|3X|2T|3T|2V|2X|3M|3S|2YP|1EC|2TH|1F|2C|2IT|2LT|2T|2UM|3ND|2X|1G1|2CH|2G|2I|2NIS|2TT|2U|3P|1HC|2F|2T|1IC|1JC|2Z|1LA|2C|3T|2K|2T|2V|1MBTC|2C|2E|2G|3NAI|3Z|2I|2L|2MO|2O|2P|3ACT|3CH|4N|3ER|3S|3T|2S|3T|2T|2U|2VR|2X|1N|2ARI|2B|2C|3AKE|3NT|3P|2D|3EX|3I|4A|3U|3Y|2E|3RY|3S|3T|3X|2F|3C|3I|4NI|3LR|3O|3RA|3T|4T|3X|2G|2J|2K|2N|3BC|3OU|2O|2P|2RT|2S|3ANE|3C|3N|3P|3R|3T|4AR|3UR|5C|2T|3D|3ER|5N|3L|3O|3R|3X|2U|3INU|3KO|3S|2V|3C|3I|4C|3OX|3X|2X|3M|3T|1O|2C|2EN|3X|2I|2N|3C|3X|3Z|2P|2SHIB|3T|2T|3W|3X|2U|3X|2V|3T|2WN|1P3|2AD|2C|2DN|2L|2MB|2OR|2SX|2T|2UX|2V|3OLD|2X|1Q|250|2C|2N|2Q|2T|1RA|2C|2ENA|2IS|2L|2ON|2T|2YDE|1SA|2DT|2G|2H|3I|3ND|2IKC|2KR|3Y|2L|3AMI|3M|2P|2R|2SP|2T|3EP|1TA|3M|2C|2EM|2F|2G|3R|2HEUM|2L|3R|2M|2OC|2R|2SB|2U|2X|2Z|1UNGO|2S|3D|2X|1VAR|2C|2I|3P|2N|2Y|2Z|1W|2T|1X|2C|2P|2S|2T|1YKYK|1ZA|2E|3R|2I|2X|2ZY|0J8T|19BC|1ACK|3S|3Y|2DE|4C|2IHO|2KE|2M|2N|3E|2R|3ED|3Y|2SMY|2WS|2Y|1BOT|2S|2X|1C|2B|2C|2G|2O|2R|2T|1DC|1ED|3ALS|2ET|2FE|3F|2LLY|2M|2N|2RRY|2SUS|2T|3TON|2UR|2W|3EL|2X|1FI|3N|3VE|1GLP|2N|1IAOZI|2B|2F|2M|2ND|2O|2ZZ|1K|2C|2L|1LP|1M|2C|2PT|2T|2Z|1NB|2GL|2S|2T|2X|2Y|1OB|3S|2E|3Y|2HM|2INT|2JO|2K|3ER|2LT|2NES|2OPS|2Y|3S|3T|1P|2AW|2D|2EG|2GC|2YC|3X|1RIT|2T|1SE|2M|2OL|2T|1T|2C|2O|2S|2T|2X|1UDGE|2GNI|2I|3CE|2L|3B|3D|2MBO|3P|2N|3O|2P|3I|2R|2SDC|4T|2V|1VL|2Y|1W|2L|0K21|2G|1AAS|2BOSU|3Y|2C|3Y|2G|2I|3KEN|3NET|2KA|3I|2L|3A|4M|3DI|3I|3LY|3M|2M|3PAY|2N|3G3N|4AL|2P|3U|2R|3ATE|3EN|3MA|5D|3T|2S|3TA|2T|3A|4NA|3Z|2U|2VA|2WA|2YI|1B3|2C|2D|2OND|3T|3X|2R|2T|3C|2X|1C|2AKE|3L|3SH|3T|2CM|3PAD|2H|2S|2T|1DA|3G|2C|2G|2IA|2OE|3GE|2X|1EANU|2C|2D|2EP|3S|2I|2K|3E|4C|2L|3PIE|2MA|2N|3NEL|3SHI|2P|2RMIT|2TAN|2X|2Y|3C|4AT|3FI|3T|1FC|2I|2R|2T|2X|1GC|2O|2T|1HM|1I|2AN|2BA|3SHI|2CK|4S|2F|2KO|2LLER|3T|2M|3BO|3CHI|2N|3D|3E|3G|493|4B|4F|4U|4Y|3T|3U|2RA|3BY|3O|2SC|3HU|2TA|3SU|3TI|4Y|2WI|2ZUNA|1KO|2T|1LAP|3Y|2C|2D|2EE|3VA|2IMA|3ST|2K|3S|2O|3N|2P|2T|2UB|2V|1MA|2C|2D|2L|2ON|2X|1NC|3L|2DC|3M|3X|2FT|2G|3N|2IGHT|3NE|2J|2OB|3T|3W|3X|2S|2T|3O|2W|1OBE|3O|2DA|2GE|2I|3N|4B|3P|2JI|2K|3O|2L|3ION|2M|3O|3P|2N|3G|3O|2RE|4C|3RA|2TO|2Y|2Z|1P3R|24R|2AD|3PA|2C|2HI|2L|2OP|1RAK|3TOS|2B|2C|2D|2EDS|3ST|2IDA|3PTO|2L|2M|2N|2O|3M|4E|3NE|2P|2RX|2T|2U|2X|1S2|2C|2H|3IB|2M|2N|2P|2S|2T|2WAP|2YS|1T|2C|2K|2N|2O|3N|2S|2T|2X|1UB|3E|3O|4S|2E|2JI|2KU|2MA|3U|2NCI|2R|3O|3T|2S|3A|3D|3H|2V|1VERSE|2I|2NT|2T|1WAI|3TT|2D|2ENTA|2H|2IK|2S|2T|1XA|2C|2USD|1YCC|2L|2OKO|2TE|2UB|2VE|1ZC|2EN|0L2|2DAO|13P|2USD|17|1A|2B|3RA|3S|3X|2CE|2DA|3YF|4S|2EEB|2I|3KA|2KE|2LA|2MB|4O|2NA|3C|3D|4B|4S|3E|2O|2R|3IX|3O|3RY|2S|2T|3TE|3X|2UNCH|2VA|4X|3E|3ITA|2W|2X|2YER|2Z|3IO|1BA|2C|2K|2L|3OCK|2R|2T|3C|2XC|1C|24|2ASH|2C|2D|2G|2K|2MG|3S|2P|2R|3O|2S|3N|2T|2WP|2X|1DC|2FI|2M|2N|2O|3GE|2X|3G|2Z|1EA|3D|3F|3G|3N|3SH|2D|3U|2E|3T|2G|3O|2IA|2LE|2MC|3D|3N|3O|4N|2N|3D|4A|4S|3FI|3IN|2O|3S|3X|2PA|3EN|2SS|4F|2T|2U|2V|3E|4LG|4R|5J|3L|2X|3I|2Z|3GI|1F|2C|2G|2I|2NTY|2T|2W|1GBT|4Q|2C|3Y|2D|2O|3LD|3T|2R|2X|1HB|2C|2D|2INU|2T|1IB|3ERA|5O|3FX|3RA|4E|2C|3K|3O|2D|3ER|2EN|2F|33|3E|3T|2GER|3HT|3MA|3O|2KE|4C|2LA|2ME|4X|3O|3X|2NA|3DA|3EA|3G|3K|4A|4C|4FI|3Q|3U|3X|2ON|2PC|3S|2Q|3D|3R|3UI|2R|2S|3A|2T|3E|3H|4O|3ION|3T|2V|3E|2XX|2Z|3A|4RD|3D|1K|27|2C|2D|2N|2SM|2T|2U|2Y|1LAND|2G|2ION|1M|2AO|2C|3H|2EOW|2R|2T|2WR|2XC|2Y|1N|2C|2D|3RY|3X|2K|3C|2L|2R|2T|2X|1OA|3N|2BS|2C|3C|3G|3I|3K|3O|3US|2DE|2F|3I|2G|2IS|2KA|3R|2L|3A|3C|2N|3G|4FU|2OK|4S|3M|3N|4G|3P|4Y|3T|4EX|2PES|2RD|4S|4Z|3Y|2ST|2T|3ES|4U|3TO|4Y|3US|2UD|2V|3E|4LY|2WB|2X|2YAL|1P|2C|2I|2K|2L|2NT|2OOL|2T|2V|2Y|1Q|28|2BTC|2D|3N|3R|3X|2R|2TY|1RC|2G|2N|1SC|2D|3OGE|2ETH|2HARE|2K|2P|2S|2T|3AR|2V|2WAP|1T|2A|2B|3C|3TC|3X|2C|3C|3D|3H|3P|3R|3U|3X|2D|2E|3X|2G|2H|3N|2K|2NM|2O|3V1|42|2PC|2R|3BT|2S|2T|2X|2Z|1UA|2C|3A|3HOW|3K|4Y|5B|3Y|2DO|2FC|3FY|5G|2IGI|3S|2LU|2M|3A|3I|2N|3A|4R|4T|3C|4H|3E|4S|3G|3R|2PIN|2S|3D|3H|2T|2X|3O|3Y|1VG|2IP|2L|2M|2N|2X|1WC|2F|1X|2C|2F|2T|3O|1YB|2C|2F|3E|2K|2L|2M|2N|3K|3X|2O|2QD|2RA|2TX|2UM|2VE|2X|3E|1Z|0M1|12O|187|1AC|2DANA|3C|3OG|2EP|2F|2G|3A|3E|3IC|5F|5K|5V|4K|3NET|2HA|2I|3A|3D|3L|2KE|3I|2LL|4Y|2MAI|2N|3A|3C|3DOX|3E|3GA|3NA|3TA|4LE|2P|3C|3E|3R|3S|2R3|3CO|3E|3I|4O|3K|3LEY|3MAJ|3O|3S|44|4C|4H|3T|4K|3U|3V|4IN|3X|3YJ|2S|3A|3K|3P|3Q|3S|3TER|3YA|2T|3A|3CH|3E|3H|3IC|5X|3PAD|2U|2V|3IA|2W|2X|3I|3R|3X|2Y|3P|2ZC|3I|3ZE|1B|28|2ASE|2CASH|3C|2E|3T|2F|2I|3T|2L|3C|3K|2M|2N|2ONK|3T|3X|2P|2RS|2S|2T|3C|3X|2X|1C|2ADE|3P|3R|3SH|3T20|3U|2B|2C|2D|2ELO|3UR|2F|2G|2H|3C|2I|3V|2LB|2N|2O|32|2P|3C|2RC|3N|3T|2S|2T|2U|3SD|2V|1DA|3I|3O|2B|2C|3L|2DN|2F|2H|2I|3CE|2M|2N|2R|2S|2T|3K|2U|3S|2X|3H|1E|2AN|2B|2C|3H|4A|3I|2D|3I|4A|4C|5O|4T|2E|3D|3R|3T|2F|3A|2GA|2L|3B|3D|3I|3LO|3O|4S|3T|2M|3E|4AI|4ME|4S|4T|2NGO|3LO|2OW|4G|4IF|2PAD|2R|3CE|4U|3I|3KLE|2SA|3G|3H|3SI|2T|3A|4C|5R|4F|4G|4L|4N|5O|4PK|4Q|4S|4T|4V|4X|3EOR|4R|3FI|3H|3I|4S|3M|3O|4LD|3RO|2U|2V|3R|2W|3TWO|2X|3C|3P|2ZZ|1F|21|2AM|2C|2ER|3T|2G|2I|2O|2PS|2S|2T|3U|2UND|2X|1G|2AMES|3R|2D|2G|3T|2KL|2LC|3D|2N|2O|3D|2P|3T|2T|2UL|2X|1HAM|2C|2LX|2P|2T|2UNT|1I|2A|2B|3O|3R|2C|3E|3KEY|3RO|2DAI|4S|3N|2E|2F|2G|3MIG|2KS|2L|3E|4I|3K|42|3LI|3O|2M|3I|4R|3O|2N|3A|3C|3D|4EX|4S|3E|4X|3I|4ON|3O|3S|3T|4ME|4YS|3U|4TE|3X|2O|3DIO|3TA|2R|3C|2S|3A|3HKA|3S|3T|2T|3C|3H|3X|2V|3A|3RS|2X|2Y|1JT|1KC|2EY|2ONG|2R|2T|2USD|1L|2A|2D|2GC|2ITE|2K|2N|3K|2OKY|2S|2T|3C|3PX|2XC|1M|2A|3I|3ON|3PS|2C|2ETA|2F|2G|2IT|2NXT|2O|2PRO|2S|3C|3S|2T|3M|2UI|2VG|2X|3IV|3VI|2Y|1N|2B|2C|2D|3CC|3E|2E|3T|2FT|4S|2G|3O|2I|2M|2R|3B|3CH|2S|3T|2TC|3G|3L|3O|3P|2V|3M|2W|2X|2Y|2Z|1O|2AC|3R|3T|2B|3I|4C|4E|4LE|3U|3X|3Y|2C|3HI|3O|2D|3A|4I|3C|3EL|4X|3UM|3X|2E|3TA|2F|3I|3OLD|2G|3U|3X|2H|2I|3N|2JO|2K|2L|3A|3K|2M|3A|2N|3A|4V|3ETA|4Y|3F|3G|420|3I|4E|3K|4E|5Y|4U|3O|3S|4T|5A|3T|4E|2O|3I|3LYA|3N|4C|4D|4ED|5R|5Y|4R|3O|3V|3X|2PS|2RA|3E|3OS|3PH|3RA|3SE|2S|2T|3A|3G|3I|3O|2UTAI|2V|3D|3E|4R|4Y|4Z|3ON|3R|2W|3A|2Z|1P|23|2AY|2C|2D|2G|2H|2I|2L|3US|3X|2M|2RO|2S|2T|2WR|2X|3T|1QL|2ST|1R|2BOB|2CH|3R|2F|3OX|2HB|2I|2K|2N|3A|2P|3EPE|2S|3A|2T|2UN|2V|2X|3B|2Y|1SA|2B|2C|3P|3T|2D|2G|3O|2HD|3IB|4P|2N|2OL|3T|2P|2Q|2R|2T|3O|2U|2WAP|1T|2A|2B|3C|2C|3MN|3N|2D|2EL|2G|2H|3D|3N|2IX|2K|2L|3M3|3X|2N|2O|2P|2R|3A|3C|3G|3M|3X|2S|3H|2T|2V|3T|2W|2X|3LT|2Y|2Z|1U|2BI|2DOL2|3RA|2E|2LTI|5V|2MU|2N|3CH|3ITY|2RA|2SD|3E|3IC|3K|3T|2T|3E|2U|2ZZ|1V|2C|2D|3G|2EDA|2G|2I|2L|2P|2RS|2U|2X|1W|2AR|3T|2C|3C|1X|2C|2M|2NT|2RP|2T|3C|2W|2X|2Z|1YB|2C|3E|2DFS|2ID|2L|3O|2NE|2O|3BU|2RA|3IA|3O|4O|2ST|2T|3H|3V|1ZC|2G|2K|2M|2R|2X|0N0031|11|13DR|17|18V|1ABOX|2C|2DA|2FT|2H|2KA|2LS|2M|3E|4C|3I|3O|2N|3A|4S|3J|3O|2O|3S|2P|2RCO|2S|32|3H|3SR|3TR|2T|3ION|2UT|2V|3C|3I|4A|4B|3X|3Y|2WA|2X|2ZAR|1BABSC|3I|3R|2C|2IT|2L|3U|2NG|2OT|3X|2P|2R|2S|2T|1C|2ASH|2C|2DT|2O|3P|3R|4AI|3V|2P|2R|2T|1D|2AU|2C|2LC|2N|2OGE|2R|2X|1EAL|3R|3T|2BL|3U|2C|2ER|3T|2F|2I|2KI|3O|4IN|4S|2MO|3S|2O|3G|3K|3M|3N|3S|3X|2PT|2RD|3F|3O|3VE|2SS|3T|2T|3C|3KO|3Z|41|2U|3ROS|3TR|5O|2VA|3ER|2W|3B|3G|3M|3O|4S|3S|3TON|2X|3A|3BOX|4T|3M|3O|3T|4EX|3XO|2ZHA|1FAI|2CR|2D|2E|2N|2P|2T|311|3ART|3B|4S|3D|3E|3I|3L|3N|3P|3S|3T|3X|4HI|3Y|4P|2UP|2XC|2Y|1GA|2C|2IN|2L|2M|3I|1HCT1|2T|1IBI|2C|3E|4C|2F|3T|4SY|2HAO|2I|3FI|2K|2M|3FA|2N|3JA|5Z|3KY|3O|3U|2OB|3X|2T|3O|3RO|5E|5G|2X|2ZA|1KA|2C|3LC|2N|2T|1LC|32|2G|2INK|2S|2X|1MB|3TC|2C|2D|2H|2K|3R|2R|2S|3P|2T|2X|1NB|2C|2I|2N|2T|1OA|3H|2BL|2DE|3IS|3L|2IA|3S|3Z|2KA|3U|2LA|2M|2NE|2O|3T|2R|3A|3D|3MIE|2S|3N|3O|2TE|2V|3A|2W|2X|3B|1PAS|2C|2ER|2ICK|2LC|2M|2T|2X|3S|1RB|2C|3H|2FB|2G|3Y|2K|2M|2N|2O|2P|2S|2V|3E|2X|1S2DRP|2BT|2D|3X|2FW|2H|2I|2K|2P|2R|2S|2TE|2UR|4E|1T|2B|3C|2C|3C|2D|2G|2K|2M|2O|2R|3N|2S|2VRK|2WK|2X|2Y|1U|2A|2B|3IS|2DE|4S|2KE|2LS|2M|3I|2R|2SA|3D|2T|3GV2|3S|2X|1VA|2C|2DX|2G|2IR|2L|2OY|2S|3T|2T|2X|2ZN|1WC|3N|2P|2S|1XC|2D|3T|2E|2M|3C|2N|2RA|2S|2T|3I|3T|4Y|1YAN|4TE|2BBLE|2C|3REC|2E|3X|2M|2N|2X|2ZO|1ZC|2DX|2E|2L|2O|0O3|14DX|1AK|2S|3C|3IS|2TH|2X|1BEMA|2I|3TS|2OT|2ROK|2S|3R|2T|3C|2X|1C|2AI|3VU|2B|2C|2D|2E|3AN|5T|2ICAT|2L|2N|2P|2T|3A|4X|3I|3O|4C|4IN|2W|2X|1DC|2DZ|2E|2GN|2IN|2MC|2N|3T|2S|2X|2YS|1F|2BC|2C|3R|2E|2N|1G|2CINU|2D|2GY|2N|2O|3D|2SM|3P|2T|2V|2Y|2Z|1H|2ANDY|2M|2O|1ICOIN|2L|3D|2N|2O|1JA|2X|1K|2B|2G|2LP|2OIN|2S|3E|2T|1LAND|3S|2DSF|2E|3A|2IVE|2OID|2T|2V|2XA|2Y|3MP|1M|2A|3X|2C|2D|2EGA|2G|3C|2I|3C|2MI|2NI|4A|4X|3OM|2T|2V1|2X|1N|2AM|2C|2DO|2E|3S|3X|2G|3AS|2I|3ON|3T|2L|3INE|3Y|2NO|2OT|2S|3TON|2T|2US|2X|1OE|2GI|2KI|3S|2RC|3T|2T|2W|1P|2A|3IG|2C|3T|2EN|4GO|4RI|4X|3PE|3S|3T|3X|2HX|2INU|3UM|2MND|2N|3N|2P|2S|3C|3EC|2T|3C|4M|3I|4G|4ON|2U|3L|2V|1RACLE|3I|4X|3O|3RE|2B|3IS|3K|3R|3S|3T|2C|3A|2D|3I|42|4FI|3S|2E|3O|3T|2GA|3T|2I|3GIN|3ON|2LY|2M|3E|2N|3J|2O|3C|3P|3X|2S|2T|2V|2YX|1S|276|2A|3K|2C|2EA|4N|3TH|2F|2HI|2K|2L|2MO|2QTH|2S|2T|2WAP|1T|2B|2HR|2K|2N|2O|2SEA|2X|1UCHI|2D|2R|2SD|4C|3E|2T|1VC|2N|2O|2R|1WC|2D|2L|2N|1X|2AI|2B|3T|2D|2EN|2M|2S|2T|2Y|32|3C|1YS|1ZG|2K|2MPC|2O|3NE|2P|0P202|2PS|13D|1404|1AAL|2BLO|2C|3E|3M|4AN|3OCA|3T|2D|2F|2GE|2I|3D|3NT|2K|2L|3AI|3ET|3G|3LA|3M|4Y|2M|3P|2N|3D|4A|5I|4O|5P|3GE|3IC|3O|2PA|3ER|3I|3PAY|2R|3A|4B|4L|5L|4S|4W|3ETO|3I|3LAY|3MA|3Q|3T|2S|3C|3G|3L|3S|2T|3EX|3H|2VIA|3O|2W|3S|3TH|2XEX|3G|3U|3W|2Y|3B|3CON|3N|3P|3S|3T|3U|3X|2ZZI|1BAR|3SE|2C|2ET|2IRB|2L|3K|2Q|2R|3V1|2T|2X|3V1|1C|2C|3M|2E|2H|3S|2I|2L|2M|2N|3T|2O|3IN|2R|2S|3P|2X|1D|2A|3TA|2C|2D|2EX|2F|2OG|4E|2T|2X|1EA|3CHY|3K|3R|4L|3S|2C|3L|2EL|3PA|4O|4S|2FI|2G|3S|2IPEI|2KC|3O|2L|2M|2NC|3DLE|3G|4YX|3IS|3TA|2OPLE|3S|2PC|3E|42|4AI|4D|4E|4F|4GA|4MO|4PI|4RA|4W|4X|3I|3PA|4ER|3S|2R|3A|3C|3I|3L|3P|3RY|3U|3X|2SA|2T|3F|3G|3H|3L|3N|3O|3S|3T|2USD|2X|1FI|3D|2L|2R|2T|2Y|1G|2ALA|2C|2EN|2F7T|2L|2N|2OLD|2ROK|2T|3S|2U|2X|1HA|3E|3LA|2B|3D|2C|3R|2I|3BA|2L|2M|2N|3X|2O|3NON|3ON|3RE|2R|2S|2T|3C|3R|2V|2X|1I|2AS|2B|2CA|3KLE|3O|2E|2F|2G|3E|4ON|3GY|3S|2KA|3O|2LOT|2N|3CHI|3E|3G|3K|4X|3MO|3O|3U|2O|2P|3A|3I|3L|3T|2RATE|3I|3L|2S|3T|2T|3CH|2VN|3X|2X|3EL|5V|2ZA|3ZA|1JM|1KB|2C|2D|2F|2G|2N|2OIN|2T|1LA|3AS|3C|4E|3I|3N|4ET|3T|4C|4O|3Y|4C|2B|3T|2C|3U|4C|2D|2E|3B|3O|3RF|3X|2F|2G|3R|2I|2M|3T|2NC|3X|2OT|2Q|2R|2S|3ARB|3B|3D|3PAD|3X|2T|3C|3X|4YZ|2U|3G|4CN|3RA|3S1|3TUS|2X|3Y|2Y|1MA|2E|3ER|2G|3T|2M|2NT|2ON|2PY|2TN|1NC|2D|3C|3R|2FT|2G|3N|2K|2L|2ODE|2T|2X|2Y|1OA|3I|2C|3C|3KET|3O|2D|3IUM|3O|2E|2G|3AI|2INTS|2K|3EM|4R|3O|3T|2L|3A|4R|3C|3I|4S|3K|4ER|3L|3NX|3S|3VEN|3X|3Y|4X|2M|2N|3D|3KE|3YO|3ZU|2O|3DL|3H|3L|4X|5T|4Z|3P|2P|3C|4AT|3E|3K|3O|2R|3A|3K|4E|3T|43|4AL|4O|4U|4X|2S|3EX|3I|3Q|3S|3T|4C|2T|3S|3TER|2U|2WELL|4R|3R|1P|2AD|3Y|2BLZ|2C|2I|3ZZA|2L|2M|2N|2OVR|2P|2R|2S|2T|2Y|1QT|1RA|3RE|2B|2C|3H|3L|3M|3Y|2DS|3X|2E|3D|3M|4E|4IA|3S|2FT|2G|2I|3A|3DE|3MAL|4E|3NT|5S|3SM|5A|3X|2L|2M|3X|2NT|2O|3B|3C|3D|3GE|3M|3OF|3P|4C|4S|3S|3T|4EO|4O|5N|3UD|3XI|2P|3S|3T|2Q|2S|2T|3C|3G|2V|3C|3S|2X|3Y|2Y|1S1|2B|2C|2D|2EUD|2F|2G|2I|3LOC|2K|2L|3IP|2M|2OL|2P|3S|2T|3AKE|3N|2UB|2WAP|2Y|3OP|1T|2A|3S|2C|2D|2ERIA|2F|2H|2I|2N|2O|3N|3Y|2P|2R|2T|2U|2X|1UFETH|3F|4IN|2GAI|3L|2LI|3SE|2MA|3BAA|3LX|3P|2N|3CH|3DIX|4U|3K|2PA|3S|2RA|3E|3R|3SE|2SD|3H|4I|3SY|2T|2X|1VFYBO|2P|2T|2U|1WAR|2H|2INGS|2ON|2R|2T|1X|2B|2C|2G|2I|2L|2P|2T|1YC|2E|2I|2LNT|3ON|2M|3E|2N|2P|2Q|2R|3AM|3K|3O|2T|3H|2USD|1ZM|2P|2T|0Q1S|12C|1A|2C|2NX|2RK|2SH|2U|1BAO|2C|2IT|2K|2T|2U|2X|2Z|1C|2H|2N|2O|2X|1DC|2ROP|2T|2X|1FI|1I|2E|2SWAP|1KC|2NTL|1LC|2INDO|1MALL|1NT|3R|3U|2X|1OBI|2M|2OB|2RA|3PO|1QBC|2Q|3F|1R|2DO|2K|2L|2P|2T|2X|1SLV|2P|2R|1TC|3ON|2F|2L|2O|2UM|2Z|1UA|3CK|3M|3NT|3RTZ|3SA|2B|3E|2ICK|3DD|3N|4T|3Z|2O|2ROZ|2SD|1VT|1WAN|3RK|2C|2LA|1XC|0R1|12R|134P|2FI|2T|14RE|1AB|3BIT|3I|2C|3A|3EFI|3ING|2D|3AR|3I|4O|3R|2FT|2GE|2I|3D|4ER|3F|3L|3N|4C|4I|3SE|3T|3ZER|2K|3E|3U|2M|3A|3EN|3P|2NKER|2P|3TOR|2RE|3I|2STA|2TING|4O|3S|2VE|4N|2WG|2Y|3S|2ZE|3OR|1B|2C|2D|3T|2IES|3F|3S|3T|2LS|3Z|2N|3B|2P|2R|2T|3C|2UNNY|2W|2X|3S|2Y|1C|220|2C|3C|2G|2H|2KT|2M|2N|2OIN|2T|2X|1D|2C|2D|2EX|2F|2GX|2N|3T|2O|2PX|2R|2S|2T|2X|1EA|3CH|3L|4M|5S|4Y|3P|4ER|3U|2BL|3US|2C|3OM|2D|3C|4O|3DIT|3FEG|3I|3LC|3N|3O|2E|3F|3LT|2F|3I|3UND|2GENT|2HAB|2I|3GN|2KT|42|2L|3AY|3I|3VT|2M|3CO|3E|3IT|2N|3A|3BTC|3C|3E|4C|3Q|3S|3T|4BE|2P|3O|3UX|2Q|2S|3T|2T|3A|4IL|3H|42|3IRE|2U|3NI|2V|33L|3A|3E|3O|4AI|4N|3U|3V|2W|2X|1F|2CTR|2D|3B|2G|2I|2KJ|2L|2OX|2R|2T|2UEL|2X|1GC|2EN|2OLD|2P|2T|1HEA|2INO|2OC|2P|1IA|2B|3BIT|2C|3E|3H|3K|2DE|4MY|2F|33|3I|2GEL|2K|2L|2M|3BIT|2N|3G|4X|3IA|3U|2O|2P|3AX|3O|3T|4O|2SE|4P|3ITA|2TE|3O|3Z|2YA|2ZE|1JV|1KC|2I|2N|2R|2T|1LB|2C|2M|2OOP|2T|2X|2Y|1MATIC|2C|2ESH|2OB|2PL|2RK|2S|2T|2V|1NB|3W|2C|2D|3R|3X|2S|2T|3B|2X|1OAD|3R|2B|3ET|3IN|2C|3K|42|4ET|4I|4Y|3O|2DAI|2E|2G|2I|2K|3O|2LS|2ME|2ND|3IN|2O|3BEE|3K|3M|3ST|3T|4S|2S|3E|3N|3X|2T|3TY|2UND|3P|3SH|3TE|2VI|2W|3AN|2X|2Y|3A|4L|1PB|2C|2D|2G|2ILL|2K|2L|2M|2S|2T|3R|2UT|2ZX|1RB|2C|2T|1SC|2ETH|2F|2IN|2PN|2R|3V|2S3|2T|3K|2UN|2V|2WETH|1T2|2B|2C|2E|2H|2M|2T|1UBIT|3X|3Y|4EX|2C|2FF|2G|3Z|2LER|2NE|3Y|2P|3X|2SD|3H|3T|2UF|2X|1VC|2F|2LNG|3T|2M|2N|2O|2P|2R|2ST|2T|2X|1WA|3S|2D|2E|2N|2S|1XCG|2D|2O|2T|1YC|3N|2IU|2O|3MA|3SHI|2Z|1ZR|0S2K|14F|18C|1ABAI|3LE|3R|2C1|2F|3E|4S|4T|4X|3LE|3TP|3UU|2I|3L|3TA|4O|2K|3AI|4TA|3E|2L|3D|3E|3LY|3MON|3T|2M|3A|3O|2N|3A|3D|4G|4Y|3I|3JI|3SHU|3TA|4OS|2O|2P|3E|3P|4C|2R|3CO|3OS|2S|2T|32|3A|3OX|4Z|3S|3T|3X|2UBER|3CE|3NA|2V3|3G|3M|1B|2A|3BE|2C|3C|2E|2F|2GO|2IO|2OX|2R|3T|2SC|2T|3C|1C|2A|3LE|3M|3NS|3P|4E|3R|4AB|3SH|3T|2C|3P|2DS|2FX|2H|3O|2IA|3X|2K|2L|3P|2M|2N|3R|3SOL|2O|3IN|3NE|3OBY|3R|4E|3T|4TY|2P|3T|2RAP|3EAM|3IBE|4V|3L|3M|3PT|3T|2S|3X|2T|3K|2Y|1D|2A|3I|3O|2C|3RV|2EX|2L|2N|2O|3G|4E|3PE|2P|2RN|2S|2T|2USD|2X|1EA|3L|4N|3M|3N|3T|2BA|2C|3O|4ND|3RT|3T|2ED|4S|4V|4X|3LE|3N|3R|2FA|2G|2I|3LOR|2KAI|2L|3F|3LC|2M|2N|3ATE|3C|3D|3NO|3SE|4I|4O|5R|3T|2ON|3R|3S|2PA|2Q|2R|3G|3O|3P|3SH|3V|4E|2SSIA|2TH|42|4ER|3S|2X|3Y|1FARM|2C|3P|2D|2F|2G|2I|3N|3T|2L|3OKI|2M|2P|2R|3C|2T|3MX|3Y|2U|3EL|3ND|2X|1G|2B|2DX|2E|2LY|2N|2O|3LD|2P|3T|2R|3OK|2T|1HA|3CK|3DE|3K|4E|3MAN|3N|4G|3RBI|4D|5S|4E|5S|4K|4PE|3UN|2B4|2D|3W|2E|3B|3ESH|3I|3LL|3N|3PE|3RA|3ZMU|2FL|3T|2G|2I|3A|3B|405|42|4AC|5I|5Y|4GF|4IC|4K|4L|4O|4TC|4U|3CO|3DO|3ELD|3FT|3H|3K|3L|4L|5D|3NA|4JA|4O|4T|3P|3T|3V|2K|2L|3D|2ND|2O|3E|3N|3P|4X|3RTY|3W|2PING|2R|3AP|3ED|4K|3OOM|2S|2UB|2VR|2X|1I|2B|3A|2C|2DE|3US|2ERRA|2FT|3U|2G|3N|4A|5T|3T|3U|2L|3K|4R|4T|3LY|3O|3V2|4A|4ER|2MP|4LE|2N|3E|3G|4LE|3S|4O|3X|2P|3HER|4ON|2R|2S|3A|3C|3HI|2U|3UU|2V|2X|2Z|3E|1JCX|1KB|2C|3S|2EB|3T|3Y|2I|3D|3LL|3N|4S|2L|3AY|2M|2PEPE|2R|3B|3IMP|3P|3T|3Y|2T|2U|3LL|2Y|3FT|3M|3RIM|3X|1LA|3M|2B|2C|3L|2EEP|3RF|52|3X|2G|2ICE|5C|3M|4E|3NG|4K|2M|2N|3D|3V2|2OKI|3RK|3TH|2P|3V1|2R|3R|3S|2S|3T|2T|2VX|2X|1MA|3C|3RS|4T|5B|5O|3T|2BR|2C|3W|2D|2ETA|2F|2G|2H|2I|3LE|5K|5Y|2L|3Y|2M|2OG|3KE|3L|4E|3N|3ON|2PF|3L|2R|3AT|3T|4R|2SR|2T|3F|3Y|2U|3DGE|1N|2ACK|3KES|3P|2B|2C|3T|2D|2E|3K|4E|3T|2FTS|2GLS|2IP|3TCH|2K|2L|2M|2N|2OB|3OP|5Y|3V|3W|2PC|3S|2RG|3K|2S|3T|3Y|2T|3R|3VT|2X|2Y|1O|2AI|3K|3R|2BA|3B|3ER|2C|3A|3C|4ER|3KS|3OLA|2DA|3O|2FI|2HOT|2IL|2J|2KU|2L|310|3A|4MA|5B|4PE|4R|5E|4V|3C|4EX|3E|4X|3ID|3KIT|3O|3PAD|3R|3S|4CC|3VE|3X|2M|3A|3M|2N|3AR|3G|3IC|5O|3NE|2ON|2P|2R|3A|2T|3A|2UL|4O|4S|3ND|3RCE|2V|3E|3I|2Y|1P|28DE|2A|3CE|3I|4N|3NK|3RKO|4TA|3T|3Y|2C|3IE|3T|2D|3R|3X|2E|3C|3EDY|3LL|3ND|5C|3PE|3X|2F|3C|2G|3BB|2H|3ERE|3R|4I|3TX|3YNX|2I|3CE|3DER|5Y|3KE|3N|3RIT|3Z|2K|3L|3TR|2LA|2M|2N|3D|2O|3K|3L|3NGE|3ODY|4L|3RE|4T|3TS|3X|2RING|3KL|3T|4S|4Z|2S|2T|2UME|3RDO|4S|2WN|2X|3C|2Y|3RO|1QAT|2G|2L|2R|2T|3S|2UA|4D|4WK|3ID|52|1RBP|2C|3OIN|3X|2EUR|2G|2K|2LTY|2M|2N|3T|2P|2T|2WD|2X|1S|2B|2C|2D|2E|2G|3T|2H|3IB|4P|2LX|2S|2T|3C|2U|2V|2WP|2X|1T|2A|3BLZ|3C|4K|5S|4S|3K|4E|3LIN|3MP|3PT|3R|4C|4K|4L|5Y|4P|4S|5H|4T|5A|3SH|3T|4E|5R|4S|3X|2BU|2C|3N|2D|3YDX|2EAK|3EM|5D|4P|3LLA|3MX|3N|3P|4G|4H|4R|4S|3TH|3WIE|3X|2F|3X|2G|2HR|2I|3C|3K|3MA|4E|3NG|4J|2JUNO|2K|3BNB|3K|2LE|2MAN|3X|2ND|3EAR|2O|3GE|3N|4E|4K|5S|3P|3R|4E|4J|4M|4Y|3S|4MO|3X|2P|3L|3T|2Q|2R|3AKS|4X|4Y|3D|4Y|3EAM|3I|4P|3K|3M|3NGR|3ONG|3P|3S|3X|2S|3OL|3R|3W|2T|2U|3ART|3D|3SDT|2V|2X|2YL|4E|2Z|3EN|3U|1U|2BAWU|3S|2CR|2DO|2GAR|2I|3A|3P|2KU|2M|3MER|3O|2N|3C|3DAE|3EX|3I|3NY|3OLD|3V1|2P|3E|4R|5C|2R|3E|3F|3V|2SD|4E|3HI|2TEKU|4R|2ZUME|1VD|2N|2PN|2S|2T|2X|2Y|1WA|3CH|3G|3MP|3P|4P|4Z|3RM|5M|3SH|3Y|2C|3H|2D|3AO|2EAT|3EP|4T|3TH|2FL|3TC|2G|2H|2IFT|3M|3N|4G|3RL|5X|3SE|3TCH|2M|2OLE|3P|3T|2P|3R|4S|2RV|2T|3H|3S|2U|2YFTT|1X|2C|2DT|2M|2P|2S|2UT|1YA|2BC|3L|3TC|2C|2L|3O|2M|2N|3C|4C|4O|3LEV|3R|3TH|3X|2POOL|2S|1ZCB|0T23|199|1AAS|2B|3OO|2C|2D|2F|2GR|2I|3L|3YO|2J|2K|3I|2LAO|3IS|3K|2MA|2N|3G|4O|3K|2O|3NU|2P|3C|3T|2RA|4L|3I|3OT|3P|2S|3H|3TE|2T|3A|3E|3SU|2U|3C|3M|3R|2VA|2X|1BAC|3NK|3R|2B|2C|3C|3X|2E|2IS|2L|2T|3C|2X|1CANDY|3P|3T|2C|2G2|3C|2H|3AIN|3B|3TRX|2NH|3X|2O|2P|2R|2S|2T|2X|2Y|1D|2E|2FB|3Y|2P|2ROP|2S|2X|1EA|3M|2C|3AR|3H|3RA|2D|3DY|2E|3R|2K|2L|3E|3L|4ER|3O|4S|2M|3CO|3P|2N|3D|4IE|3ET|3FI|3NET|3SHI|3T|2P|2R|3A|4R|3N|3RA|3Z|2S|3LA|5I|3T|4A|2T|3HER|4YS|3RA|3U|1FBX|2C|2I|2L|3OW|2S|2T|2UEL|1GAME|2C|3C|2PT|2T|1H|2ALES|2C|2E|39|3CA|3DAO|3MIS|3N|3O|4S|3TA|3X|2G|2ING|2L|2N|3X|2O|3L|3R|2P|2R|3T|3Y|2S|2T|2UG|2X|1I|2A|3NHE|2C|2DAL|3E|2E|2FI|2G|3ER|5C|3RES|2IM|2K|3I|2M|3E|3I|2N|3C|3KU|3U|3Y|2OX|2P|3INU|3S|4Y|2T|3A|4N|5O|5X|3C|3I|3TY|2USD|2X|1KA|2B|2C|2G|2ING|4U|2MN|2N|2O|2P|2R|2S|3T|2T|2X|2Y|1LC|2M|2N|2OS|2P|2W|1ME|3D|2N|3T|2ON|2RW|2T|3G|1N|2B|2C|2DC|2GBL|2S|3R|2T|1OA|3D|2B|2C|2DAY|2K|3A|4U|3C|3E|4N|3KI|3O|3U|2L|2M|3B|3I|3OE|3S|2N|3E|3I|4C|3NEL|3S|3UP|2OB|3LS|3N|4F|2PC|3G|3IA|3N|2R|3E|3G|3I|4I|3N|2S|3A|3C|3DIS|3HE|4I|2T|3EM|3M|3O|2WER|3N|2X|2YBOX|2Z|1P|2AD|3Y|2C|3ASH|2G|2T|2V|2Y|1QRT|1R3|2A|3C|4E|4N|3DE|5X|3ID|3K|3NQ|4S|3T|3VA|3XIA|4X|2B|3T|3V1|2C|3B|3L|3T|2DC|3L|3S|3T|2EAT|3E|4B|3MP|3T|2G|3I|2I|3A|4S|3BE|4L|3CK|3G|3NI|3O|3PAD|3VIA|3X|2K|2L|2MX|2NDZ|2OLL|3P|3SS|3VE|3Y|2P|2R|2SCT|3T|2TL|3T|2U|3CE|3E|3F|3MP|3ST|3TH|2V|3C|3L|2WP|2X|3C|3WIN|2YB|3C|3X|1SA|2C|3T|2D|2E|2F|2G|2HARE|3P|2L|2N|2R|2UGT|3KA|2X|1T|2C|2K|2M|2N|2T|2U|2V|1UBE|2CKER|2DA|2F|2LIP|2NA|3E|2P|2R|3BO|5S|3T|2S|3D|2T|2ZLA|1VK|2NT|2RS|1W|2C|2D|2EE|4TY|3LVE|3P|2IN|3ST|2LV|2OGE|2T|1X|220|2A|3G|3U|2BIT|2G|2L|2T|1YBG|4S|2C|3OON|2PE|2RANT|3ION|2T|1ZC|2KI|0U8D|1AEC|2T|1BA|2C|2DN|2EX|2I|3Q|2Q|2T|3C|2X|3N|3S|3T|1C|2A|3P|3SH|2G|2H|2JL|2N|2O|3IN|3N|3RE|2T|2X|1DO|3O|2T|1EC|2DC|2NC|2T|3L|1FARM|2C|2FYI|2I|2O|3C|2R|2T|1GAS|2C|2OLD|2T|1HP|1IM|2N|2P|2S|1JENNY|1KG|1LT|3C|3GG|3IMA|3RA|2X|1M|2A|3D|3MI|2B|3R|2C|2I|2K|2MA|2O|2T|2X|2Y|1NAT|2B|3NK|2C|3L|3X|2D|3B|3EAD|3G|3X|2F|3I|2I|3BOT|3C|4E|3DX|3FY|3M|3Q|4UE|3T|4ED|4S|4Y|3VRS|3X|2M|3D|2N|2O|3B|2P|2Q|3T|2R|3C|2S|2W|1OP|2S|1P|2C|3G|3O2|4IN|2DOG|2EUR|2I|2LOAD|2O|2P|2R|3O|2S|2TOS|2UNK|3SD|2X|1QC|1R|2AC|3LS|2FA|2O|2QA|2S|2US|2X|1SAT|2C|3C|3OIN|2DA|4P|3B|4C|3C|3D|3E|4BT|4X|3FL|3G|4LO|3H|3I|3J|3K|3M|3N|3O|3P|3Q|3R|3S|4B|3T|4V|4Z|3U|3V|3X|3Y|3Z|2E|2G|2HARK|3I|4BA|2K|2N|3BT|3OTA|2P|3LUS|2T|3C|3X|2V|2X|1T|2BAI|2C|2G|2H|2I|3L|2K|2NP|2T|2U|2X|1USD|2U|1VT|1W3S|2U|1X|2OS|2P|1ZX|0VAAVE|2B|2DA|3ER|2I|3OT|2L|3AS|3I|4D|3OR|3UE|2N|3A|3CAT|3RY|3T|3Y|2PE|3OR|2RA|3IUS|3K|2ULT|1BCH|2ETH|2G|2IT|2K|2NB|3T|2SC|3WAP|2T|3C|1C|2AKE|2F|2G|2HF|2K|2NT|2ORE|2X|1DG|2L|2O|3GE|3T|2R|2V|2X|2Z|1EC|32|2E|3D|3N|2G|3A|4S|3E|2IL|2KTOR|2LA|3O|4D|4X|2MP|2N|3A|3OM|3T|4I|3US|2O|2R|3A|3I|4C|3SA|4E|3TEX|3VE|2ST|2T|3H|3ME|3TER|2UR|2X|3T|1FIL|2OX|2T|1GO|2X|1HC|1I|2A|2B|3E|3LO|2C|3A|3EX|2D|3A|3T|3Y|4A|4X|3Z|2EW|2G|2K|3KY|2M|2N|3CI|3U|2OR|2P|3ER|3S|2RAL|3ES|2S|3IO|5N|3R|2T|3A|4E|4L|3E|3RA|3Y|2U|2VID|3O|2X|2Z|1KNF|1LC|2S|2T|3C|3X|3Y|2UNA|2X|3PAD|1MATIC|2C|2E|2INT|2PX|2S|2T|1NDC|3T|2ES|2LNK|2M|2N|2O|2T|3W|2X|3AU|3LU|2Y|1OCARE|3O|2DKA|2ISE|2L|3LAR|3R|3T|4A|4V1|52|4Z|2NE|2OT|2T|2W|2X|3EL|2Y|3A|1P|2AD|2K|2ND|2P|2R|3C|1R|2A|2C|2GW|2H|2L|2M|2N|2O|3OM|2P|2S|3C|3E|3W|2T|3X|3Y|2X|1SC|2D|2G|2HARE|2L|2O|2P|2TA|2UI|2X|2YS|1T|2C|2G|2HO|2L|2M|2N|2OS|2RO|3X|2S|2U|3SD|2X|2Y|1UC|2LC|2NI|2ZZ|1V|2I|2S|1X|2L|2RP|2T|2V|1YBE|2FI|2NC|1ZT|0W1|22|12E|13C|2M|2S|2W|18BIT|1AB|3I|2CO|2D|3A|2G|3E|3G|3MI|5T|3ON|2I|3F|4U|3T|2L|3K|3LET|4Y|3V|2M|3PL|2N|3A|3D|3NA|2R|3P|4ED|3S|2S|3ABI|3H|3SIE|3TR|2TER|2VES|2XE|3L|3P|2Y|1BB|3C|2CH|2ESC|3T|4H|2IND|2N|3B|2OND|4ES|2S|2T|3C|2X|1CA|3NTO|2C|3X|2ELL|4O|2FG|2G|2OIN|3RE|2S|3OV|2T|2USD|1DC|2OG|4E|3T|2R|2X|1E|2ALTH|3PON|3R|2B|33|34|35|3AI|3C|3D|2C|3O|2D|2ETH|2FI|2GEN|3LD|2LA|3D|3L|3T|3UPS|2MIX|2N|2OS|2ST|2T|3H|4V1|4W|2VE|2WE|2X|3O|1FAI|2IL|2LOW|2O|2T|2USE|2X|1GC|2HOST|2L|2O|2P|2R|3T|2T|1HALE|5S|2BAR|2EAT|3E|4L|3N|3X|2IRL|3TE|2L|2O|3REN|2T|2X|1IB|2C|3C|2F|3I|3S|4A|2GO|2KEN|3I|2LC|3D|4C|2N|3E|3G|4S|3K|3N|3R|4Y|3T|4ER|2OTX|2S|3C|3E|3H|3TA|2T|3CH|2X|1JEWEL|2XN|1KAVA|2C|2D|1LD|2F|2ITI|2K|3N|2O|2UNA|4C|2XT|1MATIC|2B|2C|2EMO|2F|2NT|2OXY|2T|2W|2X|3WOM|1NCG|2D|3R|2EAR|3ON|3T|2K|2RZ|2T|2XM|2YC|2Z|1OA|2D|2FM|2ID|2J|3AK|52|2KT|2L|3F|4OF|4Y|2M|3B|4AT|3E|4N|3I|2N|3DER|3E|2O|3D|3F|4Y|3L|3NK|3O|4OO|3P|2P|2R|3K|3LD|3M|3X|2W|3S|2ZX|1PC|2E|2I|2LS|2OKT|2P|2R|1QT|1RC|2K|2LD|2ONG|3SE|2T|2X|2Z|1SB|3ABY|3S|2CRT|2DOGE|2G|2HIB|2I|2M|2PP|2TETH|3OR|3R|2X|1T|2AO|2C|2F|3T|3UEL|2G|2K|2L|2N|2ON|2T|2WOOL|1UST|1WB|2D|3OGE|2EMIX|2F|2Y|1X|2DAI|2T|3Z|1YNN|2S|1ZEC|3NIQ|2M|2RD|0X2|2Y2|142|17C|2DAO|2R|18X|1ACT|2H|2I|2MP|2NK|2P|2R|2S|2T|2UC|3R|3T|2VA|2YA|1BASE|2B|2C|2E|2G|2I|2L|2N|2OND|3T|2P|2S|2T|3C|3S|2X|2Y|1C|2AD|3L|3SH|4TR|2E|3L|3PT|2F|3X|2G|2H|3F|2I|2LR|2M|2N|2O|3M|2P|3O|2R|3E|3X|2T|2UR|2V|2XT|1D|2AG|3I|3O|3TA|2B|2C|3E|2EF2|4I|3N|2G|2N|3A|2OGE|3T|2P|2Q|1EC|2D|2L|3S|2M|2N|3D|3IX|3O|2P|2RS|2S|2T|3A|3H|1FC|2I|3T|2LOKI|2T|3C|2UND|2YI|1G|2B|2C|2EM|2LI|2OLD|2PT|2R|2T|1HI|2T|2V|1I|2ASI|2D|3O|3R|2L|2N|3U|2O|3S|3T|2V|1JEWEL|2O|1KI|1LA|3B|2B|2C|2D|2M|2N|2Q|2R|2T|1MARK|3S|2C|3C|2ETA|2G|2N|2O|3N|2P|2R|3G|2S|2T|2V|2X|2Y|1NA|2B|2C|2FT|2G|2K|2L|2N|2O|2S|2T|2V|2X|1ODEX|2LO|2R|2T|2V|2X|1P|2A|3T|3Y|2B|2C|2D|2E|3T|2H|3X|2L|3A|3L|2M|2N|3D|3ET|2O|3KE|2R|3ESS|3O|4T|3T|2S|3T|2T|3P|3X|2X|2Y|1QC|2N|2R|2UOK|1RA|3I|3Y|2C|2D|2E|2ISE|2L|3M|2P|32|40|3C|3H|2T|2UN|4E|1SAUCE|2C|2D|2EED|2GD|2H|3IB|2I|2LR|2N|2P|3C|3EC|3T|2R|2T|3AR|3C|2USHI|1T|23|2AG|3L|2C|2K|2M|2O|2P|2R|3A|3EME|2TB20|2USD|2X|2Z|1UC|2I|2N|2P|3S|1VC|2E|2G|2P|2R|2S|1WC|2G|2IN|2P|2T|1X|2A|2X|1Y|2M|2O|2Z|0Y2K|1AC|3HT|2E|2G|2K|3S|3U|2M|3A|3V1|42|2OYAO|2P|2RL|2W|2XIS|2Y|1BC|2O|1CC|2E|2O|2T|1DF|2OGE|2R|1EC|2E|3D|2FI|2L|2ON|2S|3P|2TI|3U|1FARM|2BETA|3T|2DAI|2F|3C|3I|4I|2I|3E|3I|4I|3VE|2L|2O|2PRO|2TE|2V|2X|1GG|1IELD|5X|2KES|2N|3BI|1LC|2D|3Y|1MC|2S|1O|2BASE|2C|3O|2D|2LO|2OSHI|2P|2SHI|2TD|3O|2U|3C|3RAI|2VI|2YOW|1PIE|1SAFE|2EC|2R|1TA|2N|1U|2ANG|2CJ|3T|2DI|2GE|2KI|3KY|2M|3MI|4Y|2P|2RI|2SE|2ZU|1VS|1YAVAX|2E|2FI|0Z3|1ABAKU|2FI|2I|3F|2M|3ZAM|2NO|2P|2RP|3X|2SH|2T|1B|2C|2IT|2U|1CC|31|2G|2HN|2L|2N|2O|3N|3R|2R|2ULT|2X|1DEX|2R|1EC|3D|2D|3X|2E|2FI|3U|2IT|2L|3IX|2N|3C|3F|3I|4Q|4TH|2ON|2P|3H|2R|3O|4B|4EX|2S|3T|2T|32|3A|3RIX|2UM|3S|2XI|1F|2L|2M|1GD|2EM|1IG|2K|2L|2NC|3U|2P|3T|2RVE|2X|2ZY|1JLT|1K|2BOB|2DOGE|2F|2HIVE|2ID|2LAB|2ML|2P|3AD|3EPE|2S|3HIB|3P|2T|2Z|1LA|2DA|2K|2OT|2Q|2W|1MBE|2N|2T|1ND|2E|2N|2T|2X|2Y|2Z|1OA|2C|2DI|2E|2I|2NE|3O|3X|2O|3M|4ER|3N|3T|2RA|3O|3T|1P|2AE|3Y|2C|2R|3O|2T|3C|1RC|2O|2X|1SC|2E|1T|2C|2G|2X|1UC|2KI|2M|2NA|2R|3R|2SD|2T|2ZALU|3UAI|1VC|1WAP|1XC|2T|1YD|2N|2R|3O|2TARA|1Z|2C|2Z","sep":"|"}]},{"id":"fr-datasets-1962-2006-walmart-store-openings-316572","columns":["strcity"],"n":2992,"cols":[{"f":"0Carthage|0Mountain Home|0Newport|0Lebanon|0Clinton|0Salem|0Nashville|0Jefferson City|1acksonville|0Farmington|0Miami|0Jonesboro|0Conway|0Bolivar|2oneville|0Joplin|0Hot Springs|0Springdale|0Fulton|0Russellville|0Brownsville|0Sullivan|0Clarksville|0Marshfield|0Columbia|0Springfield|0Pittsburg|0Benton|0Aurora|0Covington|0Ripley|0Bastrop|0Shawnee|0Jackson|0Seminole|0Little Rock|0Fort Smith|0Mt. Pleasant|0Troy|0Denison|0Paris|0Union|0Fayetteville|0New Albany|0Chillicothe|0Batesville|0Huntingdon|1enderson|1ouston|0Camden|0Washington|0Louisville|0El Dorado|0Lincoln|0Norman|0Mount Vernon|0Atlanta|0Harrisburg|0Corning|0Liberty|0Princeton|1hiladelphia|0McKinney|0Cleveland|0Ozark|0Hillsboro|0Jasper|0New Boston|0Lewisville|0Sparta|1ulphur|0Commerce|0Winona|0Marion|0Pulaski|0Warsaw|0Savannah|0Lawton|0Bowie|0Franklin|0Livingston|0Mansfield|0Huntsville|0Taylor|0Greenville|0Chester|0Monticello|0Lamar|0Winfield|0Richmond|0Augusta|0Oneonta|0Gonzales|0Dumas|0Sheridan|0Tupelo|0Marysville|0Bowling Green|0Shreveport|0Manchester|0Waterloo|0Beaver Dam|0Auburn|1lma|0Marshall|0Ottawa|0Lumberton|0Edmond|0Waverly|1eatherford|0Longview|0Murray|0Pelham|1aducah|0Lake City|0Georgetown|0Summerville|0Myrtle Beach|0Anderson|0Shelbyville|0Cookeville|0Rome|0Athens|0Decatur|0McMinnville|0Dalton|0Union City|0Murfreesboro|0Lawrenceburg|1exington|0Somerset|0Danville|0Oxford|0Selma|0Owensboro|0Winchester|0Elizabethtown|0Hermitage|0Greenwood|0Frankfort|0Carrollton|0Lewisburg|0Texarkana|0Corpus Christi|0Fairfield|0Lake Charles|0Wichita Falls|0Bryan|0Indianola|0Lancaster|0Quincy|0San Marcos|0Florence|0Chandler|0Oklahoma City|0Tulsa|0Madisonville|0Fenton|0Lawrence|0Hammond|0Columbus|1anton|0Brandenton|0Lafayette|0Abilene|0Odessa|0Gainesville|0Alexandria|0Lawrenceville|0Slidell|0Emporia|0Conroe|0El Paso|0La Grange|0Charleston|0Pasadena|0Roswell|0Ocala|0Independence|0Midland|0Norfolk|0York|0Amarillo|0The Woodlands|0San Angelo|0Kingsport|0West Columbia|0Titusville|0Garden City|0Douglas|0Albany|0Oneida|0Woodstock|0Pleasanton|0Caldwell|0Boonville|0San Antonio|0Dayton|0Bristol|1irmingham|0Laurel|0Newton|0Fremont|0Lakeland|0Monroe|1acon|0Waynesboro|0Riverdale|0Hutchinson|0Burlington|0Leesburg|1as Cruces|0Clovis|0Albuquerque|0Indianapolis|0St. Marys|0Baton Rouge|0Pueblo|0Buffalo|0Mobile|0Sanford|0Lubbock|0Roanoke|0Mountain View|0Irving|0Butler|0Thomasville|0Orlando|0Longmont|0Hattiesburg|0Sterling|0Montgomery|1emphis|0Hazlehurst|0Melbourne|0Geneseo|0Springhill|0Winter Haven|3nsboro|0Greeley|0Meridian|0Hamilton|0Oak Grove|0London|0Plano|0Garland|0Kansas City|0Lake Worth|0Spencer|0Warrenton|0Tyler|0Bedford|0Spartanburg|0Mount Airy|0Williamsburg|1ebster|0Geneva|0Tallahassee|0Kimball|0Aberdeen|0Wichita|0Madison|0Greenfield|0Fredericksburg|0St. Charles|0Gretna|0Sarasota|0Asheville|0Greensburg|0Marietta|0Austin|0Rocky Mount|0Avon|0Colorado Springs|0Pensacola|0Hendersonville|0Austin (S)|0Evansville|0Perry|0Topeka|0Grand Junction|0Wilmington|0Tucson|0Littleton|0Knoxville|0Grand Island|0Lima|0Sidney|1unrise|0Beckley|0Martinsville|0North Charleston|0Sioux City|0Hudson|0Payson|0Las Vegas|0Boone|0Ashland|0Urbana|0Davenport|0Gastonia|1lendale|0Bay City|0O'Fallon|0Fort Wayne|0Salisbury|0Cedar Rapids|0West Palm Beach|0St. Petersburg|0Cincinnati|1harlotte|0Hastings|0Jamestown|0Chattanooga|0Tampa|0Rockford|0Watertown|0Centerville|0Durham|0Raleigh|0Duluth|0Peoria|0Greensboro|0Phoenix|0Bakersfield|0Overland Park|0Lewiston|0Sandusky|0Rochester|0State College|0Mesa|0Chesapeake|0Virginia Beach|0Easton|0Snellville|0Des Moines|0Harrisonburg|0Berlin|0Milford|0Westminster|0New Castle|0Portage|0Manassas|0Winston-Salem|0Englewood|0San Bernardino|0Flint|0Billings|0Plymouth|0Norwalk|0Grove City|0Niles|0Altoona|0Warren|0Zanesville|0Scottsdale|0Lakewood|0Bloomington|0Morgantown|0Portland|0Huntington|0Dallas|0Germantown|0Cambridge|0Batavia|0Springville|0Oceanside|0Apple Valley|0Logan|0Chesterfield|0Ephrata|0Saginaw|0Antioch|0Clayton|0Richland|1oseville|0Vancouver|0Toledo|0Dixon|0Kalamazoo|0Abbeville|2erdeen|8|8|2ilene|3ngdon|1cworth|1da|3msville|2dison|2rian|1hoskie|1iken|2rmont|1kron|5 (S)|1lamo|5gordo|5sa|2bany|3emarle|4rt Lea|3uquerque|b|b|b|b (S)|dW)|2coa|2edo|3xander City|7ria|a|a|2gonquin|2ice|2lentown|3iance|2ma|2pena|3haretta|2tamonte Springs|3oona|3us|2va|3in|1marillo|8|8 (SC)|2elia|3rican Fork|6us|3s|2herst|2ory|2sterdam|1nadarko|3heim (W)|3mosa|2dalusia|3erson|8|2gleton|3ola|2keny|2na|3iston|2them|3igo|4och|1pache Junction|2opka|2ple Valley|5ton|8 (E)|1rab|3nsas Pass|2cadia|2dmore|2kadelphia|4nsas City|2lington|9 (N)|2nold|2royo Grande|2tesia|2undel Mills|1shdown|3eboro|4ville|3flat|3land|7|7|7 (S)|8City|3tabula|1tascocita|2chison|2hens|6|6|6|6|2lanta|6ic|2oka|2talla|1uburn|6|6|6 Hills|6dale|2gusta|7|2rora|6|6|6 (SE)|8W)|2stell|4in|6|6 (NW)|8S)|6town|1va|2on|4|4dale|1zle|0Bad Axe|2inbridge|2ker|5sfield|b (NW)|2lch Springs|3dwin Park|3linger|3timore/DC|2rboursville|7ville|3dstown|3nwell|3stow|3tlesville|4ow|2strop|2tavia|3esville|3on Rouge|b|b (Central)|dS)|3tle Creek|2xley|3ter|6 Springs|2y City|4Minette|3ou Vista|3town|1eardstown|3trice|3ufort|4mont|3ver Dam|6creek|2ckley|2dford|7|7 Park|2eville|2len|3le Vernon|5fontaine|5ville|6ue|4ingham|4mead|3oit|3ton|3videre|2midji|2nd|3salem|3ton|6|6 Harbor|6ville|2rea|3lin|3ryville|2ssemer|2thany|4el Park|4lehem|1ig Rapids|4Spring|5tone Gap|2llings|3oxi|2rmingham|2scoe|3marck|1lack River Falls|5foot|5stone|5well|3ine|4rsville|2oomingdale|8ton|b|5sburg|2ue Earth|5Springs|4field|3ffton|2ytheville|1oardman|3z|2ca Raton|2erne|2galusa|2iling Springs|3se|2lingbrook|4var|2nham|3ner Springs|2one|5ville|4ville|3thwyn|2rger|2ssier City|2utte|2wie|3ling Green|d|2yertown|3nton Beach (E)|2zeman|1radford|4ley|4y|3ndenton|a|5on|7 (E)|9Flowood)|9W)|4son|7 West|3zil|2ea|4ux Bridge|3ckenridge|3men|5rton|3nham|4t|3wton|2idge City|6view|3gham City|5ton|3nkley|3stol|7|6w|2ockport|3ken Arrow|c(SE)|7Bow|3okfield|5haven|5ings|5lyn|8 Park|5sville|b (E)|4mfield (FlIrons)|3wnfield|5sburg|6ville|b|b (NE)|5wood|2unswick|2yan|5t|1uckhannon|3yrus|2ena Park|2ffalo|3ord|2llhead City|2rkburnett|4e|3leson|5y|4ington|a|2shnell|2tler|3te|0Cabot|2dillac|2hokia|2ldwell|3era|4xico|3houn|3ifornia|3laway|2mbridge|9|3den|6|6|6ton|3eron|3illa|6us|3pbellsville|2nal Winchester|4ndaigua|3on City|3ton|6|6|6|6 (C)|6(NE)|3yon|2pe Coral|5Girardeau|2rbondale|3linville|5sle|4sbad|4yle|3mel|4i|3negie|3o|3rizo Springs|4oll|7 Island|7ton|a|3son City|b (N)|3tersville|4hage|8|8|3uthersville|3y|2sa Grande|3per|3selberry|4ville|3tle Rock|2thedral City|3onsville|1edar City|6Falls|6Hill|6Park|6Rapids|5town|2lina|2ntennial (Lima)|5r|6each|6ville|4ral City|8Square|7ia|5e|2res|3ritos|1hadron|3lmette|3mbersburg|4paign|3ndler|8 (S)|4ute|3rles Town|7ton|5otte|9|9|9|9 (Brkshire)|bMatthews)|bN)|bW)|9sville|3ttanooga|b|b|2eboygan|3cotah|3ektowaga|3halis|3raw|3sapeake|a (E)|4ter|7|7field|3yenne|2ickasha|4o|3efland|3ldress|4licothe|4ton|3no|3pley|4pewa|8 Falls|2ristiansburg|6own|2ubbuck|3la Vista|b (S)|dW)|1icero|2ncinnati|a|a (C)|cNW)|cW)|2rcleville|2ty Of Industry|1lackamas|3nton|3remore|5nce|4ion|4ksburg|6dale|6ville|b|b|b|b (S)|3y|4pool|8 Hill|4ton|2earfield|5lake|5water|3burne|3mson|3rmont|3veland|9|9|9|9 Heights|3wiston|2inton|7|7|7|7|7|7|7|2oquet|3vis|2yde|1obleskill|2dy|2ffeyville|2lby|3dwater|3lege Place|8Station|4ierville|5nsville|3onial Height|6e|4rado Springs|g|g|g|3ton|3umbia|8|8|8|8|8|8|8 (E)|aNW)|9City|6us|8|8|8|8|8|8|8|8|8 (NE)|bW)|aSW)|3ville|2mmerce|8|8 City|3stock Park|2ncord|7ia|3nellsville|5rsville|3roe|3way|6|3yers|2okeville|3lidge|3n Rapids|3per City|3s Bay|2pperas Cove|2ral Springs|d (W)|5ville|3bin|3dele|3inth|3nelia|4ing|3ona|6 (S)|3pus Christi|e|e|3ry|3sicana|3tez|4land|3ydon|2shocton|2ttage Grove|4onwood|2uncil Bluffs|2vina|5gton|9|9|9|2weta|1ranberry|3wfordsville|2escent City|4ton|5view|2ockett|3sby|4sett|5ville|3wley|2ystal Lake|1uba|2ero|2llman|3pepper|2mmings|2shing|1ynthiana|0Dade City|2hlonega|2llas|6|6|6|6 (E)|8NW)|3ton|2nville|8|2phne|2rdanelle|3ien|2venport|2yton|6a Beach|1e Funiak|3Kalb|3Pere|3Queen|3Soto|2catur|7|7|7|7|3orah|2er Park|2l Rio|3afield|4nd|4van|4ware|3mont|3ray Beach|3ta|2ming|3opolis|2nham Springs|3ison|3ton|3ver (N)|8SE)|2rby|3idder|2s Moines|3loge|3tin|2troit Lakes|2vils Lake|2xter|1iberville|2ckinson|4son|7 City|2llon|3worth|2nuba|2xon|1odge City|5ville|2naldsonville|2than|6 (S)|2uglas|7ville|2ver|1ry Ridge|1u Bois|3Quoin|2arte|2blin|3uque|2luth|2mas|3fries|2ncan|6ville|3dalk|3n|4ellon|2rango|5t|3ham|1yersburg|0E. Greenbush|2Syracruse|1agan|3le Pass|2sley|3t Dundee|5Ellijay|5Lampeter|6iverpool|5Meadow|5Peoria|5Stroudsburg|4lake|6nd|4man|4on|2ton|5ton|2u Claire|1bensburg|1ddystone|2en|4 Prairie|2inboro|5urg|2mond|2na|1ffingham|1l Cajon|8 (C)|5mpo|4entro|3Dorado|3Paso|7|7|7|7 (NE)|3Reno|2berton|2dersburg|3on|2gin|2izabeth City|9ton|bwn|2k City|4Grove|9 Village|4River|3hart|3in|5s|3o|3ton|2licott City|2mira|2yria|1mporia|1nglewood|9|2id|2nis|2terprise|1phraim|5ta|1rie|4 (C)|6W)|1scanaba|2panola|1ufaula|2gene|6 (W)|2nice|2reka|1vans|5 City|6Mills|5ton|5ville|2erett|4green|9 Park|1xcelsior Springs|2ton|0Fairbury|4fax (W)|5ield|9|9|4lawn|5ess Hills|4mont|2lfurrias|3lon|2rgo|3ibault|3mer's Branch|6ville|4ington|4ville|2yette|7ville|c|c|c|c|c|1ederal Way|2nton|2rgus Falls|6on|3nandina Beach|3riday|2stus|1indlay|2shers|4kill|2tzgerald|1lagstaff|2int|3ppin|2ora|4ence|8|8 (S)|5sville|4ida City|1oley|3som|2nd Du Lac|3tana|2othill Ranch|2rdyce|3est|6 City|7Lake|7Prk|3ney|3rest City|3syth|3t Collins|c (N)|5Morgan|6yers|5Payne|6ierce|5Scott|6mith|5Wayne|a|6orth|a (S)|6right|4h Worth|2untain|1rankfort|5lin|8|8|8|8|8|2ederick|9 (N)|9sburg|e (E)|9town|4onia|3eport|3mont|7|7|3sno|6 (N)|8SE)|2idley|3sco|2uitland|1t. Dodge|4Myers|4Oglethorpe|4Smith|5tockton|4Walton Beach|5orth|9 (121)|1ulton|6|2quay-Varina|0Gadsden|2ffney|2inesville|b|4sville|2lax|3ena|4sburg|3latin|4iano|5polis|4up|3veston|2rden City|6dale|3land|7 (SE)|3risonville|2stonia|2tes|5ville|2ylord|1eneseo|4va|2orgetown|a|a|2rmantown|2ttysburg|1ibsonia|2ddings|2lbert (E)|3lette|3mer|3roy|1ladstone|3sgow|2en Allen|5Burnie|b (N)|5Carbon|5Ellyn|4dale|8|8|5ora|4mont|4olden|4s Falls|4ville|4wood|8 Springs|2oucester|3versville|1olden Ring|4sboro|2nzales|2odland|3se Creek|2shen|6 (S)|1rafton|3ham|3nbury|4d Blanc|6Forks|6Island|6Junction|6Prairie|6Rapids|5ville|4ite City|4ts|6 Pass|3pevine|2eat Bend|6Falls|3ece|4ley|4n Bay|9 (E)|6Valley|5castle|5eville|5field|5sboro|a (SE)|7urg|5ville|a|a|a|a|a|a|a|a|5wood|9|4r|3nada|3tna|2iffin|3nnell|2ove|5 City|5s|1ulf Breeze|5Shores|4port|2n Barrel City|3nison|3tersville|2rnee|2thrie|2ymon|0Hagerstown|2ines City|2leyville|3fmoon|3landale|4ettsville|2mburg|3ilton|8 (E)|3mond|3pstead|4ton|7 Cove|2nford|3nibal|3over|2rahan|3borcreek|3deeville|4insburg|3ker Heights|3lan|4eysville|4ingen|3risburg|6on|8burg|8ville|4odsburg|3tselle|5ville|4well|3vard|4ey|2stings|8|2ttiesburg|2ys|3ward|2zard|3elton|3lehurst|1eath|2ber Springs|2lena|2met|3pstead|2nderson|9|9|9 (N)|9ville|3rietta|4yetta|2reford|3kimer|3mantown|4iston|5tage|3nando|3rin|1ialeah|7 Gardens|3watha|2bbing|2ckory|7 Creek|2gginsville|3h Point|4land|8s Ranch|2llsboro|9ugh|4town|3ton Hd Island|2nesville|2ram|1obart|3bs|2dgkins|2henwald|2ldenville|3land|4y Springs|3ton|2mer|4wood|3osassa Springs|2ndo|3esdale|2od River|3ver|2pe|4 Mills|3insville|2rnell|3sham|2t Springs|b Village|2ughton|8 Lake|3ma|5 (E)|3se Springs|4ton|7|7|7|7|7|7|7|7|7|7|7|7|7 (Andrau)|9Katy Mills)|9Rosehill)|9WNW)|aallisvl)|7(W)|2well|1uber Heights|2dson|6 Oaks|2go|2mble|4oldt|2nt Valley|4ingdon|7ton|a Beach|4sville|a|a|a|a|2rst|2tchinson|1ybla Valley|0Idabel|3ho Falls|b (W)|1ndependence|c|3iana|7polis|c|c|c|c(Emrsn)|6ola|2ver Grove Heights|5ness|1ola|2nia|2wa City|5Falls|1ron Mountain|4dale|5equoit|2ving|1slandia|1thaca|1uka|0Jacksboro|5on|7|7|7|7|7|7 (W)|7ville|c|c|c|c|c|c|c|c|c|c|c Beach|2mes Island|5town|9|2ne|4sville|2sper|6|2y|1efferson City|2na|3nings|2rome|3seyville|2sup|1ohnson City|5town|2liet|6 (N)|2nesboro|9|5ville|2plin|1unction City|2piter|0Kalamazoo|3ispell|2nnapolis|3sas City|b (NW)|dS)|2ty|1earney|7 Mesa|2mah|2ndall|7ville|3edy|3ner|5saw|5tt|7 Square|5wick|3osha|3t|4on|4wood|2okuk|2rnersville|3rville|2ttering|2wanee|2yser|1ilgore|3leen|2mball|2ngfisher|4man|4sport|5ton|5ville|3ston|2rksville|4wood|2ssimmee|9 (E)|bW Poinci)|2ttanning|4y Hawk|1lamath Falls|1nightdale|2oxville|9|9|9|9|9|1okomo|2sciusko|0La Crosse|3Grange|3Habra|3Junta|3Mesa|3Place|6ta|4orte|3Vista|2Fayette|2Quinta|2cey|2fayette|9|9|9|9|2grande|6ge|3una Niguel|2ke Charles|6ity|5Delton (Wis Dells)|5Elsinore|5Geneva|5Havasu City|5Jackson|5Saint Louis|5Wales|6orth|5Zurich|4land|4wood|2mar|3esa|3pasas|2ncaster|9|9|9 (E)|3d 'O' Lakes|3sing|7 (E)|9N)|9W)|2peer|2ramie|3edo|6 (SE)|3go|2s Cruces|4Vegas|9|9|9|9|9|9|9 (NW)|bW.Central)|2trobe|2urel|5ns|4inburg|2vale|2wrence|8burg|8ville|d|3ton|2yton|1e Mars|2avenworth|2banon|7|7|7|7|7|7|2e's Summit|3ds|3sburg|4ville|2high Acres|6ton|2itchfield|2noir|6 City|2velland|2wisburg|9|5ton|5ville|2xington|9|9|9|9|9 (SE)|cW)|1iberal|5ty|2ma|2ncoln|7 (N)|7ton|3dale|4on|4say|3ton|2tchfield|3hia Springs|3tle Falls|7Rock|b (NW)|6ton|2ve Oak|4rmore|3ingston|3onia|1ock Haven|4hart|4port|2di|2gan|5sport|5ville|2mpoc|2ndon|3g Beach|a (N)|4mont|4view|8|3oke|2s Angeles (So Bay)|b(Baldwin)|4Banos|4Lunas|2uisburg|5iana|5ville|a|a|a|a (NE)|dewcut)|cSE)|a(Bashford)|2vejoy (Shilandra)|4land|2wville|1ubbock|2cedale|2dington|2fkin|2mberton|2ray|1ynchburg|3nwood|0MacClenny|3Edonia|3omb|4n|5|5|2dera|3ill|4son|7|7|7|7|7 (E)|8Heights|7ville|c|2gee|3nolia|2lden|3vern|2nassas|3chester|a|3hattan|3itowoc|3kato|3ning|3sfield|9|9|9|3teca|3y|2ple Grove|5wood|2quoketa|2rana|3ble Falls|3gate|3ianna|4etta|8|8 (Trade Ctr)|4nette|4on|6|6|6|6|6|3ksville|3lin|3quette|3shall|8|8|8town|5field|3tell|4in|6ez|6sburg|7ville|3ysville|a|a|4ville|2son|5 City|3sapequa|4ena|4illon|2thews|3teson|4oon|2yfield|8 Heights|3odan|3sville|1cAlester|4len (N)|9S)|2Comb|4ok|2Donough|2Gehee|2Henry|2Kinney|2Minnville|2Pherson|1eadville|2bane|2chanicsburg|9ville|2dford|3ina|2lbourne|9|2mphis|7|7|7(Elvis/Holmes|2na|3omonee Falls|7ie|3tor|2rced|3idian|8|3rill|7ville|5tt Island|2sa|4|4 (Greenfield)|6W)|3quite|2tairie|2xia|4co|1iami|2chigan City|2ddle Island|6field|6sboro|6town|3land|7 (S)|4othian|3vale|7 (N)|3west City|2lan|3es City|3ford|7|3ledgeville|5rsburg|4ington|3pitas|3ton|3waukee|9 (C)|bN)|bS)|2nden|3eola|4ral Wells|3ocqua|4t|2ramar|2shawaka|3sion|4oula|8 (2)|6ri City|2tchell|1oberly|3ile|6|6|2cksville|2desto|2hegan|2line|2naca|3cks Corner|3ett|3roe|6|6|6|6|6ville|3tevideo|4gomery|4icello|a|a|4oursville|4rose|2ore|5field|5sville|2rehead|8 City|4no Valley|3ganfield|6ton|8wn|3rilton|5s|6town|4ow|3ton|2scow|3es Lake|3s Bluff|2ulton|5rie|3ndsville|4t Airy|6Clemens|6Dora|6Pleasant|7ocono|7rospect|6Vernon|5ain Home|9View|d|1t. Grove|4Pleasant|c|c|4Sterling|4Vernon|1ukwonago|2lberry|2ncie|2rfreesboro|3ieta|3phy|6sboro|3ray|2scatine|4le Shoals|3kegon|4ogee|3tang|1yrtle Beach|0N. Ft. Meyers|3Highlands|3Lauderdale|2Richland Hills(N)|1acogdoches|2mpa|2pa|3erville|3les|6 (I-75)|8N)|8SE)|3oleon|2shville|9|9|9|3sau|2tchez|5itoches|3ional City|2vasota|1ederland|2enah|2osho|2vada|2w Albany|4Berlin|7n|5oston|5raunfalls|4Castle|a|4Hartford|4Iberia|4London|4Martinsville|4Orleans|b (HRI)|4Philadelphia|5ort Richey|4Richmond|5oads|4Smyrna Beach|4Tazewell|3ark|3berry|4urgh|3castle|3nan|3port|7|7 News|3ton|6|1iagara Falls|2cholasville|2les|2tro|2xa|1oblesville|2gales|2rfolk|3mal|5n|3ristown|3th Augusta|6Charleston|6East|6Las Vegas|7ittle Rock|7ogan|6Miami Beach|7yrtle Beach|6Olmstead|6Platte|6Richland Hills|6Vernon|9sailles|5lake|5port|4on|3walk|4ich|0O'Fallon|1ak Grove|9|4Harbor|5ill|4Park Heights|4Ridge|3dale|3land|7 (S)|1cala|5 (SW)|2ean Springs|5side|9 (W)|2oee|1dessa|1gden|5sburg|1keechobee|2lahoma City|d|d|2mulgee|1lathe|2dsmar|2ean|2ive Branch|2ney|1maha|5 (Avaya)|7NW)|7W)|3k|1nalaska|2eida|3onta|2tario|1pelika|4ousas|1range|6 City|7Park|6berg|2egon|3m|2land Hills|6o|7|7|7 (27 & 192)|2mond Beach|2oville|1sage Beach|2ceola|2hkosh|2kaloosa|2prey|2wego|1thello|2tawa|6|3umwa|1verland Park|d|1wasso|3tonna|2ensboro|5ville|2ings Mills|2osso|1xford|6|6|2nard|1zark|5|0Paducah|2ge|2hrump|2intsville|2latine|5ka|3estine|3m Bay|5Coast|5Harbor|4dale|8 (E)|4hurst|4yra|2mpa|2na|4ma City|b Beach|3orama City|2ola|4i|2ragould|4mount|3is|5|5|5|3k City|4er|6sburg|5sburg|3ma|3sons|2sadena|3cagoula|4o|3o Robles|3s Christian|2uls Valley|2yson|1eachtree City|3risburg|4l|5and|8 (E)|4sall|2cos|2kin|2lham|3l City|4a|2mbroke|8 Pines|2ndleton|3sacola|9|9 (SW)|2oria|6|2rris|4y|5|5ville|3u|2tal|3ersburg|3oskey|2waukee|1henix City|2iladelphia|c (Bu)|eNE)|eS)|2oenix|7|7|7 (Bethany)|9Happy Vall)|9N)|9Tolleson)|1icayune|3o Rivera|2edmont|3rre|2keville|2ne Bluff|5City|4llas Park|4ville|2qua|2sgah Forest|2ttsburg|9|9h|5field|5ton|1lacerville|3infield|5view|5well|3no|5|5|5 (C)|8oit/190)|4t City|3quemine|3tteville|5sburgh|2easanton|2ymouth|1ocahontas|3omoke City|2inciana Place|2lson|2mona|3pano Beach|d (W)|2nca City|3tiac|4otoc|2oler|2plar Bluff|2rt Allen|6ngeles|5Charlotte|6linton|6ovington|5Huron|5Isabel|5Lavaca|5Orange|7chard|5Richey|5St. Lucie|4age|7|5les|4er|6 Ranch|6ville|4land|8 (E)|2st Falls|2teau|3osi|3tstown|2ulsbo|2way|1rairie du Chien|7ville|3tt|5ville|2escott|8 (W)|4tonsburg|2ice|3nce Frederick|6ton|9|9|2yor|1ueblo|2laski|2nta Gorda|3xsutawney|2rcell|2yallup|0Quakertown|2incy|0Racine|2dcliff|3ford|2leigh|7|7 (E)|9NE)|2ncho Cordova|8ucamonga|3dleman|3toul|2pid City|2ymondville|5re|3town|3ville|1eading|7 (E)|2d Bluff|4Wing|3ding|3lands|3mond (S)|3wood Falls|2hoboth|2idsville|2no|4 (N)|6S)|7pring Valley)|3sselaer|3ton|2public|2xburg|1hinelander|1ialto|2ce Lake|3hfield|4land|8 Center|4mond|8|8|8|8|2dgecrest|5land|2fle|2ncon|2o Grand City|2pley|6|2verdale|5head|5side (E)|bS)|5ton|1oanoke|7|7|7|7 Rapids|2binson|2chelle|5ster|9|3k Falls|5Hill|5Springs|4dale|4ford|8 (W)|4ingham|4ledge|5in|4port|4wall|5ood|4y Mount|2eland Park|2gers|6 (S)|6ville|2hnert Park|2lla|4ing Meadows|2me|4|2seburg|4ville|3well|2tterdam|2und Lake Beach|6Rock|a (NE)|2wlett|2xboro|1uidoso|2shville|3kin|3sellville|c|3ton|0Sacramento|a (Camino)|a(NW)|2ginaw|7|2int Clair|8oud|2lem|5|5|5 (C)|7N)|7S)|3ida|4na|6s|4sbury|3lisaw|3t Lake City (C)|2n Angelo|6tonio|b|b|b|b|b|b|b|b|b (C)|dS)|eE)|4Benito|6rnardino|4Clemente|4Diego|9 (C)|bS)|4Jose (Central)|aS)|4Leandro|4Marcos|3d Springs|4ersville|4point|4usky|4y|3ford|7|3ta Ana|6Clarita|d (W)|6Fe|8 Springs|6Maria|4ee|2pulpa|2raland|4sota|2ukville|3lt St Marie|2vannah|8|8 (S)|3oy|2yre|1chererville|5tz|2ottsbluff|7oro|7urg|6dale|1eaford|3goville|3ly|3rcy|2bastian|3ring|2dalia|2ffner|2linsgrove|3ma|4er|2minole|2natobia|3eca|6 Falls|2quim|5n|2vierville|2ward|2ymour|1hakopee|3llotte|3mokin|3wano|4nee|2eboygan|3lby|6 Twp|6ville|b|4ton|3nandoah|3ridan|4man|4wood|2ippensburg|2ow Low|2reveport|a|4wsbury|1idney|2erra Vista|2keston|2ler City|3oam Springs|3sbee|3ver City|2mi Valley|3psonville|2oux Center|7ity|6Falls|b (E)|1kiatook|1lidell|1mithfield|2yrna|1nellville|2yder|1ocorro|2ddy-Daisy|2merset|2nora|2uth Bend|7oston|6Charleston|6Haven|7ill|6Point|6Setauket|7ioux City|6Williamson|5aven|5port|1panaway|3rks|4ta|6|6nburg|2earfish|3ncer|7|2irit Lake|2okane|7 (E)|9N)|3tsylvania|2ring|6 Lake|6dale|6field|b|b|b|b|b|b|b|b (NE)|6hill|6ville|b|3uce Pine|1t. Ann|6thony|5ugustine|4Charles|5lairsville|6oud|5roix Falls|4George|a (S)|4Helens|4Johns|6seph|a (S)|4Louis|9 (S)|5ucie|4Martinville|7ys|4Paul (Midway)|5eters|aburg|4Robert|2afford|3mford|3nford|3rke|5ville|3te College|5sboro|6ville|3unton|2eamboat Springs|3phenville|3rling|8 Heights|9Park|3ubenville|3vens Point|7on Ranch|2igler|3llwater|4well|2ockbridge|5ton|3ne Mountain|3rm Lake|3ughton|2reamwood|4etsboro|3ongsville|2uart|3rgeon Bay|5is|3ttgart|1uffolk|7 (N)|2gar Land|2llivan|3pher Springs|5ur|2miton|3merfield|6sville|6ville|b|3ter|2n Prairie|3nyside|3rise|2perior|2rfside Beach|3prise|2sanville|2wanee|1wainsboro|2eetwater|1ylacauga|3va|0Tabb|2hlequah|2lent|3ladega|5hassee|b|5ssee|2mpa|5|5|5|5 (S)|2os|2ppahannock|2rboro|3entum|2was City|2ylor|6sville|6ville|1ell City|2mecula|3pe|4le|2rre Haute|5ll|2xarkana|4s City|1hatcher|3yer|2e Colony|4Village|4Woodlands|d (N)|2ibodaux|2omaston|6ville|b|4son|3rnton|1iconderoga|2ffin|3ton|2pton|2tusville|1occoa|2ledo|2mah|3ball|3pkinsville|2oele|2peka|2wn of Thompson|3son|1racey|3velers Rest|5rse City|2inidad|2otwood|3y|4|4|4|2umann|3ssville|1ucker|3son|6|6|2lare|3lahoma|3sa|5|5 (SW)|2nkhannock|2pelo|2rlock|2scaloosa|1yler|5|0Ukiah|1nion|5 City|a|5Dale|5town|3versity West|1pland|1rbana|1tica|1valde|0Vacaville|2dnais Heights|2ldosta|8 (N)|3lejo|5y|6 Stream|3paraiso|2n Buren|9 Township|4Wert|3couver|9 (E)|3dalia|1enice|2rmillion|3nal|4on|6 Hills|3o Beach|3sailles|2stal|1icennes|3ksburg|3toria|6ville|2dalia|3or|2enna|3ra|2lla Park|6Rica|5ge of Newark|4e Platte|2nita|2rginia Beach|e (SE)|3oqua|2salia|3ta|2vian|0Wabash|2co|4 (Woodway)|2desboro|3sworth|2goner|2ke Forest|2ldorf|4ron|3ker|3lace|4kill|3nut Ridge|3terboro|2pakoneta|2rminster|3ner Robins|3ren|6sburg|6ton|3saw|6|2seca|3hington|a|a|a|a|a|2terloo|5town|9|3kins Glen|3seka|2uchula|3kesha|3sau|4eon|2veland|4rly|7|2xahachie|2ycross|3ne|5sboro|a|1eatherford|2bb City|3ster|2irton|2llington|2natchee|3tzville|2slaco|3t Baraboo|6end|6ranch|5Columbia|5Helena5119|6ills|5Jefferson|6ordan|5Lafayette|5Memphis|6ifflin|6onroe|5Norriton|5Orange|5Palm Beach|f (AP)|6lains|6oint|5St. Paul|5Union|5Valley City|g (S)|4heimer|4minster|b|4on|2tumpka|1harton|2eat Ridge|3eling|2ite Lake|6Marsh|6Settlement|5hall|5sburg|5ville|5water|1ichita|7 (E)|9NE)|aW)|8Falls|2ggins|2lkes-Barre|6boro|3liamsburg|8ton|5ston|4mar|4ows|3mington|a|a|3son|3ton|2nchester|a|a|a|3der|4sor|3field|3nemucca|4field|4sboro|3ona|3slow|4ton-Salem|3ter Haven|2sconsin Rapids|1ood River|5Village|4bridge|5urn|7y|4haven|4land|4stock|9 (W)|4ville|4ward|3ster|2rthington|1ylie|2ncote|3ne|2omissing|2theville|0Xenia|0Yakima|2nkton|1ork|4|4|1psilanti|1reka|1uba City|2cca Valley|2kon|2lee|2ma|4 (W)|0Zachary|2nesville|1ephyrhills","sep":"|"}]}]);
const COLONY = [
{"id":"n-bf727d40","guard":[["has","canton"]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"of"}]]],"mem":{"table":{"Niederlenz":"The canton of Niederlenz is AG.","Oberbüren":"The canton of Oberbüren is SG.","Damphreux":"The canton of Damphreux is JU.","the name Otelfingen":"The canton of Otelfingen is ZH.","the name Satigny":"The canton of Satigny is GE.","the name Les Planchettes":"The canton of Les Planchettes is NE.","Caux":"The canton of Caux is VD.","Feusisberg":"The canton of Feusisberg is SZ.","the name Boncourt":"The canton of Boncourt is JU.","Crissier 1":"The canton of Crissier 1 is VD.","Schwadernau":"The canton of Schwadernau is BE.","the name Rüedisbach":"The canton of Rüedisbach is BE.","Martigny-Croix":"The canton of Martigny-Croix is VS.","the name Uitikon Waldegg":"The canton of Uitikon Waldegg is ZH.","the name Prugiasco":"The canton of Prugiasco is TI.","the name Meinier":"The canton of Meinier is GE.","Oberrüti":"The canton of Oberrüti is AG.","the name Sumiswald":"The canton of Sumiswald is BE.","Volketswil":"The canton of Volketswil is ZH.","the name Riedtwil":"The canton of Riedtwil is BE.","the name Schwerzenbach Bahnstrasse":"The canton of Schwerzenbach Bahnstrasse is ZH.","the name Flims Waldhaus":"The canton of Flims Waldhaus is GR.","Vella":"The canton of Vella is GR.","Cordast":"The canton of Cordast is FR.","Linden":"The canton of Linden is BE.","Tesserete":"The canton of Tesserete is TI.","Sorens":"The canton of Sorens is FR.","Schachen b. Herisau":"The canton of Schachen b. Herisau is AR.","Therwil":"The canton of Therwil is BL.","the name Rothrist Bernstrasse":"The canton of Rothrist Bernstrasse is AG.","the name Neerach":"The canton of Neerach is ZH.","the name Wallisellen Zustellung":"The canton of Wallisellen Zustellung is ZH.","Oberbuchsiten":"The canton of Oberbuchsiten is SO.","Puidoux":"The canton of Puidoux is VD.","the name Küttigen":"The canton of Küttigen is AG.","the name Attalens":"The canton of Attalens is FR.","the name Neuenkirch":"The canton of Neuenkirch is LU.","Mont-de-Buttes":"The canton of Mont-de-Buttes is NE.","Unterlunkhofen":"The canton of Unterlunkhofen is AG.","the name Niedergesteln":"The canton of Niedergesteln is VS.","Matzingen":"The canton of Matzingen is TG.","Freienbach":"The canton of Freienbach is SZ.","the name Ponte Tresa":"The canton of Ponte Tresa is TI.","the name Detligen":"The canton of Detligen is BE.","the name Chavannes-près-Renens":"The canton of Chavannes-près-Renens is VD.","the name Nuvilly":"The canton of Nuvilly is FR.","the name L'Abbaye":"The canton of L'Abbaye is VD.","the name Ascharina":"The canton of Ascharina is GR.","Kesswil":"The canton of Kesswil is TG.","Les Sciernes-d'Albeuve":"The canton of Les Sciernes-d'Albeuve is FR.","the name Malters":"The canton of Malters is LU.","the name Fisibach":"The canton of Fisibach is AG.","Turtmann":"The canton of Turtmann is VS.","Wilen (Gottshaus)":"The canton of Wilen (Gottshaus) is TG.","the name Besenbüren":"The canton of Besenbüren is AG.","the name Full-Reuenthal":"The canton of Full-Reuenthal is AG."}}},
{"id":"n-d55c2105","guard":[["has","canton"]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"for"}]]],"mem":{"table":{"Mauensee":"The canton of Mauensee is LU.","Alt St. Johann":"The canton of Alt St. Johann is SG.","Oftringen 2":"The canton of Oftringen 2 is AG.","Davos Frauenkirch":"The canton of Davos Frauenkirch is GR.","Charrat":"The canton of Charrat is VS.","Sedrun":"The canton of Sedrun is GR.","Corseaux":"The canton of Corseaux is VD.","Kestenholz":"The canton of Kestenholz is SO.","Adliswil Poststrasse":"The canton of Adliswil Poststrasse is ZH.","Kaltenbach":"The canton of Kaltenbach is TG.","Langnau b. Reiden":"The canton of Langnau b. Reiden is LU.","Enges":"The canton of Enges is NE.","Laconnex":"The canton of Laconnex is GE.","Signy-Centre":"The canton of Signy-Centre is VD.","Novazzano":"The canton of Novazzano is TI.","Rain":"The canton of Rain is LU.","Uesslingen":"The canton of Uesslingen is TG.","Pieterlen":"The canton of Pieterlen is BE.","Grüningen":"The canton of Grüningen is ZH.","Le Brassus":"The canton of Le Brassus is VD.","Ambrì":"The canton of Ambrì is TI.","Bellach":"The canton of Bellach is SO.","Schafisheim":"The canton of Schafisheim is AG.","Churwalden":"The canton of Churwalden is GR.","Rietheim":"The canton of Rietheim is AG.","Schwarzsee":"The canton of Schwarzsee is FR.","Gerra (Gambarogno)":"The canton of Gerra (Gambarogno) is TI.","Bellinzona VZ":"The canton of Bellinzona VZ is TI.","Orsières":"The canton of Orsières is VS.","Barmelweid":"The canton of Barmelweid is AG.","Giubiasco":"The canton of Giubiasco is TI."}}},
{"id":"n-375fa2e7","guard":[["has","canton"]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"is"}]]],"mem":{"table":{"the canton of Niederlenz":"The canton of Niederlenz is AG.","the canton of Oberbüren":"The canton of Oberbüren is SG.","the canton of Damphreux":"The canton of Damphreux is JU.","the canton of Caux":"The canton of Caux is VD.","the canton of Feusisberg":"The canton of Feusisberg is SZ.","the canton of Crissier 1":"The canton of Crissier 1 is VD.","the canton of Schwadernau":"The canton of Schwadernau is BE.","the canton of Martigny-Croix":"The canton of Martigny-Croix is VS.","the canton of Oberrüti":"The canton of Oberrüti is AG.","the canton of Volketswil":"The canton of Volketswil is ZH.","the canton of Vella":"The canton of Vella is GR.","the canton of Cordast":"The canton of Cordast is FR.","the canton of Linden":"The canton of Linden is BE.","the canton of Tesserete":"The canton of Tesserete is TI.","the canton of Sorens":"The canton of Sorens is FR.","the canton of Schachen b. Herisau":"The canton of Schachen b. Herisau is AR.","the canton of Therwil":"The canton of Therwil is BL.","the canton of Oberbuchsiten":"The canton of Oberbuchsiten is SO.","the canton of Puidoux":"The canton of Puidoux is VD.","the canton of Mont-de-Buttes":"The canton of Mont-de-Buttes is NE.","the canton of Unterlunkhofen":"The canton of Unterlunkhofen is AG.","the canton of Matzingen":"The canton of Matzingen is TG.","the canton of Freienbach":"The canton of Freienbach is SZ.","the canton of Kesswil":"The canton of Kesswil is TG.","the canton of Les Sciernes-d'Albeuve":"The canton of Les Sciernes-d'Albeuve is FR.","the canton of Turtmann":"The canton of Turtmann is VS.","the canton of Wilen (Gottshaus)":"The canton of Wilen (Gottshaus) is TG."}}},
{"id":"n-861984db","guard":[["hasAny",["linden","pieterlen","riedtwil","rüedisbach","schwadernau"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-f2fdef9d","guard":[["hasAny",["linden","pieterlen","riedtwil","rüedisbach","schwadernau"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-a65c04a5","guard":[["hasAny",["invert case","linden","pieterlen","riedtwil","rüedisbach","schwadernau","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-ab64f466","guard":[["hasAny",["linden","lower case","lowercase","pieterlen","riedtwil","rüedisbach","schwadernau","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-c1f35b1d","guard":[["hasAny",["capitalise","capitalize","capitalize each word","linden","pieterlen","riedtwil","rüedisbach","schwadernau","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-e83d6d0a","guard":[["hasAny",["item number","linden","nth","pieterlen","position","riedtwil","rüedisbach","schwadernau"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-7be2a534","guard":[["hasAny",["camel case","camelcase","item number","linden","lower camel case","nth","pieterlen","position","riedtwil","rüedisbach","schwadernau"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-90eadeb5","guard":[["hasAny",["linden","pieterlen","riedtwil","rüedisbach","schwadernau"]],["has","canton"]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is BE."]},["sense.lastWord"]],"mem":null},
{"id":"n-1e22eec0","guard":[["hasAny",["caesar cipher","linden","pieterlen","riedtwil","rotate the letters","rüedisbach","schwadernau","shift by","shift each letter"]],["has","canton"]],"pyramid":["render.str",["transform.caesar",{"lit":"BE"},["sense.howMany"]]],"mem":null},
{"id":"n-d21bc35f","guard":[["hasAny",["caesar cipher","gottshaus","kaltenbach","kesswil","matzingen","rotate the letters","shift by","shift each letter","uesslingen"]],["not",["has","me"]]],"pyramid":["render.str",["transform.caesar",{"lit":"TG"},["sense.howMany"]]],"mem":null},
{"id":"n-2aea9b37","guard":[["hasAny",["kaltenbach","kesswil","matzingen","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-4875c3d8","guard":[["hasAny",["pieterlen","riedtwil","rüedisbach","schwadernau"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-4c0bf8e3","guard":[["hasAny",["kaltenbach","kesswil","matzingen","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-540a3984","guard":[["hasAny",["cordast","nuvilly","schwarzsee","sorens"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-7596ecc7","guard":[["hasAny",["ambrì","giubiasco","novazzano","tesserete"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-820cbfd9","guard":[["hasAny",["kaltenbach","kesswil","matzingen","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-99d1dae9","guard":[["hasAny",["kaltenbach","kesswil","matzingen","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-a89ec724","guard":[["hasAny",["ambrì","giubiasco","novazzano","tesserete"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-abeba8de","guard":[["hasAny",["ambrì","giubiasco","novazzano","tesserete"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-aca1daf0","guard":[["hasAny",["cordast","nuvilly","schwarzsee","sorens"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-ba05b6ca","guard":[["hasAny",["cordast","nuvilly","schwarzsee","sorens"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-c44c367c","guard":[["hasAny",["pieterlen","riedtwil","rüedisbach","schwadernau"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-d3d8fc67","guard":[["hasAny",["cordast","nuvilly","schwarzsee","sorens"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-f6441d04","guard":[["hasAny",["ambrì","giubiasco","novazzano","tesserete"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-06569a94","guard":[["hasAny",["cordast","lower case","lowercase","nuvilly","schwarzsee","small letters","sorens"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-07d8d79b","guard":[["hasAny",["all caps","capital letters","kaltenbach","kesswil","matzingen","uesslingen","upper case","uppercase"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-0ab140f7","guard":[["hasAny",["item number","kaltenbach","kesswil","matzingen","nth","position","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-16a69bfa","guard":[["hasAny",["item number","nth","pieterlen","position","riedtwil","rüedisbach","schwadernau"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-20ee6a83","guard":[["hasAny",["ambrì","giubiasco","invert case","novazzano","swap case","tesserete","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-336bf4f4","guard":[["hasAny",["barmelweid","delete","item number","nth","oftringen","rietheim","schafisheim","strip out"]]],"pyramid":["render.str",["transform.remove",{"lit":"AG"},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-3c149eec","guard":[["hasAny",["cordast","invert case","nuvilly","schwarzsee","sorens","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-3f5602d9","guard":[["hasAny",["ambrì","giubiasco","lower case","lowercase","novazzano","small letters","tesserete"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-46f2d37d","guard":[["hasAny",["capitalise","capitalize","capitalize each word","cordast","nuvilly","schwarzsee","sorens","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-4966f54f","guard":[["hasAny",["lower case","lowercase","pieterlen","riedtwil","rüedisbach","schwadernau","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-4f02ba6a","guard":[["hasAny",["ambrì","giubiasco","item number","novazzano","nth","position","tesserete"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-61a37627","guard":[["hasAny",["ambrì","capitalise","capitalize","capitalize each word","giubiasco","novazzano","tesserete","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-68b18da0","guard":[["hasAny",["capitalise","capitalize","capitalize each word","pieterlen","riedtwil","rüedisbach","schwadernau","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-7924b529","guard":[["hasAny",["ambrì","delete","gambarogno","giubiasco","item number","novazzano","nth","strip out"]]],"pyramid":["render.str",["transform.remove",{"lit":"TI"},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-7a0714a6","guard":[["hasAny",["cordast","item number","nth","nuvilly","position","schwarzsee","sorens"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-8128106f","guard":[["hasAny",["all caps","capital letters","pieterlen","riedtwil","rüedisbach","schwadernau","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-9f697f91","guard":[["hasAny",["all caps","ambrì","capital letters","giubiasco","novazzano","tesserete","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-a59c8908","guard":[["hasAny",["cordast","item number","nth","nuvilly","position","schwarzsee","sorens"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-a5e71ff5","guard":[["hasAny",["all caps","capital letters","cordast","nuvilly","schwarzsee","sorens","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-cd8dae59","guard":[["hasAny",["item number","kaltenbach","kesswil","matzingen","nth","position","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-d3d0f558","guard":[["hasAny",["kaltenbach","kesswil","lower case","lowercase","matzingen","small letters","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-db706bad","guard":[["hasAny",["capitalise","capitalize","capitalize each word","kaltenbach","kesswil","matzingen","title case","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-dbe4813f","guard":[["hasAny",["ambrì","giubiasco","item number","novazzano","nth","position","tesserete"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-e3c9bb3c","guard":[["hasAny",["invert case","pieterlen","riedtwil","rüedisbach","schwadernau","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-ed3f8dd0","guard":[["hasAny",["brassus","chavannesprèsrenens","corseaux","delete","item number","nth","signycentre","strip out"]]],"pyramid":["render.str",["transform.remove",{"lit":"VD"},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-f05c74eb","guard":[["hasAny",["invert case","kaltenbach","kesswil","matzingen","swap case","toggle case","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-1da29fb6","guard":[["hasAny",["ambrì","camel case","camelcase","giubiasco","item number","lower camel case","novazzano","nth","position","tesserete"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-272817b1","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","pieterlen","position","riedtwil","rüedisbach","schwadernau"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2a10d74b","guard":[["hasAny",["camel case","camelcase","cordast","item number","lower camel case","nth","nuvilly","position","schwarzsee","sorens"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-32de8770","guard":[["hasAny",["invert case","item number","nth","pieterlen","position","riedtwil","rüedisbach","schwadernau","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-351fb261","guard":[["hasAny",["cordast","each word","nuvilly","schwarzsee","sorens","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-39cc79e4","guard":[["hasAny",["camel case","camelcase","item number","kaltenbach","kesswil","lower camel case","matzingen","nth","position","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-425f0d11","guard":[["hasAny",["each word","pieterlen","riedtwil","rüedisbach","schwadernau","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-48af15d6","guard":[["hasAny",["ambrì","each word","giubiasco","novazzano","split into words","tesserete","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-4a4a518b","guard":[["hasAny",["each word","longest one","longest word","pieterlen","riedtwil","rüedisbach","schwadernau","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-5f5d3aae","guard":[["hasAny",["ambrì","giubiasco","invert case","item number","novazzano","nth","position","swap case","tesserete","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6099e9ea","guard":[["hasAny",["ambrì","camel case","camelcase","giubiasco","item number","lower camel case","novazzano","nth","position","tesserete"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7034b7fb","guard":[["hasAny",["cordast","each word","nuvilly","schwarzsee","sorens","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-72e974bd","guard":[["hasAny",["each word","kaltenbach","kesswil","matzingen","split into words","uesslingen","words"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-7d1a2d62","guard":[["hasAny",["ambrì","each word","giubiasco","novazzano","split into words","tesserete","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-90245192","guard":[["hasAny",["each word","kaltenbach","kesswil","longest one","longest word","matzingen","split into words","uesslingen","words"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-909232a4","guard":[["hasAny",["cordast","invert case","item number","nth","nuvilly","position","schwarzsee","sorens","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-a0301f35","guard":[["hasAny",["each word","pieterlen","riedtwil","rüedisbach","schwadernau","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-c8e20456","guard":[["hasAny",["each word","kaltenbach","kesswil","matzingen","split into words","uesslingen","words"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-d43c344b","guard":[["hasAny",["camel case","camelcase","item number","kaltenbach","kesswil","lower camel case","matzingen","nth","position","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-e03e8eae","guard":[["hasAny",["camel case","camelcase","cordast","item number","lower camel case","nth","nuvilly","position","schwarzsee","sorens"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-fc9532cc","guard":[["hasAny",["invert case","item number","kaltenbach","kesswil","matzingen","nth","position","swap case","toggle case","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-108c87ae","guard":[["hasAny",["delete","item number","kaltenbach","kesswil","matzingen","nth","position","remove","strip out","uesslingen","without"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-117d7d26","guard":[["hasAny",["ambrì","delete","element","giubiasco","item number","novazzano","nth","position","remove","strip out","tesserete","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]]],"mem":null},
{"id":"n-70185fa8","guard":[["hasAny",["delete","item number","nth","pieterlen","position","remove","riedtwil","rüedisbach","schwadernau","strip out","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-83b853e0","guard":[["hasAny",["cordast","delete","element","item number","nth","nuvilly","position","remove","schwarzsee","sorens","strip out","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]]],"mem":null},
{"id":"n-8eda02be","guard":[["hasAny",["ambrì","delete","giubiasco","item number","novazzano","nth","position","remove","strip out","tesserete","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-933fc8e4","guard":[["hasAny",["cordast","delete","item number","nth","nuvilly","position","remove","schwarzsee","sorens","strip out","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-43939d11","guard":[["hasAny",["cordast","nuvilly","schwarzsee","sorens"]]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is FR."]},["sense.lastWord"]],"mem":null},
{"id":"n-80c0e3f0","guard":[["hasAny",["ambrì","giubiasco","novazzano","tesserete"]]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is TI."]},["sense.lastWord"]],"mem":null},
{"id":"n-c5d23fc8","guard":[["hasAny",["kaltenbach","kesswil","matzingen","uesslingen"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is TG."]},["sense.lastWord"]],"mem":null},
{"id":"n-2abccb61","guard":[["hasAny",["laconnex","meinier","satigny"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-403d3fee","guard":[["hasAny",["laconnex","meinier","satigny"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-4ac0128c","guard":[["hasAny",["caux","labbaye","puidoux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-56082cbb","guard":[["hasAny",["caux","labbaye","puidoux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-68ca5fb2","guard":[["hasAny",["caux","labbaye","puidoux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-854529a7","guard":[["hasAny",["bellach","kestenholz","oberbuchsiten"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-a484dfe6","guard":[["hasAny",["bellach","kestenholz","oberbuchsiten"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-a580a5e6","guard":[["hasAny",["laconnex","meinier","satigny"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-b3e5c8d6","guard":[["hasAny",["caux","labbaye","puidoux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-b82e5f65","guard":[["hasAny",["laconnex","meinier","satigny"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-bc670230","guard":[["hasAny",["bellach","kestenholz","oberbuchsiten"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-d5cfb562","guard":[["hasAny",["bellach","kestenholz","oberbuchsiten"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-0147a53f","guard":[["hasAny",["bellach","item number","kestenholz","nth","oberbuchsiten","position"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-1f79680e","guard":[["hasAny",["capitalise","capitalize","capitalize each word","laconnex","meinier","satigny","title case"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-21ffa468","guard":[["hasAny",["bellach","item number","kestenholz","nth","oberbuchsiten","position"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-29179e07","guard":[["hasAny",["all caps","capital letters","laconnex","meinier","satigny","upper case","uppercase"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-35dc02d3","guard":[["hasAny",["bellach","kestenholz","lower case","lowercase","oberbuchsiten","small letters"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-536d964e","guard":[["hasAny",["laconnex","lower case","lowercase","meinier","satigny","small letters"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-59e01713","guard":[["hasAny",["capitalise","capitalize","capitalize each word","caux","labbaye","puidoux","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-5acdd60d","guard":[["hasAny",["item number","laconnex","meinier","nth","position","satigny"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-81f2abec","guard":[["hasAny",["bellach","capitalise","capitalize","capitalize each word","kestenholz","oberbuchsiten","title case"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-96899dc0","guard":[["hasAny",["caux","item number","labbaye","nth","position","puidoux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-974e58ad","guard":[["hasAny",["caux","invert case","labbaye","puidoux","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-9c94f1dc","guard":[["hasAny",["invert case","laconnex","meinier","satigny","swap case","toggle case"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-a9f45c48","guard":[["hasAny",["all caps","capital letters","caux","labbaye","puidoux","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-c77a6b47","guard":[["hasAny",["caux","item number","labbaye","nth","position","puidoux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-d7903921","guard":[["hasAny",["bellach","invert case","kestenholz","oberbuchsiten","swap case","toggle case"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-de333f7b","guard":[["hasAny",["caux","labbaye","lower case","lowercase","puidoux","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-e2a49160","guard":[["hasAny",["item number","laconnex","meinier","nth","position","satigny"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-e7b887f4","guard":[["hasAny",["all caps","bellach","capital letters","kestenholz","oberbuchsiten","upper case","uppercase"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-0846fe8f","guard":[["hasAny",["camel case","camelcase","item number","laconnex","lower camel case","meinier","nth","position","satigny"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0891802f","guard":[["hasAny",["bellach","camel case","camelcase","item number","kestenholz","lower camel case","nth","oberbuchsiten","position"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-19e378ee","guard":[["hasAny",["camel case","camelcase","caux","item number","labbaye","lower camel case","nth","position","puidoux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-1c989915","guard":[["hasAny",["caux","each word","labbaye","puidoux","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-2b846d56","guard":[["hasAny",["caux","each word","labbaye","puidoux","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-4d6a6921","guard":[["hasAny",["camel case","camelcase","item number","laconnex","lower camel case","meinier","nth","position","satigny"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-50c4b1f1","guard":[["hasAny",["bellach","invert case","item number","kestenholz","nth","oberbuchsiten","position","swap case","toggle case"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-5d4c32c9","guard":[["hasAny",["bellach","camel case","camelcase","item number","kestenholz","lower camel case","nth","oberbuchsiten","position"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-66d05ced","guard":[["hasAny",["cordast","each word","longest one","longest word","nuvilly","schwarzsee","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-75694dd9","guard":[["hasAny",["each word","giubiasco","longest one","longest word","novazzano","split into words","tesserete","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-8744ea17","guard":[["hasAny",["each word","laconnex","meinier","satigny","split into words","words"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-947efc48","guard":[["hasAny",["bellach","each word","kestenholz","longest one","longest word","oberbuchsiten","split into words","words"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-962ae4b1","guard":[["hasAny",["each word","laconnex","meinier","satigny","split into words","words"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-a06190c6","guard":[["hasAny",["caux","invert case","item number","labbaye","nth","position","puidoux","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-bf9da117","guard":[["hasAny",["bellach","each word","kestenholz","oberbuchsiten","split into words","words"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-c9998e9c","guard":[["hasAny",["invert case","item number","laconnex","meinier","nth","position","satigny","swap case","toggle case"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d683471d","guard":[["hasAny",["each word","laconnex","longest one","longest word","meinier","satigny","split into words","words"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-dfdb45f5","guard":[["hasAny",["bellach","each word","kestenholz","oberbuchsiten","split into words","words"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-f230008f","guard":[["hasAny",["camel case","camelcase","caux","item number","labbaye","lower camel case","nth","position","puidoux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-3494c6a1","guard":[["hasAny",["caux","delete","item number","labbaye","nth","position","puidoux","remove","strip out","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-4b1c2b97","guard":[["hasAny",["bellach","delete","item number","kestenholz","nth","oberbuchsiten","position","remove","strip out","without"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-8aac9459","guard":[["hasAny",["delete","item number","laconnex","meinier","nth","position","remove","satigny","strip out","without"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-ff25f087","guard":[["hasAny",["caux","delete","element","item number","labbaye","nth","position","puidoux","remove","strip out","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]]],"mem":null},
{"id":"n-6110ae72","guard":[["hasAny",["laconnex","meinier","satigny"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is GE."]},["sense.lastWord"]],"mem":null},
{"id":"n-989f99a4","guard":[["hasAny",["bellach","kestenholz","oberbuchsiten"]],["not",["has","me"]]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is SO."]},["sense.lastWord"]],"mem":null},
{"id":"n-f83bc067","guard":[["hasAny",["caux","labbaye","puidoux"]]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is VD."]},["sense.lastWord"]],"mem":null},
{"id":"n-6f6faf07","guard":[["hasAny",["caesar cipher","langnau","malters","rain","rotate the letters","shift by","shift each letter"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.str",["transform.caesar",{"lit":"LU"},["sense.howMany"]]],"mem":null},
{"id":"n-103ae005","guard":[["hasAny",["malters","rain"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-2d847099","guard":[["hasAny",["malters","rain"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-2da23004","guard":[["hasAny",["feusisberg","freienbach"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-3f384ad4","guard":[["hasAny",["boncourt","damphreux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-60faf849","guard":[["hasAny",["feusisberg","freienbach"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-7372cce7","guard":[["hasAny",["boncourt","damphreux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-7663addb","guard":[["hasAny",["feusisberg","freienbach"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-84873cc0","guard":[["hasAny",["malters","rain"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-a36fb598","guard":[["hasAny",["orsières","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-bc3051dd","guard":[["hasAny",["orsières","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-ca2c20ed","guard":[["hasAny",["feusisberg","freienbach"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-db966988","guard":[["hasAny",["boncourt","damphreux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-de50c6a8","guard":[["hasAny",["orsières","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-f3dbed51","guard":[["hasAny",["malters","rain"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-fa7386e4","guard":[["hasAny",["orsières","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-ff7ae4d6","guard":[["hasAny",["boncourt","damphreux"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-13928e9c","guard":[["hasAny",["all caps","capital letters","malters","rain","upper case","uppercase"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-1e443d2c","guard":[["hasAny",["feusisberg","freienbach","invert case","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-2a2630e8","guard":[["hasAny",["invert case","orsières","swap case","toggle case","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-2e4d8bba","guard":[["hasAny",["boncourt","damphreux","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-34e6dcdc","guard":[["hasAny",["boncourt","damphreux","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-42fbc7ad","guard":[["hasAny",["boncourt","capitalise","capitalize","capitalize each word","damphreux","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-504d6355","guard":[["hasAny",["item number","nth","orsières","position","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-5166f183","guard":[["hasAny",["item number","nth","orsières","position","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-58aa9ba2","guard":[["hasAny",["feusisberg","freienbach","item number","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-5fc4714d","guard":[["hasAny",["boncourt","damphreux","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-6b989001","guard":[["hasAny",["boncourt","damphreux","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-ab23f377","guard":[["hasAny",["capitalise","capitalize","capitalize each word","feusisberg","freienbach","title case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-ae8c406e","guard":[["hasAny",["item number","malters","nth","position","rain"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-b593662d","guard":[["hasAny",["all caps","capital letters","feusisberg","freienbach","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-b7456663","guard":[["hasAny",["capitalise","capitalize","capitalize each word","malters","rain","title case"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-b74ac6c5","guard":[["hasAny",["all caps","boncourt","capital letters","damphreux","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-bac1305a","guard":[["hasAny",["item number","malters","nth","position","rain"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-cad89a53","guard":[["hasAny",["invert case","malters","rain","swap case","toggle case"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-cc146e94","guard":[["hasAny",["feusisberg","freienbach","lower case","lowercase","small letters"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-d7e1e0e8","guard":[["hasAny",["delete","item number","kaltenbach","nth","strip out","uesslingen"]]],"pyramid":["render.str",["transform.remove",{"lit":"TG"},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-dd5e5600","guard":[["hasAny",["lower case","lowercase","malters","rain","small letters"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-e227f617","guard":[["hasAny",["feusisberg","freienbach","item number","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-ed706709","guard":[["hasAny",["charrat","delete","item number","nth","orsières","strip out"]]],"pyramid":["render.str",["transform.remove",{"lit":"VS"},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-ed9b21a6","guard":[["hasAny",["lower case","lowercase","orsières","small letters","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-fb100477","guard":[["hasAny",["adliswil","delete","grüningen","item number","nth","strip out"]]],"pyramid":["render.str",["transform.remove",{"lit":"ZH"},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-fb2335a2","guard":[["hasAny",["capitalise","capitalize","capitalize each word","orsières","title case","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-fefff30e","guard":[["hasAny",["all caps","capital letters","orsières","turtmann","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-0d8aa300","guard":[["hasAny",["each word","orsières","split into words","turtmann","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-1e3f14de","guard":[["hasAny",["boncourt","camel case","camelcase","damphreux","item number","lower camel case","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-38c56d0c","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","orsières","position","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-44136da7","guard":[["hasAny",["feusisberg","freienbach","invert case","item number","nth","position","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4a05f600","guard":[["hasAny",["each word","malters","rain","split into words","words"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-4d440caf","guard":[["hasAny",["each word","orsières","split into words","turtmann","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-5ce5d708","guard":[["hasAny",["boncourt","damphreux","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-5e262863","guard":[["hasAny",["camel case","camelcase","feusisberg","freienbach","item number","lower camel case","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-5f97f368","guard":[["hasAny",["each word","feusisberg","freienbach","longest one","longest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-65ba9207","guard":[["hasAny",["camel case","camelcase","feusisberg","freienbach","item number","lower camel case","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-6782941b","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","orsières","position","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-67fb249e","guard":[["hasAny",["boncourt","damphreux","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-aa22eb9c","guard":[["hasAny",["each word","labbaye","longest one","longest word","puidoux","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-aeb27694","guard":[["hasAny",["each word","longest one","longest word","orsières","split into words","turtmann","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-bc0ad837","guard":[["hasAny",["invert case","item number","nth","orsières","position","swap case","toggle case","turtmann"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-bc69862c","guard":[["hasAny",["boncourt","camel case","camelcase","damphreux","item number","lower camel case","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-bc7f2aa4","guard":[["hasAny",["each word","malters","rain","split into words","words"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-be757a72","guard":[["hasAny",["boncourt","damphreux","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-c167d526","guard":[["hasAny",["invert case","item number","malters","nth","position","rain","swap case","toggle case"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-d73989d3","guard":[["hasAny",["each word","feusisberg","freienbach","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-e75bc119","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","malters","nth","position","rain"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-eaa94024","guard":[["hasAny",["each word","feusisberg","freienbach","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-ee18c7ba","guard":[["hasAny",["boncourt","damphreux","each word","longest one","longest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-f4db431c","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","malters","nth","position","rain"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0efbd4aa","guard":[["hasAny",["bellinzona","gambarogno","item number","nth","position"]],["has","give"],["words>=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-27e86a8c","guard":[["hasAny",["brassus","crissier","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-4fa37538","guard":[["hasAny",["bellinzona","gambarogno","item number","nth","position"]],["has","give"],["words>=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.words"],{"lit":5}],["sense.lastWord"]],"mem":null},
{"id":"n-892c078e","guard":[["hasAny",["bellinzona","gambarogno","item number","nth","position"]],["has","give"],["words>=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.words"],{"lit":5}],["sense.lastWord"]],"mem":null},
{"id":"n-d44f4a68","guard":[["hasAny",["bellinzona","gambarogno","item number","nth","position"]],["has","give"],["words>=",6]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-f18e1d7d","guard":[["hasAny",["backwards","bahnstrasse","longest one","longest word","reverse","reverse order","reversed","wallisellen"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.reverseStrs",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-29875cef","guard":[["hasAny",["delete","feusisberg","freienbach","item number","nth","position","remove","strip out","without"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-4e13bdb2","guard":[["hasAny",["delete","element","item number","malters","nth","position","rain","remove","strip out","without"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]]],"mem":null},
{"id":"n-a11dedcb","guard":[["hasAny",["delete","item number","nth","orsières","position","remove","strip out","turtmann","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-bb3dacd3","guard":[["hasAny",["boncourt","damphreux","delete","item number","nth","position","remove","strip out","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-c67f3dfc","guard":[["hasAny",["delete","item number","malters","nth","position","rain","remove","strip out","without"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-38d93c3d","guard":[["hasAny",["malters","rain"]],["has","canton"],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is LU."]},["sense.lastWord"]],"mem":null},
{"id":"n-6c735235","guard":[["hasAny",["feusisberg","freienbach"]],["has","what"]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is SZ."]},["sense.lastWord"]],"mem":null},
{"id":"n-8287c698","guard":[["hasAny",["orsières","turtmann"]]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is VS."]},["sense.lastWord"]],"mem":null},
{"id":"n-cd1e3bc8","guard":[["hasAny",["boncourt","damphreux"]]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is JU."]},["sense.lastWord"]],"mem":null},
{"id":"n-529a72a9","guard":[["hasAny",["caesar cipher","orsières","rotate the letters","shift by","shift each letter","turtmann"]]],"pyramid":["render.str",["transform.caesar",{"lit":"VS"},["sense.howMany"]]],"mem":null},
{"id":"n-0abb7ace","guard":[["has","oberbuchsiten"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Oberbuchsiten is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-177cb6a7","guard":[["has","sedrun"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Sedrun is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-17eb34b6","guard":[["has","rain"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Rain is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-19313183","guard":[["has","sumiswald"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Sumiswald is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-1a6ccded","guard":[["has","ascharina"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Ascharina is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-1b00a203","guard":[["has","ambrì"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Ambrì is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-1d69391c","guard":[["has","neerach"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Neerach is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-2510d9c5","guard":[["has","niederlenz"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Niederlenz is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-25eef116","guard":[["has","signycentre"]],"pyramid":["render.template",{"lit":["The canton of Signy-",{"slot":0}," is VD."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]]],"mem":null},
{"id":"n-28a17ab9","guard":[["has","prugiasco"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Prugiasco is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-2b1385a3","guard":[["has","oberbüren"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Oberbüren is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-2b90c6e8","guard":[["has","detligen"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Detligen is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-2ba085cd","guard":[["has","otelfingen"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Otelfingen is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-2e5c037d","guard":[["has","kesswil"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Kesswil is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-2fb2f88a","guard":[["has","neuenkirch"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Neuenkirch is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-358da791","guard":[["has","küttigen"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Küttigen is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-36798598","guard":[["has","schafisheim"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Schafisheim is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-39fc438a","guard":[["has","boncourt"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Boncourt is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-3c021204","guard":[["has","therwil"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Therwil is BL."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-43853145","guard":[["has","meinier"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Meinier is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-4c401a09","guard":[["has","feusisberg"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Feusisberg is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-4d84cb9e","guard":[["has","nuvilly"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Nuvilly is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-4e80e0d4","guard":[["has","schwadernau"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Schwadernau is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-4f954117","guard":[["has","giubiasco"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Giubiasco is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-51218e54","guard":[["has","niedergesteln"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Niedergesteln is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-51f8b570","guard":[["has","satigny"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Satigny is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-606e257e","guard":[["has","unterlunkhofen"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Unterlunkhofen is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-6a9ff3fc","guard":[["has","barmelweid"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Barmelweid is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-71a7f851","guard":[["has","churwalden"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Churwalden is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-73a5391b","guard":[["has","signycentre"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-Centre is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-77299b03","guard":[["has","fullreuenthal"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-Reuenthal is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-82a469b8","guard":[["hasAny",["no vowels","remove vowels","schwarzsee","shortest","shortest one","shortest word","without vowels"]]],"pyramid":["render.str",["transform.noVowels",["aggregate.shortest",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]]]],"mem":null},
{"id":"n-889371bc","guard":[["has","freienbach"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Freienbach is SZ."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-8f6f4bab","guard":[["has","malters"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Malters is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-906baa48","guard":[["has","pieterlen"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Pieterlen is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-946dcd0d","guard":[["has","uesslingen"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Uesslingen is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-97ce69b7","guard":[["has","novazzano"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Novazzano is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-9f4396da","guard":[["has","volketswil"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Volketswil is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-9fc33914","guard":[["has","orsières"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Orsières is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-a5fbb6b7","guard":[["has","matzingen"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Matzingen is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-a8019c23","guard":[["has","linden"],["has","canton"]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-ae47e9c7","guard":[["has","kaltenbach"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Kaltenbach is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-af3151c7","guard":[["has","sorens"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Sorens is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-b118b25e","guard":[["has","rüedisbach"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Rüedisbach is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-b652f71c","guard":[["has","tesserete"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Tesserete is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-b7a1d609","guard":[["has","turtmann"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Turtmann is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-bf37193a","guard":[["has","kestenholz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Kestenholz is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-c6275b2e","guard":[["has","damphreux"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Damphreux is JU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-d87d49fa","guard":[["has","enges"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Enges is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-da389704","guard":[["has","caux"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Caux is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-daebe49b","guard":[["has","riedtwil"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Riedtwil is BE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-dc2d2339","guard":[["has","laconnex"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Laconnex is GE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-dfbaccd5","guard":[["has","bellach"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Bellach is SO."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-e0a40e2b","guard":[["has","rietheim"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Rietheim is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-e4309e02","guard":[["has","besenbüren"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Besenbüren is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-e744ea59","guard":[["has","mauensee"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Mauensee is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-e8cbd4c6","guard":[["has","puidoux"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Puidoux is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-eab047e3","guard":[["has","linden"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Linden is BE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]]],"mem":null},
{"id":"n-eb6840a0","guard":[["has","grüningen"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Grüningen is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-f1b63bb5","guard":[["has","attalens"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Attalens is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-f7e66aed","guard":[["has","cordast"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Cordast is FR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-f88a0400","guard":[["has","charrat"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Charrat is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-f8d3a5bc","guard":[["has","labbaye"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of L'Abbaye is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-fa4e57cf","guard":[["has","vella"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Vella is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-fa916aaf","guard":[["has","corseaux"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Corseaux is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-fec81dda","guard":[["has","fisibach"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Fisibach is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-02972a46","guard":[["has","fullreuenthal"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-083548be","guard":[["has","martignycroix"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Martigny-",{"slot":1}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-087c1f9f","guard":[["hasAny",["caesar cipher","herisau","rotate the letters","shift by","shift each letter","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.str",["transform.caesar",["aggregate.shortest",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],{"lit":12}]],"mem":null},
{"id":"n-0d22846b","guard":[["has","otelfingen"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-155e77b0","guard":[["has","vella"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-16400594","guard":[["has","enges"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-1f01383f","guard":[["has","vella"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-1fe728f7","guard":[["has","otelfingen"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-292617ce","guard":[["has","therwil"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-30686e80","guard":[["has","bahnstrasse"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Schwerzenbach ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-31346bda","guard":[["has","gambarogno"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Gerra (",{"slot":1},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-3b9e5dcb","guard":[["has","bernstrasse"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Rothrist ",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-45ef7dde","guard":[["hasAny",["item number","no vowels","nth","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.str",["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]]],"mem":null},
{"id":"n-46b0bc0d","guard":[["has","planchettes"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Les ",{"slot":1}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-4a1e5e0d","guard":[["has","wallisellen"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Wallisellen ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-69641e76","guard":[["has","fullreuenthal"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-76a6c1a4","guard":[["has","enges"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-82c2bbda","guard":[["hasAny",["item number","no vowels","nth","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.str",["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-8881069e","guard":[["has","enges"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-8d06d83d","guard":[["has","oberbüren"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-90603aa7","guard":[["has","oberbüren"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-96dbec73","guard":[["has","flims"],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Flims ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-978e32e5","guard":[["has","oberbüren"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-9af729e2","guard":[["has","fullreuenthal"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-9cc2c806","guard":[["has","oberbüren"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-9d4273cb","guard":[["has","ponte"],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Ponte ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-9d5ac29d","guard":[["has","brassus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Le ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-a0682030","guard":[["has","signycentre"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-a10eeec1","guard":[["has","vella"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-a64ade30","guard":[["has","fullreuenthal"],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-b2dc2ca7","guard":[["has","otelfingen"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-bcb7a1f4","guard":[["has","davos"],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Davos ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-bdbbaddc","guard":[["has","therwil"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-c04992b0","guard":[["has","bellinzona"],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Bellinzona ",{"slot":1}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-c1e8422b","guard":[["has","vella"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-c6899eaa","guard":[["has","montdebuttes"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Mont-de-",{"slot":1}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-c99e0a20","guard":[["has","enges"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-cc5487e1","guard":[["has","oftringen"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Oftringen ",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-d439689e","guard":[["has","therwil"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-d727eded","guard":[["has","adliswil"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Adliswil ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-d92cc0e9","guard":[["has","otelfingen"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-dd3d8fec","guard":[["has","therwil"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"]],"mem":null},
{"id":"n-e062b68e","guard":[["has","gottshaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Wilen (",{"slot":1},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-fc745f46","guard":[["has","crissier"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Crissier ",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"]],"mem":null},
{"id":"n-01afea3b","guard":[["hasAny",["delete","item number","nth","pieterlen","strip out"]]],"pyramid":["render.str",["transform.remove",{"lit":"BE"},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-055e695b","guard":[["hasAny",["caesar cipher","herisau","item number","nth","rotate the letters","shift by","shift each letter"]],["has","what"]],"pyramid":["render.str",["transform.caesar",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],{"lit":12}]],"mem":null},
{"id":"n-07ef9cfd","guard":[["hasAny",["davos","shortest","shortest one","shortest word"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," Frauenkirch is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]]],"mem":null},
{"id":"n-0a119baa","guard":[["hasAny",["enges","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-0bde7f03","guard":[["hasAny",["caesar cipher","herisau","item number","nth","rotate the letters","shift by","shift each letter"]],["has","what"]],"pyramid":["render.str",["transform.caesar",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],{"lit":12}]],"mem":null},
{"id":"n-0c71d652","guard":[["hasAny",["delete","item number","mauensee","nth","strip out"]],["has","canton"],["not",["has","büren"]]],"pyramid":["render.str",["transform.remove",{"lit":"LU"},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-0cb64d72","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","no vowels","nth","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.str",["transform.camel",["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]]],"mem":null},
{"id":"n-0e44f5da","guard":[["hasAny",["item number","nth","position","vella"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-0fd9786e","guard":[["hasAny",["all caps","capital letters","therwil","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-15cede1e","guard":[["hasAny",["class name","item number","no vowels","nth","pascal case","pascalcase","remove vowels","schwarzsee","upper camel case","without vowels"]]],"pyramid":["render.str",["transform.noVowels",["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]]],"mem":null},
{"id":"n-15d53d4c","guard":[["hasAny",["item number","montdebuttes","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0},"-de-",{"slot":1}," is NE."]},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-18672e90","guard":[["hasAny",["capitalise","capitalize","capitalize each word","otelfingen","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-1b82d384","guard":[["hasAny",["lower case","lowercase","oberbüren","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-1bbdd062","guard":[["hasAny",["fullreuenthal","lower case","lowercase","small letters"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-1e846e92","guard":[["hasAny",["enges","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-22b1d906","guard":[["hasAny",["all caps","capital letters","otelfingen","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-2dca3fcc","guard":[["hasAny",["item number","nth","oberbüren","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-2e1ca43a","guard":[["hasAny",["gambarogno","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (Gambarogno) is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]]],"mem":null},
{"id":"n-2f9adc75","guard":[["hasAny",["class name","item number","no vowels","nth","pascal case","pascalcase","remove vowels","schwarzsee","upper camel case","without vowels"]]],"pyramid":["render.str",["transform.pascal",["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]]]],"mem":null},
{"id":"n-35150eb9","guard":[["hasAny",["capitalise","capitalize","capitalize each word","oberbüren","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-3553ba21","guard":[["hasAny",["lower case","lowercase","small letters","vella"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-4293265d","guard":[["hasAny",["enges","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-42ab4120","guard":[["hasAny",["item number","nth","otelfingen","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-4ba82b81","guard":[["hasAny",["invert case","swap case","toggle case","vella"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-4f72b0f8","guard":[["hasAny",["fullreuenthal","item number","nth","position"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-58f1754b","guard":[["hasAny",["capitalise","capitalize","capitalize each word","fullreuenthal","title case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-59b8c4ea","guard":[["hasAny",["lower case","lowercase","signycentre","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-5c86b0f2","guard":[["hasAny",["all caps","capital letters","oberbüren","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-67a3d656","guard":[["hasAny",["capitalise","capitalize","capitalize each word","signycentre","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-6933737f","guard":[["hasAny",["delete","item number","nth","schwarzsee","strip out"]]],"pyramid":["render.str",["transform.remove",{"lit":"FR"},["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-6b3607aa","guard":[["hasAny",["enges","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-6e9165ce","guard":[["hasAny",["capitalise","capitalize","capitalize each word","therwil","title case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-7063036b","guard":[["hasAny",["brassus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," Brassus is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]]],"mem":null},
{"id":"n-71175450","guard":[["hasAny",["item number","nth","otelfingen","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-75094dc4","guard":[["hasAny",["lower case","lowercase","small letters","therwil"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-77fd8ee3","guard":[["hasAny",["invert case","signycentre","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-865597d2","guard":[["hasAny",["fullreuenthal","invert case","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-911a706a","guard":[["hasAny",["item number","nth","position","vella"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-91f451a5","guard":[["hasAny",["fullreuenthal","item number","nth","position"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-981f49ff","guard":[["hasAny",["item number","nth","position","therwil"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-9840e7d0","guard":[["hasAny",["gottshaus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (Gottshaus) is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]]],"mem":null},
{"id":"n-9c0a7f27","guard":[["hasAny",["capitalise","capitalize","capitalize each word","enges","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-9ec1bf96","guard":[["hasAny",["all caps","capital letters","enges","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-9f399f5c","guard":[["hasAny",["item number","nth","oberbüren","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-a3d186a2","guard":[["hasAny",["invert case","oberbüren","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-a3e2eea9","guard":[["hasAny",["capitalise","capitalize","capitalize each word","title case","vella"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-aa9e7411","guard":[["hasAny",["alphabetize the letters","item number","letters in order","no vowels","nth","remove vowels","schwarzsee","sort the letters","without vowels"]]],"pyramid":["render.str",["transform.noVowels",["transform.sortLetters",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]]]],"mem":null},
{"id":"n-acaa9d3f","guard":[["hasAny",["item number","nth","position","therwil"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-b139862b","guard":[["hasAny",["planchettes","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," Planchettes is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]]],"mem":null},
{"id":"n-b917ffbd","guard":[["hasAny",["lower case","lowercase","otelfingen","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-d8f4f385","guard":[["hasAny",["class name","item number","no vowels","nth","pascal case","pascalcase","remove vowels","schwarzsee","upper camel case","without vowels"]]],"pyramid":["render.str",["transform.noVowels",["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]]]],"mem":null},
{"id":"n-e1603315","guard":[["hasAny",["invert case","otelfingen","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-eabae683","guard":[["hasAny",["invert case","swap case","therwil","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-ec90fd6c","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","no vowels","nth","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.str",["transform.camel",["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]]]],"mem":null},
{"id":"n-f713c701","guard":[["hasAny",["all caps","capital letters","fullreuenthal","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-fa269340","guard":[["hasAny",["all caps","capital letters","upper case","uppercase","vella"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-01d442ff","guard":[["hasAny",["camel case","camelcase","enges","item number","lower camel case","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-02942a39","guard":[["hasAny",["planchettes","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-05cb15dd","guard":[["hasAny",["each word","fullreuenthal","longest one","longest word","split into words","words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-0868f4c9","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","position","therwil"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0b17f9aa","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","position","vella"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-0b73844f","guard":[["hasAny",["each word","oberbüren","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-0bd4d018","guard":[["hasAny",["each word","fullreuenthal","split into words","words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-0cadd8d2","guard":[["hasAny",["davos","shortest","shortest one","shortest word"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-0e24324d","guard":[["hasAny",["item number","nth","ponte","position"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," Tresa is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}]],"mem":null},
{"id":"n-140a03d9","guard":[["hasAny",["gambarogno","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-142796e6","guard":[["hasAny",["invert case","item number","nth","position","swap case","toggle case","vella"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-14fb1e88","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","position","vella"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2175e1f9","guard":[["hasAny",["invert case","item number","nth","oberbüren","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-22c00e6b","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","oberbüren","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-231bedc4","guard":[["hasAny",["planchettes","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-241c8cf2","guard":[["hasAny",["gottshaus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-254e063f","guard":[["hasAny",["camel case","camelcase","enges","item number","lower camel case","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-2613d00a","guard":[["hasAny",["bahnstrasse","each word","longest one","longest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," Bahnstrasse is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-2642d1e9","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","oberbüren","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-28275d45","guard":[["hasAny",["each word","longest one","longest word","oberbüren","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-2dacc5dc","guard":[["hasAny",["each word","otelfingen","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-35597aa7","guard":[["hasAny",["caesar cipher","herisau","how many vowels","item number","nth","number of vowels","rotate the letters","shift by","shift each letter","vowel count"]],["has","what"]],"pyramid":["render.str",["transform.caesar",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["aggregate.vowels",["sense.text"]]]],"mem":null},
{"id":"n-367d3636","guard":[["hasAny",["longest one","longest word","oftringen"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["sense.words"]],["sense.lastWord"]],"mem":null},
{"id":"n-3892c79f","guard":[["hasAny",["each word","enges","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-3999607a","guard":[["hasAny",["each word","longest one","longest word","split into words","therwil","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-45d983de","guard":[["hasAny",["camel case","camelcase","fullreuenthal","item number","lower camel case","nth","position"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-4812b730","guard":[["hasAny",["bernstrasse","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," Bernstrasse is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}]],"mem":null},
{"id":"n-503f0fc2","guard":[["hasAny",["brassus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.words"]],["sense.lastWord"]],"mem":null},
{"id":"n-51386acc","guard":[["hasAny",["bellinzona","each word","longest one","longest word","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," VZ is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-56b93eb3","guard":[["hasAny",["adliswil","item number","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," Poststrasse is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}]],"mem":null},
{"id":"n-6180357b","guard":[["hasAny",["gottshaus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-66416042","guard":[["hasAny",["brassus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-671e5258","guard":[["hasAny",["caesar cipher","herisau","how many vowels","item number","nth","number of vowels","rotate the letters","shift by","shift each letter","vowel count"]],["has","what"]],"pyramid":["render.str",["transform.caesar",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["aggregate.vowels",["sense.text"]]]],"mem":null},
{"id":"n-6cebae5b","guard":[["hasAny",["each word","enges","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-799592bb","guard":[["hasAny",["davos","shortest","shortest one","shortest word"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-7ae1bd4c","guard":[["hasAny",["invert case","item number","nth","position","swap case","therwil","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-7b815210","guard":[["hasAny",["herisau","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Schachen ",{"slot":1},". ",{"slot":2}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-7ee8dd48","guard":[["hasAny",["enges","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is NE."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-81e06af3","guard":[["hasAny",["each word","longest one","longest word","otelfingen","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-85a7bf42","guard":[["hasAny",["planchettes","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-8858e9c6","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","otelfingen","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-893592e1","guard":[["hasAny",["gambarogno","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-8a4189a4","guard":[["hasAny",["camel case","camelcase","fullreuenthal","item number","lower camel case","nth","position"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8a8e9445","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","position","therwil"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8a996aac","guard":[["hasAny",["brassus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-8c78e8bc","guard":[["hasAny",["davos","shortest","shortest one","shortest word"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-90fae7fa","guard":[["hasAny",["each word","longest one","longest word","oftringen","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," 2 is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-9fbe88c9","guard":[["hasAny",["gambarogno","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-a22dfeb6","guard":[["hasAny",["ascharina","each word","longest one","longest word","split into words","words"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-a2f16d3d","guard":[["hasAny",["planchettes","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-a82ad1fc","guard":[["hasAny",["invert case","item number","nth","otelfingen","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-aa55f944","guard":[["hasAny",["gottshaus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-b04cbe14","guard":[["hasAny",["gambarogno","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-b0a7146b","guard":[["hasAny",["each word","longest one","longest word","malters","split into words","words"]],["not",["has","is"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-b4567cf4","guard":[["hasAny",["each word","oberbüren","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-b6b6fe71","guard":[["hasAny",["each word","longest one","longest word","split into words","wallisellen","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," Zustellung is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-bb12b1ce","guard":[["hasAny",["alt","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Alt ",{"slot":1},". ",{"slot":2}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-c7e2fbc6","guard":[["hasAny",["each word","split into words","vella","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-cb5a1a03","guard":[["hasAny",["langnau","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Langnau ",{"slot":1},". ",{"slot":2}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-cff53e09","guard":[["hasAny",["each word","split into words","therwil","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-d0936ef5","guard":[["hasAny",["crissier","each word","longest one","longest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," 1 is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-d38cd8f6","guard":[["hasAny",["each word","longest one","longest word","martignycroix","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-Croix is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-da6c19b2","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","otelfingen","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-dac41509","guard":[["hasAny",["each word","linden","longest one","longest word","split into words","words"]],["has","canton"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["aggregate.longest",["transform.words",["sense.text"]]],["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-dcf99b96","guard":[["hasAny",["each word","longest one","longest word","signycentre","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["aggregate.longest",["transform.words",["sense.text"]]],["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]]],"mem":null},
{"id":"n-dd3066c5","guard":[["hasAny",["flims","item number","nth","position"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," Waldhaus is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}]],"mem":null},
{"id":"n-dd58d624","guard":[["hasAny",["gottshaus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-de9c29f1","guard":[["hasAny",["each word","otelfingen","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-e035a6f8","guard":[["hasAny",["item number","no vowels","nth","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.template",{"lit":["The canton of ",{"slot":0}," is ",{"slot":1},"."]},["sense.lastWord"],["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-e17581d7","guard":[["hasAny",["crissier","longest one","longest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["sense.words"]],["sense.lastWord"]],"mem":null},
{"id":"n-eb6491f7","guard":[["hasAny",["each word","split into words","vella","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-efaba7a6","guard":[["hasAny",["bellinzona","longest one","longest word"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["sense.words"]],["sense.lastWord"]],"mem":null},
{"id":"n-f04f43d6","guard":[["hasAny",["each word","split into words","therwil","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-f091748a","guard":[["hasAny",["brassus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-f26c7810","guard":[["hasAny",["fullreuenthal","invert case","item number","nth","position","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-f6a693d0","guard":[["hasAny",["each word","fullreuenthal","split into words","words"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Full-",{"slot":1}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-f8c32e44","guard":[["hasAny",["davos","shortest","shortest one","shortest word"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-fda3bcc3","guard":[["hasAny",["brassus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-007a6b8c","guard":[["hasAny",["class name","longest one","longest word","oftringen","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["aggregate.longest",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-0172a521","guard":[["hasAny",["class name","gottshaus","pascal case","pascalcase","shortest","shortest one","shortest word","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["aggregate.shortest",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-06bdad22","guard":[["hasAny",["bernstrasse","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-079f1b49","guard":[["hasAny",["bellinzona","each word","longest one","longest word","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-08ea8f1e","guard":[["hasAny",["capitalise","capitalize","capitalize each word","planchettes","shortest","shortest one","shortest word","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-0a1a0117","guard":[["hasAny",["backwards","planchettes","reverse","reverse order","reversed","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-0a356308","guard":[["hasAny",["each word","longest one","longest word","oftringen","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-0fad1c68","guard":[["hasAny",["bellinzona","each word","longest one","longest word","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-12d0bdd3","guard":[["has","signycentre"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]]],"mem":null},
{"id":"n-13171804","guard":[["hasAny",["crissier","each word","longest one","longest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-151ed79f","guard":[["hasAny",["item number","nth","ponte","position"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-1727cebd","guard":[["has","linden"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-1f7c78a9","guard":[["hasAny",["adliswil","item number","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-2064daba","guard":[["hasAny",["item number","nth","planchettes","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-2213f8db","guard":[["hasAny",["each word","longest one","longest word","martignycroix","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-2a93920c","guard":[["has","signycentre"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]]],"mem":null},
{"id":"n-2bed6850","guard":[["hasAny",["gambarogno","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-2e9453fb","guard":[["hasAny",["item number","nth","oftringen","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.words"],{"lit":5}],["sense.lastWord"]],"mem":null},
{"id":"n-313cd5d7","guard":[["hasAny",["gambarogno","invert case","shortest","shortest one","shortest word","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-32dbaa93","guard":[["hasAny",["brassus","item number","nth","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-3433e324","guard":[["hasAny",["class name","pascal case","pascalcase","planchettes","shortest","shortest one","shortest word","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["aggregate.shortest",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-37493ae3","guard":[["hasAny",["invert case","planchettes","shortest","shortest one","shortest word","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-3beb365b","guard":[["hasAny",["alt","item number","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," St. ",{"slot":2}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-3f5fd7a0","guard":[["hasAny",["brassus","capitalise","capitalize","capitalize each word","shortest","shortest one","shortest word","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-3faf34f5","guard":[["hasAny",["flims","item number","nth","position"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-400f6fa1","guard":[["hasAny",["bernstrasse","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-41526db9","guard":[["hasAny",["class name","davos","pascal case","pascalcase","shortest","shortest one","shortest word","upper camel case"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["aggregate.shortest",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-450a2de8","guard":[["hasAny",["bernstrasse","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-4b354f6d","guard":[["hasAny",["gottshaus","lower case","lowercase","shortest","shortest one","shortest word","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-4b79d57d","guard":[["hasAny",["adliswil","item number","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-4cd7bfd2","guard":[["hasAny",["brassus","invert case","shortest","shortest one","shortest word","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-53e4fed4","guard":[["hasAny",["backwards","gambarogno","reverse","reverse order","reversed","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-5a68d618","guard":[["hasAny",["gambarogno","lower case","lowercase","shortest","shortest one","shortest word","small letters"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-5d99c182","guard":[["hasAny",["flims","item number","nth","position"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-61837ef8","guard":[["has","linden"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-61d9a534","guard":[["hasAny",["backwards","brassus","reverse","reverse order","reversed","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["transform.reverseStrs",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-6280d24c","guard":[["hasAny",["capitalise","capitalize","capitalize each word","davos","shortest","shortest one","shortest word","title case"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-62d8b531","guard":[["hasAny",["element","item number","nth","oftringen","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],["sense.first"]],["sense.lastWord"]],"mem":null},
{"id":"n-6617d004","guard":[["hasAny",["brassus","class name","pascal case","pascalcase","shortest","shortest one","shortest word","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["aggregate.shortest",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-6a848580","guard":[["hasAny",["a to z","alphabetical","alphabetize","brassus","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["transform.sortStrs",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-6d62619f","guard":[["hasAny",["all caps","capital letters","planchettes","shortest","shortest one","shortest word","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-6d628eac","guard":[["hasAny",["davos","item number","nth","position"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-6dbc2cfd","guard":[["has","linden"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-72f17ba7","guard":[["hasAny",["backwards","longest one","longest word","oftringen","reverse","reverse order","reversed"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.reverseStrs",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-7411fe55","guard":[["hasAny",["flims","item number","nth","position"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-77f039ee","guard":[["hasAny",["davos","invert case","shortest","shortest one","shortest word","swap case","toggle case"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-7d6c3123","guard":[["hasAny",["brassus","each word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-7e042e98","guard":[["hasAny",["each word","longest one","longest word","oftringen","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-7e1c68fc","guard":[["hasAny",["each word","longest one","longest word","oftringen","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-7f41ce44","guard":[["hasAny",["all caps","capital letters","gottshaus","shortest","shortest one","shortest word","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-892c04d6","guard":[["hasAny",["gottshaus","item number","nth","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-8936e91e","guard":[["hasAny",["each word","langnau","longest one","longest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," b. ",{"slot":2}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-8cceb422","guard":[["hasAny",["gottshaus","invert case","shortest","shortest one","shortest word","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-96dabe65","guard":[["hasAny",["adliswil","item number","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-9d7f0532","guard":[["hasAny",["class name","gambarogno","pascal case","pascalcase","shortest","shortest one","shortest word","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["aggregate.shortest",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-9ef0ee9e","guard":[["hasAny",["bernstrasse","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-a03d0f6c","guard":[["hasAny",["backwards","davos","reverse","reverse order","reversed","shortest","shortest one","shortest word"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-a0737dd5","guard":[["hasAny",["each word","longest one","longest word","martignycroix","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-a09cedf2","guard":[["hasAny",["backwards","bellinzona","longest one","longest word","reverse","reverse order","reversed"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.reverseStrs",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-a43eeee1","guard":[["hasAny",["flims","item number","nth","position"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-a4af80c3","guard":[["hasAny",["all caps","capital letters","gambarogno","shortest","shortest one","shortest word","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-a633510d","guard":[["hasAny",["gottshaus","item number","nth","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-ab56f181","guard":[["hasAny",["item number","nth","planchettes","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-adf648b1","guard":[["hasAny",["davos","item number","nth","position","shortest","shortest one","shortest word"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-b54cec53","guard":[["hasAny",["each word","longest one","longest word","martignycroix","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-b75edf6b","guard":[["hasAny",["crissier","each word","longest one","longest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-b7a3dd8a","guard":[["hasAny",["davos","lower case","lowercase","shortest","shortest one","shortest word","small letters"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-b9fd3597","guard":[["hasAny",["all caps","capital letters","davos","shortest","shortest one","shortest word","upper case","uppercase"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-bb101aef","guard":[["hasAny",["crissier","each word","longest one","longest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-bb857688","guard":[["hasAny",["lower case","lowercase","planchettes","shortest","shortest one","shortest word","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-bc8e5e78","guard":[["hasAny",["brassus","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.words"],{"lit":5}],["sense.lastWord"]],"mem":null},
{"id":"n-c62d03a5","guard":[["hasAny",["gottshaus","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-c6a0d89d","guard":[["hasAny",["class name","crissier","longest one","longest word","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["aggregate.longest",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-c963461a","guard":[["hasAny",["davos","item number","nth","position","shortest","shortest one","shortest word"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-cda81248","guard":[["hasAny",["item number","nth","ponte","position"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-cf3dfdac","guard":[["hasAny",["each word","longest one","longest word","martignycroix","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-d054ea4b","guard":[["hasAny",["bellinzona","each word","longest one","longest word","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-d5461ced","guard":[["hasAny",["item number","nth","ponte","position"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-d7266b35","guard":[["hasAny",["bellinzona","each word","longest one","longest word","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-da698d6b","guard":[["hasAny",["capitalise","capitalize","capitalize each word","gottshaus","shortest","shortest one","shortest word","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-dbba9039","guard":[["has","signycentre"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]]],"mem":null},
{"id":"n-dcea86dc","guard":[["hasAny",["capitalise","capitalize","capitalize each word","gambarogno","shortest","shortest one","shortest word","title case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-ddd77667","guard":[["hasAny",["adliswil","item number","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-e09c810d","guard":[["hasAny",["crissier","each word","longest one","longest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-e17400ee","guard":[["hasAny",["backwards","gottshaus","reverse","reverse order","reversed","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-e30191a9","guard":[["hasAny",["item number","nth","planchettes","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-e37fcdda","guard":[["hasAny",["each word","longest one","longest word","oftringen","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-e3e648c9","guard":[["hasAny",["brassus","lower case","lowercase","shortest","shortest one","shortest word","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-e4d63074","guard":[["hasAny",["adliswil","item number","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.words"],{"lit":5}],["sense.lastWord"]],"mem":null},
{"id":"n-e567e771","guard":[["hasAny",["backwards","crissier","longest one","longest word","reverse","reverse order","reversed"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.reverseStrs",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-e8785ff6","guard":[["hasAny",["brassus","item number","nth","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-eab007e6","guard":[["hasAny",["all caps","brassus","capital letters","shortest","shortest one","shortest word","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-edef8a1e","guard":[["hasAny",["each word","herisau","longest one","longest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," b. ",{"slot":2}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-eebfba57","guard":[["hasAny",["bellinzona","class name","longest one","longest word","pascal case","pascalcase","upper camel case"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["aggregate.longest",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-f078ea37","guard":[["hasAny",["backwards","brassus","reverse","reverse order","reversed","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-f2dda3f2","guard":[["hasAny",["item number","nth","oftringen","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-f6ed0e2d","guard":[["hasAny",["gambarogno","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-f759befd","guard":[["hasAny",["item number","nth","ponte","position"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-f7dc022d","guard":[["hasAny",["davos","item number","nth","position"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.words"],{"lit":5}],["sense.lastWord"]],"mem":null},
{"id":"n-05ce5ad0","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","planchettes","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-066a2d3c","guard":[["hasAny",["each word","longest one","longest word","planchettes","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-0a3f482c","guard":[["hasAny",["invert case","item number","nth","ponte","position","swap case","toggle case"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-0a9aa4da","guard":[["hasAny",["davos","each word","shortest","shortest one","shortest word","split into words","words"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-102ffee3","guard":[["hasAny",["adliswil","item number","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-10a9ab05","guard":[["hasAny",["camel case","camelcase","gottshaus","item number","lower camel case","nth","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-10fd1e56","guard":[["hasAny",["davos","each word","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-1475258a","guard":[["hasAny",["bellinzona","each word","invert case","longest one","longest word","split into words","swap case","toggle case","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-167c66b1","guard":[["hasAny",["camel case","camelcase","gambarogno","item number","lower camel case","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-17d388c0","guard":[["hasAny",["adliswil","item number","lower case","lowercase","nth","position","small letters"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-1bdfe61d","guard":[["hasAny",["brassus","each word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-20abfb31","guard":[["hasAny",["adliswil","invert case","item number","nth","position","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-2102318f","guard":[["hasAny",["herisau","longest one","longest word","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["sense.words"]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-27545b0a","guard":[["hasAny",["bellinzona","each word","longest one","longest word","lower case","lowercase","small letters","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-2b148f65","guard":[["hasAny",["alt","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". Johann is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]]],"mem":null},
{"id":"n-2b8a6c08","guard":[["hasAny",["bernstrasse","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-2da8f158","guard":[["hasAny",["each word","item number","longest one","longest word","martignycroix","nth","position","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-2f458e99","guard":[["hasAny",["all caps","capital letters","flims","item number","nth","position","upper case","uppercase"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-300b96fb","guard":[["hasAny",["item number","montdebuttes","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-Buttes is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],"mem":null},
{"id":"n-302fbd0c","guard":[["hasAny",["each word","invert case","longest one","longest word","martignycroix","split into words","swap case","toggle case","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-318a3391","guard":[["hasAny",["each word","langnau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". Reiden is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]]],"mem":null},
{"id":"n-355b89e6","guard":[["hasAny",["each word","gambarogno","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-36b312d8","guard":[["hasAny",["invert case","item number","nth","planchettes","position","shortest","shortest one","shortest word","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-37702d79","guard":[["hasAny",["bernstrasse","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-3a8f8d76","guard":[["hasAny",["adliswil","capitalise","capitalize","capitalize each word","item number","nth","position","title case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-4105f354","guard":[["hasAny",["camel case","camelcase","davos","item number","lower camel case","nth","position","shortest","shortest one","shortest word"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-45ed10e6","guard":[["hasAny",["adliswil","all caps","capital letters","item number","nth","position","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-462fc98b","guard":[["hasAny",["all caps","bellinzona","capital letters","each word","longest one","longest word","split into words","upper case","uppercase","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-4df593a9","guard":[["hasAny",["bellinzona","each word","item number","longest one","longest word","nth","position","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-4ec05c72","guard":[["hasAny",["camel case","camelcase","gottshaus","item number","lower camel case","nth","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-5848823d","guard":[["hasAny",["each word","longest one","longest word","lower case","lowercase","oftringen","small letters","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-5a8d9662","guard":[["hasAny",["montdebuttes","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]],["sense.lastWord"]],"mem":null},
{"id":"n-5ae1700b","guard":[["hasAny",["bernstrasse","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-64fad17f","guard":[["hasAny",["each word","gambarogno","shortest","shortest one","shortest word","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-65b1f1b4","guard":[["hasAny",["crissier","each word","invert case","longest one","longest word","split into words","swap case","toggle case","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-68746ae9","guard":[["hasAny",["crissier","each word","item number","longest one","longest word","nth","position","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-690c08f6","guard":[["hasAny",["each word","gottshaus","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-6b61e74b","guard":[["hasAny",["bellinzona","capitalise","capitalize","capitalize each word","each word","longest one","longest word","split into words","title case","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-6c79cace","guard":[["hasAny",["camel case","camelcase","davos","item number","lower camel case","nth","position","shortest","shortest one","shortest word"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-6d478caa","guard":[["hasAny",["brassus","camel case","camelcase","item number","lower camel case","nth","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-726fb00a","guard":[["hasAny",["each word","item number","longest one","longest word","martignycroix","nth","position","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-72777081","guard":[["hasAny",["capitalise","capitalize","capitalize each word","each word","longest one","longest word","oftringen","split into words","title case","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-75662c31","guard":[["hasAny",["capitalise","capitalize","capitalize each word","item number","nth","ponte","position","title case"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-76f1f22d","guard":[["hasAny",["element","item number","linden","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],"mem":null},
{"id":"n-7a7308bf","guard":[["hasAny",["flims","item number","nth","position"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-80071e35","guard":[["hasAny",["all caps","capital letters","item number","nth","ponte","position","upper case","uppercase"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-884e04a8","guard":[["hasAny",["camel case","camelcase","gambarogno","item number","lower camel case","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-8bfd68d5","guard":[["hasAny",["crissier","each word","item number","longest one","longest word","nth","position","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-8e59fda8","guard":[["hasAny",["each word","item number","longest one","longest word","nth","oftringen","position","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-9851978b","guard":[["hasAny",["brassus","camel case","camelcase","item number","lower camel case","nth","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-99f3ae06","guard":[["hasAny",["bernstrasse","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-9a329e24","guard":[["hasAny",["brassus","invert case","item number","nth","position","shortest","shortest one","shortest word","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-9eadcfb0","guard":[["hasAny",["gottshaus","invert case","item number","nth","position","shortest","shortest one","shortest word","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-a539f62a","guard":[["hasAny",["each word","invert case","longest one","longest word","oftringen","split into words","swap case","toggle case","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-a541b292","guard":[["hasAny",["each word","gottshaus","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-a858a47e","guard":[["hasAny",["all caps","capital letters","each word","longest one","longest word","oftringen","split into words","upper case","uppercase","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-af0f8bcf","guard":[["hasAny",["bellinzona","each word","item number","longest one","longest word","nth","position","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-b42fc874","guard":[["hasAny",["flims","item number","nth","position"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-b590683a","guard":[["hasAny",["element","item number","nth","position","signycentre"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]]],"mem":null},
{"id":"n-b94c51b4","guard":[["hasAny",["brassus","each word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-bb79bb81","guard":[["hasAny",["item number","nth","ponte","position"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-ca9becf5","guard":[["hasAny",["capitalise","capitalize","capitalize each word","crissier","each word","longest one","longest word","split into words","title case","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-cb26187f","guard":[["hasAny",["davos","invert case","item number","nth","position","shortest","shortest one","shortest word","swap case","toggle case"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-cc62e564","guard":[["hasAny",["element","item number","linden","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-cd2a8254","guard":[["hasAny",["langnau","longest one","longest word","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["sense.words"]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-ce587e89","guard":[["hasAny",["element","item number","nth","position","signycentre"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],"mem":null},
{"id":"n-d1c0e63e","guard":[["hasAny",["bernstrasse","capitalise","capitalize","capitalize each word","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-d26993ec","guard":[["hasAny",["each word","gambarogno","shortest","shortest one","shortest word","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-d2c1978e","guard":[["hasAny",["each word","gottshaus","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-d2cdef4e","guard":[["hasAny",["brassus","each word","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-d35a1bde","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","planchettes","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-d44299e5","guard":[["hasAny",["capitalise","capitalize","capitalize each word","each word","longest one","longest word","martignycroix","split into words","title case","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-d7147f63","guard":[["hasAny",["capitalise","capitalize","capitalize each word","flims","item number","nth","position","title case"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-dbe07782","guard":[["hasAny",["item number","nth","ponte","position"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-dbe52bc3","guard":[["hasAny",["flims","item number","lower case","lowercase","nth","position","small letters"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-de75513e","guard":[["hasAny",["each word","longest one","longest word","lower case","lowercase","martignycroix","small letters","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-e0fb44d8","guard":[["hasAny",["all caps","capital letters","each word","longest one","longest word","martignycroix","split into words","upper case","uppercase","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-e13867e8","guard":[["hasAny",["each word","herisau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". Herisau is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]]],"mem":null},
{"id":"n-e2f155d8","guard":[["hasAny",["item number","lower case","lowercase","nth","ponte","position","small letters"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-e5c9151a","guard":[["hasAny",["all caps","bernstrasse","capital letters","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-e7903998","guard":[["hasAny",["all caps","capital letters","crissier","each word","longest one","longest word","split into words","upper case","uppercase","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-e7b7a150","guard":[["hasAny",["flims","invert case","item number","nth","position","swap case","toggle case"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-e7cff9e3","guard":[["hasAny",["each word","planchettes","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-e8284fbf","guard":[["hasAny",["gambarogno","invert case","item number","nth","position","shortest","shortest one","shortest word","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," (",{"slot":2},") is TI."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-ed462825","guard":[["hasAny",["each word","item number","longest one","longest word","nth","oftringen","position","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-f2f43662","guard":[["hasAny",["each word","planchettes","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-f66b17b7","guard":[["hasAny",["crissier","each word","longest one","longest word","lower case","lowercase","small letters","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-f720ffbb","guard":[["hasAny",["davos","each word","shortest","shortest one","shortest word","split into words","words"]],["has","frauenkirch"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.shortest",["sense.content"]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-fc531216","guard":[["hasAny",["adliswil","item number","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-00952cf4","guard":[["hasAny",["each word","longest one","longest word","oftringen","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-0aff60a5","guard":[["hasAny",["adliswil","each word","item number","nth","position","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-0b2e572d","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","ponte","position"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-0b889748","guard":[["hasAny",["bernstrasse","camel case","camelcase","item number","lower camel case","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-0c2e5448","guard":[["hasAny",["bernstrasse","each word","item number","nth","position","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-0c8ec50a","guard":[["hasAny",["bernstrasse","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-0c9a7542","guard":[["hasAny",["each word","invert case","item number","longest one","longest word","martignycroix","nth","position","split into words","swap case","toggle case","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-0e36f45e","guard":[["hasAny",["element","invert case","item number","nth","position","signycentre","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]]],"mem":null},
{"id":"n-0ec55399","guard":[["hasAny",["each word","herisau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-11a29205","guard":[["hasAny",["bellinzona","each word","invert case","item number","longest one","longest word","nth","position","split into words","swap case","toggle case","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-15356651","guard":[["hasAny",["element","invert case","item number","nth","position","signycentre","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.swapCase",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]]],"mem":null},
{"id":"n-17a7738a","guard":[["hasAny",["item number","langnau","nth","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-1b170d92","guard":[["hasAny",["flims","invert case","item number","nth","position","swap case","toggle case"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-1bca4302","guard":[["hasAny",["each word","herisau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.words"]],["sense.lastWord"]],"mem":null},
{"id":"n-238dd769","guard":[["hasAny",["class name","langnau","longest one","longest word","pascal case","pascalcase","shortest","shortest one","shortest word","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["aggregate.longest",["sense.words"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-23b79783","guard":[["hasAny",["invert case","item number","nth","ponte","position","swap case","toggle case"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-2440dbd5","guard":[["hasAny",["class name","herisau","longest one","longest word","pascal case","pascalcase","shortest","shortest one","shortest word","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["aggregate.longest",["sense.words"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-24a0f086","guard":[["hasAny",["each word","herisau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-28827e78","guard":[["hasAny",["camel case","camelcase","each word","item number","longest one","longest word","lower camel case","martignycroix","nth","position","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-2ca6fad5","guard":[["hasAny",["backwards","langnau","longest one","longest word","reverse","reverse order","reversed","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.reverseStrs",["sense.words"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-2ffffb0f","guard":[["hasAny",["camel case","camelcase","element","item number","linden","lower camel case","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-3285fd51","guard":[["hasAny",["alt","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.words"]],["sense.lastWord"]],"mem":null},
{"id":"n-329fe490","guard":[["hasAny",["bernstrasse","each word","item number","longest one","longest word","nth","position","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-3338004e","guard":[["hasAny",["camel case","camelcase","element","item number","lower camel case","nth","position","signycentre"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]]],"mem":null},
{"id":"n-357d5ba3","guard":[["hasAny",["bernstrasse","camel case","camelcase","item number","lower camel case","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-39136c95","guard":[["hasAny",["camel case","camelcase","crissier","each word","item number","longest one","longest word","lower camel case","nth","position","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-3bd4c0e6","guard":[["hasAny",["adliswil","each word","item number","longest one","longest word","nth","position","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-3d0eb09d","guard":[["hasAny",["each word","longest one","longest word","oftringen","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-3e94ff17","guard":[["hasAny",["camel case","camelcase","each word","item number","longest one","longest word","lower camel case","nth","oftringen","position","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-3f63f9fd","guard":[["hasAny",["alt","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-4589c620","guard":[["hasAny",["crissier","each word","longest one","longest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-45e265ed","guard":[["hasAny",["each word","herisau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-4cec4a83","guard":[["hasAny",["item number","montdebuttes","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}],["sense.lastWord"]],"mem":null},
{"id":"n-4f4494a5","guard":[["hasAny",["camel case","camelcase","each word","item number","longest one","longest word","lower camel case","nth","oftringen","position","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-5206b1e1","guard":[["hasAny",["adliswil","camel case","camelcase","item number","lower camel case","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-56010165","guard":[["hasAny",["each word","langnau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-5bc8aa81","guard":[["hasAny",["crissier","each word","invert case","item number","longest one","longest word","nth","position","split into words","swap case","toggle case","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-6368674d","guard":[["hasAny",["element","invert case","item number","linden","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-65a6c42e","guard":[["hasAny",["each word","flims","item number","longest one","longest word","nth","position","split into words","words"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["aggregate.longest",["transform.words",["sense.text"]]]],"mem":null},
{"id":"n-666caeed","guard":[["hasAny",["bellinzona","each word","longest one","longest word","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-66724143","guard":[["hasAny",["each word","item number","nth","ponte","position","split into words","words"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-6a8d52c2","guard":[["hasAny",["item number","montdebuttes","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-6c467ee0","guard":[["hasAny",["each word","item number","nth","ponte","position","split into words","words"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-6f2c7bab","guard":[["hasAny",["each word","longest one","longest word","martignycroix","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-7141722f","guard":[["hasAny",["alt","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-71947c50","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","nth","ponte","position"]],["has","tell"],["has","tresa"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-71c39928","guard":[["hasAny",["each word","longest one","longest word","martignycroix","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-88c01a9c","guard":[["hasAny",["all caps","capital letters","element","item number","linden","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["transform.upper",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-96d07579","guard":[["hasAny",["camel case","camelcase","element","item number","linden","lower camel case","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-9882f0f0","guard":[["hasAny",["camel case","camelcase","crissier","each word","item number","longest one","longest word","lower camel case","nth","position","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-99d09498","guard":[["hasAny",["alt","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-9c49629d","guard":[["hasAny",["item number","montdebuttes","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-a12cb565","guard":[["hasAny",["each word","flims","item number","nth","position","split into words","words"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-a27de9c0","guard":[["hasAny",["item number","montdebuttes","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-a284435a","guard":[["hasAny",["each word","langnau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-a4887927","guard":[["hasAny",["adliswil","camel case","camelcase","item number","lower camel case","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-a64c4c59","guard":[["hasAny",["camel case","camelcase","flims","item number","lower camel case","nth","position"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-abe679f2","guard":[["hasAny",["camel case","camelcase","each word","item number","longest one","longest word","lower camel case","martignycroix","nth","position","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-",{"slot":2}," is VS."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-ae5c9739","guard":[["hasAny",["item number","no vowels","nth","position","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Schwarzsee is ",{"slot":1},"."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-af788a6a","guard":[["hasAny",["adliswil","each word","item number","nth","position","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-b5133c2c","guard":[["hasAny",["camel case","camelcase","flims","item number","lower camel case","nth","position"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-b56b0c57","guard":[["hasAny",["alt","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-b5958b0a","guard":[["hasAny",["each word","langnau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.words"]],["sense.lastWord"]],"mem":null},
{"id":"n-ba09aea3","guard":[["hasAny",["bellinzona","camel case","camelcase","each word","item number","longest one","longest word","lower camel case","nth","position","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-bade8f52","guard":[["hasAny",["each word","flims","item number","nth","position","split into words","words"]],["has","tell"],["has","waldhaus"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-bc72cc66","guard":[["hasAny",["backwards","herisau","longest one","longest word","reverse","reverse order","reversed","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.reverseStrs",["sense.words"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-c17c13e0","guard":[["hasAny",["each word","invert case","item number","longest one","longest word","nth","oftringen","position","split into words","swap case","toggle case","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-c1e716c0","guard":[["hasAny",["alt","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.words"],{"lit":5}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-c20fefde","guard":[["hasAny",["herisau","item number","nth","position","shortest","shortest one","shortest word"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-c59cf045","guard":[["hasAny",["all caps","capital letters","element","item number","nth","position","signycentre","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["transform.upper",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]]],"mem":null},
{"id":"n-c8a7f858","guard":[["hasAny",["bellinzona","each word","longest one","longest word","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-ca2fb630","guard":[["hasAny",["bernstrasse","each word","item number","nth","position","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is AG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":3}],["render.list",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-cc64018b","guard":[["hasAny",["crissier","each word","longest one","longest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["render.and",["transform.words",["sense.lastWord"]]]],"mem":null},
{"id":"n-d270d388","guard":[["hasAny",["item number","montdebuttes","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["sense.lastWord"]],"mem":null},
{"id":"n-d535a980","guard":[["hasAny",["bellinzona","camel case","camelcase","each word","item number","longest one","longest word","lower camel case","nth","position","split into words","words"]],["has","give"],["has","vz"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is TI."]},["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["aggregate.longest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-d9d8f0ca","guard":[["hasAny",["each word","langnau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-de9e43ce","guard":[["hasAny",["each word","langnau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-e23b08f6","guard":[["hasAny",["no vowels","remove vowels","schwarzsee","shortest","shortest one","shortest word","without vowels"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ",{"slot":2},"."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"],["transform.noVowels",["aggregate.shortest",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}]]]],"mem":null},
{"id":"n-e7c7517f","guard":[["hasAny",["adliswil","invert case","item number","nth","position","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2}," is ZH."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]],["transform.nthStr",["sense.content"],{"lit":2}],["sense.lastWord"]],"mem":null},
{"id":"n-ece22793","guard":[["hasAny",["camel case","camelcase","element","item number","lower camel case","nth","position","signycentre"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of Signy-",{"slot":1}," is VD."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.camel",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]]],"mem":null},
{"id":"n-ed14b4b5","guard":[["hasAny",["item number","langnau","nth","position","shortest","shortest one","shortest word"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.words"],{"lit":5}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-f11df5f5","guard":[["hasAny",["element","invert case","item number","linden","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["transform.swapCase",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]],["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-fb3c5fd3","guard":[["hasAny",["each word","herisau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-052c9a9f","guard":[["hasAny",["each word","item number","langnau","longest one","longest word","nth","position","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-06fc724b","guard":[["hasAny",["delete","element","item number","nth","position","remove","strip out","vella","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}]]],"mem":null},
{"id":"n-08fbd4f3","guard":[["hasAny",["a to z","alphabetical","alphabetize","alt","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["transform.sortStrs",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-098c0706","guard":[["hasAny",["backwards","each word","herisau","longest one","longest word","reverse","reverse order","reversed","shortest","shortest one","shortest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["transform.reverseStrs",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-0b474f45","guard":[["hasAny",["alt","item number","nth","position","shortest","shortest one","shortest word"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-0c28096d","guard":[["hasAny",["item number","no vowels","nth","position","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ",{"slot":2},"."]},["render.list",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"],["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-0ce1f05d","guard":[["hasAny",["alt","item number","nth","position"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-0e0815e1","guard":[["hasAny",["all caps","capital letters","each word","langnau","longest one","longest word","shortest","shortest one","shortest word","split into words","upper case","uppercase","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-10306992","guard":[["hasAny",["each word","item number","langnau","longest one","longest word","nth","position","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-104c230b","guard":[["hasAny",["alt","invert case","item number","nth","position","shortest","shortest one","shortest word","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-106d0a63","guard":[["hasAny",["each word","herisau","item number","longest one","longest word","nth","position","shortest","shortest one","shortest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-14093fc5","guard":[["hasAny",["each word","invert case","langnau","longest one","longest word","shortest","shortest one","shortest word","split into words","swap case","toggle case","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-191321c9","guard":[["hasAny",["class name","each word","herisau","longest one","longest word","pascal case","pascalcase","shortest","shortest one","shortest word","split into words","upper camel case","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.pascal",["aggregate.shortest",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-1b0082ca","guard":[["hasAny",["class name","item number","montdebuttes","nth","pascal case","pascalcase","position","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-24dd87b2","guard":[["hasAny",["caesar cipher","element","item number","linden","nth","position","rotate the letters","shift by","shift each letter"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BE."]},["transform.caesar",["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["sense.howMany"]],["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]]],"mem":null},
{"id":"n-266a378f","guard":[["hasAny",["item number","no vowels","nth","position","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ",{"slot":2},"."]},["render.and",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}]],["sense.lastWord"],["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-26eab50c","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","montdebuttes","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-27bf9e15","guard":[["hasAny",["delete","item number","nth","otelfingen","position","remove","strip out","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ZH."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-2a18e1d0","guard":[["hasAny",["item number","no vowels","nth","position","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ",{"slot":2},"."]},["render.and",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"],["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-2ccace93","guard":[["hasAny",["all caps","capital letters","item number","montdebuttes","nth","position","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-45c91630","guard":[["hasAny",["alt","class name","item number","nth","pascal case","pascalcase","position","shortest","shortest one","shortest word","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["transform.pascal",["aggregate.shortest",["sense.content"]]],["sense.lastWord"]],"mem":null},
{"id":"n-476c6efb","guard":[["hasAny",["each word","langnau","longest one","longest word","lower case","lowercase","shortest","shortest one","shortest word","small letters","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-4ce26581","guard":[["hasAny",["each word","herisau","longest one","longest word","lower case","lowercase","shortest","shortest one","shortest word","small letters","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-5463c055","guard":[["hasAny",["alt","capitalise","capitalize","capitalize each word","item number","nth","position","shortest","shortest one","shortest word","title case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]],["transform.title",["sense.lastWord"]]],"mem":null},
{"id":"n-6840b0b6","guard":[["hasAny",["delete","item number","nth","position","remove","strip out","vella","without"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is GR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-6915161c","guard":[["hasAny",["each word","herisau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["transform.words",["sense.text"]]],["sense.lastWord"]],"mem":null},
{"id":"n-69b085db","guard":[["hasAny",["item number","no vowels","nth","position","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ",{"slot":2},"."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"],["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":2}]]],"mem":null},
{"id":"n-79063870","guard":[["hasAny",["each word","herisau","invert case","longest one","longest word","shortest","shortest one","shortest word","split into words","swap case","toggle case","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["transform.swapCase",["sense.lastWord"]]],"mem":null},
{"id":"n-8275f206","guard":[["hasAny",["each word","item number","langnau","longest one","longest word","nth","position","shortest","shortest one","shortest word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is LU."]},["transform.nthStr",["know.find",{"lit":"fr-datasets-1962-2006-walmart-store-openings-316572"},{"lit":"strcity"}],{"lit":1}],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["sense.lastWord"]],"mem":null},
{"id":"n-8649fa58","guard":[["hasAny",["delete","item number","nth","position","remove","strip out","therwil","without"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is BL."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.remove",["sense.lastWord"],["transform.nthStr",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}],{"lit":1}]]],"mem":null},
{"id":"n-8b1dd5e0","guard":[["hasAny",["class name","item number","montdebuttes","nth","pascal case","pascalcase","position","upper camel case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.pascal",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}]],["sense.lastWord"]],"mem":null},
{"id":"n-8eb0c009","guard":[["hasAny",["each word","herisau","item number","longest one","longest word","nth","position","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["transform.nthStr",["sense.content"],{"lit":3}],["sense.lastWord"]],"mem":null},
{"id":"n-8f64a491","guard":[["hasAny",["camel case","camelcase","item number","lower camel case","montdebuttes","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.camel",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]],["sense.lastWord"]],"mem":null},
{"id":"n-9753235b","guard":[["hasAny",["item number","lower case","lowercase","montdebuttes","nth","position","small letters"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1},"-de-",{"slot":2}," is NE."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":1}],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-9788fd73","guard":[["hasAny",["all caps","capital letters","each word","herisau","longest one","longest word","shortest","shortest one","shortest word","split into words","upper case","uppercase","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["sense.content"]],["transform.upper",["sense.lastWord"]]],"mem":null},
{"id":"n-98cdcc4d","guard":[["hasAny",["a to z","alphabetical","alphabetize","each word","herisau","longest one","longest word","shortest","shortest one","shortest word","split into words","words"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is AR."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["aggregate.longest",["transform.words",["sense.text"]]],["aggregate.shortest",["transform.sortStrs",["sense.words"]]],["sense.lastWord"]],"mem":null},
{"id":"n-99c72842","guard":[["hasAny",["alt","item number","lower case","lowercase","nth","position","shortest","shortest one","shortest word","small letters"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," ",{"slot":2},". ",{"slot":3}," is SG."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["transform.nthStr",["sense.content"],{"lit":2}],["aggregate.shortest",["sense.content"]],["transform.lower",["sense.lastWord"]]],"mem":null},
{"id":"n-9f36e83a","guard":[["hasAny",["item number","no vowels","nth","position","remove vowels","schwarzsee","without vowels"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," of ",{"slot":1}," is ",{"slot":2},"."]},["render.list",["know.find",{"lit":"corpora-us-cities"},{"lit":"US city"}]],["sense.lastWord"],["transform.noVowels",["transform.nthStr",["know.find",{"lit":"crypto-tickers"},{"lit":"crypto ticker"}],{"lit":-1}]]],"mem":null}
];
const RUN = makeColony(COLONY);
export const examples = [{"q":"what is the canton of Niederlenz","expect":{"contains":["AG"],"notRefusal":true}},{"q":"give the canton for Mauensee","expect":{"contains":["LU"],"notRefusal":true}},{"q":"give the canton for Alt St. Johann","expect":{"contains":["SG"],"notRefusal":true}},{"q":"what is the canton of Oberbüren","expect":{"contains":["SG"],"notRefusal":true}},{"q":"give the canton for Oftringen 2","expect":{"contains":["AG"],"notRefusal":true}},{"q":"what is the canton of Damphreux","expect":{"contains":["JU"],"notRefusal":true}},{"q":"tell me the canton of the name Otelfingen","expect":{"contains":["ZH"],"notRefusal":true}},{"q":"tell me the canton of the name Satigny","expect":{"contains":["GE"],"notRefusal":true}},{"q":"give the canton for Davos Frauenkirch","expect":{"contains":["GR"],"notRefusal":true}},{"q":"tell me the canton of the name Les Planchettes","expect":{"contains":["NE"],"notRefusal":true}},{"q":"what is the canton of Caux","expect":{"contains":["VD"],"notRefusal":true}},{"q":"give the canton for Charrat","expect":{"contains":["VS"],"notRefusal":true}},{"q":"give the canton for Sedrun","expect":{"contains":["GR"],"notRefusal":true}},{"q":"give the canton for Corseaux","expect":{"contains":["VD"],"notRefusal":true}},{"q":"what is the canton of Feusisberg","expect":{"contains":["SZ"],"notRefusal":true}},{"q":"tell me the canton of the name Boncourt","expect":{"contains":["JU"],"notRefusal":true}},{"q":"give the canton for Kestenholz","expect":{"contains":["SO"],"notRefusal":true}},{"q":"what is the canton of Crissier 1","expect":{"contains":["VD"],"notRefusal":true}},{"q":"what is the canton of Schwadernau","expect":{"contains":["BE"],"notRefusal":true}},{"q":"tell me the canton of the name Rüedisbach","expect":{"contains":["BE"],"notRefusal":true}}];
export const colony = Object.freeze({ cells: COLONY.length, kernel: KERNEL_VERSION });
/** The answer of the first cell of the colony that answers q, or null. */
export function answer(q) { return RUN.answer(String(q ?? '')); }
/** Whether a cell of the colony answers q. */
export function can(q) { return answer(q) !== null; }
