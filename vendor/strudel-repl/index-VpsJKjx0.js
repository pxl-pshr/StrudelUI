import { a5 as x, J as P1, R as G, U as U1, A as X1, a6 as ie, a7 as se, a8 as ce, a9 as ue, aa as de, ab as Kt, ac as le } from "./index-BLT7Ytir.js";
function K1(t) {
  return t !== null && typeof t == "object" && "name" in t && typeof t.name == "string";
}
function J1(t) {
  return t !== null && typeof t == "object" && "step" in t && typeof t.step == "number" && "alt" in t && typeof t.alt == "number" && !isNaN(t.step) && !isNaN(t.alt);
}
var Jt = [0, 2, 4, -1, 1, 3, 5], Qt = Jt.map(
  (t) => Math.floor(t * 7 / 12)
);
function Wt(t) {
  const { step: n, alt: e, oct: m, dir: r = 1 } = t, o = Jt[n] + 7 * e;
  if (m === void 0)
    return [r * o];
  const M = m - Qt[n] - 4 * e;
  return [r * o, r * M];
}
var fe = [3, 0, 4, 1, 5, 2, 6];
function Zt(t) {
  const [n, e, m] = t, r = fe[he(n)], o = Math.floor((n + 1) / 7);
  if (e === void 0)
    return { step: r, alt: o, dir: m };
  const M = e + 4 * o + Qt[r];
  return { step: r, alt: o, oct: M, dir: m };
}
function he(t) {
  const n = (t + 1) % 7;
  return n < 0 ? 7 + n : n;
}
var At = (t, n) => Array(Math.abs(n) + 1).join(t), q1 = Object.freeze({
  empty: !0,
  name: "",
  num: NaN,
  q: "",
  type: "",
  step: NaN,
  alt: NaN,
  dir: NaN,
  simple: NaN,
  semitones: NaN,
  chroma: NaN,
  coord: [],
  oct: NaN
}), pe = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})", be = "(AA|A|P|M|m|d|dd)([-+]?\\d+)", ve = new RegExp(
  "^" + pe + "|" + be + "$"
);
function ge(t) {
  const n = ve.exec(`${t}`);
  return n === null ? ["", ""] : n[1] ? [n[1], n[2]] : [n[4], n[3]];
}
var $t = {};
function S(t) {
  return typeof t == "string" ? $t[t] || ($t[t] = ye(t)) : J1(t) ? S($e(t)) : K1(t) ? S(t.name) : q1;
}
var Nt = [0, 2, 4, 5, 7, 9, 11], Yt = "PMMPPMM";
function ye(t) {
  const n = ge(t);
  if (n[0] === "")
    return q1;
  const e = +n[0], m = n[1], r = (Math.abs(e) - 1) % 7, o = Yt[r];
  if (o === "M" && m === "P")
    return q1;
  const M = o === "M" ? "majorable" : "perfectable", a = "" + e + m, P = e < 0 ? -1 : 1, i = e === 8 || e === -8 ? e : P * (r + 1), s = Ae(M, m), c = Math.floor((Math.abs(e) - 1) / 7), u = P * (Nt[r] + s + 12 * c), d = (P * (Nt[r] + s) % 12 + 12) % 12, f = Wt({ step: r, alt: s, oct: c, dir: P });
  return {
    empty: !1,
    name: a,
    num: e,
    q: m,
    step: r,
    alt: s,
    dir: P,
    type: M,
    simple: i,
    semitones: u,
    chroma: d,
    coord: f,
    oct: c
  };
}
function tn(t, n) {
  const [e, m = 0] = t, r = e * 7 + m * 12 < 0, o = n || r ? [-e, -m, -1] : [e, m, 1];
  return S(Zt(o));
}
function Ae(t, n) {
  return n === "M" && t === "majorable" || n === "P" && t === "perfectable" ? 0 : n === "m" && t === "majorable" ? -1 : /^A+$/.test(n) ? n.length : /^d+$/.test(n) ? -1 * (t === "perfectable" ? n.length : n.length + 1) : 0;
}
function $e(t) {
  const { step: n, alt: e, oct: m = 0, dir: r } = t;
  if (!r)
    return "";
  const o = n + 1 + 7 * m, M = o === 0 ? n + 1 : o, a = r < 0 ? "-" : "", P = Yt[n] === "M" ? "majorable" : "perfectable";
  return a + M + Ne(P, e);
}
function Ne(t, n) {
  return n === 0 ? t === "majorable" ? "M" : "P" : n === -1 && t === "majorable" ? "m" : n > 0 ? At("A", n) : At("d", t === "perfectable" ? n : n + 1);
}
var jt = (t, n) => Array(Math.abs(n) + 1).join(t), nn = Object.freeze({
  empty: !0,
  name: "",
  letter: "",
  acc: "",
  pc: "",
  step: NaN,
  alt: NaN,
  chroma: NaN,
  height: NaN,
  coord: [],
  midi: null,
  freq: null
}), St = /* @__PURE__ */ new Map(), je = (t) => "CDEFGAB".charAt(t), u1 = (t) => t < 0 ? jt("b", -t) : jt("#", t), Q1 = (t) => t[0] === "b" ? -t.length : t.length;
function l(t) {
  const n = JSON.stringify(t), e = St.get(n);
  if (e)
    return e;
  const m = typeof t == "string" ? _e(t) : J1(t) ? l(Ce(t)) : K1(t) ? l(t.name) : nn;
  return St.set(n, m), m;
}
var Se = /^([a-gA-G]?)(#{1,}|b{1,}|x{1,}|)(-?\d*)\s*(.*)$/;
function W1(t) {
  const n = Se.exec(t);
  return n ? [n[1].toUpperCase(), n[2].replace(/x/g, "##"), n[3], n[4]] : ["", "", "", ""];
}
function Ie(t) {
  return l(Zt(t));
}
var Te = (t, n) => (t % n + n) % n, D1 = [0, 2, 4, 5, 7, 9, 11];
function _e(t) {
  const n = W1(t);
  if (n[0] === "" || n[3] !== "")
    return nn;
  const e = n[0], m = n[1], r = n[2], o = (e.charCodeAt(0) + 3) % 7, M = Q1(m), a = r.length ? +r : void 0, P = Wt({ step: o, alt: M, oct: a }), i = e + m + r, s = e + m, c = (D1[o] + M + 120) % 12, u = a === void 0 ? Te(D1[o] + M, 12) - 12 * 99 : D1[o] + M + 12 * (a + 1), d = u >= 0 && u <= 127 ? u : null, f = a === void 0 ? null : Math.pow(2, (u - 69) / 12) * 440;
  return {
    empty: !1,
    acc: m,
    alt: M,
    chroma: c,
    coord: P,
    freq: f,
    height: u,
    letter: e,
    midi: d,
    name: i,
    oct: a,
    pc: s,
    step: o
  };
}
function Ce(t) {
  const { step: n, alt: e, oct: m } = t, r = je(n);
  if (!r)
    return "";
  const o = r + u1(e);
  return m || m === 0 ? o + m : o;
}
function $(t, n) {
  const e = l(t), m = Array.isArray(n) ? n : S(n).coord;
  if (e.empty || !m || m.length < 2)
    return "";
  const r = e.coord, o = r.length === 1 ? [r[0] + m[0]] : [r[0] + m[0], r[1] + m[1]];
  return Ie(o).name;
}
function en(t, n) {
  const e = t.length;
  return (m) => {
    if (!n) return "";
    const r = m < 0 ? (e - -m % e) % e : m % e, o = Math.floor(m / e), M = $(n, [0, o]);
    return $(M, t[r]);
  };
}
function d1(t, n) {
  const e = l(t), m = l(n);
  if (e.empty || m.empty)
    return "";
  const r = e.coord, o = m.coord, M = o[0] - r[0], a = r.length === 2 && o.length === 2 ? o[1] - r[1] : -Math.floor(M * 7 / 12), P = m.height === e.height && m.midi !== null && e.oct === m.oct && e.step > m.step;
  return tn([M, a], P).name;
}
var It = (t, n) => Array(n + 1).join(t), Ee = /^(_{1,}|=|\^{1,}|)([abcdefgABCDEFG])([,']*)$/;
function mn(t) {
  const n = Ee.exec(t);
  return n ? [n[1], n[2], n[3]] : ["", "", ""];
}
function i1(t) {
  const [n, e, m] = mn(t);
  if (e === "")
    return "";
  let r = 4;
  for (let M = 0; M < m.length; M++)
    r += m.charAt(M) === "," ? -1 : 1;
  const o = n[0] === "_" ? n.replace(/_/g, "b") : n[0] === "^" ? n.replace(/\^/g, "#") : "";
  return e.charCodeAt(0) > 96 ? e.toUpperCase() + o + (r + 1) : e + o + r;
}
function rn(t) {
  const n = l(t);
  if (n.empty || !n.oct && n.oct !== 0)
    return "";
  const { letter: e, acc: m, oct: r } = n, o = m[0] === "b" ? m.replace(/b/g, "_") : m.replace(/#/g, "^"), M = r > 4 ? e.toLowerCase() : e, a = r === 5 ? "" : r > 4 ? It("'", r - 5) : It(",", 4 - r);
  return o + M + a;
}
function we(t, n) {
  return rn($(i1(t), n));
}
function De(t, n) {
  return d1(i1(t), i1(n));
}
var xe = {
  abcToScientificNotation: i1,
  scientificToAbcNotation: rn,
  tokenize: mn,
  transpose: we,
  distance: De
};
function Ve(t, n) {
  const e = [];
  for (; n--; e[n] = n + t) ;
  return e;
}
function Re(t, n) {
  const e = [];
  for (; n--; e[n] = t - n) ;
  return e;
}
function ke(t, n) {
  return t < n ? Ve(t, n - t + 1) : Re(t, t - n + 1);
}
function Fe(t, n) {
  const e = n.length, m = (t % e + e) % e;
  return n.slice(m, e).concat(n.slice(0, m));
}
function Oe(t) {
  return t.filter((n) => n === 0 || n);
}
function on(t) {
  return t.map((e) => l(e)).filter((e) => !e.empty).sort((e, m) => e.height - m.height).map((e) => e.name);
}
function qe(t) {
  return on(t).filter((n, e, m) => e === 0 || n !== m[e - 1]);
}
function Ge(t, n = Math.random) {
  let e, m, r = t.length;
  for (; r; )
    e = Math.floor(n() * r--), m = t[r], t[r] = t[e], t[e] = m;
  return t;
}
function Mn(t) {
  return t.length === 0 ? [[]] : Mn(t.slice(1)).reduce((n, e) => n.concat(
    t.map((m, r) => {
      const o = e.slice();
      return o.splice(r, 0, t[0]), o;
    })
  ), []);
}
const ze = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  compact: Oe,
  permutations: Mn,
  range: ke,
  rotate: Fe,
  shuffle: Ge,
  sortedNoteNames: on,
  sortedUniqNoteNames: qe
}, Symbol.toStringTag, { value: "Module" }));
function Be(t, n) {
  const e = [];
  for (; n--; e[n] = n + t) ;
  return e;
}
function Le(t, n) {
  const e = [];
  for (; n--; e[n] = t - n) ;
  return e;
}
function l1(t, n) {
  return t < n ? Be(t, n - t + 1) : Le(t, t - n + 1);
}
function z(t, n) {
  const e = n.length, m = (t % e + e) % e;
  return n.slice(m, e).concat(n.slice(0, m));
}
function Z1(t) {
  return t.filter((n) => n === 0 || n);
}
function He(t, n = Math.random) {
  let e, m, r = t.length;
  for (; r; )
    e = Math.floor(n() * r--), m = t[r], t[r] = t[e], t[e] = m;
  return t;
}
function an(t) {
  return t.length === 0 ? [[]] : an(t.slice(1)).reduce((n, e) => n.concat(
    t.map((m, r) => {
      const o = e.slice();
      return o.splice(r, 0, t[0]), o;
    })
  ), []);
}
var Ue = {
  compact: Z1,
  permutations: an,
  range: l1,
  rotate: z,
  shuffle: He
}, _ = {
  empty: !0,
  name: "",
  setNum: 0,
  chroma: "000000000000",
  normalized: "000000000000",
  intervals: []
}, Y1 = (t) => Number(t).toString(2).padStart(12, "0"), Tt = (t) => parseInt(t, 2), Xe = /^[01]{12}$/;
function tt(t) {
  return Xe.test(t);
}
var Ke = (t) => typeof t == "number" && t >= 0 && t <= 4095, Je = (t) => t && tt(t.chroma), _t = { [_.chroma]: _ };
function p(t) {
  const n = tt(t) ? t : Ke(t) ? Y1(t) : Array.isArray(t) ? am(t) : Je(t) ? t.chroma : _.chroma;
  return _t[n] = _t[n] || Mm(n);
}
var Qe = p, Pn = (t) => p(t).chroma, We = (t) => p(t).intervals, Ze = (t) => p(t).setNum, Ye = [
  "1P",
  "2m",
  "2M",
  "3m",
  "3M",
  "4P",
  "5d",
  "5P",
  "6m",
  "6M",
  "7m",
  "7M"
];
function tm(t) {
  const n = [];
  for (let e = 0; e < 12; e++)
    t.charAt(e) === "1" && n.push(Ye[e]);
  return n;
}
function nm(t) {
  return p(t).intervals.map((n) => $("C", n));
}
function em() {
  return l1(2048, 4095).map(Y1);
}
function nt(t, n = !0) {
  const m = p(t).chroma.split("");
  return Z1(
    m.map((r, o) => {
      const M = z(o, m);
      return n && M[0] === "0" ? null : M.join("");
    })
  );
}
function mm(t, n) {
  return p(t).setNum === p(n).setNum;
}
function f1(t) {
  const n = p(t).setNum;
  return (e) => {
    const m = p(e).setNum;
    return n && n !== m && (m & n) === m;
  };
}
function h1(t) {
  const n = p(t).setNum;
  return (e) => {
    const m = p(e).setNum;
    return n && n !== m && (m | n) === m;
  };
}
function sn(t) {
  const n = p(t);
  return (e) => {
    const m = l(e);
    return n && !m.empty && n.chroma.charAt(m.chroma) === "1";
  };
}
function rm(t) {
  const n = sn(t);
  return (e) => e.filter(n);
}
var cn = {
  get: p,
  chroma: Pn,
  num: Ze,
  intervals: We,
  chromas: em,
  isSupersetOf: h1,
  isSubsetOf: f1,
  isNoteIncludedIn: sn,
  isEqual: mm,
  filter: rm,
  modes: nt,
  notes: nm,
  // deprecated
  pcset: Qe
};
function om(t) {
  const n = t.split("");
  return n.map((e, m) => z(m, n).join(""));
}
function Mm(t) {
  const n = Tt(t), e = om(t).map(Tt).filter((o) => o >= 2048).sort()[0], m = Y1(e), r = tm(t);
  return {
    empty: !1,
    name: "",
    setNum: n,
    chroma: t,
    normalized: m,
    intervals: r
  };
}
function am(t) {
  if (t.length === 0)
    return _.chroma;
  let n;
  const e = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (let m = 0; m < t.length; m++)
    n = l(t[m]), n.empty && (n = S(t[m])), n.empty || (e[n.chroma] = 1);
  return e.join("");
}
var Pm = [
  // ==Major==
  ["1P 3M 5P", "major", "M ^  maj"],
  ["1P 3M 5P 7M", "major seventh", "maj7 Δ ma7 M7 Maj7 ^7"],
  ["1P 3M 5P 7M 9M", "major ninth", "maj9 Δ9 ^9"],
  ["1P 3M 5P 7M 9M 13M", "major thirteenth", "maj13 Maj13 ^13"],
  ["1P 3M 5P 6M", "sixth", "6 add6 add13 M6"],
  ["1P 3M 5P 6M 9M", "sixth added ninth", "6add9 6/9 69 M69"],
  ["1P 3M 6m 7M", "major seventh flat sixth", "M7b6 ^7b6"],
  [
    "1P 3M 5P 7M 11A",
    "major seventh sharp eleventh",
    "maj#4 Δ#4 Δ#11 M7#11 ^7#11 maj7#11"
  ],
  // ==Minor==
  // '''Normal'''
  ["1P 3m 5P", "minor", "m min -"],
  ["1P 3m 5P 7m", "minor seventh", "m7 min7 mi7 -7"],
  [
    "1P 3m 5P 7M",
    "minor/major seventh",
    "m/ma7 m/maj7 mM7 mMaj7 m/M7 -Δ7 mΔ -^7 -maj7"
  ],
  ["1P 3m 5P 6M", "minor sixth", "m6 -6"],
  ["1P 3m 5P 7m 9M", "minor ninth", "m9 -9"],
  ["1P 3m 5P 7M 9M", "minor/major ninth", "mM9 mMaj9 -^9"],
  ["1P 3m 5P 7m 9M 11P", "minor eleventh", "m11 -11"],
  ["1P 3m 5P 7m 9M 13M", "minor thirteenth", "m13 -13"],
  // '''Diminished'''
  ["1P 3m 5d", "diminished", "dim ° o"],
  ["1P 3m 5d 7d", "diminished seventh", "dim7 °7 o7"],
  ["1P 3m 5d 7m", "half-diminished", "m7b5 ø -7b5 h7 h"],
  // ==Dominant/Seventh==
  // '''Normal'''
  ["1P 3M 5P 7m", "dominant seventh", "7 dom"],
  ["1P 3M 5P 7m 9M", "dominant ninth", "9"],
  ["1P 3M 5P 7m 9M 13M", "dominant thirteenth", "13"],
  ["1P 3M 5P 7m 11A", "lydian dominant seventh", "7#11 7#4"],
  // '''Altered'''
  ["1P 3M 5P 7m 9m", "dominant flat ninth", "7b9"],
  ["1P 3M 5P 7m 9A", "dominant sharp ninth", "7#9"],
  ["1P 3M 7m 9m", "altered", "alt7"],
  // '''Suspended'''
  ["1P 4P 5P", "suspended fourth", "sus4 sus"],
  ["1P 2M 5P", "suspended second", "sus2"],
  ["1P 4P 5P 7m", "suspended fourth seventh", "7sus4 7sus"],
  ["1P 5P 7m 9M 11P", "eleventh", "11"],
  [
    "1P 4P 5P 7m 9m",
    "suspended fourth flat ninth",
    "b9sus phryg 7b9sus 7b9sus4"
  ],
  // ==Other==
  ["1P 5P", "fifth", "5"],
  ["1P 3M 5A", "augmented", "aug + +5 ^#5"],
  ["1P 3m 5A", "minor augmented", "m#5 -#5 m+"],
  ["1P 3M 5A 7M", "augmented seventh", "maj7#5 maj7+5 +maj7 ^7#5"],
  [
    "1P 3M 5P 7M 9M 11A",
    "major sharp eleventh (lydian)",
    "maj9#11 Δ9#11 ^9#11"
  ],
  // ==Legacy==
  ["1P 2M 4P 5P", "", "sus24 sus4add9"],
  ["1P 3M 5A 7M 9M", "", "maj9#5 Maj9#5"],
  ["1P 3M 5A 7m", "", "7#5 +7 7+ 7aug aug7"],
  ["1P 3M 5A 7m 9A", "", "7#5#9 7#9#5 7alt"],
  ["1P 3M 5A 7m 9M", "", "9#5 9+"],
  ["1P 3M 5A 7m 9M 11A", "", "9#5#11"],
  ["1P 3M 5A 7m 9m", "", "7#5b9 7b9#5"],
  ["1P 3M 5A 7m 9m 11A", "", "7#5b9#11"],
  ["1P 3M 5A 9A", "", "+add#9"],
  ["1P 3M 5A 9M", "", "M#5add9 +add9"],
  ["1P 3M 5P 6M 11A", "", "M6#11 M6b5 6#11 6b5"],
  ["1P 3M 5P 6M 7M 9M", "", "M7add13"],
  ["1P 3M 5P 6M 9M 11A", "", "69#11"],
  ["1P 3m 5P 6M 9M", "", "m69 -69"],
  ["1P 3M 5P 6m 7m", "", "7b6"],
  ["1P 3M 5P 7M 9A 11A", "", "maj7#9#11"],
  ["1P 3M 5P 7M 9M 11A 13M", "", "M13#11 maj13#11 M13+4 M13#4"],
  ["1P 3M 5P 7M 9m", "", "M7b9"],
  ["1P 3M 5P 7m 11A 13m", "", "7#11b13 7b5b13"],
  ["1P 3M 5P 7m 13M", "", "7add6 67 7add13"],
  ["1P 3M 5P 7m 9A 11A", "", "7#9#11 7b5#9 7#9b5"],
  ["1P 3M 5P 7m 9A 11A 13M", "", "13#9#11"],
  ["1P 3M 5P 7m 9A 11A 13m", "", "7#9#11b13"],
  ["1P 3M 5P 7m 9A 13M", "", "13#9"],
  ["1P 3M 5P 7m 9A 13m", "", "7#9b13"],
  ["1P 3M 5P 7m 9M 11A", "", "9#11 9+4 9#4"],
  ["1P 3M 5P 7m 9M 11A 13M", "", "13#11 13+4 13#4"],
  ["1P 3M 5P 7m 9M 11A 13m", "", "9#11b13 9b5b13"],
  ["1P 3M 5P 7m 9m 11A", "", "7b9#11 7b5b9 7b9b5"],
  ["1P 3M 5P 7m 9m 11A 13M", "", "13b9#11"],
  ["1P 3M 5P 7m 9m 11A 13m", "", "7b9b13#11 7b9#11b13 7b5b9b13"],
  ["1P 3M 5P 7m 9m 13M", "", "13b9"],
  ["1P 3M 5P 7m 9m 13m", "", "7b9b13"],
  ["1P 3M 5P 7m 9m 9A", "", "7b9#9"],
  ["1P 3M 5P 9M", "", "Madd9 2 add9 add2"],
  ["1P 3M 5P 9m", "", "Maddb9"],
  ["1P 3M 5d", "", "Mb5"],
  ["1P 3M 5d 6M 7m 9M", "", "13b5"],
  ["1P 3M 5d 7M", "", "M7b5"],
  ["1P 3M 5d 7M 9M", "", "M9b5"],
  ["1P 3M 5d 7m", "", "7b5"],
  ["1P 3M 5d 7m 9M", "", "9b5"],
  ["1P 3M 7m", "", "7no5"],
  ["1P 3M 7m 13m", "", "7b13"],
  ["1P 3M 7m 9M", "", "9no5"],
  ["1P 3M 7m 9M 13M", "", "13no5"],
  ["1P 3M 7m 9M 13m", "", "9b13"],
  ["1P 3m 4P 5P", "", "madd4"],
  ["1P 3m 5P 6m 7M", "", "mMaj7b6"],
  ["1P 3m 5P 6m 7M 9M", "", "mMaj9b6"],
  ["1P 3m 5P 7m 11P", "", "m7add11 m7add4"],
  ["1P 3m 5P 9M", "", "madd9"],
  ["1P 3m 5d 6M 7M", "", "o7M7"],
  ["1P 3m 5d 7M", "", "oM7"],
  ["1P 3m 6m 7M", "", "mb6M7"],
  ["1P 3m 6m 7m", "", "m7#5"],
  ["1P 3m 6m 7m 9M", "", "m9#5"],
  ["1P 3m 5A 7m 9M 11P", "", "m11A"],
  ["1P 3m 6m 9m", "", "mb6b9"],
  ["1P 2M 3m 5d 7m", "", "m9b5"],
  ["1P 4P 5A 7M", "", "M7#5sus4"],
  ["1P 4P 5A 7M 9M", "", "M9#5sus4"],
  ["1P 4P 5A 7m", "", "7#5sus4"],
  ["1P 4P 5P 7M", "", "M7sus4"],
  ["1P 4P 5P 7M 9M", "", "M9sus4"],
  ["1P 4P 5P 7m 9M", "", "9sus4 9sus"],
  ["1P 4P 5P 7m 9M 13M", "", "13sus4 13sus"],
  ["1P 4P 5P 7m 9m 13m", "", "7sus4b9b13 7b9b13sus4"],
  ["1P 4P 7m 10m", "", "4 quartal"],
  ["1P 5P 7m 9m 11P", "", "11b9"]
], im = Pm;
({
  ..._
});
var et = [], m1 = {};
function un() {
  return et.slice();
}
function sm(t, n, e) {
  const m = um(t), r = {
    ...p(t),
    name: e || "",
    quality: m,
    intervals: t,
    aliases: n
  };
  et.push(r), r.name && (m1[r.name] = r), m1[r.setNum] = r, m1[r.chroma] = r, r.aliases.forEach((o) => cm(r, o));
}
function cm(t, n) {
  m1[n] = t;
}
function um(t) {
  const n = (e) => t.indexOf(e) !== -1;
  return n("5A") ? "Augmented" : n("3M") ? "Major" : n("5d") ? "Diminished" : n("3m") ? "Minor" : "Unknown";
}
im.forEach(
  ([t, n, e]) => sm(t.split(" "), e.split(" "), n)
);
et.sort((t, n) => t.setNum - n.setNum);
var dm = (t) => {
  const n = t.reduce((e, m) => {
    const r = l(m).chroma;
    return r !== void 0 && (e[r] = e[r] || l(m).name), e;
  }, {});
  return (e) => n[e];
};
function lm(t, n = {}) {
  const e = t.map((r) => l(r).pc).filter((r) => r);
  return l.length === 0 ? [] : ym(e, 1, n).filter((r) => r.weight).sort((r, o) => o.weight - r.weight).map((r) => r.name);
}
var p1 = {
  // 3m 000100000000
  // 3M 000010000000
  anyThirds: 384,
  // 5P 000000010000
  perfectFifth: 16,
  // 5d 000000100000
  // 5A 000000001000
  nonPerfectFifths: 40,
  anySeventh: 3
}, b1 = (t) => (n) => !!(n & t), fm = b1(p1.anyThirds), hm = b1(p1.perfectFifth), pm = b1(p1.anySeventh), bm = b1(p1.nonPerfectFifths);
function vm(t) {
  const n = parseInt(t.chroma, 2);
  return fm(n) && hm(n) && pm(n);
}
function gm(t) {
  const n = parseInt(t, 2);
  return bm(n) ? t : (n | 16).toString(2);
}
function ym(t, n, e) {
  const m = t[0], r = l(m).chroma, o = dm(t), M = nt(t, !1), a = [];
  return M.forEach((P, i) => {
    const s = e.assumePerfectFifth && gm(P);
    un().filter((u) => e.assumePerfectFifth && vm(u) ? u.chroma === s : u.chroma === P).forEach((u) => {
      const d = u.aliases[0], f = o(i);
      i !== r ? a.push({
        weight: 0.5 * n,
        name: `${f}${d}/${m}`
      }) : a.push({ weight: 1 * n, name: `${f}${d}` });
    });
  }), a;
}
function Y(t) {
  return t !== null && typeof t == "object" && "name" in t && typeof t.name == "string";
}
var dn = [0, 2, 4, 5, 7, 9, 11], ln = ({ step: t, alt: n }) => (dn[t] + n + 120) % 12, mt = ({ step: t, alt: n, oct: e, dir: m = 1 }) => m * (dn[t] + n + 12 * (e === void 0 ? -100 : e)), fn = (t) => {
  const n = mt(t);
  return t.oct !== void 0 && n >= -12 && n <= 115 ? n + 12 : null;
};
function v1(t) {
  return t !== null && typeof t == "object" && "step" in t && typeof t.step == "number" && "alt" in t && typeof t.alt == "number";
}
var hn = [0, 2, 4, -1, 1, 3, 5], pn = hn.map(
  (t) => Math.floor(t * 7 / 12)
);
function g1(t) {
  const { step: n, alt: e, oct: m, dir: r = 1 } = t, o = hn[n] + 7 * e;
  if (m === void 0)
    return [r * o];
  const M = m - pn[n] - 4 * e;
  return [r * o, r * M];
}
var Am = [3, 0, 4, 1, 5, 2, 6];
function y1(t) {
  const [n, e, m] = t, r = Am[$m(n)], o = Math.floor((n + 1) / 7);
  if (e === void 0)
    return { step: r, alt: o, dir: m };
  const M = e + 4 * o + pn[r];
  return { step: r, alt: o, oct: M, dir: m };
}
function $m(t) {
  const n = (t + 1) % 7;
  return n < 0 ? 7 + n : n;
}
var Ct = (t, n) => Array(Math.abs(n) + 1).join(t), G1 = { empty: !0, name: "", acc: "" }, Nm = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})", jm = "(AA|A|P|M|m|d|dd)([-+]?\\d+)", Sm = new RegExp(
  "^" + Nm + "|" + jm + "$"
);
function rt(t) {
  const n = Sm.exec(`${t}`);
  return n === null ? ["", ""] : n[1] ? [n[1], n[2]] : [n[4], n[3]];
}
var Et = {};
function b(t) {
  return typeof t == "string" ? Et[t] || (Et[t] = Im(t)) : v1(t) ? b(_m(t)) : Y(t) ? b(t.name) : G1;
}
var wt = [0, 2, 4, 5, 7, 9, 11], bn = "PMMPPMM";
function Im(t) {
  const n = rt(t);
  if (n[0] === "")
    return G1;
  const e = +n[0], m = n[1], r = (Math.abs(e) - 1) % 7, o = bn[r];
  if (o === "M" && m === "P")
    return G1;
  const M = o === "M" ? "majorable" : "perfectable", a = "" + e + m, P = e < 0 ? -1 : 1, i = e === 8 || e === -8 ? e : P * (r + 1), s = Tm(M, m), c = Math.floor((Math.abs(e) - 1) / 7), u = P * (wt[r] + s + 12 * c), d = (P * (wt[r] + s) % 12 + 12) % 12, f = g1({ step: r, alt: s, oct: c, dir: P });
  return {
    empty: !1,
    name: a,
    num: e,
    q: m,
    step: r,
    alt: s,
    dir: P,
    type: M,
    simple: i,
    semitones: u,
    chroma: d,
    coord: f,
    oct: c
  };
}
function t1(t, n) {
  const [e, m = 0] = t, r = e * 7 + m * 12 < 0, o = n || r ? [-e, -m, -1] : [e, m, 1];
  return b(y1(o));
}
function Tm(t, n) {
  return n === "M" && t === "majorable" || n === "P" && t === "perfectable" ? 0 : n === "m" && t === "majorable" ? -1 : /^A+$/.test(n) ? n.length : /^d+$/.test(n) ? -1 * (t === "perfectable" ? n.length : n.length + 1) : 0;
}
function _m(t) {
  const { step: n, alt: e, oct: m = 0, dir: r } = t;
  if (!r)
    return "";
  const o = n + 1 + 7 * m, M = o === 0 ? n + 1 : o, a = r < 0 ? "-" : "", P = bn[n] === "M" ? "majorable" : "perfectable";
  return a + M + Cm(P, e);
}
function Cm(t, n) {
  return n === 0 ? t === "majorable" ? "M" : "P" : n === -1 && t === "majorable" ? "m" : n > 0 ? Ct("A", n) : Ct("d", t === "perfectable" ? n : n + 1);
}
var Dt = (t, n) => Array(Math.abs(n) + 1).join(t), vn = { empty: !0, name: "", pc: "", acc: "" }, xt = /* @__PURE__ */ new Map(), ot = (t) => "CDEFGAB".charAt(t), Mt = (t) => t < 0 ? Dt("b", -t) : Dt("#", t), at = (t) => t[0] === "b" ? -t.length : t.length;
function I(t) {
  const n = JSON.stringify(t), e = xt.get(n);
  if (e)
    return e;
  const m = typeof t == "string" ? Dm(t) : v1(t) ? I(xm(t)) : Y(t) ? I(t.name) : vn;
  return xt.set(n, m), m;
}
var Em = /^([a-gA-G]?)(#{1,}|b{1,}|x{1,}|)(-?\d*)\s*(.*)$/;
function A1(t) {
  const n = Em.exec(t);
  return n ? [n[1].toUpperCase(), n[2].replace(/x/g, "##"), n[3], n[4]] : ["", "", "", ""];
}
function Pt(t) {
  return I(y1(t));
}
var wm = (t, n) => (t % n + n) % n, x1 = [0, 2, 4, 5, 7, 9, 11];
function Dm(t) {
  const n = A1(t);
  if (n[0] === "" || n[3] !== "")
    return vn;
  const e = n[0], m = n[1], r = n[2], o = (e.charCodeAt(0) + 3) % 7, M = at(m), a = r.length ? +r : void 0, P = g1({ step: o, alt: M, oct: a }), i = e + m + r, s = e + m, c = (x1[o] + M + 120) % 12, u = a === void 0 ? wm(x1[o] + M, 12) - 12 * 99 : x1[o] + M + 12 * (a + 1), d = u >= 0 && u <= 127 ? u : null, f = a === void 0 ? null : Math.pow(2, (u - 69) / 12) * 440;
  return {
    empty: !1,
    acc: m,
    alt: M,
    chroma: c,
    coord: P,
    freq: f,
    height: u,
    letter: e,
    midi: d,
    name: i,
    oct: a,
    pc: s,
    step: o
  };
}
function xm(t) {
  const { step: n, alt: e, oct: m } = t, r = ot(n);
  if (!r)
    return "";
  const o = r + Mt(e);
  return m || m === 0 ? o + m : o;
}
function q(t, n) {
  const e = I(t), m = Array.isArray(n) ? n : b(n).coord;
  if (e.empty || !m || m.length < 2)
    return "";
  const r = e.coord, o = r.length === 1 ? [r[0] + m[0]] : [r[0] + m[0], r[1] + m[1]];
  return Pt(o).name;
}
function $1(t, n) {
  const e = t.length;
  return (m) => {
    if (!n)
      return "";
    const r = m < 0 ? (e - -m % e) % e : m % e, o = Math.floor(m / e), M = q(n, [0, o]);
    return q(M, t[r]);
  };
}
function it(t, n) {
  const e = I(t), m = I(n);
  if (e.empty || m.empty)
    return "";
  const r = e.coord, o = m.coord, M = o[0] - r[0], a = r.length === 2 && o.length === 2 ? o[1] - r[1] : -Math.floor(M * 7 / 12), P = m.height === e.height && m.midi !== null && e.midi !== null && e.step > m.step;
  return t1([M, a], P).name;
}
var gn = (t, n) => Array(Math.abs(n) + 1).join(t);
function B(t, n, e) {
  return function(...m) {
    return console.warn(`${t} is deprecated. Use ${n}.`), e.apply(this, m);
  };
}
var yn = B("isNamed", "isNamedPitch", Y);
const An = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accToAlt: at,
  altToAcc: Mt,
  chroma: ln,
  coordToInterval: t1,
  coordToNote: Pt,
  coordinates: g1,
  deprecate: B,
  distance: it,
  fillStr: gn,
  height: mt,
  interval: b,
  isNamed: yn,
  isNamedPitch: Y,
  isPitch: v1,
  midi: fn,
  note: I,
  pitch: y1,
  stepToLetter: ot,
  tokenizeInterval: rt,
  tokenizeNote: A1,
  tonicIntervalsTransposer: $1,
  transpose: q
}, Symbol.toStringTag, { value: "Module" }));
var Vm = [
  ["1P 3M 5P", "major", "M ^  maj"],
  ["1P 3M 5P 7M", "major seventh", "maj7 Δ ma7 M7 Maj7 ^7"],
  ["1P 3M 5P 7M 9M", "major ninth", "maj9 Δ9 ^9"],
  ["1P 3M 5P 7M 9M 13M", "major thirteenth", "maj13 Maj13 ^13"],
  ["1P 3M 5P 6M", "sixth", "6 add6 add13 M6"],
  ["1P 3M 5P 6M 9M", "sixth added ninth", "6add9 6/9 69 M69"],
  ["1P 3M 6m 7M", "major seventh flat sixth", "M7b6 ^7b6"],
  [
    "1P 3M 5P 7M 11A",
    "major seventh sharp eleventh",
    "maj#4 Δ#4 Δ#11 M7#11 ^7#11 maj7#11"
  ],
  ["1P 3m 5P", "minor", "m min -"],
  ["1P 3m 5P 7m", "minor seventh", "m7 min7 mi7 -7"],
  [
    "1P 3m 5P 7M",
    "minor/major seventh",
    "m/ma7 m/maj7 mM7 mMaj7 m/M7 -Δ7 mΔ -^7"
  ],
  ["1P 3m 5P 6M", "minor sixth", "m6 -6"],
  ["1P 3m 5P 7m 9M", "minor ninth", "m9 -9"],
  ["1P 3m 5P 7M 9M", "minor/major ninth", "mM9 mMaj9 -^9"],
  ["1P 3m 5P 7m 9M 11P", "minor eleventh", "m11 -11"],
  ["1P 3m 5P 7m 9M 13M", "minor thirteenth", "m13 -13"],
  ["1P 3m 5d", "diminished", "dim ° o"],
  ["1P 3m 5d 7d", "diminished seventh", "dim7 °7 o7"],
  ["1P 3m 5d 7m", "half-diminished", "m7b5 ø -7b5 h7 h"],
  ["1P 3M 5P 7m", "dominant seventh", "7 dom"],
  ["1P 3M 5P 7m 9M", "dominant ninth", "9"],
  ["1P 3M 5P 7m 9M 13M", "dominant thirteenth", "13"],
  ["1P 3M 5P 7m 11A", "lydian dominant seventh", "7#11 7#4"],
  ["1P 3M 5P 7m 9m", "dominant flat ninth", "7b9"],
  ["1P 3M 5P 7m 9A", "dominant sharp ninth", "7#9"],
  ["1P 3M 7m 9m", "altered", "alt7"],
  ["1P 4P 5P", "suspended fourth", "sus4 sus"],
  ["1P 2M 5P", "suspended second", "sus2"],
  ["1P 4P 5P 7m", "suspended fourth seventh", "7sus4 7sus"],
  ["1P 5P 7m 9M 11P", "eleventh", "11"],
  [
    "1P 4P 5P 7m 9m",
    "suspended fourth flat ninth",
    "b9sus phryg 7b9sus 7b9sus4"
  ],
  ["1P 5P", "fifth", "5"],
  ["1P 3M 5A", "augmented", "aug + +5 ^#5"],
  ["1P 3m 5A", "minor augmented", "m#5 -#5 m+"],
  ["1P 3M 5A 7M", "augmented seventh", "maj7#5 maj7+5 +maj7 ^7#5"],
  [
    "1P 3M 5P 7M 9M 11A",
    "major sharp eleventh (lydian)",
    "maj9#11 Δ9#11 ^9#11"
  ],
  ["1P 2M 4P 5P", "", "sus24 sus4add9"],
  ["1P 3M 5A 7M 9M", "", "maj9#5 Maj9#5"],
  ["1P 3M 5A 7m", "", "7#5 +7 7+ 7aug aug7"],
  ["1P 3M 5A 7m 9A", "", "7#5#9 7#9#5 7alt"],
  ["1P 3M 5A 7m 9M", "", "9#5 9+"],
  ["1P 3M 5A 7m 9M 11A", "", "9#5#11"],
  ["1P 3M 5A 7m 9m", "", "7#5b9 7b9#5"],
  ["1P 3M 5A 7m 9m 11A", "", "7#5b9#11"],
  ["1P 3M 5A 9A", "", "+add#9"],
  ["1P 3M 5A 9M", "", "M#5add9 +add9"],
  ["1P 3M 5P 6M 11A", "", "M6#11 M6b5 6#11 6b5"],
  ["1P 3M 5P 6M 7M 9M", "", "M7add13"],
  ["1P 3M 5P 6M 9M 11A", "", "69#11"],
  ["1P 3m 5P 6M 9M", "", "m69 -69"],
  ["1P 3M 5P 6m 7m", "", "7b6"],
  ["1P 3M 5P 7M 9A 11A", "", "maj7#9#11"],
  ["1P 3M 5P 7M 9M 11A 13M", "", "M13#11 maj13#11 M13+4 M13#4"],
  ["1P 3M 5P 7M 9m", "", "M7b9"],
  ["1P 3M 5P 7m 11A 13m", "", "7#11b13 7b5b13"],
  ["1P 3M 5P 7m 13M", "", "7add6 67 7add13"],
  ["1P 3M 5P 7m 9A 11A", "", "7#9#11 7b5#9 7#9b5"],
  ["1P 3M 5P 7m 9A 11A 13M", "", "13#9#11"],
  ["1P 3M 5P 7m 9A 11A 13m", "", "7#9#11b13"],
  ["1P 3M 5P 7m 9A 13M", "", "13#9"],
  ["1P 3M 5P 7m 9A 13m", "", "7#9b13"],
  ["1P 3M 5P 7m 9M 11A", "", "9#11 9+4 9#4"],
  ["1P 3M 5P 7m 9M 11A 13M", "", "13#11 13+4 13#4"],
  ["1P 3M 5P 7m 9M 11A 13m", "", "9#11b13 9b5b13"],
  ["1P 3M 5P 7m 9m 11A", "", "7b9#11 7b5b9 7b9b5"],
  ["1P 3M 5P 7m 9m 11A 13M", "", "13b9#11"],
  ["1P 3M 5P 7m 9m 11A 13m", "", "7b9b13#11 7b9#11b13 7b5b9b13"],
  ["1P 3M 5P 7m 9m 13M", "", "13b9"],
  ["1P 3M 5P 7m 9m 13m", "", "7b9b13"],
  ["1P 3M 5P 7m 9m 9A", "", "7b9#9"],
  ["1P 3M 5P 9M", "", "Madd9 2 add9 add2"],
  ["1P 3M 5P 9m", "", "Maddb9"],
  ["1P 3M 5d", "", "Mb5"],
  ["1P 3M 5d 6M 7m 9M", "", "13b5"],
  ["1P 3M 5d 7M", "", "M7b5"],
  ["1P 3M 5d 7M 9M", "", "M9b5"],
  ["1P 3M 5d 7m", "", "7b5"],
  ["1P 3M 5d 7m 9M", "", "9b5"],
  ["1P 3M 7m", "", "7no5"],
  ["1P 3M 7m 13m", "", "7b13"],
  ["1P 3M 7m 9M", "", "9no5"],
  ["1P 3M 7m 9M 13M", "", "13no5"],
  ["1P 3M 7m 9M 13m", "", "9b13"],
  ["1P 3m 4P 5P", "", "madd4"],
  ["1P 3m 5P 6m 7M", "", "mMaj7b6"],
  ["1P 3m 5P 6m 7M 9M", "", "mMaj9b6"],
  ["1P 3m 5P 7m 11P", "", "m7add11 m7add4"],
  ["1P 3m 5P 9M", "", "madd9"],
  ["1P 3m 5d 6M 7M", "", "o7M7"],
  ["1P 3m 5d 7M", "", "oM7"],
  ["1P 3m 6m 7M", "", "mb6M7"],
  ["1P 3m 6m 7m", "", "m7#5"],
  ["1P 3m 6m 7m 9M", "", "m9#5"],
  ["1P 3m 5A 7m 9M 11P", "", "m11A"],
  ["1P 3m 6m 9m", "", "mb6b9"],
  ["1P 2M 3m 5d 7m", "", "m9b5"],
  ["1P 4P 5A 7M", "", "M7#5sus4"],
  ["1P 4P 5A 7M 9M", "", "M9#5sus4"],
  ["1P 4P 5A 7m", "", "7#5sus4"],
  ["1P 4P 5P 7M", "", "M7sus4"],
  ["1P 4P 5P 7M 9M", "", "M9sus4"],
  ["1P 4P 5P 7m 9M", "", "9sus4 9sus"],
  ["1P 4P 5P 7m 9M 13M", "", "13sus4 13sus"],
  ["1P 4P 5P 7m 9m 13m", "", "7sus4b9b13 7b9b13sus4"],
  ["1P 4P 7m 10m", "", "4 quartal"],
  ["1P 5P 7m 9m 11P", "", "11b9"]
], Rm = Vm, km = {
  ..._,
  name: "",
  quality: "Unknown",
  intervals: [],
  aliases: []
}, L = [], w = {};
function st(t) {
  return w[t] || km;
}
var Fm = B("ChordType.chordType", "ChordType.get", st);
function Om() {
  return L.map((t) => t.name).filter((t) => t);
}
function qm() {
  return L.map((t) => t.aliases[0]).filter((t) => t);
}
function Gm() {
  return Object.keys(w);
}
function N1() {
  return L.slice();
}
var zm = B("ChordType.entries", "ChordType.all", N1);
function Bm() {
  L = [], w = {};
}
function $n(t, n, e) {
  const m = Hm(t), r = {
    ...p(t),
    name: e || "",
    quality: m,
    intervals: t,
    aliases: n
  };
  L.push(r), r.name && (w[r.name] = r), w[r.setNum] = r, w[r.chroma] = r, r.aliases.forEach((o) => Lm(r, o));
}
function Lm(t, n) {
  w[n] = t;
}
function Hm(t) {
  const n = (e) => t.indexOf(e) !== -1;
  return n("5A") ? "Augmented" : n("3M") ? "Major" : n("5d") ? "Diminished" : n("3m") ? "Minor" : "Unknown";
}
Rm.forEach(
  ([t, n, e]) => $n(t.split(" "), e.split(" "), n)
);
L.sort((t, n) => t.setNum - n.setNum);
var Nn = {
  names: Om,
  symbols: qm,
  get: st,
  all: N1,
  add: $n,
  removeAll: Bm,
  keys: Gm,
  entries: zm,
  chordType: Fm
}, Um = [
  // Basic scales
  ["1P 2M 3M 5P 6M", "major pentatonic", "pentatonic"],
  ["1P 2M 3M 4P 5P 6M 7M", "major", "ionian"],
  ["1P 2M 3m 4P 5P 6m 7m", "minor", "aeolian"],
  // Jazz common scales
  ["1P 2M 3m 3M 5P 6M", "major blues"],
  ["1P 3m 4P 5d 5P 7m", "minor blues", "blues"],
  ["1P 2M 3m 4P 5P 6M 7M", "melodic minor"],
  ["1P 2M 3m 4P 5P 6m 7M", "harmonic minor"],
  ["1P 2M 3M 4P 5P 6M 7m 7M", "bebop"],
  ["1P 2M 3m 4P 5d 6m 6M 7M", "diminished", "whole-half diminished"],
  // Modes
  ["1P 2M 3m 4P 5P 6M 7m", "dorian"],
  ["1P 2M 3M 4A 5P 6M 7M", "lydian"],
  ["1P 2M 3M 4P 5P 6M 7m", "mixolydian", "dominant"],
  ["1P 2m 3m 4P 5P 6m 7m", "phrygian"],
  ["1P 2m 3m 4P 5d 6m 7m", "locrian"],
  // 5-note scales
  ["1P 3M 4P 5P 7M", "ionian pentatonic"],
  ["1P 3M 4P 5P 7m", "mixolydian pentatonic", "indian"],
  ["1P 2M 4P 5P 6M", "ritusen"],
  ["1P 2M 4P 5P 7m", "egyptian"],
  ["1P 3M 4P 5d 7m", "neopolitan major pentatonic"],
  ["1P 3m 4P 5P 6m", "vietnamese 1"],
  ["1P 2m 3m 5P 6m", "pelog"],
  ["1P 2m 4P 5P 6m", "kumoijoshi"],
  ["1P 2M 3m 5P 6m", "hirajoshi"],
  ["1P 2m 4P 5d 7m", "iwato"],
  ["1P 2m 4P 5P 7m", "in-sen"],
  ["1P 3M 4A 5P 7M", "lydian pentatonic", "chinese"],
  ["1P 3m 4P 6m 7m", "malkos raga"],
  ["1P 3m 4P 5d 7m", "locrian pentatonic", "minor seven flat five pentatonic"],
  ["1P 3m 4P 5P 7m", "minor pentatonic", "vietnamese 2"],
  ["1P 3m 4P 5P 6M", "minor six pentatonic"],
  ["1P 2M 3m 5P 6M", "flat three pentatonic", "kumoi"],
  ["1P 2M 3M 5P 6m", "flat six pentatonic"],
  ["1P 2m 3M 5P 6M", "scriabin"],
  ["1P 3M 5d 6m 7m", "whole tone pentatonic"],
  ["1P 3M 4A 5A 7M", "lydian #5P pentatonic"],
  ["1P 3M 4A 5P 7m", "lydian dominant pentatonic"],
  ["1P 3m 4P 5P 7M", "minor #7M pentatonic"],
  ["1P 3m 4d 5d 7m", "super locrian pentatonic"],
  // 6-note scales
  ["1P 2M 3m 4P 5P 7M", "minor hexatonic"],
  ["1P 2A 3M 5P 5A 7M", "augmented"],
  ["1P 2M 4P 5P 6M 7m", "piongio"],
  ["1P 2m 3M 4A 6M 7m", "prometheus neopolitan"],
  ["1P 2M 3M 4A 6M 7m", "prometheus"],
  ["1P 2m 3M 5d 6m 7m", "mystery #1"],
  ["1P 2m 3M 4P 5A 6M", "six tone symmetric"],
  ["1P 2M 3M 4A 5A 6A", "whole tone", "messiaen's mode #1"],
  ["1P 2m 4P 4A 5P 7M", "messiaen's mode #5"],
  // 7-note scales
  ["1P 2M 3M 4P 5d 6m 7m", "locrian major", "arabian"],
  ["1P 2m 3M 4A 5P 6m 7M", "double harmonic lydian"],
  [
    "1P 2m 2A 3M 4A 6m 7m",
    "altered",
    "super locrian",
    "diminished whole tone",
    "pomeroy"
  ],
  ["1P 2M 3m 4P 5d 6m 7m", "locrian #2", "half-diminished", "aeolian b5"],
  [
    "1P 2M 3M 4P 5P 6m 7m",
    "mixolydian b6",
    "melodic minor fifth mode",
    "hindu"
  ],
  ["1P 2M 3M 4A 5P 6M 7m", "lydian dominant", "lydian b7", "overtone"],
  ["1P 2M 3M 4A 5A 6M 7M", "lydian augmented"],
  [
    "1P 2m 3m 4P 5P 6M 7m",
    "dorian b2",
    "phrygian #6",
    "melodic minor second mode"
  ],
  [
    "1P 2m 3m 4d 5d 6m 7d",
    "ultralocrian",
    "superlocrian bb7",
    "superlocrian diminished"
  ],
  ["1P 2m 3m 4P 5d 6M 7m", "locrian 6", "locrian natural 6", "locrian sharp 6"],
  ["1P 2A 3M 4P 5P 5A 7M", "augmented heptatonic"],
  // Source https://en.wikipedia.org/wiki/Ukrainian_Dorian_scale
  [
    "1P 2M 3m 4A 5P 6M 7m",
    "dorian #4",
    "ukrainian dorian",
    "romanian minor",
    "altered dorian"
  ],
  ["1P 2M 3m 4A 5P 6M 7M", "lydian diminished"],
  ["1P 2M 3M 4A 5A 7m 7M", "leading whole tone"],
  ["1P 2M 3M 4A 5P 6m 7m", "lydian minor"],
  ["1P 2m 3M 4P 5P 6m 7m", "phrygian dominant", "spanish", "phrygian major"],
  ["1P 2m 3m 4P 5P 6m 7M", "balinese"],
  ["1P 2m 3m 4P 5P 6M 7M", "neopolitan major"],
  ["1P 2M 3M 4P 5P 6m 7M", "harmonic major"],
  ["1P 2m 3M 4P 5P 6m 7M", "double harmonic major", "gypsy"],
  ["1P 2M 3m 4A 5P 6m 7M", "hungarian minor"],
  ["1P 2A 3M 4A 5P 6M 7m", "hungarian major"],
  ["1P 2m 3M 4P 5d 6M 7m", "oriental"],
  ["1P 2m 3m 3M 4A 5P 7m", "flamenco"],
  ["1P 2m 3m 4A 5P 6m 7M", "todi raga"],
  ["1P 2m 3M 4P 5d 6m 7M", "persian"],
  ["1P 2m 3M 5d 6m 7m 7M", "enigmatic"],
  [
    "1P 2M 3M 4P 5A 6M 7M",
    "major augmented",
    "major #5",
    "ionian augmented",
    "ionian #5"
  ],
  ["1P 2A 3M 4A 5P 6M 7M", "lydian #9"],
  // 8-note scales
  ["1P 2m 2M 4P 4A 5P 6m 7M", "messiaen's mode #4"],
  ["1P 2m 3M 4P 4A 5P 6m 7M", "purvi raga"],
  ["1P 2m 3m 3M 4P 5P 6m 7m", "spanish heptatonic"],
  ["1P 2M 3m 3M 4P 5P 6M 7m", "bebop minor"],
  ["1P 2M 3M 4P 5P 5A 6M 7M", "bebop major"],
  ["1P 2m 3m 4P 5d 5P 6m 7m", "bebop locrian"],
  ["1P 2M 3m 4P 5P 6m 7m 7M", "minor bebop"],
  ["1P 2M 3M 4P 5d 5P 6M 7M", "ichikosucho"],
  ["1P 2M 3m 4P 5P 6m 6M 7M", "minor six diminished"],
  [
    "1P 2m 3m 3M 4A 5P 6M 7m",
    "half-whole diminished",
    "dominant diminished",
    "messiaen's mode #2"
  ],
  ["1P 3m 3M 4P 5P 6M 7m 7M", "kafi raga"],
  ["1P 2M 3M 4P 4A 5A 6A 7M", "messiaen's mode #6"],
  // 9-note scales
  ["1P 2M 3m 3M 4P 5d 5P 6M 7m", "composite blues"],
  ["1P 2M 3m 3M 4A 5P 6m 7m 7M", "messiaen's mode #3"],
  // 10-note scales
  ["1P 2m 2M 3m 4P 4A 5P 6m 6M 7M", "messiaen's mode #7"],
  // 12-note scales
  ["1P 2m 2M 3m 3M 4P 5d 5P 6m 6M 7m 7M", "chromatic"]
], Xm = Um, Km = {
  ..._,
  intervals: [],
  aliases: []
}, j1 = [], D = {};
function jn() {
  return j1.map((t) => t.name);
}
function S1(t) {
  return D[t] || Km;
}
var Jm = S1;
function H() {
  return j1.slice();
}
var Qm = H;
function Wm() {
  return Object.keys(D);
}
function Zm() {
  j1 = [], D = {};
}
function Sn(t, n, e = []) {
  const m = { ...p(t), name: n, intervals: t, aliases: e };
  return j1.push(m), D[m.name] = m, D[m.setNum] = m, D[m.chroma] = m, m.aliases.forEach((r) => Ym(m, r)), m;
}
function Ym(t, n) {
  D[n] = t;
}
Xm.forEach(
  ([t, n, ...e]) => Sn(t.split(" "), n, e)
);
var In = {
  names: jn,
  get: S1,
  all: H,
  add: Sn,
  removeAll: Zm,
  keys: Wm,
  // deprecated
  entries: Qm,
  scaleType: Jm
}, z1 = {
  empty: !0,
  name: "",
  symbol: "",
  root: "",
  rootDegree: 0,
  type: "",
  tonic: null,
  setNum: NaN,
  quality: "Unknown",
  chroma: "",
  normalized: "",
  aliases: [],
  notes: [],
  intervals: []
};
function ct(t) {
  const [n, e, m, r] = A1(t);
  return n === "" ? ["", t] : n === "A" && r === "ug" ? ["", "aug"] : [n + e, m + r];
}
function k(t) {
  if (t === "")
    return z1;
  if (Array.isArray(t) && t.length === 2)
    return r1(t[1], t[0]);
  {
    const [n, e] = ct(t), m = r1(e, n);
    return m.empty ? r1(t) : m;
  }
}
function r1(t, n, e) {
  const m = st(t), r = I(n || ""), o = I(e || "");
  if (m.empty || n && r.empty || e && o.empty)
    return z1;
  const M = it(r.pc, o.pc), a = m.intervals.indexOf(M) + 1;
  if (!o.empty && !a)
    return z1;
  const P = Array.from(m.intervals);
  for (let u = 1; u < a; u++) {
    const d = P[0][0], f = P[0][1], y = parseInt(d, 10) + 7;
    P.push(`${y}${f}`), P.shift();
  }
  const i = r.empty ? [] : P.map((u) => q(r, u));
  t = m.aliases.indexOf(t) !== -1 ? t : m.aliases[0];
  const s = `${r.empty ? "" : r.pc}${t}${o.empty || a <= 1 ? "" : "/" + o.pc}`, c = `${n ? r.pc + " " : ""}${m.name}${a > 1 && e ? " over " + o.pc : ""}`;
  return {
    ...m,
    name: c,
    symbol: s,
    type: m.name,
    root: o.name,
    intervals: P,
    rootDegree: a,
    tonic: r.name,
    notes: i
  };
}
var tr = B("Chord.chord", "Chord.get", k);
function nr(t, n) {
  const [e, m] = ct(t);
  return e ? q(e, n) + m : t;
}
function er(t) {
  const n = k(t), e = h1(n.chroma);
  return H().filter((m) => e(m.chroma)).map((m) => m.name);
}
function mr(t) {
  const n = k(t), e = h1(n.chroma);
  return N1().filter((m) => e(m.chroma)).map((m) => n.tonic + m.aliases[0]);
}
function rr(t) {
  const n = k(t), e = f1(n.chroma);
  return N1().filter((m) => e(m.chroma)).map((m) => n.tonic + m.aliases[0]);
}
function or(t) {
  const { intervals: n, tonic: e } = k(t), m = $1(n, e);
  return (r) => r ? m(r > 0 ? r - 1 : r) : "";
}
function Mr(t) {
  const { intervals: n, tonic: e } = k(t);
  return $1(n, e);
}
var ar = {
  getChord: r1,
  get: k,
  detect: lm,
  chordScales: er,
  extended: mr,
  reduced: rr,
  tokenize: ct,
  transpose: nr,
  degrees: or,
  steps: Mr,
  chord: tr
}, Pr = [
  [
    0.125,
    "dl",
    ["large", "duplex longa", "maxima", "octuple", "octuple whole"]
  ],
  [0.25, "l", ["long", "longa"]],
  [0.5, "d", ["double whole", "double", "breve"]],
  [1, "w", ["whole", "semibreve"]],
  [2, "h", ["half", "minim"]],
  [4, "q", ["quarter", "crotchet"]],
  [8, "e", ["eighth", "quaver"]],
  [16, "s", ["sixteenth", "semiquaver"]],
  [32, "t", ["thirty-second", "demisemiquaver"]],
  [64, "sf", ["sixty-fourth", "hemidemisemiquaver"]],
  [128, "h", ["hundred twenty-eighth"]],
  [256, "th", ["two hundred fifty-sixth"]]
], ir = Pr, I1 = [];
ir.forEach(
  ([t, n, e]) => pr(t, n, e)
);
var sr = {
  empty: !0,
  name: "",
  value: 0,
  fraction: [0, 0],
  shorthand: "",
  dots: "",
  names: []
};
function cr() {
  return I1.reduce((t, n) => (n.names.forEach((e) => t.push(e)), t), []);
}
function ur() {
  return I1.map((t) => t.shorthand);
}
var dr = /^([^.]+)(\.*)$/;
function ut(t) {
  const [n, e, m] = dr.exec(t) || [], r = I1.find(
    (a) => a.shorthand === e || a.names.includes(e)
  );
  if (!r)
    return sr;
  const o = br(r.fraction, m.length), M = o[0] / o[1];
  return { ...r, name: t, dots: m, value: M, fraction: o };
}
var lr = (t) => ut(t).value, fr = (t) => ut(t).fraction, hr = { names: cr, shorthands: ur, get: ut, value: lr, fraction: fr };
function pr(t, n, e) {
  I1.push({
    empty: !1,
    dots: "",
    name: "",
    value: 1 / t,
    fraction: t < 1 ? [1 / t, 1] : [1, t],
    shorthand: n,
    names: e
  });
}
function br(t, n) {
  const e = Math.pow(2, n);
  let m = t[0] * e, r = t[1] * e;
  const o = m;
  for (let M = 0; M < n; M++)
    m += o / Math.pow(2, M + 1);
  for (; m % 2 === 0 && r % 2 === 0; )
    m /= 2, r /= 2;
  return [m, r];
}
function vr() {
  return "1P 2M 3M 4P 5P 6m 7m".split(" ");
}
var Tn = b, gr = (t) => b(t).name, yr = (t) => b(t).semitones, Ar = (t) => b(t).q, $r = (t) => b(t).num;
function Nr(t) {
  const n = b(t);
  return n.empty ? "" : n.simple + n.q;
}
function jr(t) {
  const n = b(t);
  if (n.empty)
    return "";
  const e = (7 - n.step) % 7, m = n.type === "perfectable" ? -n.alt : -(n.alt + 1);
  return b({ step: e, alt: m, oct: n.oct, dir: n.dir }).name;
}
var Sr = [1, 2, 2, 3, 3, 4, 5, 5, 6, 6, 7, 7], Ir = "P m M m M P d P m M m M".split(" ");
function Tr(t) {
  const n = t < 0 ? -1 : 1, e = Math.abs(t), m = e % 12, r = Math.floor(e / 12);
  return n * (Sr[m] + 7 * r) + Ir[m];
}
var _r = d1, _n = Cn((t, n) => [t[0] + n[0], t[1] + n[1]]), Cr = (t) => (n) => _n(t, n), Er = Cn((t, n) => [t[0] - n[0], t[1] - n[1]]);
function wr(t, n) {
  const e = Tn(t);
  if (e.empty)
    return "";
  const [m, r, o] = e.coord;
  return t1([m + n, r, o]).name;
}
var V = {
  names: vr,
  get: Tn,
  name: gr,
  num: $r,
  semitones: yr,
  quality: Ar,
  fromSemitones: Tr,
  distance: _r,
  invert: jr,
  simplify: Nr,
  add: _n,
  addTo: Cr,
  substract: Er,
  transposeFifths: wr
};
function Cn(t) {
  return (n, e) => {
    const m = b(n).coord, r = b(e).coord;
    if (m && r) {
      const o = t(m, r);
      return t1(o).name;
    }
  };
}
function En(t) {
  return +t >= 0 && +t <= 127;
}
function wn(t) {
  if (En(t))
    return +t;
  const n = l(t);
  return n.empty ? null : n.midi;
}
function Dr(t, n = 440) {
  return Math.pow(2, (t - 69) / 12) * n;
}
var xr = Math.log(2), Vr = Math.log(440);
function dt(t) {
  const n = 12 * (Math.log(t) - Vr) / xr + 69;
  return Math.round(n * 100) / 100;
}
var Rr = "C C# D D# E F F# G G# A A# B".split(" "), kr = "C Db D Eb E F Gb G Ab A Bb B".split(" ");
function E(t, n = {}) {
  if (isNaN(t) || t === -1 / 0 || t === 1 / 0) return "";
  t = Math.round(t);
  const m = (n.sharps === !0 ? Rr : kr)[t % 12];
  if (n.pitchClass)
    return m;
  const r = Math.floor(t / 12) - 1;
  return m + r;
}
function lt(t) {
  return t % 12;
}
function Fr(t) {
  return t.split("").reduce((n, e, m) => (m < 12 && e === "1" && n.push(m), n), []);
}
function Or(t) {
  return t.map(lt).sort((n, e) => n - e).filter((n, e, m) => e === 0 || n !== m[e - 1]);
}
function ft(t) {
  return Array.isArray(t) ? Or(t) : Fr(t);
}
function qr(t) {
  const n = ft(t);
  return (e) => {
    const m = lt(e);
    for (let r = 0; r < 12; r++) {
      if (n.includes(m + r)) return e + r;
      if (n.includes(m - r)) return e - r;
    }
  };
}
function Dn(t, n) {
  const e = ft(t), m = e.length;
  return (r) => {
    const o = r < 0 ? (m - -r % m) % m : r % m, M = Math.floor(r / m);
    return e[o] + M * 12 + n;
  };
}
function Gr(t, n) {
  const e = Dn(t, n);
  return (m) => {
    if (m !== 0)
      return e(m > 0 ? m - 1 : m);
  };
}
var zr = {
  chroma: lt,
  freqToMidi: dt,
  isMidi: En,
  midiToFreq: Dr,
  midiToNoteName: E,
  pcsetNearest: qr,
  pcset: ft,
  pcsetDegrees: Gr,
  pcsetSteps: Dn,
  toMidi: wn
}, Br = ["C", "D", "E", "F", "G", "A", "B"], xn = (t) => t.name, Vn = (t) => t.map(l).filter((n) => !n.empty);
function Lr(t) {
  return t === void 0 ? Br.slice() : Array.isArray(t) ? Vn(t).map(xn) : [];
}
var N = l, Hr = (t) => N(t).name, Ur = (t) => N(t).pc, Xr = (t) => N(t).acc, Kr = (t) => N(t).oct, Jr = (t) => N(t).midi, Qr = (t) => N(t).freq, Wr = (t) => N(t).chroma;
function Rn(t) {
  return E(t);
}
function Zr(t) {
  return E(dt(t));
}
function Yr(t) {
  return E(dt(t), { sharps: !0 });
}
function to(t) {
  return E(t, { sharps: !0 });
}
var no = d1, A = $, eo = $, kn = (t) => (n) => A(n, t), mo = kn, Fn = (t) => (n) => A(t, n), ro = Fn;
function s1(t, n) {
  return A(t, [n, 0]);
}
var oo = s1;
function Mo(t, n) {
  return A(t, [0, n]);
}
var ht = (t, n) => t.height - n.height, ao = (t, n) => n.height - t.height;
function On(t, n) {
  return n = n || ht, Vn(t).sort(n).map(xn);
}
function qn(t) {
  return On(t, ht).filter(
    (n, e, m) => e === 0 || n !== m[e - 1]
  );
}
var Po = (t) => {
  const n = N(t);
  return n.empty ? "" : E(n.midi || n.chroma, {
    sharps: n.alt > 0,
    pitchClass: n.midi === null
  });
};
function Gn(t, n) {
  const e = N(t);
  if (e.empty)
    return "";
  const m = N(
    n || E(e.midi || e.chroma, {
      sharps: e.alt < 0,
      pitchClass: !0
    })
  );
  if (m.empty || m.chroma !== e.chroma)
    return "";
  if (e.oct === void 0)
    return m.pc;
  const r = e.chroma - e.alt, o = m.chroma - m.alt, M = r > 11 || o < 0 ? -1 : r < 0 || o > 11 ? 1 : 0, a = e.oct + M;
  return m.pc + a;
}
var v = {
  names: Lr,
  get: N,
  name: Hr,
  pitchClass: Ur,
  accidentals: Xr,
  octave: Kr,
  midi: Jr,
  ascending: ht,
  descending: ao,
  distance: no,
  sortedNames: On,
  sortedUniqNames: qn,
  fromMidi: Rn,
  fromMidiSharps: to,
  freq: Qr,
  fromFreq: Zr,
  fromFreqSharps: Yr,
  chroma: Wr,
  transpose: A,
  tr: eo,
  transposeBy: kn,
  trBy: mo,
  transposeFrom: Fn,
  trFrom: ro,
  transposeFifths: s1,
  transposeOctaves: Mo,
  trFifths: oo,
  simplify: Po,
  enharmonic: Gn
}, zn = { empty: !0, name: "", chordType: "" }, Vt = {};
function C(t) {
  return typeof t == "string" ? Vt[t] || (Vt[t] = ho(t)) : typeof t == "number" ? C(T1[t] || "") : J1(t) ? co(t) : K1(t) ? C(t.name) : zn;
}
var io = C;
function so(t = !0) {
  return (t ? T1 : fo).slice();
}
function co(t) {
  return C(u1(t.alt) + T1[t.step]);
}
var uo = /^(#{1,}|b{1,}|x{1,}|)(IV|I{1,3}|VI{0,2}|iv|i{1,3}|vi{0,2})([^IViv]*)$/;
function lo(t) {
  return uo.exec(t) || ["", "", "", ""];
}
var Bn = "I II III IV V VI VII", T1 = Bn.split(" "), fo = Bn.toLowerCase().split(" ");
function ho(t) {
  const [n, e, m, r] = lo(t);
  if (!m)
    return zn;
  const o = m.toUpperCase(), M = T1.indexOf(o), a = Q1(e), P = 1;
  return {
    empty: !1,
    name: n,
    roman: m,
    interval: S({ step: M, alt: a, dir: P }).name,
    acc: e,
    chordType: r,
    alt: a,
    step: M,
    major: m === o,
    oct: 0,
    dir: P
  };
}
var po = {
  names: so,
  get: C,
  // deprecated
  romanNumeral: io
}, h = Object.freeze([]), Ln = {
  type: "major",
  tonic: "",
  alteration: 0,
  keySignature: ""
}, o1 = {
  tonic: "",
  grades: h,
  intervals: h,
  scale: h,
  triads: h,
  chords: h,
  chordsHarmonicFunction: h,
  chordScales: h,
  secondaryDominants: h,
  secondaryDominantSupertonics: h,
  substituteDominantsMinorRelative: h,
  substituteDominants: h,
  substituteDominantSupertonics: h,
  secondaryDominantsMinorRelative: h
}, bo = {
  ...Ln,
  ...o1,
  type: "major",
  minorRelative: "",
  scale: h,
  substituteDominants: h,
  secondaryDominantSupertonics: h,
  substituteDominantsMinorRelative: h
}, vo = {
  ...Ln,
  type: "minor",
  relativeMajor: "",
  natural: o1,
  harmonic: o1,
  melodic: o1
}, V1 = (t, n, e = "") => n.map((m, r) => `${t[r]}${e}${m}`);
function _1(t, n, e, m, r) {
  return (o) => {
    const M = t.map((d) => C(d).interval || ""), a = M.map((d) => A(o, d)), P = V1(a, e), i = a.map((d) => A(d, "5P")).map(
      (d) => (
        // A secondary dominant is a V chord which:
        // 1. is not diatonic to the key,
        // 2. it must have a diatonic root.
        a.includes(d) && !P.includes(d + "7") ? d + "7" : ""
      )
    ), s = Rt(
      i,
      n
    ), c = i.map((d) => {
      if (!d) return "";
      const f = d.slice(0, -1);
      return A(f, "5d") + "7";
    }), u = Rt(
      c,
      n
    );
    return {
      tonic: o,
      grades: t,
      intervals: M,
      scale: a,
      triads: V1(a, n),
      chords: P,
      chordsHarmonicFunction: m.slice(),
      chordScales: V1(a, r, " "),
      secondaryDominants: i,
      secondaryDominantSupertonics: s,
      substituteDominants: c,
      substituteDominantSupertonics: u,
      // @deprecated use secondaryDominantsSupertonic
      secondaryDominantsMinorRelative: s,
      // @deprecated use secondaryDominantsSupertonic
      substituteDominantsMinorRelative: u
    };
  };
}
var Rt = (t, n) => t.map((e, m) => {
  if (!e) return "";
  const r = e.slice(0, -1), o = A(r, "5P");
  return n[m].endsWith("m") ? o + "m7" : o + "m7b5";
}), Hn = (t, n) => {
  const e = l(t), m = l(n);
  return e.empty || m.empty ? 0 : m.coord[0] - e.coord[0];
}, go = _1(
  "I II III IV V VI VII".split(" "),
  " m m   m dim".split(" "),
  "maj7 m7 m7 maj7 7 m7 m7b5".split(" "),
  "T SD T SD D T D".split(" "),
  "major,dorian,phrygian,lydian,mixolydian,minor,locrian".split(",")
), yo = _1(
  "I II bIII IV V bVI bVII".split(" "),
  "m dim  m m  ".split(" "),
  "m7 m7b5 maj7 m7 m7 maj7 7".split(" "),
  "T SD T SD D SD SD".split(" "),
  "minor,locrian,major,dorian,phrygian,lydian,mixolydian".split(",")
), Ao = _1(
  "I II bIII IV V bVI VII".split(" "),
  "m dim aug m   dim".split(" "),
  "mMaj7 m7b5 +maj7 m7 7 maj7 o7".split(" "),
  "T SD T SD D SD D".split(" "),
  "harmonic minor,locrian 6,major augmented,lydian diminished,phrygian dominant,lydian #9,ultralocrian".split(
    ","
  )
), $o = _1(
  "I II bIII IV V VI VII".split(" "),
  "m m aug   dim dim".split(" "),
  "m6 m7 +maj7 7 7 m7b5 m7b5".split(" "),
  "T SD T SD D  ".split(" "),
  "melodic minor,dorian b2,lydian augmented,lydian dominant,mixolydian b6,locrian #2,altered".split(
    ","
  )
);
function No(t) {
  const n = l(t).pc;
  if (!n) return bo;
  const e = go(n), m = Hn("C", n);
  return {
    ...e,
    type: "major",
    minorRelative: A(n, "-3m"),
    alteration: m,
    keySignature: u1(m)
  };
}
function jo(t) {
  const n = l(t).pc;
  if (!n) return vo;
  const e = Hn("C", n) - 3;
  return {
    type: "minor",
    tonic: n,
    relativeMajor: A(n, "3m"),
    alteration: e,
    keySignature: u1(e),
    natural: yo(n),
    harmonic: Ao(n),
    melodic: $o(n)
  };
}
function So(t) {
  return typeof t == "number" ? s1("C", t) : typeof t == "string" && /^b+|#+$/.test(t) ? s1("C", Q1(t)) : null;
}
var Io = { majorKey: No, majorTonicFromKeySignature: So, minorKey: jo }, To = S;
function _o(t) {
  const n = S(t);
  return n.empty ? "" : n.simple + n.q;
}
function Co(t, n) {
  const e = To(t);
  if (e.empty) return "";
  const [m, r, o] = e.coord;
  return tn([m + n, r, o]).name;
}
var pt = [
  [0, 2773, 0, "ionian", "", "Maj7", "major"],
  [1, 2902, 2, "dorian", "m", "m7"],
  [2, 3418, 4, "phrygian", "m", "m7"],
  [3, 2741, -1, "lydian", "", "Maj7"],
  [4, 2774, 1, "mixolydian", "", "7"],
  [5, 2906, 3, "aeolian", "m", "m7", "minor"],
  [6, 3434, 5, "locrian", "dim", "m7b5"]
], kt = {
  ..._,
  name: "",
  alt: 0,
  modeNum: NaN,
  triad: "",
  seventh: "",
  aliases: []
}, bt = pt.map(xo), B1 = {};
bt.forEach((t) => {
  B1[t.name] = t, t.aliases.forEach((n) => {
    B1[n] = t;
  });
});
function R(t) {
  return typeof t == "string" ? B1[t.toLowerCase()] || kt : t && t.name ? R(t.name) : kt;
}
var Eo = R;
function Un() {
  return bt.slice();
}
var wo = Un;
function Do() {
  return bt.map((t) => t.name);
}
function xo(t) {
  const [n, e, m, r, o, M, a] = t, P = a ? [a] : [], i = Number(e).toString(2);
  return {
    empty: !1,
    intervals: S1(r).intervals,
    modeNum: n,
    chroma: i,
    normalized: i,
    name: r,
    setNum: e,
    alt: m,
    triad: o,
    seventh: M,
    aliases: P
  };
}
function Vo(t, n) {
  return R(t).intervals.map((e) => $(n, e));
}
function Xn(t) {
  return (n, e) => {
    const m = R(n);
    if (m.empty) return [];
    const r = z(m.modeNum, t), o = m.intervals.map((M) => $(e, M));
    return r.map((M, a) => o[a] + M);
  };
}
var Ro = Xn(pt.map((t) => t[4])), ko = Xn(pt.map((t) => t[5]));
function Kn(t, n) {
  const e = R(n), m = R(t);
  return e.empty || m.empty ? "" : _o(Co("1P", m.alt - e.alt));
}
function Fo(t, n, e) {
  return $(e, Kn(t, n));
}
var Oo = {
  get: R,
  names: Do,
  all: Un,
  distance: Kn,
  relativeTonic: Fo,
  notes: Vo,
  triads: Ro,
  seventhChords: ko,
  // deprecated
  entries: wo,
  mode: Eo
};
function qo(t) {
  const [n, e, m, r] = W1(t);
  return n === "" ? R1("", t) : n === "A" && r === "ug" ? R1("", "aug") : R1(n + e, m + r);
}
function R1(t, n) {
  const e = n.split("/");
  if (e.length === 1)
    return [t, e[0], ""];
  const [m, r, o, M] = W1(e[1]);
  return m !== "" && o === "" && M === "" ? [t, e[0], m + r] : [t, n, ""];
}
function Go(t, n) {
  return n.map(C).map(
    (m) => $(t, S(m)) + m.chordType
  );
}
function zo(t, n) {
  return n.map((e) => {
    const [m, r] = qo(e), o = d1(t, m);
    return C(S(o)).name + r;
  });
}
var Bo = { fromRomanNumerals: Go, toRomanNumerals: zo };
function Jn(t) {
  const n = Z1(
    t.map((e) => typeof e == "number" ? e : wn(e))
  );
  return !t.length || n.length !== t.length ? [] : n.reduce(
    (e, m) => {
      const r = e[e.length - 1];
      return e.concat(l1(r, m).slice(1));
    },
    [n[0]]
  );
}
function Lo(t, n) {
  return Jn(t).map((e) => E(e, n));
}
var Ho = { numeric: Jn, chromatic: Lo }, Uo = {
  empty: !0,
  name: "",
  type: "",
  tonic: null,
  setNum: NaN,
  chroma: "",
  normalized: "",
  aliases: [],
  notes: [],
  intervals: []
};
function Qn(t) {
  if (typeof t != "string")
    return ["", ""];
  const n = t.indexOf(" "), e = l(t.substring(0, n));
  if (e.empty) {
    const r = l(t);
    return r.empty ? ["", t] : [r.name, ""];
  }
  const m = t.substring(e.name.length + 1).toLowerCase();
  return [e.name, m.length ? m : ""];
}
var Xo = jn;
function T(t) {
  const n = Array.isArray(t) ? t : Qn(t), e = l(n[0]).name, m = S1(n[1]);
  if (m.empty)
    return Uo;
  const r = m.name, o = e ? m.intervals.map((a) => $(e, a)) : [], M = e ? e + " " + r : r;
  return { ...m, name: M, type: r, tonic: e, notes: o };
}
var Ko = T;
function Jo(t, n = {}) {
  const e = Pn(t), m = l(n.tonic ?? t[0] ?? ""), r = m.chroma;
  if (r === void 0)
    return [];
  const o = e.split("");
  o[r] = "1";
  const M = z(r, o).join(""), a = H().find((i) => i.chroma === M), P = [];
  return a && P.push(m.name + " " + a.name), n.match === "exact" || Wn(M).forEach((i) => {
    P.push(m.name + " " + i);
  }), P;
}
function Qo(t) {
  const n = T(t), e = f1(n.chroma);
  return un().filter((m) => e(m.chroma)).map((m) => m.aliases[0]);
}
function Wn(t) {
  const n = tt(t) ? t : T(t).chroma, e = h1(n);
  return H().filter((m) => e(m.chroma)).map((m) => m.name);
}
function Wo(t) {
  const n = f1(T(t).chroma);
  return H().filter((e) => n(e.chroma)).map((e) => e.name);
}
function Zn(t) {
  const n = t.map((r) => l(r).pc).filter((r) => r), e = n[0], m = qn(n);
  return z(m.indexOf(e), m);
}
function Zo(t) {
  const n = T(t);
  if (n.empty)
    return [];
  const e = n.tonic ? n.notes : n.intervals;
  return nt(n.chroma).map((m, r) => {
    const o = T(m).name;
    return o ? [e[r], o] : ["", ""];
  }).filter((m) => m[0]);
}
function Yo(t) {
  const n = Array.isArray(t) ? Zn(t) : T(t).notes, e = n.map((m) => l(m).chroma);
  return (m) => {
    const r = l(typeof m == "number" ? Rn(m) : m), o = r.height;
    if (o === void 0) return;
    const M = o % 12, a = e.indexOf(M);
    if (a !== -1)
      return Gn(r.name, n[a]);
  };
}
function tM(t) {
  const n = Yo(t);
  return (e, m) => {
    const r = l(e).height, o = l(m).height;
    return r === void 0 || o === void 0 ? [] : l1(r, o).map(n).filter((M) => M);
  };
}
function nM(t) {
  const { intervals: n, tonic: e } = T(t), m = en(n, e);
  return (r) => r ? m(r > 0 ? r - 1 : r) : "";
}
function eM(t) {
  const { intervals: n, tonic: e } = T(t);
  return en(n, e);
}
var c1 = {
  degrees: nM,
  detect: Jo,
  extended: Wn,
  get: T,
  modeNames: Zo,
  names: Xo,
  rangeOf: tM,
  reduced: Wo,
  scaleChords: Qo,
  scaleNotes: Zn,
  steps: eM,
  tokenize: Qn,
  // deprecated
  scale: Ko
}, mM = {
  empty: !0,
  name: "",
  upper: void 0,
  lower: void 0,
  type: void 0,
  additive: []
}, rM = ["4/4", "3/4", "2/4", "2/2", "12/8", "9/8", "6/8", "3/8"];
function oM() {
  return rM.slice();
}
var MM = /^(\d*\d(?:\+\d)*)\/(\d+)$/, Ft = /* @__PURE__ */ new Map();
function aM(t) {
  const n = JSON.stringify(t), e = Ft.get(n);
  if (e)
    return e;
  const m = sM(vt(t));
  return Ft.set(n, m), m;
}
function vt(t) {
  if (typeof t == "string") {
    const [o, M, a] = MM.exec(t) || [];
    return vt([M, a]);
  }
  const [n, e] = t, m = +e;
  if (typeof n == "number")
    return [n, m];
  const r = n.split("+").map((o) => +o);
  return r.length === 1 ? [r[0], m] : [r, m];
}
var PM = { names: oM, parse: vt, get: aM }, iM = (t) => Math.log(t) / Math.log(2) % 1 === 0;
function sM([t, n]) {
  const e = Array.isArray(t) ? t.reduce((a, P) => a + P, 0) : t, m = n;
  if (e === 0 || m === 0)
    return mM;
  const r = Array.isArray(t) ? `${t.join("+")}/${n}` : `${t}/${n}`, o = Array.isArray(t) ? t : [], M = m === 4 || m === 2 ? "simple" : m === 8 && e % 3 === 0 ? "compound" : iM(m) ? "irregular" : "irrational";
  return {
    empty: !1,
    name: r,
    type: M,
    upper: e,
    lower: m,
    additive: o
  };
}
var cM = An, uM = cn, dM = Nn, lM = In;
const fM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AbcNotation: xe,
  Array: ze,
  Chord: ar,
  ChordDictionary: dM,
  ChordType: Nn,
  Collection: Ue,
  Core: An,
  DurationValue: hr,
  Interval: V,
  Key: Io,
  Midi: zr,
  Mode: Oo,
  Note: v,
  PcSet: uM,
  Pcset: cn,
  Progression: Bo,
  Range: Ho,
  RomanNumeral: po,
  Scale: c1,
  ScaleDictionary: lM,
  ScaleType: In,
  TimeSignature: PM,
  Tonal: cM,
  accToAlt: at,
  altToAcc: Mt,
  chroma: ln,
  coordToInterval: t1,
  coordToNote: Pt,
  coordinates: g1,
  deprecate: B,
  distance: it,
  fillStr: gn,
  height: mt,
  interval: b,
  isNamed: yn,
  isNamedPitch: Y,
  isPitch: v1,
  midi: fn,
  note: I,
  pitch: y1,
  stepToLetter: ot,
  tokenizeInterval: rt,
  tokenizeNote: A1,
  tonicIntervalsTransposer: $1,
  transpose: q
}, Symbol.toStringTag, { value: "Module" })), hM = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"], pM = ["c", "db", "d", "eb", "e", "f", "gb", "g", "ab", "a", "bb", "b"], bM = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"], vM = { b: -1, "#": 1 }, gM = (t) => {
  const [n, ...e] = t.split("");
  return pM.indexOf(n.toLowerCase()) + e.reduce((m, r) => m + vM[r], 0);
};
function yM(t) {
  const n = (t || "").match(/^([A-G][b#]*)([^/]*)[/]?([A-G][b#]*)?$/);
  return n ? n.slice(1) : [];
}
const L1 = (t) => t % 12, Yn = (t) => {
  let n = Number(t);
  return isNaN(n) ? V.semitones(t) : n;
}, H1 = (t, n) => {
  if (typeof t == "number")
    return t;
  if (typeof t == "string")
    return P1(t, n);
}, AM = (t, n = !1) => {
  const e = Math.floor(t / 12) - 1;
  return (n ? bM : hM)[t % 12] + e;
};
function $M(t, n, e = 1) {
  t = t.map((r) => typeof r == "string" ? P1(r) : r);
  const m = Math.floor(n / t.length) * e * 12;
  return n = x(n, t.length), t[n] + m;
}
function te(t, n, e) {
  let m = 0, r = 1 / 0;
  return n.forEach((o, M) => {
    const a = Math.abs(o - t);
    (!e && a < r || e && a <= r) && (m = M, r = a);
  }), m;
}
let k1 = {};
function NM(t, n, e, m) {
  const [r, o] = c1.tokenize(n), M = H1(r), a = L1(M);
  if (!k1[o]) {
    const { intervals: u } = c1.get(`C ${o}`);
    k1[o] = u.map(Yn);
  }
  const P = k1[o];
  if (!P)
    return null;
  let i = M;
  if (e) {
    e = H1(e, 3);
    const u = L1(e), d = x(u - a, 12), f = te(d, P, m);
    t = t + f, i = e - d;
  }
  const s = Math.floor(t / P.length) * 12;
  return t = x(t, P.length), P[t] + i + s;
}
let Ot = {
  below: (t) => t.slice(-1)[0],
  duck: (t) => t.slice(-1)[0],
  above: (t) => t[0],
  root: (t) => t[0],
  oldabove: (t) => t[0],
  oldroot: (t) => t[0]
}, jM = {
  below: 1,
  duck: 1,
  above: -1,
  root: -1,
  oldabove: 1,
  oldroot: 1
};
function SM({ chord: t, dictionary: n, offset: e = 0, n: m, mode: r = "below", anchor: o = "c5", octaves: M = 1 }) {
  const [a, P] = yM(t), i = gM(a);
  o = H1(o?.note || o, 4);
  const s = L1(o), c = n[P].map(
    (j) => (typeof j == "string" ? j.split(" ") : j).map(Yn)
  ), u = jM[r];
  let d, f, y = c.map((j, E1) => {
    const Pe = Ot[r](j), w1 = x((s - Pe - i) * u, 12);
    return (d === void 0 || w1 < d) && (d = w1, f = E1), w1 * u;
  });
  (r === "root" || r === "oldroot") && (f = 0);
  const U = Math.ceil(e / c.length) * 12, F = x(f + e, c.length), g = c[F], C1 = Ot[r](g), ae = o - y[F] + U, yt = g.map((j) => ae - C1 + j);
  let e1 = yt.map((j) => AM(j));
  return r === "duck" && (e1 = e1.filter((j, E1) => yt[E1] !== o)), m !== void 0 ? [$M(e1, m, M)] : e1;
}
const IM = (t) => (t <= 0 ? -1 : 1) + t * 7 + "P";
function gt(t) {
  t = t.replaceAll(":", " ");
  const n = c1.get(t), { tonic: e, empty: m } = n;
  if (m && U1(t) || m && !e)
    throw new Error(
      `Scale name ${t} is incomplete. Make sure to use ":" instead of spaces, example: .scale("C:major")`
    );
  if (m)
    throw new Error(`Invalid scale name "${t}"`);
  return n;
}
function TM(t, n) {
  t = Math.ceil(t);
  let { intervals: e, tonic: m } = gt(n);
  m = m || "C";
  const { pc: r, oct: o = 3 } = v.get(m), M = Math.floor(t / e.length), a = x(t, e.length), P = V.add(e[a], IM(M));
  return v.transpose(r + o, P);
}
function qt(t, n, e) {
  let { notes: m } = gt(t);
  if (m = m.map((c) => v.get(c).pc), n = Number(n), isNaN(n))
    throw new Error(`scale offset "${n}" not a number`);
  const { pc: r, oct: o = 3 } = v.get(e), M = m.indexOf(r);
  if (M === -1)
    throw new Error(`note "${e}" is not in scale "${t}"`);
  let a = M, P = o, i = r;
  const s = Math.sign(n);
  for (; Math.abs(a - M) < Math.abs(n); ) {
    a += s;
    const c = x(a, m.length);
    s < 0 && i[0] === "C" && (P += s), i = m[c], s > 0 && i[0] === "C" && (P += s);
  }
  return i + P;
}
const { transpose: HM, trans: UM } = G(["transpose", "trans"], function(n, e) {
  return e.withHap((m) => {
    const r = m.value.note ?? m.value;
    if (typeof r == "number") {
      let P;
      typeof n == "number" ? P = n : typeof n == "string" && (P = V.semitones(n) || 0);
      const i = r + P;
      return typeof m.value == "object" ? m.withValue(() => ({ ...m.value, note: i })) : m.withValue(() => i);
    }
    if (typeof r != "string" || !U1(r))
      return X1(`[tonal] transpose: not a note "${r}"`, "warning"), m;
    const o = isNaN(Number(n)) ? String(n) : V.fromSemitones(n);
    let M = v.get(r);
    if (M.oct == null) {
      M.oct = 3;
      let P = v.get(v.transpose(M, o));
      M.oct = P.oct == 3 ? void 0 : 3;
    }
    const a = v.transpose(M, o);
    return typeof m.value == "object" ? m.withValue(() => ({ ...m.value, note: a })) : m.withValue(() => a);
  });
}), { scaleTranspose: XM, scaleTrans: KM, strans: JM } = G(
  ["scaleTranspose", "scaleTrans", "strans"],
  function(t, n) {
    return n.withHap((e) => {
      if (!e.context.scale)
        throw new Error("can only use scaleTranspose after .scale");
      if (typeof e.value == "object")
        return e.withValue(() => ({
          ...e.value,
          note: qt(e.context.scale, Number(t), e.value.note)
        }));
      if (typeof e.value != "string")
        throw new Error("can only use scaleTranspose with notes");
      return e.withValue(() => qt(e.context.scale, Number(t), e.value));
    });
  }
);
function _M(t) {
  let n = Number(t), e = 0;
  if (isNaN(n)) {
    t = String(t);
    const m = /^(-?\d+)([#bsf]*)$/.exec(t);
    if (!m)
      throw new Error(`invalid scale step "${t}", expected number or integer with optional # b suffixes`);
    n = Number(m[1]);
    const r = m[2] || "";
    e = ce(r);
  }
  return [n, e];
}
let F1 = {};
function CM(t, n, e = !0) {
  let m = typeof n == "string" ? P1(n) : n;
  if (F1[t] === void 0) {
    const { intervals: c, tonic: u } = gt(t), { pc: d } = v.get(u), y = c.concat("8P").map((F) => v.transpose(d + "0", F)), U = y.map(P1);
    F1[t] = [U, y];
  }
  const [r, o] = F1[t], M = r[0], a = Math.floor((m - M) / 12), P = r.map((c) => c + 12 * a), i = te(m, P, e), s = o[i];
  return v.transpose(s, V.fromSemitones(12 * a));
}
const QM = G(
  "scale",
  function(t, n) {
    return Array.isArray(t) && (t = t.flat().join(" ")), n.withHaps((e) => (e = e.map((m) => {
      let r = m.value;
      const o = typeof r == "object";
      r = o ? r : { n: r };
      const { note: M, n: a, value: P, ...i } = r, s = M ?? a ?? P;
      if (s === void 0)
        return X1(
          `[tonal] Invalid value format for 'scale'. Value must contain n, note, or value but received keys [${Object.keys(r).join(", ")}]`,
          "error"
        ), m;
      let c;
      if (U1(s))
        c = CM(t, s), m.value = { ...i, note: c };
      else
        try {
          const [u, d] = _M(s);
          i.anchor ? c = NM(u, t, i.anchor) : c = TM(u, t), d != 0 && (c = v.transpose(c, V.fromSemitones(d)));
        } catch (u) {
          ie(u, "tonal");
          return;
        }
      return m.value = o ? { ...i, note: c } : c, m.setContext({ ...m.context, scale: t });
    }), se(e)));
  },
  !0,
  !0
  // preserve step count
);
var O1 = {}, X = {}, K = {}, Gt;
function ne() {
  if (Gt) return K;
  Gt = 1, K.__esModule = !0, K.getBestVoicing = void 0;
  function t(n) {
    var e = n.chord, m = n.range, r = n.finder, o = n.picker, M = n.lastVoicing, a = r(e, m);
    return a.length ? o(a, M) : [];
  }
  return K.getBestVoicing = t, K;
}
var J = {};
const ee = /* @__PURE__ */ ue(fM);
var Q = {}, zt;
function me() {
  if (zt) return Q;
  zt = 1, Q.__esModule = !0, Q.tokenizeChord = void 0;
  function t(n) {
    var e = (n || "").match(/^([A-G][b#]*)([^\/]*)[\/]?([A-G][b#]*)?$/);
    return e ? e.slice(1) : [];
  }
  return Q.tokenizeChord = t, Q;
}
var Bt;
function EM() {
  if (Bt) return J;
  Bt = 1, J.__esModule = !0, J.voicingsInRange = void 0;
  var t = ee, n = re(), e = me();
  function m(r, o, M) {
    o === void 0 && (o = n.lefthand), M === void 0 && (M = ["D3", "A4"]);
    var a = (0, e.tokenizeChord)(r), P = a[0], i = a[1];
    if (!o[i])
      return [];
    var s = o[i].map(function(u) {
      return u.split(" ");
    }), c = t.Range.chromatic(M);
    return s.reduce(function(u, d) {
      var f = d.map(function(g) {
        return t.Interval.substract(g, d[0]);
      }), y = t.Note.transpose(P, d[0]), U = c.filter(function(g) {
        return t.Note.chroma(g) === t.Note.chroma(y);
      }).filter(function(g) {
        return t.Note.midi(t.Note.transpose(g, f[f.length - 1])) <= t.Note.midi(M[1]);
      }).map(function(g) {
        return t.Note.enharmonic(g, y);
      }), F = U.map(function(g) {
        return f.map(function(C1) {
          return t.Note.transpose(g, C1);
        });
      });
      return u.concat(F);
    }, []);
  }
  return J.voicingsInRange = m, J;
}
var Lt;
function re() {
  return Lt || (Lt = 1, function(t) {
    var n = X.__assign || function() {
      return n = Object.assign || function(a) {
        for (var P, i = 1, s = arguments.length; i < s; i++) {
          P = arguments[i];
          for (var c in P) Object.prototype.hasOwnProperty.call(P, c) && (a[c] = P[c]);
        }
        return a;
      }, n.apply(this, arguments);
    }, e = X.__rest || function(a, P) {
      var i = {};
      for (var s in a) Object.prototype.hasOwnProperty.call(a, s) && P.indexOf(s) < 0 && (i[s] = a[s]);
      if (a != null && typeof Object.getOwnPropertySymbols == "function")
        for (var c = 0, s = Object.getOwnPropertySymbols(a); c < s.length; c++)
          P.indexOf(s[c]) < 0 && Object.prototype.propertyIsEnumerable.call(a, s[c]) && (i[s[c]] = a[s[c]]);
      return i;
    };
    t.__esModule = !0, t.dictionaryVoicing = t.dictionaryVoicingFinder = t.triads = t.guidetones = t.lefthand = void 0;
    var m = ne(), r = EM();
    t.lefthand = {
      m7: ["3m 5P 7m 9M", "7m 9M 10m 12P"],
      7: ["3M 6M 7m 9M", "7m 9M 10M 13M"],
      "^7": ["3M 5P 7M 9M", "7M 9M 10M 12P"],
      69: ["3M 5P 6A 9M"],
      m7b5: ["3m 5d 7m 8P", "7m 8P 10m 12d"],
      "7b9": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
      "7b13": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
      o7: ["1P 3m 5d 6M", "5d 6M 8P 10m"],
      "7#11": ["7m 9M 11A 13A"],
      "7#9": ["3M 7m 9A"],
      mM7: ["3m 5P 7M 9M", "7M 9M 10m 12P"],
      m6: ["3m 5P 6M 9M", "6M 9M 10m 12P"]
    }, t.guidetones = {
      m7: ["3m 7m", "7m 10m"],
      m9: ["3m 7m", "7m 10m"],
      7: ["3M 7m", "7m 10M"],
      "^7": ["3M 7M", "7M 10M"],
      "^9": ["3M 7M", "7M 10M"],
      69: ["3M 6M"],
      6: ["3M 6M", "6M 10M"],
      m7b5: ["3m 7m", "7m 10m"],
      "7b9": ["3M 7m", "7m 10M"],
      "7b13": ["3M 7m", "7m 10M"],
      o7: ["3m 6M", "6M 10m"],
      "7#11": ["3M 7m", "7m 10M"],
      "7#9": ["3M 7m", "7m 10M"],
      mM7: ["3m 7M", "7M 10m"],
      m6: ["3m 6M", "6M 10m"]
    }, t.triads = {
      M: ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
      m: ["1P 3m 5P", "3m 5P 8P", "5P 8P 10m"],
      o: ["1P 3m 5d", "3m 5d 8P", "5d 8P 10m"],
      aug: ["1P 3m 5A", "3m 5A 8P", "5A 8P 10m"]
    };
    var o = function(a) {
      return function(P, i) {
        return (0, r.voicingsInRange)(P, a, i);
      };
    };
    t.dictionaryVoicingFinder = o;
    var M = function(a) {
      var P = a.dictionary, i = a.range, s = e(a, ["dictionary", "range"]);
      return (0, m.getBestVoicing)(n(n({}, s), { range: i, finder: (0, t.dictionaryVoicingFinder)(P) }));
    };
    t.dictionaryVoicing = M;
  }(X)), X;
}
var W = {}, Ht;
function wM() {
  if (Ht) return W;
  Ht = 1, W.__esModule = !0, W.minTopNoteDiff = void 0;
  var t = ee;
  function n(e, m) {
    if (!m)
      return e[0];
    var r = function(o) {
      return Math.abs(t.Note.midi(m[m.length - 1]) - t.Note.midi(o[o.length - 1]));
    };
    return e.reduce(function(o, M) {
      return r(M) < r(o) ? M : o;
    }, e[0]);
  }
  return W.minTopNoteDiff = n, W;
}
var Ut;
function DM() {
  return Ut || (Ut = 1, function(t) {
    t.__esModule = !0;
    var n = re(), e = wM(), m = ne(), r = me();
    t.default = {
      tokenizeChord: r.tokenizeChord,
      getBestVoicing: m.getBestVoicing,
      dictionaryVoicing: n.dictionaryVoicing,
      dictionaryVoicingFinder: n.dictionaryVoicingFinder,
      lefthand: n.lefthand,
      guidetones: n.guidetones,
      triads: n.triads,
      minTopNoteDiff: e.minTopNoteDiff
    };
  }(O1)), O1;
}
var xM = DM();
const Xt = /* @__PURE__ */ de(xM), O = {
  2: ["1P 5P 8P 9M", "1P 5P 8P 9M 12P", "5P 8P 9M 12P"],
  5: ["1P 5P 8P 12P", "5P 8P 12P 15P"],
  6: ["1P 5P 6M 8P 10M", "1P 5P 8P 10M 13M", "3M 5P 8P 10M 13M", "5P 8P 10M 12P 13M"],
  7: [
    "1P 5P 7m 8P 10M",
    "1P 7m 8P 10M 12P",
    "3M 7m 8P 10M 12P",
    "3M 7m 8P 10M 14m",
    "3M 7m 10M 12P 15P",
    "7m 10M 12P 14m 15P",
    "7m 10M 12P 15P 17M"
  ],
  9: [
    "1P 5P 7m 9M 10M",
    "1P 7m 9M 10M 12P",
    "3M 7m 8P 9M 12P",
    "7m 9M 10M 14m 15P",
    "3M 7m 8P 12P 16M",
    "7m 10M 12P 15P 16M"
  ],
  11: ["1P 5P 7m 9M 11P", "5P 7m 8P 9M 11P", "7m 8P 9M 11P 12P", "7m 8P 11P 12P 16M"],
  13: ["1P 6M 7m 9M 10M", "1P 7m 9M 10M 13M", "3M 7m 8P 9M 13M", "7m 8P 9M 10M 13M", "7m 9M 10M 13M 15P"],
  69: ["1P 5P 6M 9M 10M", "1P 5P 9M 10M 13M", "3M 5P 8P 9M 13M", "5P 8P 9M 10M 13M"],
  add9: ["1P 5P 8P 9M 10M", "1P 5P 9M 10M 12P", "3M 8P 9M 10M 12P", "3M 8P 9M 12P 15P", "5P 8P 9M 12P 17M"],
  "+": [
    "1P 3M 6m 8P 10M",
    "1P 6m 8P 10M 13m",
    "3M 6m 8P 10M 13m",
    "3M 8P 10M 13m 15P",
    "6m 8P 10M 13m 15P",
    "6m 10M 13m 15P 17M"
  ],
  o: ["1P 5d 8P 10m 12d", "3m 8P 10m 12d 15P", "5d 8P 10m 12d 15P"],
  h: [
    "3m 5d 7m 8P 10m",
    "1P 5d 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 7m 8P 10m 14m",
    "5d 8P 10m 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  sus: ["1P 4P 5P 8P", "1P 4P 5P 8P 11P", "5P 8P 11P 12P", "5P 8P 11P 12P 15P"],
  "^": ["1P 5P 8P 10M", "1P 5P 8P 10M 12P", "3M 5P 8P 10M 12P", "3M 8P 10M 12P 15P", "5P 8P 10M 12P 15P"],
  "-": ["1P 3m 5P 8P 10m", "1P 5P 8P 10m 12P", "3m 5P 8P 10m 12P", "5P 8P 10m 12P 15P"],
  "^7": ["1P 5P 7M 10M 12P", "1P 10M 12P 14M", "3M 8P 10M 12P 14M", "5P 8P 10M 12P 14M", "5P 8P 10M 14M 17M"],
  "-7": [
    "1P 3m 5P 7m 10m",
    "1P 5P 7m 10m 12P",
    "3m 7m 8P 10m 12P",
    "3m 7m 8P 10m 14m",
    "5P 7m 8P 10m 14m",
    "7m 10m 12P 14m 15P",
    "5P 8P 10m 14m 17m",
    "7m 10m 12P 15P 17m"
  ],
  "7sus": ["1P 5P 7m 8P 11P", "5P 8P 11P 12P 14m", "7m 8P 11P 12P 14m", "7m 11P 12P 14m 18P"],
  h7: [
    "3m 5d 7m 8P 10m",
    "1P 5d 7m 10m 12d",
    "1P 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 7m 8P 10m 14m",
    "5d 8P 10m 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  o7: [
    "1P 6M 8P 10m 12d",
    "1P 6M 10m 12d 13M",
    "3m 8P 10m 12d 13M",
    "3m 8P 12d 13M 15P",
    "5d 10m 12d 13M 15P",
    "5d 10m 13M 15P 17m",
    "6M 12d 13M 15P 17m",
    "6M 12d 15P 17m 19d"
  ],
  "^9": [
    "1P 5P 7M 9M 10M",
    "1P 7M 9M 10M 12P",
    "3M 7M 8P 9M 12P",
    "3M 7M 8P 12P 16M",
    "5P 8P 10M 14M 16M",
    "7M 8P 10M 12P 16M"
  ],
  "^13": ["1P 6M 7M 9M 10M", "1P 7M 9M 10M 13M", "3M 7M 8P 9M 13M", "3M 7M 8P 13M 16M", "7M 8P 10M 13M 16M"],
  "^7#11": ["1P 5P 7M 10M 12d", "3M 7M 8P 10M 12d", "1P 7M 10M 12d 14M", "3M 7M 8P 12d 14M", "5P 8P 10M 12d 14M"],
  "^9#11": ["1P 3M 5d 7M 9M", "1P 7M 9M 10M 12d", "3M 7M 8P 9M 12d", "3M 8P 9M 12d 14M"],
  "^7#5": ["1P 6m 7M 10M 13m", "3M 7M 8P 10M 13m", "6m 7M 8P 10M 13m"],
  "-6": [
    "1P 3m 5P 6M 8P",
    "1P 5P 6M 8P 10m",
    "3m 5P 6M 8P 10m",
    "1P 5P 8P 10m 13M",
    "3m 5P 8P 10m 13M",
    "5P 8P 10m 12P 13M",
    "5P 8P 10m 13M 15P"
  ],
  "-69": [
    "1P 3m 5P 6M 9M",
    "3m 5P 6M 8P 9M",
    "3m 6M 9M 10m 12P",
    "1P 5P 9M 10m 13M",
    "3m 5P 8P 9M 13M",
    "5P 8P 9M 10m 13M",
    "5P 8P 10m 13M 16M"
  ],
  "-^7": ["1P 3m 5P 7M 10m", "1P 5P 7M 10m 12P", "3m 7M 8P 10m 12P", "5P 7M 8P 10m 14M", "5P 8P 10m 14M 17m"],
  "-^9": ["1P 3m 5P 7M 9M", "1P 7M 9M 10m 12P", "3m 7M 8P 9M 12P", "5P 8P 9M 10m 14M"],
  "-9": [
    "1P 3m 5P 7m 9M",
    "3m 5P 7m 8P 9M",
    "3m 7m 8P 9M 12P",
    "5P 8P 9M 10m 14m",
    "3m 7m 9M 12P 15P",
    "7m 10m 12P 15P 16M"
  ],
  "-add9": ["1P 2M 3m 5P 8P", "1P 3m 5P 9M", "3m 5P 8P 9M 12P", "5P 8P 9M 10m 12P"],
  "-11": [
    "1P 3m 7m 9M 11P",
    "3m 7m 8P 9M 11P",
    "1P 4P 7m 10m 12P",
    "5P 8P 11P 14m",
    "3m 7m 9M 11P 15P",
    "5P 8P 11P 14m 16M",
    "7m 10m 12P 15P 18P"
  ],
  "-7b5": [
    "3m 5d 7m 8P 10m",
    "1P 7m 10m 12d",
    "1P 5d 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 7m 8P 10m 14m",
    "5d 8P 10m 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  h9: ["1P 7m 9M 10m 12d", "3m 7m 8P 9M 12d", "5d 8P 9M 10m 14m", "7m 10m 12d 15P 16M"],
  "-b6": ["1P 5P 6m 8P 10m", "1P 5P 8P 10m 13m", "3m 5P 8P 10m 13m", "5P 8P 10m 13m", "5P 8P 10m 13m 15P"],
  "-#5": ["1P 6m 8P 10m 13m", "3m 6m 8P 10m 13m", "6m 8P 10m 13m 15P"],
  "7b9": ["1P 3M 7m 9m 10M", "3M 7m 8P 9m 10M", "3M 7m 8P 9m 14m", "7m 9m 10M 14m 15P"],
  "7#9": ["1P 3M 7m 10m", "3M 7m 8P 10m 14m", "7m 10m 10M 14m 15P"],
  "7#11": ["1P 3M 7m 10M 12d", "3M 7m 8P 10M 12d", "7m 10M 12d 14m 15P"],
  "7b5": ["1P 3M 7m 10M 12d", "3M 7m 8P 10M 12d", "7m 10M 12d 14m 15P"],
  "7#5": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P"],
  "9#11": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9b5": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9#5": ["1P 7m 9M 10M 13m", "3M 7m 9M 10M 13m", "3M 7m 9M 13m 14m", "7m 10M 13m 14m 16M", "7m 10M 13m 16M 17M"],
  "7b13": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P"],
  "7#9#5": ["1P 3M 7m 10m 13m", "3M 7m 10m 13m 15P", "7m 10M 13m 15P 17m"],
  "7#9b5": ["1P 3M 7m 10m 12d", "3M 7m 10m 12d 15P", "7m 10M 12d 15P 17m"],
  "7#9#11": ["1P 3M 7m 10m 12d", "3M 7m 10m 12d 15P", "7m 10M 12d 15P 17m"],
  "7b9#11": ["1P 7m 9m 10M 12d", "3M 7m 8P 9m 12d", "7m 8P 10M 12d 16m"],
  "7b9b5": ["1P 7m 9m 10M 12d", "3M 7m 8P 9m 12d", "7m 8P 10M 12d 16m"],
  "7b9#5": ["1P 7m 9m 10M 13m", "3M 7m 8P 9m 13m", "7m 9m 10M 13m 15P"],
  "7b9#9": ["1P 3M 7m 9m 10m", "3M 7m 8P 9m 10m", "7m 8P 10M 16m 17m"],
  "7b9b13": ["1P 7m 9m 10M 13m", "3M 7m 8P 9m 13m", "7m 9m 10M 13m 15P"],
  "7alt": [
    "3M 7m 8P 9m 12d",
    "1P 7m 10m 10M 13m",
    "3M 7m 8P 10m 13m",
    "3M 7m 9m 12d 15P",
    "3M 7m 10m 13m 15P",
    "7m 10M 12d 15P 17m",
    "7m 10M 13m 15P 17m"
  ],
  "13#11": ["1P 6M 7m 10M 12d", "3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "13b9": ["1P 3M 6M 7m 9m", "1P 6M 7m 9m 10M", "3M 7m 9m 10M 13M", "3M 7m 10M 13M 16m", "7m 10M 13M 16m 17M"],
  "13#9": ["1P 3M 6M 7m 10m", "3M 7m 8P 10m 13M", "7m 10M 13M 14m 17m"],
  "7b9sus": ["1P 5P 7m 9m 11P", "5P 7m 8P 9m 11P", "7m 8P 11P 14m 16m"],
  "7susadd3": ["1P 4P 5P 7m 10M", "5P 8P 10M 11P 14m", "7m 11P 12P 15P 17M"],
  "9sus": ["1P 5P 7m 9M 11P", "5P 7m 8P 9M 11P", "7m 8P 9M 11P 12P", "7m 8P 11P 12P 16M"],
  "13sus": ["1P 4P 6M 7m 9M", "1P 7m 9M 11P 13M", "5P 7m 9M 11P 13M", "7m 9M 11P 13M 15P"],
  "7b13sus": ["1P 5P 7m 11P 13m", "5P 7m 8P 11P 13m", "7m 11P 13m 14m 15P"]
}, Z = {
  2: ["1P 5P 6M 8P 9M", "1P 5P 8P 9M 12P", "5P 8P 9M 12P 13M", "5P 8P 9M 12P 15P"],
  5: ["1P 5P 8P 12P", "1P 5P 8P 9M 12P", "5P 8P 12P 15P", "5P 8P 12P 15P 16M"],
  6: ["1P 5P 6M 9M 10M", "1P 5P 9M 10M 13M", "3M 5P 9M 10M 13M", "5P 8P 9M 10M 13M", "3M 6M 9M 12P 15P"],
  7: [
    "1P 5P 7m 8P 10M",
    "1P 7m 8P 10M 12P",
    "3M 7m 8P 10M 12P",
    "3M 7m 8P 10M 14m",
    "3M 7m 10M 12P 15P",
    "7m 10M 12P 14m 15P",
    "7m 10M 12P 15P 17M",
    "7m 10M 14m 17M 19P"
  ],
  9: [
    "1P 6M 7m 9M 10M",
    "3M 7m 9M 10M 12P",
    "1P 7m 9M 10M 13M",
    "3M 7m 9M 10M 13M",
    "3M 7m 9M 12P 15P",
    "7m 10M 12P 13M 16M",
    "7m 10M 13M 16M 17M",
    "7m 10M 13M 16M 19P"
  ],
  11: [
    "1P 4P 6M 7m 9M",
    "1P 5P 7m 9M 11P",
    "4P 6M 7m 9M 11P",
    "5P 8P 9M 11P 14m",
    "7m 9M 11P 13M 15P",
    "7m 11P 12P 14m 18P"
  ],
  13: [
    "3M 7m 9M 10M 13M",
    "3M 7m 9M 13M 15P",
    "3M 7m 10M 13M 16M",
    "7m 10M 12P 13M 16M",
    "7m 10M 13M 16M 17M",
    "7m 10M 13M 16M 19P"
  ],
  69: ["1P 5P 6M 9M 10M", "1P 5P 9M 10M 13M", "3M 5P 9M 10M 13M", "5P 8P 9M 10M 13M", "3M 6M 9M 12P 15P"],
  add9: [
    "1P 5P 8P 9M 10M",
    "1P 5P 9M 10M 12P",
    "3M 8P 9M 10M 12P",
    "3M 8P 9M 12P 15P",
    "5P 8P 9M 10M 15P",
    "5P 8P 9M 12P 17M"
  ],
  "+": [
    "1P 6m 8P 9M 10M",
    "1P 6m 8P 10M 13m",
    "3M 8P 9M 10M 13m",
    "3M 8P 10M 13m 15P",
    "6m 10M 13m 15P 16M",
    "6m 10M 13m 15P 17M"
  ],
  o: [
    "1P 6M 8P 10m 12d",
    "1P 6M 10m 12d 13M",
    "3m 8P 10m 12d 13M",
    "3m 8P 12d 13M 15P",
    "5d 10m 12d 13M 15P",
    "5d 10m 13M 15P 17m",
    "6M 12d 13M 15P 17m",
    "6M 12d 15P 17m 19d"
  ],
  h: [
    "1P 5d 7m 10m 11P",
    "3m 5d 7m 8P 11P",
    "5d 7m 8P 10m 11P",
    "1P 7m 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 8P 10m 11P 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  sus: [
    "1P 4P 5P 8P 9M",
    "1P 4P 5P 8P 11P",
    "1P 5P 8P 9M 11P",
    "5P 8P 9M 11P 12P",
    "5P 8P 11P 12P 13M",
    "5P 8P 11P 13M 15P"
  ],
  "^": [
    "1P 3M 5P 6M 9M",
    "1P 5P 8P 10M 12P",
    "3M 5P 9M 10M 12P",
    "1P 5P 8P 10M 13M",
    "3M 8P 10M 13M 15P",
    "5P 9M 10M 12P 15P"
  ],
  "-": [
    "1P 3m 5P 8P 10m",
    "1P 3m 5P 9M 11P",
    "3m 5P 8P 9M 11P",
    "5P 8P 9M 10m 11P",
    "1P 5P 9M 10m 12P",
    "3m 5P 8P 10m 12P",
    "5P 8P 10m 12P 15P"
  ],
  "^7": [
    "1P 6M 7M 9M 10M",
    "3M 7M 9M 10M 12P",
    "1P 7M 9M 10M 13M",
    "3M 7M 9M 10M 13M",
    "3M 7M 9M 12P 13M",
    "3M 7M 9M 13M 14M",
    "3M 7M 10M 13M 16M",
    "7M 10M 13M 14M 16M",
    "7M 10M 13M 16M 17M",
    "7M 10M 13M 16M 19P"
  ],
  "-7": [
    "1P 3m 5P 7m 9M",
    "1P 3m 5P 7m 10m",
    "1P 5P 7m 10m 11P",
    "3m 7m 8P 10m 11P",
    "1P 5P 7m 10m 12P",
    "3m 7m 9M 10m 12P",
    "3m 7m 8P 10m 14m",
    "5P 7m 9M 10m 14m",
    "7m 10m 11P 14m 15P",
    "7m 10m 12P 15P 16M",
    "5P 8P 11P 14m 17m",
    "7m 10m 12P 15P 17m"
  ],
  "7sus": [
    "1P 4P 6M 7m 9M",
    "1P 5P 7m 9M 11P",
    "4P 6M 7m 9M 11P",
    "5P 8P 9M 11P 14m",
    "7m 9M 11P 13M 15P",
    "7m 11P 12P 14m 18P"
  ],
  h7: [
    "1P 5d 7m 10m 11P",
    "3m 5d 7m 8P 11P",
    "5d 7m 8P 10m 11P",
    "1P 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 8P 10m 11P 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  o7: [
    "1P 6M 8P 10m 12d",
    "1P 6M 10m 12d 13M",
    "3m 8P 10m 12d 13M",
    "3m 8P 12d 13M 15P",
    "5d 10m 12d 13M 15P",
    "5d 10m 13M 15P 17m",
    "6M 12d 13M 15P 17m",
    "6M 12d 15P 17m 19d"
  ],
  "^9": [
    "1P 6M 7M 9M 10M",
    "1P 7M 9M 10M 13M",
    "3M 7M 9M 10M 13M",
    "3M 7M 9M 12P 13M",
    "3M 7M 8P 9M 13M",
    "3M 7M 9M 13M 14M",
    "3M 7M 10M 13M 16M",
    "7M 10M 13M 14M 16M",
    "7M 10M 13M 16M 17M",
    "7M 10M 13M 16M 19P"
  ],
  "^13": [
    "1P 6M 7M 9M 10M",
    "1P 7M 9M 10M 13M",
    "3M 7M 9M 12P 13M",
    "3M 7M 9M 10M 13M",
    "3M 7M 8P 9M 13M",
    "3M 7M 9M 13M 14M",
    "3M 7M 10M 13M 16M",
    "7M 10M 13M 14M 16M",
    "7M 10M 13M 16M 17M",
    "7M 10M 13M 16M 19P"
  ],
  "^7#11": [
    "1P 3M 5d 7M 9M",
    "1P 7M 9M 10M 12d",
    "3M 7M 9M 10M 12d",
    "3M 7M 9M 12d 13M",
    "3M 7M 10M 12d 14M",
    "7M 10M 12d 13M 14M",
    "7M 10M 12d 13M 16M",
    "7M 10M 12d 14M 17M"
  ],
  "^9#11": [
    "1P 3M 5d 7M 9M",
    "1P 7M 9M 10M 12d",
    "3M 7M 9M 10M 12d",
    "3M 7M 9M 12d 13M",
    "3M 7M 9M 12d 14M",
    "7M 10M 12d 14M 16M",
    "7M 10M 12d 13M 16M"
  ],
  "^7#5": ["1P 6m 7M 10M 13m", "3M 7M 9M 10M 13m", "3M 7M 10M 13m 14M", "7M 10M 13m 14M 16M", "7M 10M 13m 14M 17M"],
  "-6": [
    "1P 3m 5P 6M 9M",
    "3m 5P 6M 8P 9M",
    "1P 5P 6M 10m 11P",
    "3m 5P 6M 8P 11P",
    "1P 5P 9M 10m 13M",
    "3m 5P 8P 9M 13M",
    "5P 8P 10m 11P 13M",
    "5P 8P 10m 13M 16M"
  ],
  "-69": [
    "1P 3m 5P 6M 9M",
    "3m 5P 6M 8P 9M",
    "3m 6M 9M 10m 12P",
    "1P 5P 9M 10m 13M",
    "3m 5P 8P 9M 13M",
    "5P 8P 9M 10m 13M",
    "5P 8P 10m 13M 16M"
  ],
  "-^7": [
    "1P 3m 5P 7M 9M",
    "1P 5P 7M 10m 11P",
    "3m 7M 9M 10m 11P",
    "3m 7M 9M 10m 12P",
    "3m 7M 9M 12P 14M",
    "7M 10m 11P 12P 14M",
    "7M 10m 12P 14M 16M"
  ],
  "-^9": [
    "1P 3m 5P 7M 9M",
    "1P 5P 7M 10m 11P",
    "3m 7M 9M 10m 11P",
    "3m 7M 9M 10m 12P",
    "3m 7M 9M 12P 14M",
    "7M 10m 11P 12P 14M",
    "7M 10m 12P 14M 16M"
  ],
  "-9": [
    "1P 3m 5P 7m 9M",
    "1P 3m 7m 9M 11P",
    "3m 7m 9M 10m 11P",
    "3m 7m 9M 10m 12P",
    "3m 7m 9M 10m 14m",
    "3m 7m 9M 12P 15P",
    "7m 10m 11P 14m 16M",
    "7m 10m 12P 16M 18P"
  ],
  "-add9": ["1P 2M 3m 5P 8P", "1P 3m 5P 9M", "3m 5P 8P 9M 12P", "5P 8P 9M 10m 12P"],
  "-11": [
    "3m 5P 7m 9M 11P",
    "7m 9M 10m 11P",
    "1P 4P 7m 10m 12P",
    "3m 7m 9M 11P 12P",
    "7m 9M 10m 11P 12P",
    "3m 7m 9M 11P 14m",
    "4P 10m 12P 14m",
    "5P 8P 11P 14m",
    "5P 8P 11P 14m 16M",
    "7m 10m 12P 16M 18P",
    "7m 10m 11P 16M 21m"
  ],
  "-7b5": [
    "1P 5d 7m 10m 11P",
    "3m 5d 7m 8P 11P",
    "5d 7m 8P 10m 11P",
    "1P 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 8P 10m 11P 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  h9: [
    "3m 5d 7m 9M 11P",
    "1P 7m 9M 10m 12d",
    "3m 7m 9M 12d 14m",
    "5d 8P 9M 10m 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 16M"
  ],
  "-b6": ["1P 3m 5P 6m 8P", "3m 5P 8P 11P 13m", "5P 8P 10m 11P 13m"],
  "-#5": ["1P 6m 8P 10m 13m", "3m 6m 8P 11P 13m", "6m 8P 10m 13m 15P"],
  "7b9": ["1P 3M 7m 9m 10M", "3M 7m 8P 9m 10M", "3M 7m 8P 9m 14m", "7m 9m 10M 14m 15P"],
  "7#9": ["1P 3M 7m 10m", "3M 7m 10m 10M 12P", "3M 7m 10m 12P 14m", "7m 10M 12P 14m 17m"],
  "7#11": ["1P 3M 7m 9M 12d", "3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "7b5": ["1P 3M 7m 9M 12d", "3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "7#5": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P", "7m 10M 13m 14m 17M"],
  "9#11": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9b5": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9#5": ["1P 7m 9M 10M 13m", "3M 7m 9M 10M 13m", "3M 7m 9M 13m 14m", "7m 10M 13m 14m 16M", "7m 10M 13m 16M 17M"],
  "7b13": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P", "7m 10M 13m 14m 17M"],
  "7#9#5": ["3M 7m 10m 10M 13m", "3M 7m 10m 13m 14m", "7m 10M 13m 14m 17m"],
  "7#9b5": ["3M 7m 10m 10M 12d", "3M 7m 10m 12d 14m", "7m 10M 12d 14m 17m"],
  "7#9#11": ["3M 7m 10m 10M 12d", "3M 7m 10m 12d 14m", "7m 10M 12d 14m 17m"],
  "7b9#11": ["3M 7m 9m 10M 12d", "3M 7m 9m 12d 14m", "7m 8P 10M 12d 16m", "7m 10M 12d 14m 16m"],
  "7b9b5": ["3M 7m 9m 10M 12d", "3M 7m 9m 12d 14m", "7m 8P 10M 12d 16m", "7m 10M 12d 14m 16m"],
  "7b9#5": ["1P 7m 9m 10M 13m", "3M 7m 9m 10M 13m", "3M 7m 10M 13m 16m", "7m 10M 13m 14m 16m", "7m 10M 13m 16m 17M"],
  "7b9#9": ["1P 3M 7m 9m 10m", "3M 7m 10m 13m 16m", "7m 10M 13m 16m 17m"],
  "7b9b13": ["1P 7m 9m 10M 13m", "3M 7m 9m 10M 13m", "3M 7m 10M 13m 16m", "7m 10M 13m 14m 16m", "7m 10M 13m 16m 17M"],
  "7alt": [
    "3M 7m 8P 10m 13m",
    "3M 7m 9m 12d 13m",
    "3M 7m 9m 10m 13m",
    "3M 7m 10m 13m 14m",
    "3M 7m 9m 12d 14m",
    "3M 7m 10m 13m 15P",
    "3M 7m 10m 13m 16m",
    "7m 10M 12d 14m 16m",
    "7m 10M 12d 13m 16m",
    "7m 10M 13m 15P 17m",
    "7m 10M 13m 16m 17m",
    "7m 10M 13m 16m 19d"
  ],
  "13#11": ["3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "13b9": ["3M 7m 9m 10M 13M", "3M 7m 10M 13M 16m", "7m 10M 13M 16m 17M"],
  "13#9": ["3M 7m 10m 10M 13M", "7m 10M 13M 14m 17m"],
  "7b9sus": ["1P 5P 7m 9m 11P", "5P 7m 8P 9m 11P", "7m 8P 11P 14m 16m"],
  "7susadd3": ["1P 4P 5P 7m 10M", "5P 8P 10M 11P 14m", "7m 11P 12P 15P 17M"],
  "9sus": [
    "1P 4P 6M 7m 9M",
    "1P 5P 7m 9M 11P",
    "4P 6M 7m 9M 11P",
    "5P 8P 9M 11P 14m",
    "7m 9M 11P 13M 15P",
    "7m 11P 12P 14m 18P"
  ],
  "13sus": [
    "1P 4P 6M 7m 9M",
    "1P 7m 9M 11P 13M",
    "4P 7m 9M 11P 13M",
    "7m 9M 11P 13M 15P",
    "7m 11P 13M 14m 16M",
    "7m 11P 13M 16M 18P"
  ],
  "7b13sus": ["1P 5P 7m 11P 13m", "5P 7m 8P 11P 13m", "7m 11P 13m 14m 15P"]
}, { dictionaryVoicing: VM, minTopNoteDiff: RM } = Xt.default || Xt, kM = {
  m7: ["3m 5P 7m 9M", "7m 9M 10m 12P"],
  7: ["3M 6M 7m 9M", "7m 9M 10M 13M"],
  "^7": ["3M 5P 7M 9M", "7M 9M 10M 12P"],
  69: ["3M 5P 6A 9M"],
  m7b5: ["3m 5d 7m 8P", "7m 8P 10m 12d"],
  "7b9": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  "7b13": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  o7: ["1P 3m 5d 6M", "5d 6M 8P 10m"],
  "7#11": ["7m 9M 11A 13A"],
  "7#9": ["3M 7m 9A"],
  mM7: ["3m 5P 7M 9M", "7M 9M 10m 12P"],
  m6: ["3m 5P 6M 9M", "6M 9M 10m 12P"]
}, FM = {
  m7: ["3m 7m", "7m 10m"],
  m9: ["3m 7m", "7m 10m"],
  7: ["3M 7m", "7m 10M"],
  "^7": ["3M 7M", "7M 10M"],
  "^9": ["3M 7M", "7M 10M"],
  69: ["3M 6M"],
  6: ["3M 6M", "6M 10M"],
  m7b5: ["3m 7m", "7m 10m"],
  "7b9": ["3M 7m", "7m 10M"],
  "7b13": ["3M 7m", "7m 10M"],
  o7: ["3m 6M", "6M 10m"],
  "7#11": ["3M 7m", "7m 10M"],
  "7#9": ["3M 7m", "7m 10M"],
  mM7: ["3m 7M", "7M 10m"],
  m6: ["3m 6M", "6M 10m"]
}, OM = {
  "": ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  M: ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  m: ["1P 3m 5P", "3m 5P 8P", "5P 8P 10m"],
  o: ["1P 3m 5d", "3m 5d 8P", "5d 8P 10m"],
  aug: ["1P 3m 5A", "3m 5A 8P", "5A 8P 10m"]
}, qM = {
  // triads
  "": ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  M: ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  m: ["1P 3m 5P", "3m 5P 8P", "5P 8P 10m"],
  o: ["1P 3m 5d", "3m 5d 8P", "5d 8P 10m"],
  aug: ["1P 3m 5A", "3m 5A 8P", "5A 8P 10m"],
  // sevenths chords
  m7: ["3m 5P 7m 9M", "7m 9M 10m 12P"],
  7: ["3M 6M 7m 9M", "7m 9M 10M 13M"],
  "^7": ["3M 5P 7M 9M", "7M 9M 10M 12P"],
  69: ["3M 5P 6A 9M"],
  m7b5: ["3m 5d 7m 8P", "7m 8P 10m 12d"],
  "7b9": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  "7b13": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  o7: ["1P 3m 5d 6M", "5d 6M 8P 10m"],
  "7#11": ["7m 9M 11A 13A"],
  "7#9": ["3M 7m 9A"],
  mM7: ["3m 5P 7M 9M", "7M 9M 10m 12P"],
  m6: ["3m 5P 6M 9M", "6M 9M 10m 12P"]
}, n1 = {
  lefthand: { dictionary: kM, range: ["F3", "A4"], mode: "below", anchor: "a4" },
  triads: { dictionary: OM, mode: "below", anchor: "a4" },
  guidetones: { dictionary: FM, mode: "above", anchor: "a4" },
  legacy: { dictionary: qM, mode: "below", anchor: "a4" }
};
let oe = "ireal";
const GM = (t) => oe = t, WM = (t, n) => zM(t, n1[t].dictionary, n), zM = (t, n, e = ["F3", "A4"]) => {
  Object.assign(n1, { [t]: { dictionary: n, range: e } });
}, Me = (t, n, e = {}) => {
  Object.assign(n1, { [t]: { dictionary: n, ...e } });
}, BM = (t, n, e) => {
  const { dictionary: m, range: r } = n1[n];
  return VM({
    chord: t,
    dictionary: m,
    range: r,
    picker: RM,
    lastVoicing: e
  });
};
let M1;
const ZM = G("voicings", function(t, n) {
  return n.fmap((e) => (M1 = BM(e, t, M1), Kt(...M1))).outerJoin();
}), YM = G("rootNotes", function(t, n) {
  return n.fmap((e) => {
    const o = (e.chord || e).match(/^([a-gA-G][b#]?).*$/)[1] + t;
    return e.chord ? { note: o } : o;
  });
}), ta = G("voicing", function(t) {
  return t.fmap((n) => {
    n = typeof n == "string" ? { chord: n } : n;
    let { dictionary: e = oe, chord: m, anchor: r, offset: o, mode: M, n: a, octaves: P, ...i } = n;
    e = typeof e == "string" ? n1[e] : { dictionary: e, mode: "below", anchor: "c5" };
    try {
      let s = SM({ ...e, chord: m, anchor: r, offset: o, mode: M, n: a, octaves: P });
      return Kt(...s).note().set(i);
    } catch {
      return X1(`[voicing]: unknown chord "${m}"`), le;
    }
  }).outerJoin();
});
function a1(t, n, e) {
  e = Array.isArray(e) ? e : [e], e.forEach((m) => {
    m[n] = m[t];
  });
}
a1("^", "", [O, Z]);
Object.keys(O).forEach((t) => {
  if (t.includes("-")) {
    let n = t.replace("-", "m");
    a1(t, n, [Z, O]);
  }
  if (t.includes("^")) {
    let n = t.replace("^", "M");
    a1(t, n, [Z, O]);
  }
  if (t.includes("+")) {
    let n = t.replace("+", "aug");
    a1(t, n, [Z, O]);
  }
});
Me("ireal", O);
Me("ireal-ext", Z);
function na() {
  M1 = void 0, GM("ireal");
}
const ea = "@strudel/tonal";
export {
  zM as addVoicings,
  ea as packageName,
  Me as registerVoicings,
  na as resetVoicings,
  YM as rootNotes,
  QM as scale,
  KM as scaleTrans,
  XM as scaleTranspose,
  GM as setDefaultVoicings,
  WM as setVoicingRange,
  JM as strans,
  UM as trans,
  HM as transpose,
  ta as voicing,
  a1 as voicingAlias,
  n1 as voicingRegistry,
  ZM as voicings
};
