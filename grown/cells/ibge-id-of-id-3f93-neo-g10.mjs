// ibge-id-of-id-3f93-neo-g10.mjs: a NEO colony compiled by grow/neo.mjs (grow/NEO.md, "The engine"). The cells are DATA run by the
// kernel of grow/neo-kernel.mjs, inlined verbatim between its markers; the first cell that answers wins.
export const meta = Object.freeze({"id":"ibge-id-of-id-3f93-neo-g10","class":"ibge-id-of-id-3f93","generation":10,"lane":"neo","grownFrom":["what is the ibge id of Santana da Vargem/MG","give the ibge id of Natividade da Serra/SP","give the ibge id of Imbé de Minas/MG","what is the ibge id of Divinésia/MG","give the ibge id of Riacho dos Cavalos/PB","give the ibge id of Ametista do Sul/RS","what is the ibge id of Combinado/TO","what is the ibge id of Alto Garças/MT","give the ibge id of São Francisco do Sul/SC","give the ibge id of Angical do Piauí/PI","tell me the ibge id of Buriti do Tocantins/TO","give the ibge id of São José do Jacuípe/BA","tell me the ibge id of São José do Bonfim/PB","what is the ibge id of Benevides/PA","give the ibge id of Cotiporã/RS","give the ibge id of Ananás/TO","give the ibge id of Guimarânia/MG","tell me the ibge id of Araioses/MA","tell me the ibge id of Cachoeira do Piriá/PA","give the ibge id of São Domingos do Norte/ES"],"version":1});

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
const COLONY = [
{"id":"n-2cc6b51f","guard":[["has","ibge"]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Santana da Vargem/MG":"The ibge id of Santana da Vargem/MG is 3158300.","give the ibge id of Natividade da Serra/SP":"The ibge id of Natividade da Serra/SP is 3532306.","give the ibge id of Imbé de Minas/MG":"The ibge id of Imbé de Minas/MG is 3130556.","what is the ibge id of Divinésia/MG":"The ibge id of Divinésia/MG is 3121902.","give the ibge id of Riacho dos Cavalos/PB":"The ibge id of Riacho dos Cavalos/PB is 2512804.","give the ibge id of Ametista do Sul/RS":"The ibge id of Ametista do Sul/RS is 4300646.","what is the ibge id of Combinado/TO":"The ibge id of Combinado/TO is 1705557.","what is the ibge id of Alto Garças/MT":"The ibge id of Alto Garças/MT is 5100409.","give the ibge id of São Francisco do Sul/SC":"The ibge id of São Francisco do Sul/SC is 4216206.","give the ibge id of Angical do Piauí/PI":"The ibge id of Angical do Piauí/PI is 2200608.","tell me the ibge id of Buriti do Tocantins/TO":"The ibge id of Buriti do Tocantins/TO is 1703800.","give the ibge id of São José do Jacuípe/BA":"The ibge id of São José do Jacuípe/BA is 2929370.","tell me the ibge id of São José do Bonfim/PB":"The ibge id of São José do Bonfim/PB is 2514602.","what is the ibge id of Benevides/PA":"The ibge id of Benevides/PA is 1501501.","give the ibge id of Cotiporã/RS":"The ibge id of Cotiporã/RS is 4305959.","give the ibge id of Ananás/TO":"The ibge id of Ananás/TO is 1701002.","give the ibge id of Guimarânia/MG":"The ibge id of Guimarânia/MG is 3128907.","tell me the ibge id of Araioses/MA":"The ibge id of Araioses/MA is 2100907.","tell me the ibge id of Cachoeira do Piriá/PA":"The ibge id of Cachoeira do Piriá/PA is 1501956.","give the ibge id of São Domingos do Norte/ES":"The ibge id of São Domingos do Norte/ES is 3204658.","tell me the ibge id of Bonfim/MG":"The ibge id of Bonfim/MG is 3108107.","give the ibge id of Ipueiras/TO":"The ibge id of Ipueiras/TO is 1709807.","what is the ibge id of Batalha/AL":"The ibge id of Batalha/AL is 2700706.","give the ibge id of Bom Repouso/MG":"The ibge id of Bom Repouso/MG is 3107901.","what is the ibge id of Sarapuí/SP":"The ibge id of Sarapuí/SP is 3551108.","tell me the ibge id of Novo Jardim/TO":"The ibge id of Novo Jardim/TO is 1715259.","tell me the ibge id of Bom Sucesso de Itararé/SP":"The ibge id of Bom Sucesso de Itararé/SP is 3507159.","what is the ibge id of Lajedão/BA":"The ibge id of Lajedão/BA is 2918902.","give the ibge id of Ibirapitanga/BA":"The ibge id of Ibirapitanga/BA is 2912707.","tell me the ibge id of Ingaí/MG":"The ibge id of Ingaí/MG is 3130804.","give the ibge id of Tupãssi/PR":"The ibge id of Tupãssi/PR is 4127957.","what is the ibge id of Chupinguaia/RO":"The ibge id of Chupinguaia/RO is 1100924.","tell me the ibge id of Piedade do Rio Grande/MG":"The ibge id of Piedade do Rio Grande/MG is 3150307.","tell me the ibge id of Aral Moreira/MS":"The ibge id of Aral Moreira/MS is 5001243.","give the ibge id of Dois Irmãos/RS":"The ibge id of Dois Irmãos/RS is 4306403.","what is the ibge id of Prainha/PA":"The ibge id of Prainha/PA is 1506005.","give the ibge id of São João dos Patos/MA":"The ibge id of São João dos Patos/MA is 2111102.","give the ibge id of Barueri/SP":"The ibge id of Barueri/SP is 3505708.","what is the ibge id of Lagoa do Ouro/PE":"The ibge id of Lagoa do Ouro/PE is 2608602.","give the ibge id of Lafaiete Coutinho/BA":"The ibge id of Lafaiete Coutinho/BA is 2918704.","tell me the ibge id of Guaíra/SP":"The ibge id of Guaíra/SP is 3517406.","tell me the ibge id of Córrego Novo/MG":"The ibge id of Córrego Novo/MG is 3120003.","what is the ibge id of São Gonçalo do Amarante/RN":"The ibge id of São Gonçalo do Amarante/RN is 2412005.","what is the ibge id of Santana do Cariri/CE":"The ibge id of Santana do Cariri/CE is 2312106.","what is the ibge id of Lençóis Paulista/SP":"The ibge id of Lençóis Paulista/SP is 3526803.","give the ibge id of São José do Xingu/MT":"The ibge id of São José do Xingu/MT is 5107354.","give the ibge id of Santa Cruz de Goiás/GO":"The ibge id of Santa Cruz de Goiás/GO is 5219209.","what is the ibge id of Ernestina/RS":"The ibge id of Ernestina/RS is 4307054.","what is the ibge id of Gouvelândia/GO":"The ibge id of Gouvelândia/GO is 5209150.","tell me the ibge id of Condado/PE":"The ibge id of Condado/PE is 2604601.","what is the ibge id of Major Gercino/SC":"The ibge id of Major Gercino/SC is 4210209.","what is the ibge id of Tabatinga/SP":"The ibge id of Tabatinga/SP is 3552700.","what is the ibge id of Jataúba/PE":"The ibge id of Jataúba/PE is 2608008.","give the ibge id of Itacajá/TO":"The ibge id of Itacajá/TO is 1710508.","what is the ibge id of Várzea Alegre/CE":"The ibge id of Várzea Alegre/CE is 2314003.","tell me the ibge id of Fortaleza dos Nogueiras/MA":"The ibge id of Fortaleza dos Nogueiras/MA is 2104107.","what is the ibge id of Martins Soares/MG":"The ibge id of Martins Soares/MG is 3140530.","what is the ibge id of Sonora/MS":"The ibge id of Sonora/MS is 5007935.","tell me the ibge id of Ipameri/GO":"The ibge id of Ipameri/GO is 5210109.","tell me the ibge id of Vargem Grande do Rio Pardo/MG":"The ibge id of Vargem Grande do Rio Pardo/MG is 3170651.","give the ibge id of Limeira/SP":"The ibge id of Limeira/SP is 3526902.","tell me the ibge id of Açailândia/MA":"The ibge id of Açailândia/MA is 2100055.","what is the ibge id of Guimarães/MA":"The ibge id of Guimarães/MA is 2104909.","what is the ibge id of Itaberaba/BA":"The ibge id of Itaberaba/BA is 2914703.","tell me the ibge id of São Simão/SP":"The ibge id of São Simão/SP is 3550902.","give the ibge id of Mariópolis/PR":"The ibge id of Mariópolis/PR is 4115309.","tell me the ibge id of Itaueira/PI":"The ibge id of Itaueira/PI is 2205102.","what is the ibge id of Franciscópolis/MG":"The ibge id of Franciscópolis/MG is 3126752.","give the ibge id of Chalé/MG":"The ibge id of Chalé/MG is 3116001.","give the ibge id of São Gabriel/BA":"The ibge id of São Gabriel/BA is 2929255.","what is the ibge id of Doresópolis/MG":"The ibge id of Doresópolis/MG is 3123403.","tell me the ibge id of Vitor Meireles/SC":"The ibge id of Vitor Meireles/SC is 4219358.","tell me the ibge id of Capão do Cipó/RS":"The ibge id of Capão do Cipó/RS is 4304655.","tell me the ibge id of São Miguel do Guamá/PA":"The ibge id of São Miguel do Guamá/PA is 1507607.","what is the ibge id of Sítio Novo/RN":"The ibge id of Sítio Novo/RN is 2413706.","tell me the ibge id of Coronel Pilar/RS":"The ibge id of Coronel Pilar/RS is 4305934.","tell me the ibge id of Piedade/SP":"The ibge id of Piedade/SP is 3537800.","give the ibge id of Matinha/MA":"The ibge id of Matinha/MA is 2106508.","tell me the ibge id of São João do Polêsine/RS":"The ibge id of São João do Polêsine/RS is 4318432.","what is the ibge id of João Neiva/ES":"The ibge id of João Neiva/ES is 3203130.","tell me the ibge id of Ivoti/RS":"The ibge id of Ivoti/RS is 4310801.","what is the ibge id of Nova Santa Rosa/PR":"The ibge id of Nova Santa Rosa/PR is 4117222.","what is the ibge id of Iracema/RR":"The ibge id of Iracema/RR is 1400282.","give the ibge id of Ourolândia/BA":"The ibge id of Ourolândia/BA is 2923357.","what is the ibge id of Milhã/CE":"The ibge id of Milhã/CE is 2308351.","what is the ibge id of Patu/RN":"The ibge id of Patu/RN is 2409308.","what is the ibge id of Dona Emma/SC":"The ibge id of Dona Emma/SC is 4205100.","give the ibge id of Dom Pedro de Alcântara/RS":"The ibge id of Dom Pedro de Alcântara/RS is 4306551.","tell me the ibge id of São Joaquim/SC":"The ibge id of São Joaquim/SC is 4216503.","tell me the ibge id of Apuarema/BA":"The ibge id of Apuarema/BA is 2901957.","tell me the ibge id of Pantano Grande/RS":"The ibge id of Pantano Grande/RS is 4313953.","tell me the ibge id of Torixoréu/MT":"The ibge id of Torixoréu/MT is 5108204.","tell me the ibge id of Tanguá/RJ":"The ibge id of Tanguá/RJ is 3305752.","what is the ibge id of Nova Veneza/SC":"The ibge id of Nova Veneza/SC is 4211603.","give the ibge id of Bonfinópolis/GO":"The ibge id of Bonfinópolis/GO is 5203559.","tell me the ibge id of São José do Seridó/RN":"The ibge id of São José do Seridó/RN is 2412401.","tell me the ibge id of Campo Alegre/SC":"The ibge id of Campo Alegre/SC is 4203303.","give the ibge id of Barrocas/BA":"The ibge id of Barrocas/BA is 2903276.","give the ibge id of São Gabriel do Oeste/MS":"The ibge id of São Gabriel do Oeste/MS is 5007695.","give the ibge id of São Francisco do Oeste/RN":"The ibge id of São Francisco do Oeste/RN is 2411908."}}},
{"id":"n-ab7e73a3","guard":[["has","ibge"]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"ibge"}]]],"mem":{"table":{"id of Santana da Vargem/MG":"The ibge id of Santana da Vargem/MG is 3158300.","id of Natividade da Serra/SP":"The ibge id of Natividade da Serra/SP is 3532306.","id of Imbé de Minas/MG":"The ibge id of Imbé de Minas/MG is 3130556.","id of Divinésia/MG":"The ibge id of Divinésia/MG is 3121902.","id of Riacho dos Cavalos/PB":"The ibge id of Riacho dos Cavalos/PB is 2512804.","id of Ametista do Sul/RS":"The ibge id of Ametista do Sul/RS is 4300646.","id of Combinado/TO":"The ibge id of Combinado/TO is 1705557.","id of Alto Garças/MT":"The ibge id of Alto Garças/MT is 5100409.","id of São Francisco do Sul/SC":"The ibge id of São Francisco do Sul/SC is 4216206.","id of Angical do Piauí/PI":"The ibge id of Angical do Piauí/PI is 2200608.","id of Buriti do Tocantins/TO":"The ibge id of Buriti do Tocantins/TO is 1703800.","id of São José do Jacuípe/BA":"The ibge id of São José do Jacuípe/BA is 2929370.","id of São José do Bonfim/PB":"The ibge id of São José do Bonfim/PB is 2514602.","id of Benevides/PA":"The ibge id of Benevides/PA is 1501501.","id of Cotiporã/RS":"The ibge id of Cotiporã/RS is 4305959.","id of Ananás/TO":"The ibge id of Ananás/TO is 1701002.","id of Guimarânia/MG":"The ibge id of Guimarânia/MG is 3128907.","id of Araioses/MA":"The ibge id of Araioses/MA is 2100907.","id of Cachoeira do Piriá/PA":"The ibge id of Cachoeira do Piriá/PA is 1501956.","id of São Domingos do Norte/ES":"The ibge id of São Domingos do Norte/ES is 3204658.","id of Bonfim/MG":"The ibge id of Bonfim/MG is 3108107.","id of Ipueiras/TO":"The ibge id of Ipueiras/TO is 1709807.","id of Batalha/AL":"The ibge id of Batalha/AL is 2700706.","id of Bom Repouso/MG":"The ibge id of Bom Repouso/MG is 3107901.","id of Sarapuí/SP":"The ibge id of Sarapuí/SP is 3551108.","id of Novo Jardim/TO":"The ibge id of Novo Jardim/TO is 1715259.","id of Bom Sucesso de Itararé/SP":"The ibge id of Bom Sucesso de Itararé/SP is 3507159.","id of Lajedão/BA":"The ibge id of Lajedão/BA is 2918902.","id of Ibirapitanga/BA":"The ibge id of Ibirapitanga/BA is 2912707.","id of Ingaí/MG":"The ibge id of Ingaí/MG is 3130804.","id of Tupãssi/PR":"The ibge id of Tupãssi/PR is 4127957.","id of Chupinguaia/RO":"The ibge id of Chupinguaia/RO is 1100924.","id of Piedade do Rio Grande/MG":"The ibge id of Piedade do Rio Grande/MG is 3150307.","id of Aral Moreira/MS":"The ibge id of Aral Moreira/MS is 5001243.","id of Dois Irmãos/RS":"The ibge id of Dois Irmãos/RS is 4306403.","id of Prainha/PA":"The ibge id of Prainha/PA is 1506005.","id of São João dos Patos/MA":"The ibge id of São João dos Patos/MA is 2111102.","id of Barueri/SP":"The ibge id of Barueri/SP is 3505708.","id of Lagoa do Ouro/PE":"The ibge id of Lagoa do Ouro/PE is 2608602.","id of Lafaiete Coutinho/BA":"The ibge id of Lafaiete Coutinho/BA is 2918704.","id of Guaíra/SP":"The ibge id of Guaíra/SP is 3517406.","id of Córrego Novo/MG":"The ibge id of Córrego Novo/MG is 3120003.","id of São Gonçalo do Amarante/RN":"The ibge id of São Gonçalo do Amarante/RN is 2412005.","id of Santana do Cariri/CE":"The ibge id of Santana do Cariri/CE is 2312106.","id of Lençóis Paulista/SP":"The ibge id of Lençóis Paulista/SP is 3526803.","id of São José do Xingu/MT":"The ibge id of São José do Xingu/MT is 5107354.","id of Santa Cruz de Goiás/GO":"The ibge id of Santa Cruz de Goiás/GO is 5219209.","id of Ernestina/RS":"The ibge id of Ernestina/RS is 4307054.","id of Gouvelândia/GO":"The ibge id of Gouvelândia/GO is 5209150.","id of Condado/PE":"The ibge id of Condado/PE is 2604601.","id of Major Gercino/SC":"The ibge id of Major Gercino/SC is 4210209.","id of Tabatinga/SP":"The ibge id of Tabatinga/SP is 3552700.","id of Jataúba/PE":"The ibge id of Jataúba/PE is 2608008.","id of Itacajá/TO":"The ibge id of Itacajá/TO is 1710508.","id of Várzea Alegre/CE":"The ibge id of Várzea Alegre/CE is 2314003.","id of Fortaleza dos Nogueiras/MA":"The ibge id of Fortaleza dos Nogueiras/MA is 2104107.","id of Martins Soares/MG":"The ibge id of Martins Soares/MG is 3140530.","id of Sonora/MS":"The ibge id of Sonora/MS is 5007935.","id of Ipameri/GO":"The ibge id of Ipameri/GO is 5210109.","id of Vargem Grande do Rio Pardo/MG":"The ibge id of Vargem Grande do Rio Pardo/MG is 3170651.","id of Limeira/SP":"The ibge id of Limeira/SP is 3526902.","id of Açailândia/MA":"The ibge id of Açailândia/MA is 2100055.","id of Guimarães/MA":"The ibge id of Guimarães/MA is 2104909.","id of Itaberaba/BA":"The ibge id of Itaberaba/BA is 2914703.","id of São Simão/SP":"The ibge id of São Simão/SP is 3550902.","id of Mariópolis/PR":"The ibge id of Mariópolis/PR is 4115309.","id of Itaueira/PI":"The ibge id of Itaueira/PI is 2205102.","id of Franciscópolis/MG":"The ibge id of Franciscópolis/MG is 3126752.","id of Chalé/MG":"The ibge id of Chalé/MG is 3116001.","id of São Gabriel/BA":"The ibge id of São Gabriel/BA is 2929255.","id of Doresópolis/MG":"The ibge id of Doresópolis/MG is 3123403.","id of Vitor Meireles/SC":"The ibge id of Vitor Meireles/SC is 4219358.","id of Capão do Cipó/RS":"The ibge id of Capão do Cipó/RS is 4304655.","id of São Miguel do Guamá/PA":"The ibge id of São Miguel do Guamá/PA is 1507607.","id of Sítio Novo/RN":"The ibge id of Sítio Novo/RN is 2413706.","id of Coronel Pilar/RS":"The ibge id of Coronel Pilar/RS is 4305934.","id of Piedade/SP":"The ibge id of Piedade/SP is 3537800.","id of Matinha/MA":"The ibge id of Matinha/MA is 2106508.","id of São João do Polêsine/RS":"The ibge id of São João do Polêsine/RS is 4318432.","id of João Neiva/ES":"The ibge id of João Neiva/ES is 3203130.","id of Ivoti/RS":"The ibge id of Ivoti/RS is 4310801.","id of Nova Santa Rosa/PR":"The ibge id of Nova Santa Rosa/PR is 4117222.","id of Iracema/RR":"The ibge id of Iracema/RR is 1400282.","id of Ourolândia/BA":"The ibge id of Ourolândia/BA is 2923357.","id of Milhã/CE":"The ibge id of Milhã/CE is 2308351.","id of Patu/RN":"The ibge id of Patu/RN is 2409308.","id of Dona Emma/SC":"The ibge id of Dona Emma/SC is 4205100.","id of Dom Pedro de Alcântara/RS":"The ibge id of Dom Pedro de Alcântara/RS is 4306551.","id of São Joaquim/SC":"The ibge id of São Joaquim/SC is 4216503.","id of Apuarema/BA":"The ibge id of Apuarema/BA is 2901957.","id of Pantano Grande/RS":"The ibge id of Pantano Grande/RS is 4313953.","id of Torixoréu/MT":"The ibge id of Torixoréu/MT is 5108204.","id of Tanguá/RJ":"The ibge id of Tanguá/RJ is 3305752.","id of Nova Veneza/SC":"The ibge id of Nova Veneza/SC is 4211603.","id of Bonfinópolis/GO":"The ibge id of Bonfinópolis/GO is 5203559.","id of São José do Seridó/RN":"The ibge id of São José do Seridó/RN is 2412401.","id of Campo Alegre/SC":"The ibge id of Campo Alegre/SC is 4203303.","id of Barrocas/BA":"The ibge id of Barrocas/BA is 2903276.","id of São Gabriel do Oeste/MS":"The ibge id of São Gabriel do Oeste/MS is 5007695.","id of São Francisco do Oeste/RN":"The ibge id of São Francisco do Oeste/RN is 2411908."}}},
{"id":"n-f034d6de","guard":[["has","ibge"]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"of"}]]],"mem":{"table":{"Santana da Vargem/MG":"The ibge id of Santana da Vargem/MG is 3158300.","Natividade da Serra/SP":"The ibge id of Natividade da Serra/SP is 3532306.","Imbé de Minas/MG":"The ibge id of Imbé de Minas/MG is 3130556.","Divinésia/MG":"The ibge id of Divinésia/MG is 3121902.","Riacho dos Cavalos/PB":"The ibge id of Riacho dos Cavalos/PB is 2512804.","Ametista do Sul/RS":"The ibge id of Ametista do Sul/RS is 4300646.","Combinado/TO":"The ibge id of Combinado/TO is 1705557.","Alto Garças/MT":"The ibge id of Alto Garças/MT is 5100409.","São Francisco do Sul/SC":"The ibge id of São Francisco do Sul/SC is 4216206.","Angical do Piauí/PI":"The ibge id of Angical do Piauí/PI is 2200608.","Buriti do Tocantins/TO":"The ibge id of Buriti do Tocantins/TO is 1703800.","São José do Jacuípe/BA":"The ibge id of São José do Jacuípe/BA is 2929370.","São José do Bonfim/PB":"The ibge id of São José do Bonfim/PB is 2514602.","Benevides/PA":"The ibge id of Benevides/PA is 1501501.","Cotiporã/RS":"The ibge id of Cotiporã/RS is 4305959.","Ananás/TO":"The ibge id of Ananás/TO is 1701002.","Guimarânia/MG":"The ibge id of Guimarânia/MG is 3128907.","Araioses/MA":"The ibge id of Araioses/MA is 2100907.","Cachoeira do Piriá/PA":"The ibge id of Cachoeira do Piriá/PA is 1501956.","São Domingos do Norte/ES":"The ibge id of São Domingos do Norte/ES is 3204658.","Bonfim/MG":"The ibge id of Bonfim/MG is 3108107.","Ipueiras/TO":"The ibge id of Ipueiras/TO is 1709807.","Batalha/AL":"The ibge id of Batalha/AL is 2700706.","Bom Repouso/MG":"The ibge id of Bom Repouso/MG is 3107901.","Sarapuí/SP":"The ibge id of Sarapuí/SP is 3551108.","Novo Jardim/TO":"The ibge id of Novo Jardim/TO is 1715259.","Bom Sucesso de Itararé/SP":"The ibge id of Bom Sucesso de Itararé/SP is 3507159.","Lajedão/BA":"The ibge id of Lajedão/BA is 2918902.","Ibirapitanga/BA":"The ibge id of Ibirapitanga/BA is 2912707.","Ingaí/MG":"The ibge id of Ingaí/MG is 3130804.","Tupãssi/PR":"The ibge id of Tupãssi/PR is 4127957.","Chupinguaia/RO":"The ibge id of Chupinguaia/RO is 1100924.","Piedade do Rio Grande/MG":"The ibge id of Piedade do Rio Grande/MG is 3150307.","Aral Moreira/MS":"The ibge id of Aral Moreira/MS is 5001243.","Dois Irmãos/RS":"The ibge id of Dois Irmãos/RS is 4306403.","Prainha/PA":"The ibge id of Prainha/PA is 1506005.","São João dos Patos/MA":"The ibge id of São João dos Patos/MA is 2111102.","Barueri/SP":"The ibge id of Barueri/SP is 3505708.","Lagoa do Ouro/PE":"The ibge id of Lagoa do Ouro/PE is 2608602.","Lafaiete Coutinho/BA":"The ibge id of Lafaiete Coutinho/BA is 2918704.","Guaíra/SP":"The ibge id of Guaíra/SP is 3517406.","Córrego Novo/MG":"The ibge id of Córrego Novo/MG is 3120003.","São Gonçalo do Amarante/RN":"The ibge id of São Gonçalo do Amarante/RN is 2412005.","Santana do Cariri/CE":"The ibge id of Santana do Cariri/CE is 2312106.","Lençóis Paulista/SP":"The ibge id of Lençóis Paulista/SP is 3526803.","São José do Xingu/MT":"The ibge id of São José do Xingu/MT is 5107354.","Santa Cruz de Goiás/GO":"The ibge id of Santa Cruz de Goiás/GO is 5219209.","Ernestina/RS":"The ibge id of Ernestina/RS is 4307054.","Gouvelândia/GO":"The ibge id of Gouvelândia/GO is 5209150.","Condado/PE":"The ibge id of Condado/PE is 2604601.","Major Gercino/SC":"The ibge id of Major Gercino/SC is 4210209.","Tabatinga/SP":"The ibge id of Tabatinga/SP is 3552700.","Jataúba/PE":"The ibge id of Jataúba/PE is 2608008.","Itacajá/TO":"The ibge id of Itacajá/TO is 1710508.","Várzea Alegre/CE":"The ibge id of Várzea Alegre/CE is 2314003.","Fortaleza dos Nogueiras/MA":"The ibge id of Fortaleza dos Nogueiras/MA is 2104107.","Martins Soares/MG":"The ibge id of Martins Soares/MG is 3140530.","Sonora/MS":"The ibge id of Sonora/MS is 5007935.","Ipameri/GO":"The ibge id of Ipameri/GO is 5210109.","Vargem Grande do Rio Pardo/MG":"The ibge id of Vargem Grande do Rio Pardo/MG is 3170651.","Limeira/SP":"The ibge id of Limeira/SP is 3526902.","Açailândia/MA":"The ibge id of Açailândia/MA is 2100055.","Guimarães/MA":"The ibge id of Guimarães/MA is 2104909.","Itaberaba/BA":"The ibge id of Itaberaba/BA is 2914703.","São Simão/SP":"The ibge id of São Simão/SP is 3550902.","Mariópolis/PR":"The ibge id of Mariópolis/PR is 4115309.","Itaueira/PI":"The ibge id of Itaueira/PI is 2205102.","Franciscópolis/MG":"The ibge id of Franciscópolis/MG is 3126752.","Chalé/MG":"The ibge id of Chalé/MG is 3116001.","São Gabriel/BA":"The ibge id of São Gabriel/BA is 2929255.","Doresópolis/MG":"The ibge id of Doresópolis/MG is 3123403.","Vitor Meireles/SC":"The ibge id of Vitor Meireles/SC is 4219358.","Capão do Cipó/RS":"The ibge id of Capão do Cipó/RS is 4304655.","São Miguel do Guamá/PA":"The ibge id of São Miguel do Guamá/PA is 1507607.","Sítio Novo/RN":"The ibge id of Sítio Novo/RN is 2413706.","Coronel Pilar/RS":"The ibge id of Coronel Pilar/RS is 4305934.","Piedade/SP":"The ibge id of Piedade/SP is 3537800.","Matinha/MA":"The ibge id of Matinha/MA is 2106508.","São João do Polêsine/RS":"The ibge id of São João do Polêsine/RS is 4318432.","João Neiva/ES":"The ibge id of João Neiva/ES is 3203130.","Ivoti/RS":"The ibge id of Ivoti/RS is 4310801.","Nova Santa Rosa/PR":"The ibge id of Nova Santa Rosa/PR is 4117222.","Iracema/RR":"The ibge id of Iracema/RR is 1400282.","Ourolândia/BA":"The ibge id of Ourolândia/BA is 2923357.","Milhã/CE":"The ibge id of Milhã/CE is 2308351.","Patu/RN":"The ibge id of Patu/RN is 2409308.","Dona Emma/SC":"The ibge id of Dona Emma/SC is 4205100.","Dom Pedro de Alcântara/RS":"The ibge id of Dom Pedro de Alcântara/RS is 4306551.","São Joaquim/SC":"The ibge id of São Joaquim/SC is 4216503.","Apuarema/BA":"The ibge id of Apuarema/BA is 2901957.","Pantano Grande/RS":"The ibge id of Pantano Grande/RS is 4313953.","Torixoréu/MT":"The ibge id of Torixoréu/MT is 5108204.","Tanguá/RJ":"The ibge id of Tanguá/RJ is 3305752.","Nova Veneza/SC":"The ibge id of Nova Veneza/SC is 4211603.","Bonfinópolis/GO":"The ibge id of Bonfinópolis/GO is 5203559.","São José do Seridó/RN":"The ibge id of São José do Seridó/RN is 2412401.","Campo Alegre/SC":"The ibge id of Campo Alegre/SC is 4203303.","Barrocas/BA":"The ibge id of Barrocas/BA is 2903276.","São Gabriel do Oeste/MS":"The ibge id of São Gabriel do Oeste/MS is 5007695.","São Francisco do Oeste/RN":"The ibge id of São Francisco do Oeste/RN is 2411908."}}},
{"id":"n-54f5445e","guard":[["has","ibge"]],"pyramid":["render.str",["memory.lookup",["sense.after",{"lit":"is"}]]],"mem":{"table":{"the ibge id of Santana da Vargem/MG":"The ibge id of Santana da Vargem/MG is 3158300.","the ibge id of Divinésia/MG":"The ibge id of Divinésia/MG is 3121902.","the ibge id of Combinado/TO":"The ibge id of Combinado/TO is 1705557.","the ibge id of Alto Garças/MT":"The ibge id of Alto Garças/MT is 5100409.","the ibge id of Benevides/PA":"The ibge id of Benevides/PA is 1501501.","the ibge id of Batalha/AL":"The ibge id of Batalha/AL is 2700706.","the ibge id of Sarapuí/SP":"The ibge id of Sarapuí/SP is 3551108.","the ibge id of Lajedão/BA":"The ibge id of Lajedão/BA is 2918902.","the ibge id of Chupinguaia/RO":"The ibge id of Chupinguaia/RO is 1100924.","the ibge id of Prainha/PA":"The ibge id of Prainha/PA is 1506005.","the ibge id of Lagoa do Ouro/PE":"The ibge id of Lagoa do Ouro/PE is 2608602.","the ibge id of São Gonçalo do Amarante/RN":"The ibge id of São Gonçalo do Amarante/RN is 2412005.","the ibge id of Santana do Cariri/CE":"The ibge id of Santana do Cariri/CE is 2312106.","the ibge id of Lençóis Paulista/SP":"The ibge id of Lençóis Paulista/SP is 3526803.","the ibge id of Ernestina/RS":"The ibge id of Ernestina/RS is 4307054.","the ibge id of Gouvelândia/GO":"The ibge id of Gouvelândia/GO is 5209150.","the ibge id of Major Gercino/SC":"The ibge id of Major Gercino/SC is 4210209.","the ibge id of Tabatinga/SP":"The ibge id of Tabatinga/SP is 3552700.","the ibge id of Jataúba/PE":"The ibge id of Jataúba/PE is 2608008.","the ibge id of Várzea Alegre/CE":"The ibge id of Várzea Alegre/CE is 2314003.","the ibge id of Martins Soares/MG":"The ibge id of Martins Soares/MG is 3140530.","the ibge id of Sonora/MS":"The ibge id of Sonora/MS is 5007935.","the ibge id of Guimarães/MA":"The ibge id of Guimarães/MA is 2104909.","the ibge id of Itaberaba/BA":"The ibge id of Itaberaba/BA is 2914703.","the ibge id of Franciscópolis/MG":"The ibge id of Franciscópolis/MG is 3126752.","the ibge id of Doresópolis/MG":"The ibge id of Doresópolis/MG is 3123403.","the ibge id of Sítio Novo/RN":"The ibge id of Sítio Novo/RN is 2413706.","the ibge id of João Neiva/ES":"The ibge id of João Neiva/ES is 3203130.","the ibge id of Nova Santa Rosa/PR":"The ibge id of Nova Santa Rosa/PR is 4117222.","the ibge id of Iracema/RR":"The ibge id of Iracema/RR is 1400282.","the ibge id of Milhã/CE":"The ibge id of Milhã/CE is 2308351.","the ibge id of Patu/RN":"The ibge id of Patu/RN is 2409308.","the ibge id of Dona Emma/SC":"The ibge id of Dona Emma/SC is 4205100.","the ibge id of Nova Veneza/SC":"The ibge id of Nova Veneza/SC is 4211603."}}},
{"id":"n-01e6662d","guard":[["hasAny",["ibge","id","piedadesp"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Piedade/SP":"The ibge id of Piedade/SP is 3537800."}}},
{"id":"n-05892e33","guard":[["hasAny",["ibge","id","ourolândiaba"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Ourolândia/BA":"The ibge id of Ourolândia/BA is 2923357."}}},
{"id":"n-084ae6d4","guard":[["hasAny",["franciscópolismg","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Franciscópolis/MG":"The ibge id of Franciscópolis/MG is 3126752."}}},
{"id":"n-09f9d395","guard":[["hasAny",["ametista","ibge","id","sulrs"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Ametista do Sul/RS":"The ibge id of Ametista do Sul/RS is 4300646."}}},
{"id":"n-0aa1497d","guard":[["hasAny",["bonfinópolisgo","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Bonfinópolis/GO":"The ibge id of Bonfinópolis/GO is 5203559."}}},
{"id":"n-0aa3c580","guard":[["hasAny",["gouvelândiago","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Gouvelândia/GO":"The ibge id of Gouvelândia/GO is 5209150."}}},
{"id":"n-0af20053","guard":[["hasAny",["alegresc","campo","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Campo Alegre/SC":"The ibge id of Campo Alegre/SC is 4203303."}}},
{"id":"n-0c869ffb","guard":[["hasAny",["guaírasp","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Guaíra/SP":"The ibge id of Guaíra/SP is 3517406."}}},
{"id":"n-0e9ede8c","guard":[["hasAny",["ibge","id","joão","neivaes"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of João Neiva/ES":"The ibge id of João Neiva/ES is 3203130."}}},
{"id":"n-13dfed06","guard":[["hasAny",["dona","emmasc","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Dona Emma/SC":"The ibge id of Dona Emma/SC is 4205100."}}},
{"id":"n-15441d3b","guard":[["hasAny",["ibge","id","mariópolispr"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Mariópolis/PR":"The ibge id of Mariópolis/PR is 4115309."}}},
{"id":"n-155d159c","guard":[["hasAny",["gabrielba","ibge","id","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of São Gabriel/BA":"The ibge id of São Gabriel/BA is 2929255."}}},
{"id":"n-190cecd6","guard":[["hasAny",["amarantern","gonçalo","ibge","id","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of São Gonçalo do Amarante/RN":"The ibge id of São Gonçalo do Amarante/RN is 2412005."}}},
{"id":"n-1c3ade68","guard":[["hasAny",["ibge","id","lagoa","ourope"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Lagoa do Ouro/PE":"The ibge id of Lagoa do Ouro/PE is 2608602."}}},
{"id":"n-1ded1183","guard":[["hasAny",["ibge","id","ingaímg"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Ingaí/MG":"The ibge id of Ingaí/MG is 3130804."}}},
{"id":"n-1fe6c0f6","guard":[["hasAny",["bonfimpb","ibge","id","josé","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São José do Bonfim/PB":"The ibge id of São José do Bonfim/PB is 2514602."}}},
{"id":"n-252a961a","guard":[["hasAny",["ernestinars","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Ernestina/RS":"The ibge id of Ernestina/RS is 4307054."}}},
{"id":"n-267f8a6d","guard":[["hasAny",["dos","fortaleza","ibge","id","nogueirasma"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Fortaleza dos Nogueiras/MA":"The ibge id of Fortaleza dos Nogueiras/MA is 2104107."}}},
{"id":"n-2fea5e58","guard":[["hasAny",["divinésiamg","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Divinésia/MG":"The ibge id of Divinésia/MG is 3121902."}}},
{"id":"n-301af77b","guard":[["hasAny",["gabriel","ibge","id","oestems","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of São Gabriel do Oeste/MS":"The ibge id of São Gabriel do Oeste/MS is 5007695."}}},
{"id":"n-3127ae55","guard":[["hasAny",["francisco","ibge","id","sulsc","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of São Francisco do Sul/SC":"The ibge id of São Francisco do Sul/SC is 4216206."}}},
{"id":"n-328135c7","guard":[["hasAny",["barrocasba","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Barrocas/BA":"The ibge id of Barrocas/BA is 2903276."}}},
{"id":"n-330c8a5c","guard":[["hasAny",["bom","de","ibge","id","itararésp","sucesso"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Bom Sucesso de Itararé/SP":"The ibge id of Bom Sucesso de Itararé/SP is 3507159."}}},
{"id":"n-38a569c7","guard":[["hasAny",["ibge","id","torixoréumt"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Torixoréu/MT":"The ibge id of Torixoréu/MT is 5108204."}}},
{"id":"n-3a4fa0a2","guard":[["hasAny",["ibge","id","lençóis","paulistasp"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Lençóis Paulista/SP":"The ibge id of Lençóis Paulista/SP is 3526803."}}},
{"id":"n-43009336","guard":[["hasAny",["grande","ibge","id","pardomg","rio","vargem"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Vargem Grande do Rio Pardo/MG":"The ibge id of Vargem Grande do Rio Pardo/MG is 3170651."}}},
{"id":"n-47f2cb9b","guard":[["hasAny",["ibge","id","novorn","sítio"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Sítio Novo/RN":"The ibge id of Sítio Novo/RN is 2413706."}}},
{"id":"n-4d400938","guard":[["hasAny",["grandemg","ibge","id","piedade","rio"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Piedade do Rio Grande/MG":"The ibge id of Piedade do Rio Grande/MG is 3150307."}}},
{"id":"n-4f2c7128","guard":[["hasAny",["aral","ibge","id","moreirams"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Aral Moreira/MS":"The ibge id of Aral Moreira/MS is 5001243."}}},
{"id":"n-5241d7fb","guard":[["hasAny",["gercinosc","ibge","id","major"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Major Gercino/SC":"The ibge id of Major Gercino/SC is 4210209."}}},
{"id":"n-5365d09a","guard":[["hasAny",["doresópolismg","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Doresópolis/MG":"The ibge id of Doresópolis/MG is 3123403."}}},
{"id":"n-56bfb7b8","guard":[["hasAny",["cotiporãrs","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Cotiporã/RS":"The ibge id of Cotiporã/RS is 4305959."}}},
{"id":"n-593b2b31","guard":[["hasAny",["córrego","ibge","id","novomg"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Córrego Novo/MG":"The ibge id of Córrego Novo/MG is 3120003."}}},
{"id":"n-59ca51e5","guard":[["hasAny",["chalémg","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Chalé/MG":"The ibge id of Chalé/MG is 3116001."}}},
{"id":"n-5a92cb19","guard":[["hasAny",["alto","garçasmt","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Alto Garças/MT":"The ibge id of Alto Garças/MT is 5100409."}}},
{"id":"n-5af71b6b","guard":[["hasAny",["ibge","id","iracemarr"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Iracema/RR":"The ibge id of Iracema/RR is 1400282."}}},
{"id":"n-5d454ca9","guard":[["hasAny",["ibge","id","jardimto","novo"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Novo Jardim/TO":"The ibge id of Novo Jardim/TO is 1715259."}}},
{"id":"n-5f08583c","guard":[["hasAny",["apuaremaba","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Apuarema/BA":"The ibge id of Apuarema/BA is 2901957."}}},
{"id":"n-5f847993","guard":[["hasAny",["de","ibge","id","imbé","minasmg"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Imbé de Minas/MG":"The ibge id of Imbé de Minas/MG is 3130556."}}},
{"id":"n-62ff14c0","guard":[["hasAny",["ibge","id","matinhama"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Matinha/MA":"The ibge id of Matinha/MA is 2106508."}}},
{"id":"n-6bd4c377","guard":[["hasAny",["ibge","id","itaberababa"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Itaberaba/BA":"The ibge id of Itaberaba/BA is 2914703."}}},
{"id":"n-6ebace7c","guard":[["hasAny",["ibge","id","josé","seridórn","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São José do Seridó/RN":"The ibge id of São José do Seridó/RN is 2412401."}}},
{"id":"n-728f212e","guard":[["hasAny",["ibge","id","ivotirs"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Ivoti/RS":"The ibge id of Ivoti/RS is 4310801."}}},
{"id":"n-7781c4e5","guard":[["hasAny",["bom","ibge","id","repousomg"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Bom Repouso/MG":"The ibge id of Bom Repouso/MG is 3107901."}}},
{"id":"n-7997ba4a","guard":[["hasAny",["ibge","id","nova","rosapr","santa"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Nova Santa Rosa/PR":"The ibge id of Nova Santa Rosa/PR is 4117222."}}},
{"id":"n-7bc3cc89","guard":[["hasAny",["buriti","ibge","id","tocantinsto"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Buriti do Tocantins/TO":"The ibge id of Buriti do Tocantins/TO is 1703800."}}},
{"id":"n-7df9e9c3","guard":[["hasAny",["dois","ibge","id","irmãosrs"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Dois Irmãos/RS":"The ibge id of Dois Irmãos/RS is 4306403."}}},
{"id":"n-804bec11","guard":[["hasAny",["cavalospb","dos","ibge","id","riacho"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Riacho dos Cavalos/PB":"The ibge id of Riacho dos Cavalos/PB is 2512804."}}},
{"id":"n-84542a44","guard":[["hasAny",["ibge","id","jacuípeba","josé","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of São José do Jacuípe/BA":"The ibge id of São José do Jacuípe/BA is 2929370."}}},
{"id":"n-851a898b","guard":[["hasAny",["alegrece","ibge","id","várzea"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Várzea Alegre/CE":"The ibge id of Várzea Alegre/CE is 2314003."}}},
{"id":"n-87824578","guard":[["hasAny",["caririce","ibge","id","santana"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Santana do Cariri/CE":"The ibge id of Santana do Cariri/CE is 2312106."}}},
{"id":"n-8805d6fd","guard":[["hasAny",["ibge","id","josé","são","xingumt"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of São José do Xingu/MT":"The ibge id of São José do Xingu/MT is 5107354."}}},
{"id":"n-8a7ebc1b","guard":[["hasAny",["guimarâniamg","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Guimarânia/MG":"The ibge id of Guimarânia/MG is 3128907."}}},
{"id":"n-8b7b7de3","guard":[["hasAny",["ibge","id","sonorams"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Sonora/MS":"The ibge id of Sonora/MS is 5007935."}}},
{"id":"n-8d6ab5f1","guard":[["hasAny",["chupinguaiaro","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Chupinguaia/RO":"The ibge id of Chupinguaia/RO is 1100924."}}},
{"id":"n-8dc40e41","guard":[["hasAny",["ibge","id","joão","polêsiners","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São João do Polêsine/RS":"The ibge id of São João do Polêsine/RS is 4318432."}}},
{"id":"n-90a670ff","guard":[["hasAny",["alcântarars","de","dom","ibge","id","pedro"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Dom Pedro de Alcântara/RS":"The ibge id of Dom Pedro de Alcântara/RS is 4306551."}}},
{"id":"n-91b686a5","guard":[["hasAny",["ibge","id","paturn"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Patu/RN":"The ibge id of Patu/RN is 2409308."}}},
{"id":"n-940d5901","guard":[["hasAny",["ibge","id","prainhapa"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Prainha/PA":"The ibge id of Prainha/PA is 1506005."}}},
{"id":"n-9805d012","guard":[["hasAny",["granders","ibge","id","pantano"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Pantano Grande/RS":"The ibge id of Pantano Grande/RS is 4313953."}}},
{"id":"n-98cb291e","guard":[["hasAny",["cachoeira","ibge","id","piriápa"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Cachoeira do Piriá/PA":"The ibge id of Cachoeira do Piriá/PA is 1501956."}}},
{"id":"n-9a068b85","guard":[["hasAny",["batalhaal","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Batalha/AL":"The ibge id of Batalha/AL is 2700706."}}},
{"id":"n-9a9a056b","guard":[["hasAny",["ibge","id","limeirasp"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Limeira/SP":"The ibge id of Limeira/SP is 3526902."}}},
{"id":"n-a0923e39","guard":[["hasAny",["ibge","id","sarapuísp"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Sarapuí/SP":"The ibge id of Sarapuí/SP is 3551108."}}},
{"id":"n-a0a5a534","guard":[["hasAny",["ibge","id","lajedãoba"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Lajedão/BA":"The ibge id of Lajedão/BA is 2918902."}}},
{"id":"n-a0ffc287","guard":[["hasAny",["angical","ibge","id","piauípi"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Angical do Piauí/PI":"The ibge id of Angical do Piauí/PI is 2200608."}}},
{"id":"n-a5178de8","guard":[["hasAny",["guamápa","ibge","id","miguel","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São Miguel do Guamá/PA":"The ibge id of São Miguel do Guamá/PA is 1507607."}}},
{"id":"n-a66c5c77","guard":[["hasAny",["bonfimmg","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Bonfim/MG":"The ibge id of Bonfim/MG is 3108107."}}},
{"id":"n-a87402ab","guard":[["hasAny",["ibge","id","nova","venezasc"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Nova Veneza/SC":"The ibge id of Nova Veneza/SC is 4211603."}}},
{"id":"n-ac9ee70a","guard":[["hasAny",["coronel","ibge","id","pilarrs"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Coronel Pilar/RS":"The ibge id of Coronel Pilar/RS is 4305934."}}},
{"id":"n-ad46ce3a","guard":[["hasAny",["domingos","ibge","id","nortees","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of São Domingos do Norte/ES":"The ibge id of São Domingos do Norte/ES is 3204658."}}},
{"id":"n-b49dd7d6","guard":[["hasAny",["da","ibge","id","santana","vargemmg"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Santana da Vargem/MG":"The ibge id of Santana da Vargem/MG is 3158300."}}},
{"id":"n-b63ab3fa","guard":[["hasAny",["ibge","id","tabatingasp"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Tabatinga/SP":"The ibge id of Tabatinga/SP is 3552700."}}},
{"id":"n-b647bb21","guard":[["hasAny",["araiosesma","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Araioses/MA":"The ibge id of Araioses/MA is 2100907."}}},
{"id":"n-b7e8c40f","guard":[["hasAny",["capão","cipórs","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Capão do Cipó/RS":"The ibge id of Capão do Cipó/RS is 4304655."}}},
{"id":"n-bc0c30f7","guard":[["hasAny",["ibge","id","jataúbape"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Jataúba/PE":"The ibge id of Jataúba/PE is 2608008."}}},
{"id":"n-c911e132","guard":[["hasAny",["coutinhoba","ibge","id","lafaiete"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Lafaiete Coutinho/BA":"The ibge id of Lafaiete Coutinho/BA is 2918704."}}},
{"id":"n-ca765790","guard":[["hasAny",["ibge","id","simãosp","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São Simão/SP":"The ibge id of São Simão/SP is 3550902."}}},
{"id":"n-ccbf1109","guard":[["hasAny",["ibge","id","itacajáto"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Itacajá/TO":"The ibge id of Itacajá/TO is 1710508."}}},
{"id":"n-cfb6d665","guard":[["hasAny",["ibge","id","ipueirasto"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Ipueiras/TO":"The ibge id of Ipueiras/TO is 1709807."}}},
{"id":"n-d10c40dc","guard":[["hasAny",["ibge","id","meirelessc","vitor"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Vitor Meireles/SC":"The ibge id of Vitor Meireles/SC is 4219358."}}},
{"id":"n-d15228f2","guard":[["hasAny",["ibge","ibirapitangaba","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Ibirapitanga/BA":"The ibge id of Ibirapitanga/BA is 2912707."}}},
{"id":"n-d2c5972e","guard":[["hasAny",["da","ibge","id","natividade","serrasp"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Natividade da Serra/SP":"The ibge id of Natividade da Serra/SP is 3532306."}}},
{"id":"n-d5e0d66d","guard":[["hasAny",["ibge","id","ipamerigo"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Ipameri/GO":"The ibge id of Ipameri/GO is 5210109."}}},
{"id":"n-dbeb725b","guard":[["hasAny",["ibge","id","tanguárj"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Tanguá/RJ":"The ibge id of Tanguá/RJ is 3305752."}}},
{"id":"n-de91c552","guard":[["hasAny",["cruz","de","goiásgo","ibge","id","santa"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Santa Cruz de Goiás/GO":"The ibge id of Santa Cruz de Goiás/GO is 5219209."}}},
{"id":"n-e38ede48","guard":[["hasAny",["ibge","id","tupãssipr"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Tupãssi/PR":"The ibge id of Tupãssi/PR is 4127957."}}},
{"id":"n-e513a4a1","guard":[["hasAny",["ibge","id","milhãce"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Milhã/CE":"The ibge id of Milhã/CE is 2308351."}}},
{"id":"n-e6a7bbcd","guard":[["hasAny",["combinadoto","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Combinado/TO":"The ibge id of Combinado/TO is 1705557."}}},
{"id":"n-e7c84788","guard":[["hasAny",["ibge","id","martins","soaresmg"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Martins Soares/MG":"The ibge id of Martins Soares/MG is 3140530."}}},
{"id":"n-e96856ff","guard":[["hasAny",["ananásto","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Ananás/TO":"The ibge id of Ananás/TO is 1701002."}}},
{"id":"n-f1b61800","guard":[["hasAny",["benevidespa","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Benevides/PA":"The ibge id of Benevides/PA is 1501501."}}},
{"id":"n-f33d9822","guard":[["hasAny",["dos","ibge","id","joão","patosma","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of São João dos Patos/MA":"The ibge id of São João dos Patos/MA is 2111102."}}},
{"id":"n-f4a93175","guard":[["hasAny",["baruerisp","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of Barueri/SP":"The ibge id of Barueri/SP is 3505708."}}},
{"id":"n-f593d91c","guard":[["hasAny",["guimarãesma","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"what is the ibge id of Guimarães/MA":"The ibge id of Guimarães/MA is 2104909."}}},
{"id":"n-f618e1d4","guard":[["hasAny",["francisco","ibge","id","oestern","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"give the ibge id of São Francisco do Oeste/RN":"The ibge id of São Francisco do Oeste/RN is 2411908."}}},
{"id":"n-f8929f4a","guard":[["hasAny",["ibge","id","itaueirapi"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Itaueira/PI":"The ibge id of Itaueira/PI is 2205102."}}},
{"id":"n-fa500acb","guard":[["hasAny",["açailândiama","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Açailândia/MA":"The ibge id of Açailândia/MA is 2100055."}}},
{"id":"n-fbad0a72","guard":[["hasAny",["ibge","id","joaquimsc","são"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São Joaquim/SC":"The ibge id of São Joaquim/SC is 4216503."}}},
{"id":"n-fd3ad9a7","guard":[["hasAny",["condadope","ibge","id"]]],"pyramid":["render.str",["memory.lookup",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Condado/PE":"The ibge id of Condado/PE is 2604601."}}},
{"id":"n-00528d76","guard":[["has","batalhaal"],["has","what"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2700706."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-0278ed64","guard":[["has","ametista"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4300646."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-02d951fe","guard":[["has","coronel"],["has","tell"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4305934."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-05bbc665","guard":[["has","barrocasba"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Barrocas/BA is 2903276."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-07b9e788","guard":[["has","patosma"],["has","give"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2111102."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-097b8cec","guard":[["has","lajedãoba"],["has","what"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2918902."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-09ffc687","guard":[["has","natividade"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Natividade da Serra/SP is 3532306."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-0bbdbc26","guard":[["has","ipueirasto"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1709807."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-0f3d9c21","guard":[["has","cotiporãrs"],["has","give"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4305959."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-10c428cf","guard":[["has","gabrielba"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2929255."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-13455a83","guard":[["has","oestern"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2411908."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-1595621c","guard":[["has","guimarãesma"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2104909."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-1726691e","guard":[["has","angical"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2200608."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-17a08226","guard":[["has","imbé"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3130556."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-17aa2312","guard":[["has","doresópolismg"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3123403."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-18d27562","guard":[["has","bonfimpb"],["has","tell"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2514602."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-1b2dac4c","guard":[["has","itaueirapi"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2205102."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-1fb65ffc","guard":[["has","alegrece"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2314003."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-21afa691","guard":[["has","neivaes"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3203130."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2487a742","guard":[["has","vargemmg"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3158300."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-24d1ae38","guard":[["has","alegresc"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4203303."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-26a19e9c","guard":[["has","bonfinópolisgo"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Bonfinópolis/GO is 5203559."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-292a2feb","guard":[["has","dona"],["has","what"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4205100."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2af35458","guard":[["has","caririce"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2312106."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2e04df1d","guard":[["has","granders"],["has","tell"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4313953."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-300fda7e","guard":[["has","imbé"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Imbé de Minas/MG is 3130556."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-322cd306","guard":[["has","joaquimsc"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4216503."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-32fec1c5","guard":[["has","itaberababa"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2914703."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-37af3d69","guard":[["has","matinhama"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2106508."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-3ba261a0","guard":[["has","ibirapitangaba"],["has","ibge"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Ibirapitanga/BA is 2912707."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-3baffee6","guard":[["has","natividade"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3532306."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-3bea25dd","guard":[["has","mariópolispr"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4115309."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-3c377c2b","guard":[["has","repousomg"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Bom Repouso/MG is 3107901."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-3db4effa","guard":[["has","gabrielba"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São Gabriel/BA is 2929255."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-3e12e65a","guard":[["has","guaírasp"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3517406."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-3fa5ed33","guard":[["has","coutinhoba"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Lafaiete Coutinho/BA is 2918704."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-41261256","guard":[["has","amarantern"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2412005."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-4361a8d1","guard":[["has","barrocasba"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2903276."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-44169047","guard":[["has","jacuípeba"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São José do Jacuípe/BA is 2929370."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-4443c59a","guard":[["has","itararésp"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3507159."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-44fe73eb","guard":[["has","ourolândiaba"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Ourolândia/BA is 2923357."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-458997de","guard":[["has","ipamerigo"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 5210109."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-47705e03","guard":[["has","gabriel"],["has","do"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São Gabriel do Oeste/MS is 5007695."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-488d82ec","guard":[["has","martins"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3140530."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-4ecb5109","guard":[["has","jardimto"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1715259."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-4fa7bba2","guard":[["has","baruerisp"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Barueri/SP is 3505708."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-509e4a78","guard":[["has","angical"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Angical do Piauí/PI is 2200608."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-52b23081","guard":[["has","ibirapitangaba"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2912707."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-54731a90","guard":[["has","itacajáto"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1710508."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-571bbb0b","guard":[["has","sulsc"],["has","give"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4216206."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5781b449","guard":[["has","tanguárj"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3305752."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-594b8c48","guard":[["has","lençóis"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3526803."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5f527863","guard":[["has","polêsiners"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4318432."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5f6633b9","guard":[["has","tupãssipr"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4127957."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-6108531b","guard":[["has","repousomg"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3107901."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-619e0bc7","guard":[["has","meirelessc"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4219358."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-61f70f5d","guard":[["has","jacuípeba"],["has","give"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2929370."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-64e0f8ac","guard":[["has","gercinosc"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4210209."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-64fa93d3","guard":[["has","piedadesp"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3537800."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-6626f7f0","guard":[["has","xingumt"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São José do Xingu/MT is 5107354."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-69d1e372","guard":[["has","ananásto"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1701002."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-69e29dea","guard":[["has","fortaleza"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2104107."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-6eb06da3","guard":[["has","sulsc"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São Francisco do Sul/SC is 4216206."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-76f16929","guard":[["has","novorn"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2413706."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-780778e0","guard":[["has","ananásto"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Ananás/TO is 1701002."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-794649d6","guard":[["has","divinésiamg"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3121902."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-7c5415ea","guard":[["has","paturn"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2409308."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-7ec34aa0","guard":[["has","tabatingasp"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3552700."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-822e5994","guard":[["has","guimarâniamg"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Guimarânia/MG is 3128907."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-83e21782","guard":[["has","mariópolispr"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Mariópolis/PR is 4115309."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-83f0cff8","guard":[["has","cruz"],["has","give"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 5219209."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-843e79c6","guard":[["has","ivotirs"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4310801."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-846a7897","guard":[["has","guamápa"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1507607."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-860a090f","guard":[["has","chalémg"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3116001."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-8760f5b2","guard":[["has","ernestinars"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4307054."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-896dba24","guard":[["has","domingos"],["has","give"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3204658."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-8a23a5a3","guard":[["has","cotiporãrs"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Cotiporã/RS is 4305959."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-91583f1a","guard":[["has","gabriel"],["has","give"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 5007695."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9369b41e","guard":[["has","chupinguaiaro"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1100924."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-941bcfe8","guard":[["has","guimarâniamg"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3128907."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9867f0f4","guard":[["has","ametista"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Ametista do Sul/RS is 4300646."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-9a2e6f3f","guard":[["has","simãosp"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3550902."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9a379872","guard":[["has","cavalospb"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2512804."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9fcb757a","guard":[["has","matinhama"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Matinha/MA is 2106508."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-a0c5605d","guard":[["has","araiosesma"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2100907."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a370bee6","guard":[["has","ingaímg"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3130804."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a4e791fe","guard":[["has","seridórn"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2412401."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a7284300","guard":[["has","torixoréumt"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 5108204."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a82d6a23","guard":[["has","sarapuísp"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3551108."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a8e7b996","guard":[["has","lagoa"],["has","is"],["not",["has","amaro"]]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2608602."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-aa16c5e5","guard":[["has","condadope"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2604601."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ab8ab4c9","guard":[["has","grandemg"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3150307."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ac3f965c","guard":[["has","córrego"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3120003."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-afbdeb79","guard":[["has","combinadoto"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1705557."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b11d0abb","guard":[["has","gouvelândiago"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 5209150."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b17f2fea","guard":[["has","limeirasp"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3526902."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b2609273","guard":[["has","alcântarars"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Dom Pedro de Alcântara/RS is 4306551."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-b41da2e9","guard":[["has","domingos"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São Domingos do Norte/ES is 3204658."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-b71805d8","guard":[["has","capão"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4304655."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b822d649","guard":[["has","cruz"],["has","goiásgo"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Santa Cruz de Goiás/GO is 5219209."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-b83c3bf0","guard":[["has","ourolândiaba"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2923357."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b85ad34d","guard":[["has","alcântarars"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4306551."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-be3f4b53","guard":[["has","chalémg"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Chalé/MG is 3116001."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-bf2fbf04","guard":[["has","sonorams"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 5007935."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-bff961da","guard":[["has","iracemarr"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1400282."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c01e390d","guard":[["has","baruerisp"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3505708."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c13728ac","guard":[["has","bonfinópolisgo"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 5203559."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c2fa13e7","guard":[["has","oestern"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São Francisco do Oeste/RN is 2411908."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-cbf44313","guard":[["has","milhãce"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2308351."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-d0603179","guard":[["has","prainhapa"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1506005."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-d18cf961","guard":[["has","apuaremaba"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2901957."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-d1908612","guard":[["has","rosapr"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4117222."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-d32ee199","guard":[["has","bonfimmg"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3108107."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-d4fc003b","guard":[["has","cavalospb"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Riacho dos Cavalos/PB is 2512804."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-d82436ef","guard":[["has","franciscópolismg"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3126752."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-d8821717","guard":[["has","açailândiama"],["has","tell"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2100055."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-dcb67619","guard":[["has","grande"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 3170651."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e09a66a1","guard":[["has","tupãssipr"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Tupãssi/PR is 4127957."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-e0b5f4a2","guard":[["has","dois"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Dois Irmãos/RS is 4306403."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-e1a71343","guard":[["has","alto"],["has","garçasmt"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 5100409."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e1bedd43","guard":[["has","patosma"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São João dos Patos/MA is 2111102."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-e20eb749","guard":[["has","dois"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4306403."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e593fc1e","guard":[["has","xingumt"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 5107354."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e725cf70","guard":[["has","cachoeira"],["has","tell"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1501956."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e7ecebf9","guard":[["has","aral"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 5001243."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e858ac41","guard":[["has","benevidespa"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1501501."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-eaa137f1","guard":[["has","venezasc"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 4211603."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-edd36ed1","guard":[["has","jataúbape"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2608008."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-f0de59fc","guard":[["has","buriti"],["has","tell"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 1703800."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-f39062e6","guard":[["has","ipueirasto"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Ipueiras/TO is 1709807."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-f546e148","guard":[["has","coutinhoba"]],"pyramid":["render.template",{"lit":["The ibge ",{"slot":0}," is 2918704."]},["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-fc24b884","guard":[["has","itacajáto"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Itacajá/TO is 1710508."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-fd668094","guard":[["has","limeirasp"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Limeira/SP is 3526902."]},["sense.wordAt",{"lit":3}]],"mem":null},
{"id":"n-03f5c036","guard":[["hasAny",["granders","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Pantano Grande/RS is 4313953."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-06c4267d","guard":[["hasAny",["açailândiama","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Açailândia/MA is 2100055."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-094bf6f5","guard":[["hasAny",["grandemg","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Piedade do Rio Grande/MG is 3150307."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-14bad682","guard":[["hasAny",["item number","nth","tabatingasp"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Tabatinga/SP is 3552700."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-1c9eec64","guard":[["hasAny",["caririce","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Santana do Cariri/CE is 2312106."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-1d2de51d","guard":[["hasAny",["córrego","item number","nth"]],["has","ibge"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Córrego Novo/MG is 3120003."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-1e08ad74","guard":[["hasAny",["araiosesma","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Araioses/MA is 2100907."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-2b5a0d8d","guard":[["hasAny",["combinadoto","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Combinado/TO is 1705557."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-2c960c9a","guard":[["hasAny",["alegresc","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Campo Alegre/SC is 4203303."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-2ffe631d","guard":[["hasAny",["capão","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Capão do Cipó/RS is 4304655."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-33170db9","guard":[["hasAny",["amarantern","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São Gonçalo do Amarante/RN is 2412005."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-3571c235","guard":[["hasAny",["item number","jardimto","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Novo Jardim/TO is 1715259."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-3ad47e7c","guard":[["hasAny",["item number","nth","prainhapa"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Prainha/PA is 1506005."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-3ed9a188","guard":[["hasAny",["itararésp","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Bom Sucesso de Itararé/SP is 3507159."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-431972b7","guard":[["hasAny",["grande","item number","nth"]],["has","ibge"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Vargem Grande do Rio Pardo/MG is 3170651."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-43a856a6","guard":[["hasAny",["item number","ivotirs","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Ivoti/RS is 4310801."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-445f978e","guard":[["hasAny",["itaberababa","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Itaberaba/BA is 2914703."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-4e67f9ba","guard":[["hasAny",["gercinosc","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Major Gercino/SC is 4210209."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-5161ff49","guard":[["hasAny",["item number","nth","simãosp"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São Simão/SP is 3550902."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-56396486","guard":[["hasAny",["item number","meirelessc","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Vitor Meireles/SC is 4219358."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-5ca74dcb","guard":[["hasAny",["item number","nth","torixoréumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Torixoréu/MT is 5108204."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-5ebc2e43","guard":[["hasAny",["item number","lençóis","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Lençóis Paulista/SP is 3526803."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-6043b39e","guard":[["hasAny",["item number","nth","paturn"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Patu/RN is 2409308."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-61867248","guard":[["hasAny",["item number","neivaes","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of João Neiva/ES is 3203130."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-68de2b79","guard":[["hasAny",["item number","nth","seridórn"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São José do Seridó/RN is 2412401."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-6ebcb130","guard":[["hasAny",["alto","item number","nth"]],["has","garçasmt"],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Alto Garças/MT is 5100409."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-7389e752","guard":[["hasAny",["ipamerigo","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Ipameri/GO is 5210109."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-744c0106","guard":[["hasAny",["bonfimmg","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Bonfim/MG is 3108107."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-7735e764","guard":[["hasAny",["divinésiamg","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Divinésia/MG is 3121902."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-79b43304","guard":[["hasAny",["item number","milhãce","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Milhã/CE is 2308351."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-7b69ec88","guard":[["hasAny",["cachoeira","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Cachoeira do Piriá/PA is 1501956."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-7f101bad","guard":[["hasAny",["benevidespa","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Benevides/PA is 1501501."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-7fab264f","guard":[["hasAny",["item number","nth","tanguárj"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Tanguá/RJ is 3305752."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-830bcec4","guard":[["hasAny",["gouvelândiago","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Gouvelândia/GO is 5209150."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-9409dcf0","guard":[["hasAny",["condadope","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Condado/PE is 2604601."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-962dae73","guard":[["hasAny",["item number","nth","rosapr"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Nova Santa Rosa/PR is 4117222."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-a03774f9","guard":[["hasAny",["fortaleza","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Fortaleza dos Nogueiras/MA is 2104107."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-a0b7998c","guard":[["hasAny",["item number","lajedãoba","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Lajedão/BA is 2918902."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-a1cee3ee","guard":[["hasAny",["ernestinars","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Ernestina/RS is 4307054."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-a59ff091","guard":[["hasAny",["item number","nth","sarapuísp"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Sarapuí/SP is 3551108."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-a626bd1c","guard":[["hasAny",["item number","nth","piedadesp"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Piedade/SP is 3537800."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-ac6895e6","guard":[["hasAny",["bonfimpb","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São José do Bonfim/PB is 2514602."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-aceb6ff5","guard":[["hasAny",["item number","martins","nth"]],["has","is"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Martins Soares/MG is 3140530."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-af96bc9b","guard":[["hasAny",["item number","jataúbape","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Jataúba/PE is 2608008."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-b135dcd9","guard":[["hasAny",["guimarãesma","item number","nth"]],["has","ibge"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Guimarães/MA is 2104909."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-be6116cb","guard":[["hasAny",["batalhaal","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Batalha/AL is 2700706."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-bf92c70f","guard":[["hasAny",["item number","nth","sonorams"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Sonora/MS is 5007935."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-c116b9ab","guard":[["hasAny",["aral","item number","nth"]],["has","ibge"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Aral Moreira/MS is 5001243."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-c25991af","guard":[["hasAny",["item number","joaquimsc","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São Joaquim/SC is 4216503."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-c511b437","guard":[["hasAny",["doresópolismg","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Doresópolis/MG is 3123403."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-c5620ed3","guard":[["hasAny",["ingaímg","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Ingaí/MG is 3130804."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-c99e4b3b","guard":[["hasAny",["iracemarr","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Iracema/RR is 1400282."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-cafeb973","guard":[["hasAny",["guaírasp","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Guaíra/SP is 3517406."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-cb311a17","guard":[["hasAny",["alegrece","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Várzea Alegre/CE is 2314003."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-cb962705","guard":[["hasAny",["buriti","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Buriti do Tocantins/TO is 1703800."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-cf442b48","guard":[["hasAny",["coronel","item number","nth"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Coronel Pilar/RS is 4305934."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-d3309b79","guard":[["hasAny",["item number","nth","vargemmg"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Santana da Vargem/MG is 3158300."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-e57d0114","guard":[["hasAny",["item number","novorn","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Sítio Novo/RN is 2413706."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-e8790568","guard":[["hasAny",["chupinguaiaro","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Chupinguaia/RO is 1100924."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-e8bef5b6","guard":[["hasAny",["guamápa","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São Miguel do Guamá/PA is 1507607."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-ea238c8d","guard":[["hasAny",["franciscópolismg","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Franciscópolis/MG is 3126752."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-ec708620","guard":[["hasAny",["item number","nth","polêsiners"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of São João do Polêsine/RS is 4318432."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-edcb76eb","guard":[["hasAny",["item number","lagoa","nth"]],["has","ourope"],["words<=",9]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Lagoa do Ouro/PE is 2608602."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-ef654fba","guard":[["hasAny",["apuaremaba","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Apuarema/BA is 2901957."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-f7e5e26f","guard":[["hasAny",["itaueirapi","item number","nth"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Itaueira/PI is 2205102."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-f8822fde","guard":[["hasAny",["item number","nth","venezasc"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Nova Veneza/SC is 4211603."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-fd43a101","guard":[["hasAny",["dona","item number","nth"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," id of Dona Emma/SC is 4205100."]},["transform.nthStr",["sense.words"],{"lit":4}]],"mem":null},
{"id":"n-03718ac6","guard":[["has","imbé"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130556."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-13fe177a","guard":[["has","ametista"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4300646."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2562014c","guard":[["has","natividade"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3532306."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-27a97269","guard":[["has","bonfinópolisgo"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5203559."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2f8bb357","guard":[["has","matinhama"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2106508."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-48c7ac6b","guard":[["has","sulsc"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216206."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-4ddc7262","guard":[["has","mariópolispr"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4115309."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-55878e25","guard":[["has","jacuípeba"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929370."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5bec3db4","guard":[["has","itacajáto"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1710508."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5e9a8f72","guard":[["has","coutinhoba"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918704."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-620b4baf","guard":[["has","barrocasba"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2903276."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-75622e6e","guard":[["has","alcântarars"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306551."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-83de559d","guard":[["has","oestern"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2411908."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9269cfa7","guard":[["has","baruerisp"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3505708."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9a510af4","guard":[["has","gabriel"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007695."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9b7ef0b0","guard":[["has","gabrielba"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929255."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a89cba71","guard":[["has","guimarâniamg"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3128907."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a97389d8","guard":[["has","chalémg"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3116001."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-aa9db8f4","guard":[["has","ibirapitangaba"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2912707."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-aba21932","guard":[["has","cotiporãrs"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305959."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ac51289e","guard":[["has","cavalospb"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2512804."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b88c1b94","guard":[["has","tupãssipr"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4127957."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c4f44e14","guard":[["has","ourolândiaba"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2923357."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c5b123ed","guard":[["has","dois"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306403."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ce7be0d6","guard":[["has","xingumt"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5107354."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-cf4b28c0","guard":[["has","repousomg"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3107901."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e44bf666","guard":[["has","ipueirasto"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1709807."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e8172afb","guard":[["has","ananásto"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1701002."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-eb7a52a0","guard":[["has","domingos"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3204658."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ec0bb016","guard":[["has","limeirasp"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526902."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ed4e4ddf","guard":[["has","patosma"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2111102."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-fde6cea3","guard":[["has","angical"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2200608."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-fe5845f7","guard":[["has","cruz"],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5219209."]},["sense.wordAt",{"lit":3}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-00f8de1e","guard":[["hasAny",["bonfinópolisgo","class name","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5203559."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-01050a2c","guard":[["hasAny",["dona","element","item number","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4205100."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-0251c029","guard":[["hasAny",["lower case","lowercase","repousomg","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3107901."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0253cedc","guard":[["hasAny",["capitalise","capitalize","capitalize each word","mariópolispr","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4115309."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-03f69970","guard":[["hasAny",["bonfinópolisgo","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5203559."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-03fbe546","guard":[["hasAny",["all caps","capital letters","capitals","upper case","uppercase","xingumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5107354."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-047e475c","guard":[["hasAny",["capitalise","capitalize","capitalize each word","oestern","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2411908."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-05001b78","guard":[["hasAny",["imbé","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130556."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-05e212ff","guard":[["hasAny",["barrocasba","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2903276."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-065258be","guard":[["hasAny",["all caps","capital letters","capitals","ourolândiaba","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2923357."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-065b70a3","guard":[["hasAny",["araiosesma","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2100907."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-06c4de7a","guard":[["hasAny",["invert case","oestern","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2411908."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-07e683ba","guard":[["hasAny",["invert case","matinhama","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2106508."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-08ecb301","guard":[["hasAny",["invert case","natividade","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3532306."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-0928da0c","guard":[["hasAny",["baruerisp","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3505708."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-0aafcf26","guard":[["hasAny",["element","grande","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3170651."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-0ac5a70e","guard":[["hasAny",["capitalise","capitalize","capitalize each word","chalémg","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3116001."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0b2ba7ed","guard":[["hasAny",["coutinhoba","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918704."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-0bb4ea6d","guard":[["hasAny",["cavalospb","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2512804."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0d13842f","guard":[["hasAny",["class name","domingos","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3204658."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-0d966ea7","guard":[["hasAny",["all caps","barrocasba","capital letters","capitals","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2903276."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0e95f6cc","guard":[["hasAny",["class name","pascal case","pascalcase","patosma","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2111102."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-10d168ee","guard":[["hasAny",["invert case","swap case","toggle case","xingumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5107354."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-11086da5","guard":[["hasAny",["all caps","capital letters","capitals","chalémg","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3116001."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-122c6572","guard":[["hasAny",["gabriel","invert case","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007695."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-128d1480","guard":[["hasAny",["element","item number","martins","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3140530."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-19f5f46b","guard":[["hasAny",["benevidespa","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1501501."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-1a27f0c0","guard":[["hasAny",["ametista","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4300646."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-1dae8f7f","guard":[["hasAny",["class name","pascal case","pascalcase","sulsc","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216206."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-1ebddff0","guard":[["hasAny",["guimarâniamg","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3128907."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-1faf249c","guard":[["hasAny",["alcântarars","class name","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306551."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-20220662","guard":[["hasAny",["itacajáto","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1710508."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-209c12c6","guard":[["hasAny",["element","ipamerigo","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5210109."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-21b9e7ef","guard":[["hasAny",["element","itaberababa","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2914703."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-23ea2f3e","guard":[["hasAny",["ananásto","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1701002."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-24c5554f","guard":[["hasAny",["class name","coutinhoba","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918704."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-250dd2db","guard":[["hasAny",["class name","ibirapitangaba","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2912707."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2522553b","guard":[["hasAny",["ananásto","class name","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1701002."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-258db8b2","guard":[["hasAny",["invert case","itacajáto","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1710508."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-262257fd","guard":[["hasAny",["capitalise","capitalize","capitalize each word","ibirapitangaba","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2912707."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-26adc86d","guard":[["hasAny",["element","item number","nth","position","sonorams"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007935."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-27eb0d62","guard":[["hasAny",["capitalise","capitalize","capitalize each word","jacuípeba","title case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929370."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-282038ea","guard":[["hasAny",["chalémg","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3116001."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-28f1c459","guard":[["hasAny",["alegresc","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4203303."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2a4ae89c","guard":[["hasAny",["chalémg","class name","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3116001."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2b283d95","guard":[["hasAny",["element","item number","nth","position","tabatingasp"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3552700."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2b31de18","guard":[["hasAny",["invert case","patosma","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2111102."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2b725dfe","guard":[["hasAny",["all caps","capital letters","capitals","gabriel","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007695."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2cd4db27","guard":[["hasAny",["lower case","lowercase","ourolândiaba","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2923357."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2d07c848","guard":[["hasAny",["cavalospb","class name","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2512804."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2d94152d","guard":[["hasAny",["ametista","class name","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4300646."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2daaa67d","guard":[["hasAny",["lower case","lowercase","oestern","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2411908."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2e50e15b","guard":[["hasAny",["capitalise","capitalize","capitalize each word","guimarâniamg","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3128907."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2f076526","guard":[["hasAny",["coronel","element","item number","nth","position"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305934."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2f288bb5","guard":[["hasAny",["class name","ourolândiaba","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2923357."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2f4b2cad","guard":[["hasAny",["lower case","lowercase","patosma","small letters"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2111102."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2f9f8ddb","guard":[["hasAny",["capão","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4304655."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-3023f216","guard":[["hasAny",["barrocasba","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2903276."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-31fc71fe","guard":[["hasAny",["baruerisp","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3505708."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-320e9504","guard":[["hasAny",["all caps","capital letters","capitals","guimarâniamg","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3128907."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-328b7999","guard":[["hasAny",["element","item number","jataúbape","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2608008."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-33ed6808","guard":[["hasAny",["bonfinópolisgo","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5203559."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-368f9313","guard":[["hasAny",["cruz","invert case","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5219209."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-37e7c6e4","guard":[["hasAny",["angical","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2200608."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-384323bf","guard":[["hasAny",["angical","class name","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2200608."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-3958d9bf","guard":[["hasAny",["cachoeira","element","item number","nth","position"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1501956."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-39bcaa19","guard":[["hasAny",["all caps","capital letters","capitals","natividade","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3532306."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-3ab994c0","guard":[["hasAny",["alto","element","item number","nth","position"]],["has","garçasmt"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5100409."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-3d38e378","guard":[["hasAny",["element","item number","nth","position","rosapr"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4117222."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-414db853","guard":[["hasAny",["lower case","lowercase","natividade","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3532306."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4293f7bf","guard":[["hasAny",["doresópolismg","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3123403."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-42d355ce","guard":[["hasAny",["all caps","angical","capital letters","capitals","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2200608."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-445983be","guard":[["hasAny",["caririce","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2312106."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-44f4cfa8","guard":[["hasAny",["aral","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5001243."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-4563cf94","guard":[["hasAny",["all caps","capital letters","capitals","limeirasp","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526902."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-46503faf","guard":[["hasAny",["all caps","capital letters","capitals","oestern","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2411908."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-46dafc03","guard":[["hasAny",["all caps","capital letters","capitals","ipueirasto","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1709807."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-46feed30","guard":[["hasAny",["açailândiama","element","item number","nth","position"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2100055."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-4742c714","guard":[["hasAny",["capitalise","capitalize","capitalize each word","cavalospb","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2512804."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-491a8cfe","guard":[["hasAny",["ananásto","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1701002."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-491e2b10","guard":[["hasAny",["invert case","oestern","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2411908."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4999b067","guard":[["hasAny",["imbé","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130556."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4bca0c8d","guard":[["hasAny",["all caps","baruerisp","capital letters","capitals","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3505708."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4bdb9208","guard":[["hasAny",["capitalise","capitalize","capitalize each word","matinhama","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2106508."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4c1d5a3b","guard":[["hasAny",["ananásto","capitalise","capitalize","capitalize each word","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1701002."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4c29a59a","guard":[["hasAny",["cavalospb","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2512804."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4c64ee7b","guard":[["hasAny",["cruz","invert case","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5219209."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4e48e3ef","guard":[["hasAny",["cavalospb","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2512804."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-4f22e007","guard":[["hasAny",["element","item number","meirelessc","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4219358."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-4f824ef2","guard":[["hasAny",["barrocasba","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2903276."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5204411c","guard":[["hasAny",["element","item number","nth","position","seridórn"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2412401."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-520793af","guard":[["hasAny",["batalhaal","element","item number","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2700706."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5488ec5f","guard":[["hasAny",["dois","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306403."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-55da9fba","guard":[["hasAny",["element","item number","nth","position","vargemmg"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3158300."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-565a8da0","guard":[["hasAny",["capitalise","capitalize","capitalize each word","patosma","title case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2111102."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-568000dc","guard":[["hasAny",["bonfinópolisgo","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5203559."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-56edca96","guard":[["hasAny",["alcântarars","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306551."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-57ee4c69","guard":[["hasAny",["amarantern","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2412005."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-58300ef4","guard":[["hasAny",["capitalise","capitalize","capitalize each word","cruz","title case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5219209."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-583ec06a","guard":[["hasAny",["cotiporãrs","invert case","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305959."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5914adb1","guard":[["hasAny",["all caps","capital letters","capitals","mariópolispr","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4115309."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-593ad3e0","guard":[["hasAny",["invert case","natividade","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3532306."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-5a5769e6","guard":[["hasAny",["element","gercinosc","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4210209."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5a6474ae","guard":[["hasAny",["condadope","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2604601."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5aff625e","guard":[["hasAny",["invert case","ourolândiaba","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2923357."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-5b230d99","guard":[["hasAny",["baruerisp","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3505708."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-5c37829c","guard":[["hasAny",["capitalise","capitalize","capitalize each word","imbé","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130556."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-5c779b96","guard":[["hasAny",["all caps","bonfinópolisgo","capital letters","capitals","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5203559."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-5c9c2465","guard":[["hasAny",["class name","gabrielba","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929255."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5d9e3846","guard":[["hasAny",["divinésiamg","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3121902."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5f458fb2","guard":[["hasAny",["all caps","capital letters","capitals","itacajáto","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1710508."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-60560c32","guard":[["hasAny",["dois","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306403."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-618d66f2","guard":[["hasAny",["ibirapitangaba","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2912707."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-629f1990","guard":[["hasAny",["ipueirasto","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1709807."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-63d42377","guard":[["hasAny",["all caps","capital letters","capitals","jacuípeba","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929370."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-653043c5","guard":[["hasAny",["invert case","sulsc","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216206."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-65f7c244","guard":[["hasAny",["gabrielba","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929255."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-68f21ad9","guard":[["hasAny",["element","guimarãesma","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2104909."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-6993cd5b","guard":[["hasAny",["element","fortaleza","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2104107."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-69c7417f","guard":[["hasAny",["domingos","invert case","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3204658."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-69caccab","guard":[["hasAny",["all caps","capital letters","capitals","imbé","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130556."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6dda9d90","guard":[["hasAny",["all caps","capital letters","capitals","sulsc","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216206."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6ebfbf87","guard":[["hasAny",["class name","cotiporãrs","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305959."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-6ed93dca","guard":[["hasAny",["class name","limeirasp","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526902."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-6f07704d","guard":[["hasAny",["alcântarars","all caps","capital letters","capitals","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306551."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6f650297","guard":[["hasAny",["ibirapitangaba","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2912707."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-71f339e7","guard":[["hasAny",["guimarâniamg","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3128907."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-739a81a7","guard":[["hasAny",["capitalise","capitalize","capitalize each word","natividade","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3532306."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-752e2240","guard":[["hasAny",["invert case","mariópolispr","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4115309."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-75f8a41a","guard":[["hasAny",["element","guaírasp","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3517406."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-77b9f5b4","guard":[["hasAny",["element","itararésp","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3507159."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-780dd448","guard":[["hasAny",["invert case","limeirasp","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526902."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-785e2133","guard":[["hasAny",["element","ernestinars","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4307054."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-791361f9","guard":[["hasAny",["invert case","jacuípeba","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929370."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-795b6421","guard":[["hasAny",["capitalise","capitalize","capitalize each word","dois","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306403."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-7ba1061f","guard":[["hasAny",["limeirasp","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526902."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-7c5f8244","guard":[["hasAny",["element","item number","lagoa","nth","position"]],["has","is"],["not",["has","amaro"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2608602."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-7d8f7dbe","guard":[["hasAny",["class name","gabriel","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007695."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-7e8d6baf","guard":[["hasAny",["element","item number","joaquimsc","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216503."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-7eed0941","guard":[["hasAny",["invert case","itacajáto","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1710508."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-7ff5d63e","guard":[["hasAny",["apuaremaba","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2901957."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-80417f04","guard":[["hasAny",["capitalise","capitalize","capitalize each word","gabriel","title case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007695."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-80f3de8f","guard":[["hasAny",["córrego","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3120003."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-817d8cd6","guard":[["hasAny",["element","gouvelândiago","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5209150."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-822393f2","guard":[["hasAny",["cruz","lower case","lowercase","small letters"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5219209."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-82b01e18","guard":[["hasAny",["domingos","invert case","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3204658."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-8351a942","guard":[["hasAny",["alegrece","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2314003."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-83d15a40","guard":[["hasAny",["all caps","capital letters","capitals","domingos","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3204658."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-866766e0","guard":[["hasAny",["class name","dois","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306403."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-89b058fb","guard":[["hasAny",["capitalise","capitalize","capitalize each word","limeirasp","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526902."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-8a14c6c4","guard":[["hasAny",["class name","pascal case","pascalcase","upper camel case","xingumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5107354."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-8a9abc75","guard":[["hasAny",["buriti","element","item number","nth","position"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1703800."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-8acc9aac","guard":[["hasAny",["bonfimpb","element","item number","nth","position"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2514602."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-8dcfdfd6","guard":[["hasAny",["ametista","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4300646."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-8e86e65b","guard":[["hasAny",["element","itaueirapi","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2205102."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-8e9e6369","guard":[["hasAny",["lower case","lowercase","mariópolispr","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4115309."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-8ef8237e","guard":[["hasAny",["invert case","ourolândiaba","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2923357."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-8f32f929","guard":[["hasAny",["invert case","swap case","toggle case","tupãssipr"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4127957."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9012264d","guard":[["hasAny",["gabrielba","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929255."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9165eab2","guard":[["hasAny",["capitalise","capitalize","capitalize each word","title case","tupãssipr"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4127957."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9196984d","guard":[["hasAny",["invert case","limeirasp","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526902."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-92b5e8ff","guard":[["hasAny",["class name","ipueirasto","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1709807."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9330c623","guard":[["hasAny",["bonfimmg","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3108107."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-93bd14bc","guard":[["hasAny",["all caps","capital letters","capitals","patosma","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2111102."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-944848bd","guard":[["hasAny",["lower case","lowercase","matinhama","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2106508."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-945d074e","guard":[["hasAny",["element","item number","novorn","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2413706."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-95c82960","guard":[["hasAny",["class name","guimarâniamg","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3128907."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-98503d79","guard":[["hasAny",["class name","matinhama","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2106508."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9864fef5","guard":[["hasAny",["ametista","capitalise","capitalize","capitalize each word","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4300646."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-98fcb6c5","guard":[["hasAny",["guimarâniamg","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3128907."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-98fd3da4","guard":[["hasAny",["barrocasba","class name","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2903276."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-99d0df64","guard":[["hasAny",["invert case","repousomg","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3107901."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9ef49b87","guard":[["hasAny",["class name","jacuípeba","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929370."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9fec5f34","guard":[["hasAny",["invert case","jacuípeba","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929370."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a298ede0","guard":[["hasAny",["all caps","capital letters","capitals","cotiporãrs","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305959."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a2ed0575","guard":[["hasAny",["imbé","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130556."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a5971b4a","guard":[["hasAny",["domingos","lower case","lowercase","small letters"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3204658."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a63f7e8a","guard":[["hasAny",["invert case","swap case","toggle case","xingumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5107354."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a6f19fc8","guard":[["hasAny",["capitalise","capitalize","capitalize each word","repousomg","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3107901."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-aa81e29e","guard":[["hasAny",["alcântarars","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306551."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ab78a228","guard":[["hasAny",["chupinguaiaro","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1100924."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ae3ae29b","guard":[["hasAny",["coutinhoba","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918704."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ae87a01d","guard":[["hasAny",["all caps","capital letters","capitals","repousomg","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3107901."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b1a04bb0","guard":[["hasAny",["all caps","capital letters","capitals","gabrielba","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929255."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b492f9a1","guard":[["hasAny",["element","item number","nth","position","sarapuísp"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3551108."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b519dda3","guard":[["hasAny",["all caps","ananásto","capital letters","capitals","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1701002."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b51d5b1d","guard":[["hasAny",["element","franciscópolismg","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3126752."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b54882a0","guard":[["hasAny",["invert case","swap case","toggle case","tupãssipr"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4127957."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b6b2fb67","guard":[["hasAny",["invert case","mariópolispr","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4115309."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b720bd0b","guard":[["hasAny",["angical","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2200608."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b7bb1c85","guard":[["hasAny",["invert case","repousomg","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3107901."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b87cf7bb","guard":[["hasAny",["gabrielba","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929255."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b8f97838","guard":[["hasAny",["element","item number","nth","polêsiners","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4318432."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ba4b9bf5","guard":[["hasAny",["all caps","capital letters","capitals","coutinhoba","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918704."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-bc6257d0","guard":[["hasAny",["capitalise","capitalize","capitalize each word","coutinhoba","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918704."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-bca41bff","guard":[["hasAny",["class name","natividade","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3532306."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-bd13bfec","guard":[["hasAny",["element","item number","milhãce","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2308351."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-bd36ae8e","guard":[["hasAny",["element","item number","lençóis","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526803."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-bf217f07","guard":[["hasAny",["class name","pascal case","pascalcase","tupãssipr","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4127957."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-bf53df72","guard":[["hasAny",["barrocasba","capitalise","capitalize","capitalize each word","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2903276."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c0ad15aa","guard":[["hasAny",["all caps","capital letters","capitals","ibirapitangaba","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2912707."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c19d67ab","guard":[["hasAny",["element","item number","jardimto","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1715259."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c1d2433e","guard":[["hasAny",["jacuípeba","lower case","lowercase","small letters"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929370."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c29dd921","guard":[["hasAny",["invert case","ipueirasto","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1709807."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c32c4d7d","guard":[["hasAny",["bonfinópolisgo","capitalise","capitalize","capitalize each word","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5203559."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c393deae","guard":[["hasAny",["angical","capitalise","capitalize","capitalize each word","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2200608."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c45c70cb","guard":[["hasAny",["all caps","capital letters","capitals","cavalospb","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2512804."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c4c43d99","guard":[["hasAny",["all caps","capital letters","capitals","dois","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306403."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c529ad85","guard":[["hasAny",["coutinhoba","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918704."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c82f03cc","guard":[["hasAny",["element","item number","nth","position","venezasc"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4211603."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c8ad2dfe","guard":[["hasAny",["element","item number","lajedãoba","nth","position"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918902."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c8c146ce","guard":[["hasAny",["element","grandemg","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3150307."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c9a734c6","guard":[["hasAny",["element","item number","nth","paturn","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2409308."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c9d5c5fc","guard":[["hasAny",["element","item number","nth","piedadesp","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3537800."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ca0a8554","guard":[["hasAny",["all caps","capital letters","capitals","matinhama","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2106508."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ca464e84","guard":[["hasAny",["combinadoto","element","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1705557."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-caf413a7","guard":[["hasAny",["chalémg","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3116001."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-d029f03a","guard":[["hasAny",["capitalise","capitalize","capitalize each word","sulsc","title case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216206."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-d071375b","guard":[["hasAny",["chalémg","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3116001."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-d07de852","guard":[["hasAny",["element","granders","item number","nth","position"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4313953."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-d1c4f4a7","guard":[["hasAny",["element","item number","nth","position","simãosp"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3550902."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-d31db744","guard":[["hasAny",["invert case","sulsc","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216206."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-d85e6b5c","guard":[["hasAny",["lower case","lowercase","small letters","tupãssipr"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4127957."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-da179894","guard":[["hasAny",["class name","pascal case","pascalcase","repousomg","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3107901."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-db193230","guard":[["hasAny",["ibirapitangaba","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2912707."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e01b439e","guard":[["hasAny",["invert case","ipueirasto","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1709807."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e0cb86ea","guard":[["hasAny",["element","guamápa","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1507607."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e28b96fc","guard":[["hasAny",["capitalise","capitalize","capitalize each word","ourolândiaba","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2923357."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e2da51f9","guard":[["hasAny",["element","item number","nth","position","tanguárj"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3305752."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e43b2a52","guard":[["hasAny",["dois","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306403."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e4912e3d","guard":[["hasAny",["capitalise","capitalize","capitalize each word","title case","xingumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5107354."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e5dbab27","guard":[["hasAny",["element","item number","nth","position","prainhapa"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1506005."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e66fd4ab","guard":[["hasAny",["angical","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2200608."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e8142af7","guard":[["hasAny",["class name","imbé","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130556."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e87bdd41","guard":[["hasAny",["alcântarars","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306551."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e9496bd6","guard":[["hasAny",["cotiporãrs","invert case","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305959."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e9500d2e","guard":[["hasAny",["class name","mariópolispr","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4115309."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ea2467f9","guard":[["hasAny",["element","ingaímg","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130804."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ea39f4e6","guard":[["hasAny",["invert case","matinhama","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2106508."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ea8c397b","guard":[["hasAny",["all caps","capital letters","capitals","tupãssipr","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4127957."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ead6a7dc","guard":[["hasAny",["lower case","lowercase","small letters","xingumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5107354."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ed78d004","guard":[["hasAny",["capitalise","capitalize","capitalize each word","cotiporãrs","title case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305959."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-eea9794e","guard":[["hasAny",["invert case","patosma","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2111102."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ef80dd03","guard":[["hasAny",["all caps","ametista","capital letters","capitals","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4300646."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-efb7c184","guard":[["hasAny",["element","item number","ivotirs","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4310801."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-f066d8fb","guard":[["hasAny",["baruerisp","class name","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3505708."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-f1546d71","guard":[["hasAny",["all caps","capital letters","capitals","cruz","upper case","uppercase"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5219209."]},["sense.wordAt",{"lit":3}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f17646cd","guard":[["hasAny",["lower case","lowercase","small letters","sulsc"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216206."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f2f093ed","guard":[["hasAny",["gabriel","invert case","swap case","toggle case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007695."]},["sense.wordAt",{"lit":3}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f39d4f11","guard":[["hasAny",["class name","oestern","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2411908."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-f40ba912","guard":[["hasAny",["alcântarars","capitalise","capitalize","capitalize each word","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306551."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f40d39ef","guard":[["hasAny",["element","item number","neivaes","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3203130."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-f4399e39","guard":[["hasAny",["capitalise","capitalize","capitalize each word","gabrielba","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929255."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f454deb8","guard":[["hasAny",["ananásto","invert case","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1701002."]},["transform.swapCase",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-f56820d9","guard":[["hasAny",["capitalise","capitalize","capitalize each word","domingos","title case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3204658."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f6b4c9dc","guard":[["hasAny",["ametista","lower case","lowercase","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4300646."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f8680cf1","guard":[["hasAny",["capitalise","capitalize","capitalize each word","itacajáto","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1710508."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-fb78e04d","guard":[["hasAny",["class name","cruz","pascal case","pascalcase","upper camel case"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5219209."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-fbaf84a4","guard":[["hasAny",["baruerisp","capitalise","capitalize","capitalize each word","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3505708."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-fca37b28","guard":[["hasAny",["element","item number","nth","position","torixoréumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5108204."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-fdc33830","guard":[["hasAny",["gabriel","lower case","lowercase","small letters"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007695."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-fdcd4b98","guard":[["hasAny",["capitalise","capitalize","capitalize each word","ipueirasto","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1709807."]},["sense.wordAt",{"lit":3}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-fec3f463","guard":[["hasAny",["cotiporãrs","lower case","lowercase","small letters"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305959."]},["sense.wordAt",{"lit":3}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-fee0c304","guard":[["hasAny",["class name","itacajáto","pascal case","pascalcase","upper camel case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1710508."]},["transform.pascal",["sense.wordAt",{"lit":3}]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ffd73c7a","guard":[["hasAny",["element","iracemarr","item number","nth","position"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1400282."]},["transform.nthStr",["sense.words"],{"lit":4}],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-01023353","guard":[["hasAny",["amarantern","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2412005."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-019e454f","guard":[["hasAny",["capitalise","capitalize","capitalize each word","condadope","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2604601."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-022bd007","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","guimarãesma","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2104909."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-02a210f2","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","simãosp","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3550902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-02b6cf3b","guard":[["hasAny",["element","franciscópolismg","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3126752."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-03691ec4","guard":[["hasAny",["all caps","cachoeira","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1501956."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-05f5b85a","guard":[["hasAny",["dois","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306403."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-06016675","guard":[["hasAny",["chalémg","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3116001."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-06571638","guard":[["hasAny",["all caps","açailândiama","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2100055."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-091d6af9","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","jardimto","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1715259."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-09301a5a","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","martins","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3140530."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0d03ebdf","guard":[["hasAny",["condadope","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2604601."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0d0a6df2","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","prainhapa","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1506005."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0da99d2e","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","prainhapa","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1506005."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0e13350e","guard":[["hasAny",["córrego","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3120003."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0e89e01e","guard":[["hasAny",["all caps","capital letters","capitals","element","ernestinars","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4307054."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0eba2aac","guard":[["hasAny",["all caps","capital letters","capitals","element","itaberababa","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2914703."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-0ec7ff5d","guard":[["hasAny",["element","invert case","item number","nth","position","simãosp","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3550902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1145379d","guard":[["hasAny",["divinésiamg","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3121902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-11864e14","guard":[["hasAny",["alegrece","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2314003."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-11cf8433","guard":[["hasAny",["each word","ourolândiaba","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2923357."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-1262cf64","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","itararésp","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3507159."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-12ea3baf","guard":[["hasAny",["all caps","alto","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]],["has","garçasmt"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5100409."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1373aa12","guard":[["hasAny",["alegresc","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4203303."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1476ab67","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","gercinosc","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4210209."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-15694a9f","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","tabatingasp","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3552700."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1668cd79","guard":[["hasAny",["each word","guimarâniamg","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3128907."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-19d4f8bf","guard":[["hasAny",["element","invert case","item number","nth","position","swap case","tanguárj","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3305752."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-19f288a8","guard":[["hasAny",["element","item number","lower case","lowercase","martins","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3140530."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1a12c3b2","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","neivaes","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3203130."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1a476fc7","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","granders","item number","nth","position","title case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4313953."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1ae1a4db","guard":[["hasAny",["all caps","bonfimmg","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3108107."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1c7549e0","guard":[["hasAny",["element","invert case","item number","milhãce","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2308351."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1ce91c6b","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","lajedãoba","nth","position","title case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1d2e370e","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","seridórn","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2412401."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1d733cd1","guard":[["hasAny",["araiosesma","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2100907."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1dbbb935","guard":[["hasAny",["each word","limeirasp","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526902."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-1e1ab77b","guard":[["hasAny",["all caps","capital letters","capitals","element","ingaímg","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130804."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-1e9881ee","guard":[["hasAny",["baruerisp","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3505708."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-200f6f65","guard":[["hasAny",["alegrece","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2314003."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2053d8e0","guard":[["hasAny",["all caps","capital letters","capitals","element","guamápa","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1507607."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-211a5e44","guard":[["hasAny",["each word","mariópolispr","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4115309."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-21e1f931","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","meirelessc","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4219358."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-22370d39","guard":[["hasAny",["dona","element","item number","lower case","lowercase","nth","position","small letters"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4205100."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-223e36af","guard":[["hasAny",["each word","repousomg","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3107901."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-22ce1695","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","rosapr","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4117222."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-23a6ed3c","guard":[["hasAny",["element","ingaímg","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130804."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-25f4d7cf","guard":[["hasAny",["element","gercinosc","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4210209."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-282432b8","guard":[["hasAny",["all caps","bonfimpb","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2514602."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2938e2a8","guard":[["hasAny",["element","invert case","item number","meirelessc","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4219358."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2a59ec5b","guard":[["hasAny",["element","granders","item number","lower case","lowercase","nth","position","small letters"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4313953."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2b95fce1","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","martins","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3140530."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2ca6f8df","guard":[["hasAny",["domingos","each word","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3204658."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2cd59466","guard":[["hasAny",["amarantern","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2412005."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2df8ae56","guard":[["hasAny",["barrocasba","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2903276."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2e83a04e","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","jataúbape","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2608008."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2ec664d4","guard":[["hasAny",["each word","mariópolispr","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4115309."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2f0f24de","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","tabatingasp","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3552700."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2f511a64","guard":[["hasAny",["element","guimarãesma","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2104909."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-2f89f704","guard":[["hasAny",["each word","oestern","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2411908."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-2fb3e200","guard":[["hasAny",["all caps","capital letters","capitals","caririce","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2312106."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-3034dc66","guard":[["hasAny",["element","invert case","iracemarr","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1400282."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-316bb54c","guard":[["hasAny",["cachoeira","element","invert case","item number","nth","position","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1501956."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-317e4c44","guard":[["hasAny",["each word","limeirasp","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526902."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-31a257fe","guard":[["hasAny",["element","grandemg","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3150307."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-3234d8ca","guard":[["hasAny",["bonfimpb","element","item number","lower case","lowercase","nth","position","small letters"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2514602."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-32f46ea4","guard":[["hasAny",["element","invert case","item number","nth","paturn","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2409308."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-330ae5bc","guard":[["hasAny",["element","invert case","ipamerigo","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5210109."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-332ab5aa","guard":[["hasAny",["capitalise","capitalize","capitalize each word","caririce","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2312106."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-33ce96a6","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","milhãce","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2308351."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-352f6702","guard":[["hasAny",["element","item number","lower case","lowercase","neivaes","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3203130."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-37805135","guard":[["hasAny",["alegresc","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4203303."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-3a1a57e2","guard":[["hasAny",["each word","gabriel","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007695."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-3aad1db0","guard":[["hasAny",["capitalise","capitalize","capitalize each word","coronel","element","item number","nth","position","title case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305934."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-3ac48f11","guard":[["hasAny",["element","invert case","item number","joaquimsc","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216503."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-3b86d235","guard":[["hasAny",["buriti","element","item number","lower case","lowercase","nth","position","small letters"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1703800."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-3c7a6b9a","guard":[["hasAny",["element","grandemg","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3150307."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-3f15c6d4","guard":[["hasAny",["each word","natividade","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3532306."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-3f1d1f21","guard":[["hasAny",["buriti","element","invert case","item number","nth","position","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1703800."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-3fd73331","guard":[["hasAny",["element","invert case","item number","nth","position","rosapr","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4117222."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-416263d6","guard":[["hasAny",["batalhaal","element","item number","lower case","lowercase","nth","position","small letters"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2700706."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-41b2c88e","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","piedadesp","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3537800."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-42244767","guard":[["hasAny",["element","fortaleza","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2104107."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-42ef8f2f","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","lagoa","nth","position","title case"]],["has","is"],["not",["has","amaro"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2608602."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-430ef090","guard":[["hasAny",["benevidespa","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1501501."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-43342e35","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","ivotirs","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4310801."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-440132e8","guard":[["hasAny",["element","invert case","item number","nth","position","swap case","toggle case","venezasc"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4211603."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-440252d4","guard":[["hasAny",["caririce","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2312106."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-440f0c4d","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","fortaleza","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2104107."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-47d284b4","guard":[["hasAny",["element","item number","ivotirs","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4310801."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-485efba3","guard":[["hasAny",["each word","jacuípeba","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929370."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-48bff7d7","guard":[["hasAny",["element","grande","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3170651."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-48d92040","guard":[["hasAny",["all caps","capital letters","capitals","combinadoto","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1705557."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-48dc1ce8","guard":[["hasAny",["bonfimpb","element","invert case","item number","nth","position","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2514602."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4a644d72","guard":[["hasAny",["element","item number","lower case","lowercase","nth","paturn","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2409308."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4ceeba43","guard":[["hasAny",["capitalise","capitalize","capitalize each word","divinésiamg","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3121902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4d6c2a72","guard":[["hasAny",["araiosesma","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2100907."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4e28172f","guard":[["hasAny",["each word","matinhama","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2106508."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-4e6e7bfb","guard":[["hasAny",["element","invert case","item number","lagoa","nth","position","swap case","toggle case"]],["has","is"],["not",["has","amaro"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2608602."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4e8219c8","guard":[["hasAny",["all caps","capital letters","capitals","capão","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4304655."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-4e91a25a","guard":[["hasAny",["each word","split into words","words","xingumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5107354."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-50240d76","guard":[["hasAny",["all caps","amarantern","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2412005."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-50564b13","guard":[["hasAny",["each word","guimarâniamg","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3128907."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-50689da0","guard":[["hasAny",["element","guimarãesma","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2104909."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-50b9a2df","guard":[["hasAny",["all caps","capital letters","capitals","element","itaueirapi","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2205102."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-51b025ba","guard":[["hasAny",["bonfimmg","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3108107."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-51caa3c5","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","jataúbape","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2608008."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-539c4bbf","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","small letters","venezasc"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4211603."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-53e15f11","guard":[["hasAny",["capitalise","capitalize","capitalize each word","chupinguaiaro","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1100924."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-54ba31f7","guard":[["hasAny",["all caps","capital letters","capitals","element","fortaleza","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2104107."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-55070743","guard":[["hasAny",["alcântarars","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306551."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-556b8f8e","guard":[["hasAny",["cavalospb","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2512804."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-55f61e6f","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","meirelessc","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4219358."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-57a4abaa","guard":[["hasAny",["element","invert case","item number","lajedãoba","nth","position","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-589bfe0f","guard":[["hasAny",["each word","split into words","tupãssipr","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4127957."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5a0fd1fd","guard":[["hasAny",["each word","ibirapitangaba","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2912707."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5ab9a7f0","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","piedadesp","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3537800."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-5b7263ab","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","lajedãoba","nth","position","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-5bc20981","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","itaueirapi","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2205102."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-5c2ea142","guard":[["hasAny",["each word","ibirapitangaba","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2912707."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5ce98db7","guard":[["hasAny",["each word","split into words","tupãssipr","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4127957."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-5d7bc808","guard":[["hasAny",["all caps","capital letters","capitals","element","iracemarr","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1400282."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-5e7cebad","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","sarapuísp","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3551108."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-60071f43","guard":[["hasAny",["element","invert case","itaberababa","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2914703."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-61611965","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","sarapuísp","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3551108."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-622d1be5","guard":[["hasAny",["element","ingaímg","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130804."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-62e4fdb3","guard":[["hasAny",["all caps","batalhaal","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2700706."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-631a0c6c","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","title case","venezasc"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4211603."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-63b2aa33","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","polêsiners","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4318432."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-655b3bcc","guard":[["hasAny",["araiosesma","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2100907."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-65ae0bc7","guard":[["hasAny",["bonfimmg","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3108107."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-662759e6","guard":[["hasAny",["alegresc","all caps","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4203303."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-66b0562f","guard":[["hasAny",["element","item number","jardimto","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1715259."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-67edf811","guard":[["hasAny",["capitalise","capitalize","capitalize each word","capão","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4304655."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-69ff3ceb","guard":[["hasAny",["each word","itacajáto","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1710508."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-6bd8c211","guard":[["hasAny",["element","invert case","item number","lençóis","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526803."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6cb08dcb","guard":[["hasAny",["cotiporãrs","each word","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305959."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-6cb88727","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","neivaes","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3203130."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6ce4c14a","guard":[["hasAny",["each word","gabrielba","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929255."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-6d898732","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","simãosp","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3550902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6dc7b521","guard":[["hasAny",["element","gouvelândiago","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5209150."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6e198647","guard":[["hasAny",["element","iracemarr","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1400282."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6e1c5bc5","guard":[["hasAny",["apuaremaba","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2901957."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6e2ce741","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","grande","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3170651."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6fc7d3ed","guard":[["hasAny",["alegrece","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2314003."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-6fff5020","guard":[["hasAny",["all caps","capital letters","capitals","element","granders","item number","nth","position","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4313953."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-7018a9ab","guard":[["hasAny",["córrego","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3120003."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-704bdd93","guard":[["hasAny",["coutinhoba","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918704."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-71afd71f","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","milhãce","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2308351."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-71cad0b9","guard":[["hasAny",["chupinguaiaro","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1100924."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-720cb640","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","guamápa","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1507607."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-7298bb30","guard":[["hasAny",["benevidespa","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1501501."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-744e7e7c","guard":[["hasAny",["alto","element","item number","lower case","lowercase","nth","position","small letters"]],["has","garçasmt"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5100409."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-77c85f54","guard":[["hasAny",["element","franciscópolismg","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3126752."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-7815ed73","guard":[["hasAny",["all caps","capital letters","capitals","condadope","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2604601."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-78bbcd29","guard":[["hasAny",["all caps","capital letters","capitals","element","franciscópolismg","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3126752."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-790ba357","guard":[["hasAny",["dois","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306403."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-796a92c1","guard":[["hasAny",["ananásto","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1701002."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-7a51fb80","guard":[["hasAny",["element","invert case","item number","neivaes","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3203130."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-7a535d5b","guard":[["hasAny",["all caps","capital letters","capitals","element","gercinosc","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4210209."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-7eb21e2a","guard":[["hasAny",["condadope","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2604601."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-7f3a4d2f","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","grandemg","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3150307."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-7f8ca885","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","ipamerigo","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5210109."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-81b47a18","guard":[["hasAny",["combinadoto","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1705557."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-81bb3018","guard":[["hasAny",["açailândiama","element","invert case","item number","nth","position","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2100055."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-83354820","guard":[["hasAny",["capitalise","capitalize","capitalize each word","doresópolismg","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3123403."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-83dcfc90","guard":[["hasAny",["element","invert case","item number","jardimto","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1715259."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-84257886","guard":[["hasAny",["element","fortaleza","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2104107."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-84dc1594","guard":[["hasAny",["all caps","aral","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5001243."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-84f31e92","guard":[["hasAny",["all caps","capital letters","capitals","element","gouvelândiago","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5209150."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-85829a32","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","ivotirs","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4310801."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-87860a73","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","guaírasp","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3517406."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-8821284a","guard":[["hasAny",["element","ipamerigo","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5210109."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-88928262","guard":[["hasAny",["all caps","capital letters","capitals","coronel","element","item number","nth","position","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305934."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-89706397","guard":[["hasAny",["all caps","capital letters","capitals","dona","element","item number","nth","position","upper case","uppercase"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4205100."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-89b6ea69","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","small letters","tabatingasp"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3552700."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-89d10e1d","guard":[["hasAny",["element","itaberababa","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2914703."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-8a93d93b","guard":[["hasAny",["element","item number","lajedãoba","lower case","lowercase","nth","position","small letters"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-8b1cd8df","guard":[["hasAny",["all caps","araiosesma","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2100907."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-8b9587d8","guard":[["hasAny",["element","granders","invert case","item number","nth","position","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4313953."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-8cf675a9","guard":[["hasAny",["each word","ipueirasto","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1709807."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-8d0f5fa6","guard":[["hasAny",["apuaremaba","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2901957."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-8e0ee3d1","guard":[["hasAny",["angical","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2200608."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-8fdf778f","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","lençóis","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526803."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9021cc0a","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","title case","torixoréumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5108204."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9024baf9","guard":[["hasAny",["capão","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4304655."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-908e734b","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","tanguárj","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3305752."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-90cbe0c5","guard":[["hasAny",["all caps","capital letters","capitals","element","guimarãesma","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2104909."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-917b939c","guard":[["hasAny",["element","item number","jataúbape","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2608008."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-91c8b23d","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","sonorams","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007935."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-93781080","guard":[["hasAny",["chupinguaiaro","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1100924."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9432459c","guard":[["hasAny",["alto","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]],["has","garçasmt"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5100409."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-94780d86","guard":[["hasAny",["element","invert case","item number","nth","position","seridórn","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2412401."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9612f3da","guard":[["hasAny",["element","invert case","item number","ivotirs","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4310801."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-96e0218d","guard":[["hasAny",["element","guaírasp","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3517406."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-98254acf","guard":[["hasAny",["element","invert case","itaueirapi","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2205102."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-98cb9936","guard":[["hasAny",["element","item number","lower case","lowercase","meirelessc","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4219358."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-98fb901e","guard":[["hasAny",["all caps","capital letters","capitals","element","itararésp","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3507159."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-99774afe","guard":[["hasAny",["angical","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2200608."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-9999e49f","guard":[["hasAny",["element","grande","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3170651."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9b3762ee","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","upper case","uppercase","vargemmg"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3158300."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9bc8156a","guard":[["hasAny",["element","gercinosc","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4210209."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9c98a4c5","guard":[["hasAny",["all caps","capital letters","capitals","element","ipamerigo","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5210109."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9ce605a7","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","joaquimsc","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216503."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9d1d78d4","guard":[["hasAny",["aral","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5001243."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9e6ea9b5","guard":[["hasAny",["all caps","capital letters","capitals","element","grandemg","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3150307."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9f422df0","guard":[["hasAny",["buriti","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1703800."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9f514628","guard":[["hasAny",["bonfimmg","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3108107."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-9fcceff9","guard":[["hasAny",["each word","ipueirasto","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1709807."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a1aa9dca","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","sonorams","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007935."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a20a813e","guard":[["hasAny",["element","gouvelândiago","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5209150."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a2127351","guard":[["hasAny",["each word","patosma","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2111102."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a2c9accf","guard":[["hasAny",["alto","element","invert case","item number","nth","position","swap case","toggle case"]],["has","garçasmt"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5100409."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a346af9e","guard":[["hasAny",["ametista","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4300646."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a43f0bc8","guard":[["hasAny",["cachoeira","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1501956."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a45d0f7d","guard":[["hasAny",["element","invert case","item number","novorn","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2413706."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a52bb8cc","guard":[["hasAny",["each word","matinhama","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2106508."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a54d981c","guard":[["hasAny",["element","invert case","item number","nth","polêsiners","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4318432."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a6affd27","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","joaquimsc","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216503."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a7d21873","guard":[["hasAny",["cachoeira","element","item number","lower case","lowercase","nth","position","small letters"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1501956."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a8a47a72","guard":[["hasAny",["baruerisp","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3505708."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a8ff4373","guard":[["hasAny",["all caps","capital letters","capitals","divinésiamg","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3121902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-a902373a","guard":[["hasAny",["barrocasba","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2903276."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a920079f","guard":[["hasAny",["alcântarars","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4306551."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-a97d5478","guard":[["hasAny",["each word","repousomg","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3107901."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-aa48041a","guard":[["hasAny",["each word","imbé","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130556."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ab376898","guard":[["hasAny",["element","item number","lower case","lowercase","milhãce","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2308351."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-abb1aaf2","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","polêsiners","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4318432."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ac953d98","guard":[["hasAny",["each word","patosma","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2111102."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ac9846d5","guard":[["hasAny",["all caps","apuaremaba","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2901957."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-acf1cb99","guard":[["hasAny",["cotiporãrs","each word","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305959."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ad083c27","guard":[["hasAny",["capitalise","capitalize","capitalize each word","córrego","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3120003."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ad9582ae","guard":[["hasAny",["each word","oestern","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2411908."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ad9a3bbf","guard":[["hasAny",["ametista","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4300646."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-adf0874f","guard":[["hasAny",["each word","natividade","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3532306."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-af00f3c2","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","rosapr","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4117222."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-af9cb36e","guard":[["hasAny",["açailândiama","element","item number","lower case","lowercase","nth","position","small letters"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2100055."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-afd49559","guard":[["hasAny",["caririce","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2312106."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-afe30f7b","guard":[["hasAny",["all caps","benevidespa","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1501501."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b0839531","guard":[["hasAny",["cruz","each word","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5219209."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b0b5e5e9","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","lençóis","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526803."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b0ccbf28","guard":[["hasAny",["element","invert case","itararésp","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3507159."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b1e91752","guard":[["hasAny",["bonfinópolisgo","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5203559."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b204b1d0","guard":[["hasAny",["capitalise","capitalize","capitalize each word","dona","element","item number","nth","position","title case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4205100."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b3df3e7f","guard":[["hasAny",["all caps","capital letters","capitals","element","grande","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3170651."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b5b8adca","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","jardimto","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1715259."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b71268dd","guard":[["hasAny",["element","invert case","item number","nth","position","sonorams","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007935."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b740a8c1","guard":[["hasAny",["element","item number","lower case","lowercase","novorn","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2413706."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b777b59e","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","iracemarr","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1400282."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b7d12d2b","guard":[["hasAny",["cruz","each word","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5219209."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-b820bfe1","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","rosapr","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4117222."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b8d89040","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","franciscópolismg","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3126752."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b91683c8","guard":[["hasAny",["all caps","capital letters","capitals","chupinguaiaro","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1100924."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-b9d82d7a","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","novorn","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2413706."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-bb50649d","guard":[["hasAny",["element","item number","lençóis","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3526803."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-bcab5adc","guard":[["hasAny",["each word","split into words","sulsc","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216206."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-bcdd09bf","guard":[["hasAny",["each word","split into words","words","xingumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5107354."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-beb9d2d4","guard":[["hasAny",["each word","gabriel","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007695."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c0318cd9","guard":[["hasAny",["all caps","capital letters","capitals","córrego","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3120003."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c10ff731","guard":[["hasAny",["element","invert case","item number","nth","position","swap case","toggle case","vargemmg"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3158300."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c1218e10","guard":[["hasAny",["element","item number","lagoa","lower case","lowercase","nth","position","small letters"]],["has","is"],["not",["has","amaro"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2608602."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c14d8db6","guard":[["hasAny",["each word","jacuípeba","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929370."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c28f55a8","guard":[["hasAny",["element","ernestinars","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4307054."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c532aed3","guard":[["hasAny",["element","item number","lower case","lowercase","nth","piedadesp","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3537800."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c59a72c4","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","novorn","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2413706."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c6754aa7","guard":[["hasAny",["each word","ourolândiaba","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2923357."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c6e7afba","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","simãosp","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3550902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c7f53043","guard":[["hasAny",["cavalospb","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2512804."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-c8db6de2","guard":[["hasAny",["element","guamápa","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1507607."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c8fb863d","guard":[["hasAny",["all caps","capital letters","capitals","doresópolismg","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3123403."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-c9f85a17","guard":[["hasAny",["divinésiamg","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3121902."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ca0bdbbb","guard":[["hasAny",["alegrece","all caps","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2314003."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-cb3c0053","guard":[["hasAny",["açailândiama","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2100055."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-cb3d5dce","guard":[["hasAny",["doresópolismg","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3123403."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-cd94a721","guard":[["hasAny",["element","invert case","item number","nth","position","prainhapa","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1506005."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-cdca3d35","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","prainhapa","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1506005."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ce7ee99e","guard":[["hasAny",["bonfimpb","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2514602."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-cedaf08f","guard":[["hasAny",["doresópolismg","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3123403."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ceeb62af","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","upper case","uppercase","venezasc"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4211603."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-cf146d88","guard":[["hasAny",["each word","imbé","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130556."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-cf547f7c","guard":[["hasAny",["amarantern","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2412005."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-d15b19bd","guard":[["hasAny",["benevidespa","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1501501."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-d3b34c65","guard":[["hasAny",["batalhaal","element","invert case","item number","nth","position","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2700706."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-d54b068d","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","torixoréumt","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5108204."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-d6958ef2","guard":[["hasAny",["element","invert case","item number","nth","position","swap case","tabatingasp","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3552700."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-d752d32b","guard":[["hasAny",["all caps","capital letters","capitals","element","guaírasp","item number","nth","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3517406."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-d7b5ade9","guard":[["hasAny",["element","guamápa","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1507607."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-d8204bea","guard":[["hasAny",["element","invert case","item number","nth","piedadesp","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3537800."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-db282a5a","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","small letters","tanguárj"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3305752."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-dc975a5d","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","seridórn","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2412401."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-dd32bce5","guard":[["hasAny",["aral","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5001243."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-dd41b8b6","guard":[["hasAny",["element","itararésp","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3507159."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-dd52c167","guard":[["hasAny",["each word","gabrielba","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2929255."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-dd986ee3","guard":[["hasAny",["capitalise","capitalize","capitalize each word","combinadoto","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1705557."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ddb60d89","guard":[["hasAny",["element","invert case","item number","nth","position","swap case","toggle case","torixoréumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5108204."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-de23a4da","guard":[["hasAny",["each word","itacajáto","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1710508."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-df6a835a","guard":[["hasAny",["coronel","element","item number","lower case","lowercase","nth","position","small letters"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305934."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e03af2e5","guard":[["hasAny",["combinadoto","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1705557."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e05271a5","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","lagoa","nth","position","upper case","uppercase"]],["has","is"],["not",["has","amaro"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2608602."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e1aa8d69","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","paturn","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2409308."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e206ba70","guard":[["hasAny",["coronel","element","invert case","item number","nth","position","swap case","toggle case"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4305934."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e2145b29","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","small letters","sonorams"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5007935."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e32658d5","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","small letters","torixoréumt"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5108204."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e3330f2b","guard":[["hasAny",["coutinhoba","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2918704."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e41b3e6d","guard":[["hasAny",["bonfinópolisgo","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5203559."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-e4844904","guard":[["hasAny",["element","item number","joaquimsc","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216503."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e4c2ef38","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","title case","vargemmg"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3158300."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e50f55d4","guard":[["hasAny",["element","invert case","item number","jataúbape","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2608008."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e5875516","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","gouvelândiago","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5209150."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e64b7576","guard":[["hasAny",["element","invert case","item number","martins","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3140530."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e71a71d5","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","small letters","vargemmg"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3158300."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e89b9594","guard":[["hasAny",["all caps","buriti","capital letters","capitals","element","item number","nth","position","upper case","uppercase"]],["has","tell"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1703800."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-e9bf0e20","guard":[["hasAny",["each word","split into words","sulsc","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4216206."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ea61027c","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","item number","nth","position","tanguárj","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3305752."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ec145315","guard":[["hasAny",["element","item number","lower case","lowercase","nth","position","seridórn","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2412401."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ed090a4f","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","ernestinars","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4307054."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ee30f8a9","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","itaberababa","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2914703."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-eeb66ba4","guard":[["hasAny",["capitalise","capitalize","capitalize each word","element","ingaímg","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3130804."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-ef19fbba","guard":[["hasAny",["chalémg","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3116001."]},["render.list",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-ef4c3ebf","guard":[["hasAny",["element","invert case","item number","nth","position","sarapuísp","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3551108."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-efc7d9be","guard":[["hasAny",["dona","element","invert case","item number","nth","position","swap case","toggle case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4205100."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f01c40d5","guard":[["hasAny",["element","item number","lower case","lowercase","nth","polêsiners","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4318432."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f01d08ab","guard":[["hasAny",["aral","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 5001243."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f1cad8e8","guard":[["hasAny",["capão","element","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4304655."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f225f2f1","guard":[["hasAny",["ananásto","each word","split into words","words"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 1701002."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-f260aa53","guard":[["hasAny",["batalhaal","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]],["has","what"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2700706."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f3a5c16a","guard":[["hasAny",["element","itaueirapi","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2205102."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f4545dec","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","paturn","position","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2409308."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-f8181173","guard":[["hasAny",["element","ernestinars","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4307054."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-fa0438af","guard":[["hasAny",["alegresc","element","item number","lower case","lowercase","nth","position","small letters"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 4203303."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.lower",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-fa3f841d","guard":[["hasAny",["domingos","each word","split into words","words"]],["has","give"]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3204658."]},["render.and",["transform.words",["sense.wordAt",{"lit":3}]]],["sense.after",{"lit":"ibge"}]],"mem":null},
{"id":"n-fa5f1397","guard":[["hasAny",["element","guaírasp","invert case","item number","nth","position","swap case","toggle case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3517406."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.swapCase",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-faf43f7c","guard":[["hasAny",["all caps","capital letters","capitals","element","item number","nth","position","sarapuísp","upper case","uppercase"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 3551108."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.upper",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-fde943ee","guard":[["hasAny",["apuaremaba","capitalise","capitalize","capitalize each word","element","item number","nth","position","title case"]]],"pyramid":["render.template",{"lit":["The ",{"slot":0}," ",{"slot":1}," is 2901957."]},["transform.nthStr",["sense.words"],{"lit":4}],["transform.title",["sense.after",{"lit":"ibge"}]]],"mem":null},
{"id":"n-01132488","guard":[["has","baruerisp"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Barueri/SP":"The ibge id of Barueri/SP is 3505708."}}},
{"id":"n-026f8f09","guard":[["hasAny",["capão","cipórs","ibge","id"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Capão do Cipó/RS":"The ibge id of Capão do Cipó/RS is 4304655."}}},
{"id":"n-029a2f3d","guard":[["hasAny",["buriti","ibge","id","tocantinsto"]],["has","tell"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Buriti do Tocantins/TO":"The ibge id of Buriti do Tocantins/TO is 1703800."}}},
{"id":"n-0b9c3a00","guard":[["has","neivaes"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of João Neiva/ES":"The ibge id of João Neiva/ES is 3203130."}}},
{"id":"n-0d3859b4","guard":[["hasAny",["bom","de","ibge","id","itararésp","sucesso"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Bom Sucesso de Itararé/SP":"The ibge id of Bom Sucesso de Itararé/SP is 3507159."}}},
{"id":"n-0f0eb08b","guard":[["hasAny",["ibge","id","martins","soaresmg"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Martins Soares/MG":"The ibge id of Martins Soares/MG is 3140530."}}},
{"id":"n-105de400","guard":[["hasAny",["grandemg","ibge","id","piedade","rio"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Piedade do Rio Grande/MG":"The ibge id of Piedade do Rio Grande/MG is 3150307."}}},
{"id":"n-131be749","guard":[["has","venezasc"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Nova Veneza/SC":"The ibge id of Nova Veneza/SC is 4211603."}}},
{"id":"n-1ea40c25","guard":[["has","jacuípeba"],["has","give"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of São José do Jacuípe/BA":"The ibge id of São José do Jacuípe/BA is 2929370."}}},
{"id":"n-2121340e","guard":[["hasAny",["dois","ibge","id","irmãosrs"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Dois Irmãos/RS":"The ibge id of Dois Irmãos/RS is 4306403."}}},
{"id":"n-2894d9f8","guard":[["has","oestern"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of São Francisco do Oeste/RN":"The ibge id of São Francisco do Oeste/RN is 2411908."}}},
{"id":"n-29a9a09e","guard":[["has","benevidespa"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Benevides/PA":"The ibge id of Benevides/PA is 1501501."}}},
{"id":"n-2a3513ff","guard":[["has","tupãssipr"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Tupãssi/PR":"The ibge id of Tupãssi/PR is 4127957."}}},
{"id":"n-2c8c54fe","guard":[["hasAny",["alcântarars","de","dom","ibge","id","pedro"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Dom Pedro de Alcântara/RS":"The ibge id of Dom Pedro de Alcântara/RS is 4306551."}}},
{"id":"n-2ede0486","guard":[["has","ivotirs"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Ivoti/RS":"The ibge id of Ivoti/RS is 4310801."}}},
{"id":"n-32e87107","guard":[["has","joaquimsc"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São Joaquim/SC":"The ibge id of São Joaquim/SC is 4216503."}}},
{"id":"n-364f6dc6","guard":[["has","gouvelândiago"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Gouvelândia/GO":"The ibge id of Gouvelândia/GO is 5209150."}}},
{"id":"n-3dd48462","guard":[["has","condadope"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Condado/PE":"The ibge id of Condado/PE is 2604601."}}},
{"id":"n-4632a8b6","guard":[["has","jataúbape"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Jataúba/PE":"The ibge id of Jataúba/PE is 2608008."}}},
{"id":"n-48030fa1","guard":[["hasAny",["córrego","ibge","id","novomg"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Córrego Novo/MG":"The ibge id of Córrego Novo/MG is 3120003."}}},
{"id":"n-4b45683d","guard":[["has","chalémg"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Chalé/MG":"The ibge id of Chalé/MG is 3116001."}}},
{"id":"n-4bedc297","guard":[["hasAny",["cavalospb","dos","ibge","id","riacho"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Riacho dos Cavalos/PB":"The ibge id of Riacho dos Cavalos/PB is 2512804."}}},
{"id":"n-54029e1f","guard":[["hasAny",["dona","emmasc","ibge","id"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Dona Emma/SC":"The ibge id of Dona Emma/SC is 4205100."}}},
{"id":"n-55db9281","guard":[["has","batalhaal"],["has","what"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Batalha/AL":"The ibge id of Batalha/AL is 2700706."}}},
{"id":"n-59b4eca0","guard":[["hasAny",["cruz","de","goiásgo","ibge","id","santa"]],["has","give"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Santa Cruz de Goiás/GO":"The ibge id of Santa Cruz de Goiás/GO is 5219209."}}},
{"id":"n-5dbc8af5","guard":[["has","cotiporãrs"],["has","give"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Cotiporã/RS":"The ibge id of Cotiporã/RS is 4305959."}}},
{"id":"n-609fbab7","guard":[["has","sulsc"],["has","give"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of São Francisco do Sul/SC":"The ibge id of São Francisco do Sul/SC is 4216206."}}},
{"id":"n-60e20d6e","guard":[["hasAny",["cachoeira","ibge","id","piriápa"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Cachoeira do Piriá/PA":"The ibge id of Cachoeira do Piriá/PA is 1501956."}}},
{"id":"n-61384555","guard":[["hasAny",["ibge","id","lagoa","ourope"]],["words<=",9]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Lagoa do Ouro/PE":"The ibge id of Lagoa do Ouro/PE is 2608602."}}},
{"id":"n-6279cb2f","guard":[["has","chupinguaiaro"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Chupinguaia/RO":"The ibge id of Chupinguaia/RO is 1100924."}}},
{"id":"n-630e5d83","guard":[["hasAny",["da","ibge","id","natividade","serrasp"]],["has","give"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Natividade da Serra/SP":"The ibge id of Natividade da Serra/SP is 3532306."}}},
{"id":"n-63e069c7","guard":[["has","bonfimpb"],["has","tell"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São José do Bonfim/PB":"The ibge id of São José do Bonfim/PB is 2514602."}}},
{"id":"n-647de919","guard":[["has","bonfinópolisgo"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Bonfinópolis/GO":"The ibge id of Bonfinópolis/GO is 5203559."}}},
{"id":"n-68352663","guard":[["hasAny",["domingos","nortees"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of São Domingos do Norte/ES":"The ibge id of São Domingos do Norte/ES is 3204658."}}},
{"id":"n-697d2bf8","guard":[["hasAny",["coutinhoba","ibge","id","lafaiete"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Lafaiete Coutinho/BA":"The ibge id of Lafaiete Coutinho/BA is 2918704."}}},
{"id":"n-6afeaac3","guard":[["has","ingaímg"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Ingaí/MG":"The ibge id of Ingaí/MG is 3130804."}}},
{"id":"n-6b7ce7ca","guard":[["has","divinésiamg"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Divinésia/MG":"The ibge id of Divinésia/MG is 3121902."}}},
{"id":"n-6bb27d2a","guard":[["hasAny",["amarantern","gonçalo"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of São Gonçalo do Amarante/RN":"The ibge id of São Gonçalo do Amarante/RN is 2412005."}}},
{"id":"n-6f45c808","guard":[["hasAny",["alto","garçasmt","ibge","id"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Alto Garças/MT":"The ibge id of Alto Garças/MT is 5100409."}}},
{"id":"n-70e5d56a","guard":[["has","mariópolispr"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Mariópolis/PR":"The ibge id of Mariópolis/PR is 4115309."}}},
{"id":"n-72b9f51e","guard":[["has","ernestinars"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Ernestina/RS":"The ibge id of Ernestina/RS is 4307054."}}},
{"id":"n-78b4d0bc","guard":[["has","simãosp"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São Simão/SP":"The ibge id of São Simão/SP is 3550902."}}},
{"id":"n-7b803a35","guard":[["has","ipueirasto"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Ipueiras/TO":"The ibge id of Ipueiras/TO is 1709807."}}},
{"id":"n-7bf80db8","guard":[["has","ananásto"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Ananás/TO":"The ibge id of Ananás/TO is 1701002."}}},
{"id":"n-804b4aa0","guard":[["hasAny",["granders","ibge","id","pantano"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Pantano Grande/RS":"The ibge id of Pantano Grande/RS is 4313953."}}},
{"id":"n-82d75710","guard":[["hasAny",["alegrece","ibge","id","várzea"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Várzea Alegre/CE":"The ibge id of Várzea Alegre/CE is 2314003."}}},
{"id":"n-833c2ff7","guard":[["hasAny",["rosapr","santa"]],["has","rosapr"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Nova Santa Rosa/PR":"The ibge id of Nova Santa Rosa/PR is 4117222."}}},
{"id":"n-853be70c","guard":[["has","sonorams"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Sonora/MS":"The ibge id of Sonora/MS is 5007935."}}},
{"id":"n-857e767e","guard":[["hasAny",["coronel","ibge","id","pilarrs"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Coronel Pilar/RS":"The ibge id of Coronel Pilar/RS is 4305934."}}},
{"id":"n-86a98d77","guard":[["hasAny",["ibge","id","lençóis","paulistasp"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Lençóis Paulista/SP":"The ibge id of Lençóis Paulista/SP is 3526803."}}},
{"id":"n-8815baa9","guard":[["hasAny",["ametista","ibge","id","sulrs"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Ametista do Sul/RS":"The ibge id of Ametista do Sul/RS is 4300646."}}},
{"id":"n-8a4bc1bc","guard":[["has","ourolândiaba"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Ourolândia/BA":"The ibge id of Ourolândia/BA is 2923357."}}},
{"id":"n-8b9fb889","guard":[["hasAny",["da","vargemmg"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Santana da Vargem/MG":"The ibge id of Santana da Vargem/MG is 3158300."}}},
{"id":"n-8e58c728","guard":[["has","guimarãesma"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Guimarães/MA":"The ibge id of Guimarães/MA is 2104909."}}},
{"id":"n-917a61c8","guard":[["hasAny",["ibge","id","jardimto","novo"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Novo Jardim/TO":"The ibge id of Novo Jardim/TO is 1715259."}}},
{"id":"n-91e9c9d9","guard":[["has","sarapuísp"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Sarapuí/SP":"The ibge id of Sarapuí/SP is 3551108."}}},
{"id":"n-996ad2f1","guard":[["has","caririce"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Santana do Cariri/CE":"The ibge id of Santana do Cariri/CE is 2312106."}}},
{"id":"n-9dda757e","guard":[["hasAny",["de","ibge","id","imbé","minasmg"]],["has","give"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Imbé de Minas/MG":"The ibge id of Imbé de Minas/MG is 3130556."}}},
{"id":"n-a2289845","guard":[["has","itacajáto"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Itacajá/TO":"The ibge id of Itacajá/TO is 1710508."}}},
{"id":"n-a25db795","guard":[["has","milhãce"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Milhã/CE":"The ibge id of Milhã/CE is 2308351."}}},
{"id":"n-a6710d17","guard":[["has","piedadesp"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Piedade/SP":"The ibge id of Piedade/SP is 3537800."}}},
{"id":"n-a6d4485e","guard":[["has","ipamerigo"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Ipameri/GO":"The ibge id of Ipameri/GO is 5210109."}}},
{"id":"n-a9b88f24","guard":[["hasAny",["guamápa","miguel"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São Miguel do Guamá/PA":"The ibge id of São Miguel do Guamá/PA is 1507607."}}},
{"id":"n-aa07d4de","guard":[["has","itaberababa"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Itaberaba/BA":"The ibge id of Itaberaba/BA is 2914703."}}},
{"id":"n-ab028bd2","guard":[["has","matinhama"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Matinha/MA":"The ibge id of Matinha/MA is 2106508."}}},
{"id":"n-adf3c219","guard":[["has","franciscópolismg"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Franciscópolis/MG":"The ibge id of Franciscópolis/MG is 3126752."}}},
{"id":"n-af71788c","guard":[["has","iracemarr"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Iracema/RR":"The ibge id of Iracema/RR is 1400282."}}},
{"id":"n-b387590e","guard":[["has","torixoréumt"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Torixoréu/MT":"The ibge id of Torixoréu/MT is 5108204."}}},
{"id":"n-b43d95f3","guard":[["hasAny",["aral","ibge","id","moreirams"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Aral Moreira/MS":"The ibge id of Aral Moreira/MS is 5001243."}}},
{"id":"n-b4b433b6","guard":[["has","lajedãoba"],["has","what"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Lajedão/BA":"The ibge id of Lajedão/BA is 2918902."}}},
{"id":"n-b4b646a8","guard":[["hasAny",["dos","patosma"]],["has","give"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of São João dos Patos/MA":"The ibge id of São João dos Patos/MA is 2111102."}}},
{"id":"n-b5d79452","guard":[["has","limeirasp"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Limeira/SP":"The ibge id of Limeira/SP is 3526902."}}},
{"id":"n-b83c6b0f","guard":[["has","açailândiama"],["has","tell"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Açailândia/MA":"The ibge id of Açailândia/MA is 2100055."}}},
{"id":"n-b88ed03a","guard":[["has","doresópolismg"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Doresópolis/MG":"The ibge id of Doresópolis/MG is 3123403."}}},
{"id":"n-c4df6a1f","guard":[["has","guaírasp"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Guaíra/SP":"The ibge id of Guaíra/SP is 3517406."}}},
{"id":"n-c4f9da67","guard":[["has","araiosesma"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Araioses/MA":"The ibge id of Araioses/MA is 2100907."}}},
{"id":"n-c6cee793","guard":[["has","prainhapa"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Prainha/PA":"The ibge id of Prainha/PA is 1506005."}}},
{"id":"n-c8c1c436","guard":[["has","apuaremaba"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Apuarema/BA":"The ibge id of Apuarema/BA is 2901957."}}},
{"id":"n-cc32397f","guard":[["has","barrocasba"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Barrocas/BA":"The ibge id of Barrocas/BA is 2903276."}}},
{"id":"n-d49b951c","guard":[["has","xingumt"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of São José do Xingu/MT":"The ibge id of São José do Xingu/MT is 5107354."}}},
{"id":"n-d860082f","guard":[["has","itaueirapi"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Itaueira/PI":"The ibge id of Itaueira/PI is 2205102."}}},
{"id":"n-d9bc0ad2","guard":[["hasAny",["gabriel","oestems"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of São Gabriel do Oeste/MS":"The ibge id of São Gabriel do Oeste/MS is 5007695."}}},
{"id":"n-dba1558f","guard":[["hasAny",["dos","fortaleza","ibge","id","nogueirasma"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Fortaleza dos Nogueiras/MA":"The ibge id of Fortaleza dos Nogueiras/MA is 2104107."}}},
{"id":"n-dc4f10a5","guard":[["has","gabrielba"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of São Gabriel/BA":"The ibge id of São Gabriel/BA is 2929255."}}},
{"id":"n-ddb347d3","guard":[["has","bonfimmg"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Bonfim/MG":"The ibge id of Bonfim/MG is 3108107."}}},
{"id":"n-ddf3f0cf","guard":[["hasAny",["ibge","id","meirelessc","vitor"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Vitor Meireles/SC":"The ibge id of Vitor Meireles/SC is 4219358."}}},
{"id":"n-e71d1da6","guard":[["has","seridórn"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São José do Seridó/RN":"The ibge id of São José do Seridó/RN is 2412401."}}},
{"id":"n-ed480d55","guard":[["has","tabatingasp"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Tabatinga/SP":"The ibge id of Tabatinga/SP is 3552700."}}},
{"id":"n-edf11a85","guard":[["has","combinadoto"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Combinado/TO":"The ibge id of Combinado/TO is 1705557."}}},
{"id":"n-f1e99e09","guard":[["hasAny",["angical","ibge","id","piauípi"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Angical do Piauí/PI":"The ibge id of Angical do Piauí/PI is 2200608."}}},
{"id":"n-f4eeda35","guard":[["has","paturn"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Patu/RN":"The ibge id of Patu/RN is 2409308."}}},
{"id":"n-f51ea59b","guard":[["has","guimarâniamg"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Guimarânia/MG":"The ibge id of Guimarânia/MG is 3128907."}}},
{"id":"n-f54803a7","guard":[["has","tanguárj"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Tanguá/RJ":"The ibge id of Tanguá/RJ is 3305752."}}},
{"id":"n-f7a75b7f","guard":[["hasAny",["bom","ibge","id","repousomg"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Bom Repouso/MG":"The ibge id of Bom Repouso/MG is 3107901."}}},
{"id":"n-f92694b1","guard":[["hasAny",["grande","ibge","id","pardomg","rio","vargem"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of Vargem Grande do Rio Pardo/MG":"The ibge id of Vargem Grande do Rio Pardo/MG is 3170651."}}},
{"id":"n-fb4b48bb","guard":[["hasAny",["gercinosc","ibge","id","major"]]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"what is the ibge id of Major Gercino/SC":"The ibge id of Major Gercino/SC is 4210209."}}},
{"id":"n-fbbbdaf9","guard":[["has","polêsiners"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"tell me the ibge id of São João do Polêsine/RS":"The ibge id of São João do Polêsine/RS is 4318432."}}},
{"id":"n-fd64639d","guard":[["has","ibirapitangaba"]],"pyramid":["render.str",["memory.nearest",["sense.text"]]],"mem":{"table":{"give the ibge id of Ibirapitanga/BA":"The ibge id of Ibirapitanga/BA is 2912707."}}}
];
const RUN = makeColony(COLONY);
export const examples = [{"q":"what is the ibge id of Santana da Vargem/MG","expect":{"contains":["3158300"],"notRefusal":true}},{"q":"give the ibge id of Natividade da Serra/SP","expect":{"contains":["3532306"],"notRefusal":true}},{"q":"give the ibge id of Imbé de Minas/MG","expect":{"contains":["3130556"],"notRefusal":true}},{"q":"what is the ibge id of Divinésia/MG","expect":{"contains":["3121902"],"notRefusal":true}},{"q":"give the ibge id of Riacho dos Cavalos/PB","expect":{"contains":["2512804"],"notRefusal":true}},{"q":"give the ibge id of Ametista do Sul/RS","expect":{"contains":["4300646"],"notRefusal":true}},{"q":"what is the ibge id of Combinado/TO","expect":{"contains":["1705557"],"notRefusal":true}},{"q":"what is the ibge id of Alto Garças/MT","expect":{"contains":["5100409"],"notRefusal":true}},{"q":"give the ibge id of São Francisco do Sul/SC","expect":{"contains":["4216206"],"notRefusal":true}},{"q":"give the ibge id of Angical do Piauí/PI","expect":{"contains":["2200608"],"notRefusal":true}},{"q":"tell me the ibge id of Buriti do Tocantins/TO","expect":{"contains":["1703800"],"notRefusal":true}},{"q":"give the ibge id of São José do Jacuípe/BA","expect":{"contains":["2929370"],"notRefusal":true}},{"q":"tell me the ibge id of São José do Bonfim/PB","expect":{"contains":["2514602"],"notRefusal":true}},{"q":"what is the ibge id of Benevides/PA","expect":{"contains":["1501501"],"notRefusal":true}},{"q":"give the ibge id of Cotiporã/RS","expect":{"contains":["4305959"],"notRefusal":true}},{"q":"give the ibge id of Ananás/TO","expect":{"contains":["1701002"],"notRefusal":true}},{"q":"give the ibge id of Guimarânia/MG","expect":{"contains":["3128907"],"notRefusal":true}},{"q":"tell me the ibge id of Araioses/MA","expect":{"contains":["2100907"],"notRefusal":true}},{"q":"tell me the ibge id of Cachoeira do Piriá/PA","expect":{"contains":["1501956"],"notRefusal":true}},{"q":"give the ibge id of São Domingos do Norte/ES","expect":{"contains":["3204658"],"notRefusal":true}}];
export const colony = Object.freeze({ cells: COLONY.length, kernel: KERNEL_VERSION });
/** The answer of the first cell of the colony that answers q, or null. */
export function answer(q) { return RUN.answer(String(q ?? '')); }
/** Whether a cell of the colony answers q. */
export function can(q) { return answer(q) !== null; }
