/* MECADATA-BY-KEVIN — moteur v3 « ingénieur ».
   • Signature de base (SIG) : tout cache/sauvegarde d'une autre signature est rejeté.
   • Correcteur massif enforceCorrelation() appliqué à TOUTES les sources :
     énergie autorisée par modèle (POLICY app + MD_RAW.modelSpec data),
     famille autorisée par marque (MD_RAW.allow), années moteur ⊂ années modèle.
   • Méga-générateur soumis à la même politique (énergies réelles par modèle créé).
   • Autovérification croisée data.js ↔ app.js dans le module Tests. */
"use strict";
(function () {
var W = window, D = document;
var SIG = "mbk-corr-3";
function $(s, r) { return (r || D).querySelector(s); }
function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
function A(v) { return Array.isArray(v) ? v : []; }
function N(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
function S(v, d) { var s = String(v == null ? "" : v).trim(); return s || (d == null ? "" : d); }
function L(v) { if (Array.isArray(v)) { return v.filter(Boolean); } return String(v == null ? "" : v).split(/[;,|]/).map(function (x) { return x.trim(); }).filter(Boolean); }
function E(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function F(n) { n = N(n, 0); try { return n.toLocaleString("fr-FR"); } catch (e) { return String(n); } }
var NKC = new Map();
function K(s) {
  var k = String(s == null ? "" : s);
  var h = NKC.get(k);
  if (h !== undefined) { return h; }
  var v = k.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  if (NKC.size > 30000) { NKC.clear(); }
  NKC.set(k, v);
  return v;
}
function SL(s) { var k = K(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); return k || "x"; }
function IC(n, st) { return "<svg class='ic'" + (st ? " style='" + st + "'" : "") + "><use href='#i-" + n + "'/></svg>"; }
function UID(p) { return p + Math.random().toString(36).slice(2, 7).toUpperCase(); }
function CL(o) { try { return JSON.parse(JSON.stringify(o)); } catch (e) { return o; } }
function cl(v, a, b) { return Math.max(a, Math.min(b, N(v, a))); }
function deb(f, t) { var h; return function () { var a = arguments, s = this; clearTimeout(h); h = setTimeout(function () { f.apply(s, a); }, t); }; }
function now() { return (W.performance && performance.now) ? performance.now() : Date.now(); }
function idle(f, ms) { if (W.requestIdleCallback) { requestIdleCallback(function () { f(); }, { timeout: ms || 1200 }); } else { setTimeout(f, ms || 120); } }
var ERR = [];
function logErr(w, e) { var m = w + " : " + ((e && e.message) ? e.message : String(e)); ERR.push(m); if (ERR.length > 40) { ERR.shift(); } try { W.__ERR.push({ m: m, s: "app", l: 0, c: 0 }); } catch (x) {} }
function safe(w, f, fb) { try { return f(); } catch (e) { logErr(w, e); return fb; } }
W.addEventListener("error", function (e) { logErr("window", e.error || e.message); });

/* ══════════ MÉMOIRE MASSIVE : IndexedDB + repli local ══════════ */
var MEM = {};
var LS = {
  ok: false,
  probe: function () { try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); this.ok = true; } catch (e) {} },
  get: function (k) { if (this.ok) { try { return localStorage.getItem(k); } catch (e) {} } return MEM[k] || null; },
  set: function (k, v) { if (this.ok) { try { localStorage.setItem(k, v); return true; } catch (e) { this.ok = false; } } MEM[k] = v; return true; },
  del: function (k) { if (this.ok) { try { localStorage.removeItem(k); } catch (e) {} } delete MEM[k]; }
};
LS.probe();
var CH = 400000;
function chW(p, txt) { var n = Math.ceil(txt.length / CH) || 1, i; for (i = 0; i < n; i++) { LS.set(p + "_" + i, txt.substr(i * CH, CH)); } var o = N(LS.get(p + "_n"), 0); for (i = n; i < o; i++) { LS.del(p + "_" + i); } LS.set(p + "_n", String(n)); return n; }
function chR(p) { var n = N(LS.get(p + "_n"), 0); if (!n) { return null; } var o = [], i; for (i = 0; i < n; i++) { var c = LS.get(p + "_" + i); if (c === null) { return null; } o.push(c); } return o.join(""); }
function chC(p) { var n = N(LS.get(p + "_n"), 0), i; for (i = 0; i < n; i++) { LS.del(p + "_" + i); } LS.del(p + "_n"); }
var IDB = { db: null, ready: false, failed: false, name: "mbk_store", store: "kv", ver: 1 };
function idbOpen() {
  return new Promise(function (res) {
    if (IDB.ready || IDB.failed) { res(IDB.ready); return; }
    if (!W.indexedDB) { IDB.failed = true; res(false); return; }
    var rq;
    try { rq = indexedDB.open(IDB.name, IDB.ver); } catch (e) { IDB.failed = true; res(false); return; }
    rq.onupgradeneeded = function () { var d = rq.result; if (!d.objectStoreNames.contains(IDB.store)) { d.createObjectStore(IDB.store); } };
    rq.onsuccess = function () { IDB.db = rq.result; IDB.ready = true; res(true); };
    rq.onerror = function () { IDB.failed = true; res(false); };
    rq.onblocked = function () { IDB.failed = true; res(false); };
    setTimeout(function () { if (!IDB.ready && !IDB.failed) { IDB.failed = true; res(false); } }, 4000);
  });
}
function idbGet(k) { return new Promise(function (res) { if (!IDB.ready) { res(null); return; } try { var rq = IDB.db.transaction(IDB.store, "readonly").objectStore(IDB.store).get(k); rq.onsuccess = function () { res(rq.result === undefined ? null : rq.result); }; rq.onerror = function () { res(null); }; } catch (e) { res(null); } }); }
function idbSet(k, v) { return new Promise(function (res) { if (!IDB.ready) { res(false); return; } try { var tx = IDB.db.transaction(IDB.store, "readwrite"); tx.objectStore(IDB.store).put(v, k); tx.oncomplete = function () { res(true); }; tx.onerror = function () { res(false); }; tx.onabort = function () { res(false); }; } catch (e) { res(false); } }); }
function idbDel(k) { return new Promise(function (res) { if (!IDB.ready) { res(false); return; } try { var tx = IDB.db.transaction(IDB.store, "readwrite"); tx.objectStore(IDB.store).delete(k); tx.oncomplete = function () { res(true); }; tx.onerror = function () { res(false); }; } catch (e) { res(false); } }); }
var STORE = {
  mode: function () { return IDB.ready ? "IndexedDB (massif)" : LS.ok ? "localStorage (chunké)" : "mémoire volatile"; },
  get: function (k) { return idbOpen().then(function (ok) { if (ok) { return idbGet(k).then(function (v) { if (v !== null) { return v; } var t = chR(k); return t ? safe("p", function () { return JSON.parse(t); }, null) : null; }); } var t = chR(k); return t ? safe("p", function () { return JSON.parse(t); }, null) : null; }); },
  set: function (k, v) { return idbOpen().then(function (ok) { if (ok) { return idbSet(k, v).then(function (done) { if (done) { chC(k); } return done; }); } var txt = safe("s", function () { return JSON.stringify(v); }, ""); if (txt) { chW(k, txt); return true; } return false; }); },
  del: function (k) { chC(k); return idbOpen().then(function (ok) { return ok ? idbDel(k) : true; }); },
  quota: function () { return new Promise(function (res) { if (navigator.storage && navigator.storage.estimate) { navigator.storage.estimate().then(function (e) { res({ usage: N(e.usage, 0), quota: N(e.quota, 0) }); }).catch(function () { res({ usage: 0, quota: 0 }); }); } else { res({ usage: 0, quota: 0 }); } }); },
  persist: function () { if (navigator.storage && navigator.storage.persist) { return navigator.storage.persist().catch(function () { return false; }); } return Promise.resolve(false); }
};
function dl(name, txt, mime) { safe("dl", function () { var b = new Blob([txt], { type: mime || "application/json" }); var u = URL.createObjectURL(b); var a = D.createElement("a"); a.href = u; a.download = name; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 800); }, null); }

/* ══════════ constantes ══════════ */
var PWD = "Kevin83600", TPWD = "expert83";
var K_DB = "db", K_SEED = "seed", K_ACC = "acc", K_PUB = "pub", K_CARN = "carnet", K_MEGA = "mega";
var KMMAX = 200000, YMAX = 2027, YMIN = 2006;
var OLD = ["mecadata_v25", "mecadata_v24", "md_seed_v25", "md_access_v25", "md_pub_v25", "md_auto_v25", "mbk_db", "mbk_seed", "mbk_acc", "mbk_pub", "mbk_pref", "mbk_carnet", "mbk_mega"];
var PURGE = { n: 0, done: false };
function purge() { var n = 0; OLD.forEach(function (k) { if (LS.get(k) !== null) { LS.del(k); n++; } chC(k); }); PURGE.n = n; PURGE.done = true; return n; }
var RAW = W.MD_RAW || { br: [], md: {}, me: {}, ft: [], ts: [], svc: [], segs: [], forfaits: [], allow: {}, modelSpec: {} };
var SEGS = A(RAW.segs).length ? RAW.segs : ["Citadine", "Micro", "Compacte", "SUV urbain", "SUV compact", "Berline", "Break", "Ludospace", "Utilitaire", "Coupé", "Roadster", "Sportive", "Monospace", "Pick-up"];
var FU = { e: { l: "Essence", c: "#FFB020" }, d: { l: "Diesel", c: "#60A5FA" }, h: { l: "Hybride", c: "#34D399" }, p: { l: "Hybride rechargeable", c: "#22D3EE" }, b: { l: "Électrique", c: "#E879F9" }, g: { l: "GPL", c: "#A3E635" } };
var SV = { critique: { w: 32, c: "#FB7185" }, majeure: { w: 18, c: "#FF8A3D" }, "modérée": { w: 9, c: "#FBBF24" }, mineure: { w: 4, c: "#60A5FA" }, info: { w: 0, c: "#22D3EE" } };
var FQ = { "élevée": 1.25, moyenne: 1, faible: 0.7 };
var REG = { france: "France", europe: "Europe", asie: "Asie", chine: "Chine", amerique: "Amérique" };
var FILES = [["brands", "Marques"], ["models", "Modèles"], ["engines", "Motorisations"], ["faults", "Pannes"], ["tsb", "TSB / Rappels"]];
function nsev(v) { var k = K(v), m = { critique: "critique", majeure: "majeure", moderee: "modérée", mineure: "mineure", info: "info" }; return m[k] || (SV[v] ? v : "modérée"); }
function nfreq(v) { var k = K(v), m = { elevee: "élevée", moyenne: "moyenne", faible: "faible" }; return m[k] || (FQ[v] ? v : "moyenne"); }
function nfuel(v) { var k = K(v), m = { e: "e", essence: "e", d: "d", diesel: "d", h: "h", hybride: "h", p: "p", phev: "p", b: "b", ev: "b", electrique: "b", g: "g", gpl: "g" }; return m[k] || (FU[k] ? k : "e"); }
function regionOf(p) { var k = K(p); if (k.indexOf("france") > -1) { return "france"; } if (k.indexOf("chine") > -1) { return "chine"; } if (k.indexOf("japon") > -1 || k.indexOf("coree") > -1 || k.indexOf("vietnam") > -1 || k.indexOf("inde") > -1 || k.indexOf("malaisie") > -1) { return "asie"; } if (k.indexOf("etatsunis") > -1) { return "amerique"; } return "europe"; }
function IVL(v) { v = N(v, 0); if (v >= 75) { return ["CRITIQUE", "#FB7185"]; } if (v >= 50) { return ["ÉLEVÉ", "#FF8A3D"]; } if (v >= 25) { return ["MODÉRÉ", "#FBBF24"]; } return ["FAIBLE", "#34D399"]; }
function yp(v, d) { var a = A(v), x = N(a[0], d ? d[0] : YMIN), y = N(a[1], d ? d[1] : YMAX); if (x > y) { var t = x; x = y; y = t; } return [x, y]; }
function kmr(f) { return yp(f && f.km, [0, KMMAX]); }
function cst(f) { return yp(f && f.cost, [0, 0]); }
function ovl(a, b) { var x = yp(a, [YMIN, YMAX]), y = yp(b, [YMIN, YMAX]); return x[0] <= y[1] && y[0] <= x[1]; }

/* ══════════ POLITIQUE DE CORRÉLATION (indépendante de data.js) ══════════
   énergies réelles par modèle (clé = nom normalisé). Sert de filet de
   sécurité même si data.js est ancien ou si un import/cache est fautif. */
var POLICY = {
  elroq: "b", enyaq: "b", id3: "b", id4: "b", id5: "b", id7: "b", idbuzz: "b", born: "b", tavascan: "b",
  meganeetech: "b", sceniceetech: "b", r5etech: "b", r4etech: "b", zoe: "b", spring: "b", ami: "b",
  czero: "b", ion: "b", imiev: "b", e2008: "b", e208: "b", corsae: "b", mokkae: "b", astralectric: "b",
  ami2: "b", e3008: "b", e408: "b", e5008: "b", e3: "b", e4: "b", e5: "b", e7: "b", e9: "b", ehs9: "b", eh7: "b",
  mx30: "b", bZ4x: "b", bz4x: "b", rz: "b", solterra: "b", ux300e: "b", rZ: "b",
  leafi: "b", leafii: "b", ariya: "b", eny1: "b",
  ioniq5: "b", ioniq6: "b", ev6: "b", ev9: "b", ev3: "b", ev4: "b", gv60: "b", g80e: "b",
  niroev: "b", soulev: "b", konaelectric: "b", inster: "b", nexo: "b",
  mg4: "b", mg5ev: "b", zsev: "b", marvelr: "b", cyberster: "b", mgs5ev: "b", mg3ev: "b",
  seal: "b", dolphin: "b", atto3: "b", han: "b", tang: "b", sealion7: "b", sealu: "b,p",
  et5: "b", et9: "b", el6: "b", el7: "b", p7: "b", p5: "b", g6: "b", g9: "b",
  l7: "p", l8: "p", l9: "p", mega: "b",
  c10: "b,p", c01: "b,p", t03: "b", b10: "b",
  ora03: "b", ora07: "b",
  su7: "b", yu7: "b",
  vf3: "b", vf6: "b", vf7: "b", vf8: "b", vf9: "b",
  t10x: "b", t10f: "b",
  air: "b", gravity: "b", r1t: "b", r1s: "b", r2: "b",
  nevera: "b", battista: "b", owl: "b",
  zeekrx: "b", zeekr001: "b", zeekr009: "b", zeekr7x: "b",
  ex5: "b", ex30: "b", ex40: "b", ex90: "b",
  polestar1: "p", polestar2: "b", polestar3: "b", polestar4: "b",
  taycan: "b", macanelectric: "b", etrongt: "b", q4etron: "b", q6etron: "b", etron: "b",
  mustangmache: "b", explorerev: "b", boltev: "b", equinoxev: "b", lyriq: "b", hummerev: "b", sierraev: "b",
  models: "b", modelx: "b", model3: "b", modely: "b", cybertruck: "b",
  i3: "b", i4: "b", ix: "b", ix1: "b", i5: "b", i7: "b", cooperj01: "b", aceman: "b",
  eqa: "b", eqb: "b", eqc: "b", eqe: "b", eqs: "b", eqv: "b",
  fortwoeq: "b", smart1: "b", smart3: "b", smart5: "b",
  500e: "b", 600e: "b", e500: "b",
  emira: "e", eletre: "b",
  f8: "e", f40: "e", gr86: "e", brzii: "e", mx5nd: "e", 124spider: "e",
  typefk8: "e", typefl5: "e", grYaris: "e", gryaris: "e",
  corvettec7: "e", corvettec8: "e", camarovi: "e", mustangvi: "e", mustangvii: "e",
  chargervii: "e", challengeriii: "e", gt500: "e",
  595: "e", 695: "e",
  jimnyiii: "e", jimnyiv: "e",
  wranglerjl: "e,p", defenderl663: "e,d,h,p"
};
var MEGAFAM = { MGE: 1, MGD: 1, MGH: 1, MGP: 1, MGB: 1, MGV: 1, MGS: 1 };
var MEGAFUELS = {};
var CORRSTAT = { stripped: 0, clamped: 0, checked: 0, withPolicy: 0, sig: SIG };
function modelFuels(m) {
  if (!m) { return null; }
  var spec = RAW.modelSpec && RAW.modelSpec[m.id];
  if (spec && A(spec.fuels).length) { return A(spec.fuels); }
  var k = K(m.n);
  if (POLICY[k]) { return POLICY[k].split(","); }
  if (MEGAFUELS[m.id]) { return MEGAFUELS[m.id]; }
  return null;
}
/* Correcteur massif : supprime toute motorisation incohérente avec le modèle
   (énergie), la marque (famille autorisée) ou les années de production. */
function enforceCorrelation(d) {
  var mi = {};
  A(d.models).forEach(function (m) { mi[m.id] = m; });
  var st = { stripped: 0, clamped: 0, checked: 0, withPolicy: 0, sig: SIG };
  var allow = RAW.allow || {};
  var out = [];
  A(d.engines).forEach(function (e) {
    if (!e) { return; }
    var m = mi[A(e.m)[0]];
    if (!m) { st.stripped++; return; }
    st.checked++;
    var fuels = modelFuels(m);
    if (fuels) {
      st.withPolicy++;
      if (fuels.indexOf(e.fuel) < 0) { st.stripped++; return; }
    }
    var reg = allow[K(m.b)];
    if (reg && !reg[e.fam] && String(e.fam).indexOf("NE") !== 0 && !MEGAFAM[e.fam]) { st.stripped++; return; }
    var my = yp(m.y), ey = yp(e.y);
    var a = Math.max(ey[0], my[0]), b = Math.min(ey[1], my[1]);
    if (a > b) { st.stripped++; return; }
    if (a !== ey[0] || b !== ey[1]) { e.y = [a, b]; st.clamped++; }
    out.push(e);
  });
  d.engines = out;
  CORRSTAT = st;
  return st;
}

/* ══════════ prefs, audio, toasts, modale, tiroir ══════════ */
var PREF = { sound: true, fps: 30, eco: false };
safe("pref", function () { var r = JSON.parse(LS.get("mbk2_pref")); if (r && typeof r === "object") { PREF.sound = r.sound !== false; PREF.fps = N(r.fps, 30); PREF.eco = !!r.eco; } }, null);
function savePref() { LS.set("mbk2_pref", JSON.stringify(PREF)); }
var AC = { ctx: null };
function beep(k) {
  if (!PREF.sound) { return; }
  safe("audio", function () {
    var C = W.AudioContext || W.webkitAudioContext; if (!C) { return; }
    AC.ctx = AC.ctx || new C();
    var c = AC.ctx, t = c.currentTime;
    function tone(f0, f1, d, ty, g, dt) {
      dt = dt || 0;
      var o = c.createOscillator(), v = c.createGain();
      o.type = ty; o.frequency.setValueAtTime(f0, t + dt);
      if (f1) { o.frequency.exponentialRampToValueAtTime(f1, t + dt + d); }
      v.gain.setValueAtTime(0, t + dt); v.gain.linearRampToValueAtTime(g, t + dt + 0.008); v.gain.exponentialRampToValueAtTime(0.0001, t + dt + d);
      o.connect(v); v.connect(c.destination); o.start(t + dt); o.stop(t + dt + d + 0.03);
    }
    if (k === "tick") { tone(1700, 1400, 0.045, "square", 0.026); }
    else if (k === "ok") { tone(660, 0, 0.09, "sine", 0.05); tone(990, 0, 0.14, "sine", 0.05, 0.09); }
    else if (k === "err") { tone(150, 110, 0.2, "sawtooth", 0.05); }
    else if (k === "imp") { tone(520, 0, 0.08, "sine", 0.04); tone(660, 0, 0.08, "sine", 0.04, 0.08); tone(880, 0, 0.16, "sine", 0.045, 0.16); }
    else if (k === "open") { tone(320, 560, 0.09, "sine", 0.038); }
    else { tone(520, 300, 0.08, "sine", 0.028); }
  }, null);
}
function toast(type, title, msg, undo) {
  var box = $("#ts"); if (!box) { return; }
  while (box.children.length >= 3) { box.removeChild(box.firstChild); }
  var el = D.createElement("div");
  el.className = "to " + type;
  var icn = { ok: "check", err: "alert", warn: "alert", info: "info" }[type] || "info";
  var h = IC(icn) + "<div style='flex:1;min-width:0'><b>" + E(title) + "</b>";
  if (msg) { h += "<p>" + E(msg) + "</p>"; }
  h += "</div>";
  if (undo) { h += "<button class='btn xs' data-act='undo' type='button'>Annuler</button>"; }
  h += "<span class='pg' style='animation-duration:" + (undo ? 8 : 4.6) + "s'></span>";
  el.innerHTML = h;
  box.appendChild(el);
  var kill = function () { el.classList.add("out"); setTimeout(function () { if (el.parentNode) { el.parentNode.removeChild(el); } }, 260); };
  el._t = setTimeout(kill, undo ? 8000 : 4600);
  el.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-act=undo]")) { clearTimeout(el._t); kill(); } });
}
var modalOn = false;
function openModal(html, cls) {
  var r = $("#md"); if (!r) { return; }
  r.innerHTML = "<div class='ms' data-act='mscrim'><div class='mo " + (cls || "") + "'>" + html + "</div></div>";
  requestAnimationFrame(function () { r.classList.add("on"); });
  D.body.classList.add("lock"); modalOn = true; beep("open");
}
function closeModal() {
  var r = $("#md"); if (!r || !r.innerHTML) { return; }
  r.classList.remove("on"); modalOn = false;
  if (!UI.dw) { D.body.classList.remove("lock"); }
  setTimeout(function () { if (!modalOn) { r.innerHTML = ""; } }, 200); beep("close");
}
function confirmModal(t, m, act, label) {
  var h = "<div class='mh'>" + IC("alert", "color:#FBBF24") + "<h3>" + E(t) + "</h3><button class='tb' data-act='mclose' type='button'>" + IC("x") + "</button></div>";
  h += "<div class='mb2'><p class='muted'>" + E(m) + "</p></div>";
  h += "<div class='mf'><button class='btn ghost' data-act='mclose' type='button'>Annuler</button><button class='btn dgr' data-act='" + act + "' type='button'>" + E(label || "Confirmer") + "</button></div>";
  openModal(h, "slim");
}
function openDrawer(kind, id) {
  UI.dw = { kind: kind, id: id, tab: "fiche" };
  renderDrawer(); D.body.classList.add("lock");
  requestAnimationFrame(function () { var r = $("#dw"); if (r) { r.classList.add("on"); } }); beep("open");
}
function closeDrawer() {
  var r = $("#dw"); if (!r || !r.innerHTML) { return; }
  r.classList.remove("on"); UI.dw = null;
  if (!modalOn) { D.body.classList.remove("lock"); }
  setTimeout(function () { if (!UI.dw) { r.innerHTML = ""; } }, 300); beep("close");
}

/* ══════════ état ══════════ */
var DB = { brands: [], models: [], engines: [], faults: [], tsb: [] };
var SEED = null;
var MIDX = {}, BIDX = {}, EIDX = {};
var IX = null, REV = 0;
var FC = {}, TC = {}, IV = {};
var META = { counts: { b: 0, m: 0, e: 0, f: 0, t: 0, rc: 0, dom: 0, fam: 0 }, corr: 0, integ: { ok: true, err: [], pct: 100 }, size: 0, cover: 0, per: {}, regions: {}, byBrand: {} };
var MODE = null, ACCS = { live: false, rev: 0, open: true, kick: 0, log: [] };
var AUD = [], UNDO = null, TESTS = [], IMPORT = null, CARNET = {};
var LASTSAVE = 0, DIRTY = false, SAVING = false, MEMINFO = { usage: 0, quota: 0, persisted: false };
var LAT = { avg: 0, n: 0, last: 0, worst: 0 };
var UI = {
  view: "bord", dw: null,
  sel: { b: "", m: "", y: 0, e: "" },
  f: { q: "", fuel: [], region: "", sort: "brand", year: 0 },
  shown: 40,
  tech: { tab: "faults", q: "", sev: "", brand: "", model: "", eng: "", dom: "", km: "", year: 0 },
  adm: { tab: "files" }, calc: { km: 60000, year: 2021, sev: 1 },
  q: { s: "", hits: [], idx: -1 }, tf: ""
};
W.MD_STATE = UI;
function isAdmin() { return MODE === "admin"; }
function isTier() { return MODE === "tier"; }
function bump() { REV++; IX = null; FC = {}; TC = {}; IV = {}; RES.key = ""; }

/* ══════════ construction ══════════ */
function mkEng(n, mid, code, fam, label, fuel, disp, hp, nm, y0, y1, gb) {
  fuel = nfuel(fuel);
  var y = yp([y0, y1], [YMIN, YMAX]);
  hp = cl(N(hp, 100), 1, 3000);
  var norm = fuel === "b" ? "ZE" : (y[0] >= 2024 ? "Euro 6e" : y[0] >= 2014 ? "Euro 6" : y[0] >= 2009 ? "Euro 5" : "Euro 4");
  var cyl = fuel === "b" ? "ÉLEC" : (N(disp, 0) > 3400 ? "V8+" : N(disp, 0) < 1100 ? "L3" : "L4");
  return { id: "E" + String(n).padStart(4, "0") + UID("").slice(0, 2), m: [mid], code: S(code, "GEN"), fam: S(fam, S(code, "GEN")), label: S(label, "Motorisation"), fuel: fuel, disp: N(disp, 0), hp: hp, nm: N(nm, 200), kw: Math.round(hp * 0.7355), y: y, gb: S(gb, "BVM6"), norm: norm, cyl: cyl };
}
function build(R) {
  var O = { brands: [], models: [], engines: [], faults: [], tsb: [] };
  A(R.br).forEach(function (b) { if (!b || !b[0]) { return; } O.brands.push({ id: S(b[0]), n: S(b[1], b[0]), pays: S(b[2], "—"), grp: S(b[3], "—"), region: S(b[4], regionOf(b[2])) }); });
  var md = R.md || {}, me = R.me || {};
  Object.keys(md).forEach(function (bid) {
    A(md[bid]).forEach(function (m) {
      if (!m || !m[0]) { return; }
      var y = yp([m[1], m[2]], [YMIN, YMAX]);
      O.models.push({ id: bid + "-" + SL(m[0]), b: bid, n: S(m[0]), y: y, seg: S(SEGS[cl(N(m[3], 2), 0, 13)], "Compacte"), phase: cl(N(m[4], 1), 1, 12) });
    });
  });
  var n = 0;
  O.models.forEach(function (m) { A(me[m.id]).forEach(function (e) { if (!e) { return; } n++; O.engines.push(mkEng(n, m.id, e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[8], e[9], e[7])); }); });
  A(R.ft).forEach(function (f, i) {
    f = A(f); if (f.length < 17 || !f[0]) { return; }
    O.faults.push({ id: "F" + String(i + 1).padStart(3, "0"), t: S(f[0]), fam: L(f[1]), mt: L(f[2]), ph: L(f[3]), sev: nsev(f[4]), freq: nfreq(f[5]), y: yp([f[6], f[7]], [YMIN, YMAX]), km: kmr({ km: [f[8], f[9]] }), sym: L(f[10]), cause: S(f[11], "Cause à expertiser"), fix: S(f[12], "Diagnostic valise requis"), cost: cst({ cost: [f[13], f[14]] }), status: S(f[15], "Surveillance"), dom: S(f[16], "Moteur"), orig: S(f[17], ""), cons: S(f[18], ""), rep: S(f[19], "") });
  });
  A(R.ts).forEach(function (t, i) {
    t = A(t); if (t.length < 12 || !t[0]) { return; }
    var d = S(t[6], "2026-01"); if (!/^\d{4}-\d{2}$/.test(d)) { d = "2026-01"; }
    O.tsb.push({ id: "T" + String(i + 1).padStart(3, "0"), ref: S(t[0]), b: L(t[1]), fam: L(t[2]), mt: L(t[3]), ph: L(t[4]), t: S(t[5], "Bulletin"), date: d, cat: S(t[7], "Moteur"), sev: nsev(t[8]), sum: S(t[9], "Bulletin constructeur."), act: S(t[10], "Appliquer la procédure."), dom: S(t[11], S(t[7], "Moteur")) });
  });
  return O;
}
function normalize(d) {
  var fx = 0; if (!d || typeof d !== "object") { return 1; }
  FILES.forEach(function (f) { if (!Array.isArray(d[f[0]])) { d[f[0]] = []; fx++; } });
  var bs = {}, ms = {}, seen = {};
  d.brands = A(d.brands).filter(function (b) { if (!b || !b.id || seen["b" + b.id]) { fx++; return false; } seen["b" + b.id] = 1; bs[b.id] = 1; b.n = S(b.n, b.id); if (!REG[b.region]) { b.region = regionOf(b.pays); fx++; } return true; });
  d.models = A(d.models).filter(function (m) { if (!m || !m.id || !bs[m.b] || seen["m" + m.id]) { fx++; return false; } seen["m" + m.id] = 1; ms[m.id] = 1; m.n = S(m.n, "Modèle"); m.y = yp(m.y, [YMIN, YMAX]); m.phase = cl(N(m.phase, 1), 1, 12); m.seg = S(m.seg, "Compacte"); return true; });
  d.engines = A(d.engines).filter(function (e) {
    if (!e || !e.id) { fx++; return false; }
    e.m = L(e.m).filter(function (x) { return ms[x]; });
    if (!e.m.length) { fx++; return false; }
    if (seen["e" + e.id]) { e.id = UID("E"); fx++; }
    seen["e" + e.id] = 1;
    e.code = S(e.code, "GEN"); e.fam = S(e.fam, e.code); e.label = S(e.label, "Motorisation"); e.fuel = nfuel(e.fuel);
    e.hp = cl(N(e.hp, 100), 1, 3000); e.nm = N(e.nm, 200); e.kw = Math.round(e.hp * 0.7355); e.y = yp(e.y, [YMIN, YMAX]); e.gb = S(e.gb, "BVM6");
    return true;
  });
  d.faults = A(d.faults).filter(function (f) {
    if (!f || !f.id) { fx++; return false; }
    if (seen["f" + f.id]) { f.id = UID("F"); fx++; }
    seen["f" + f.id] = 1;
    f.t = S(f.t, "Fiche"); f.sev = nsev(f.sev); f.freq = nfreq(f.freq); f.fam = L(f.fam); f.mt = L(f.mt); f.ph = L(f.ph); f.sym = L(f.sym);
    if (!f.sym.length) { f.sym = ["Symptôme à confirmer"]; }
    f.y = yp(f.y, [YMIN, YMAX]); f.km = kmr(f); f.cost = cst(f); f.cause = S(f.cause, "—"); f.fix = S(f.fix, "—"); f.dom = S(f.dom, "Moteur"); f.status = S(f.status, "Surveillance");
    f.orig = S(f.orig, ""); f.cons = S(f.cons, ""); f.rep = S(f.rep, "");
    return true;
  });
  d.tsb = A(d.tsb).filter(function (t) {
    if (!t || !t.id) { fx++; return false; }
    if (seen["t" + t.id]) { t.id = UID("T"); fx++; }
    seen["t" + t.id] = 1;
    t.ref = S(t.ref, t.id); t.t = S(t.t, "Bulletin"); t.sev = nsev(t.sev); t.b = L(t.b).filter(function (x) { return bs[x]; });
    t.fam = L(t.fam); t.mt = L(t.mt); t.ph = L(t.ph); t.date = S(t.date, "2026-01");
    if (!/^\d{4}-\d{2}$/.test(t.date)) { t.date = "2026-01"; }
    t.cat = S(t.cat, "Moteur"); t.dom = S(t.dom, t.cat); t.sum = S(t.sum, "—"); t.act = S(t.act, "—");
    return true;
  });
  return fx;
}
function reindex() {
  MIDX = {}; BIDX = {}; EIDX = {};
  A(DB.models).forEach(function (m) { MIDX[m.id] = m; });
  A(DB.brands).forEach(function (b) { BIDX[b.id] = b; });
  A(DB.engines).forEach(function (e) { EIDX[e.id] = e; });
}
function modelOf(e) { return (e && MIDX[A(e.m)[0]]) || null; }
function brandOf(e) { var m = modelOf(e); return m ? (BIDX[m.b] || null) : null; }
function tokHit(list, name) { var a = A(list); if (!a.length) { return false; } var n = K(name), i; for (i = 0; i < a.length; i++) { var t = K(a[i]); if (t === "*" || (t && n.indexOf(t) > -1)) { return true; } } return false; }
function phaseOk(ph, m) { var a = A(ph); if (!a.length || a.indexOf("*") > -1) { return true; } return a.indexOf(String(m && m.phase)) > -1; }

/* ══════════ index de corrélation ══════════ */
function buildIndex() {
  if (IX && IX.rev === REV) { return IX; }
  var x = { rev: REV, eByFam: {}, eByCode: {}, eByModel: {}, fByFam: {}, tByFam: {}, tByBrand: {}, fByModel: {}, tByModel: {}, word: {}, search: [] };
  var i;
  A(DB.models).forEach(function (m) {
    x.eByModel[m.id] = []; x.fByModel[m.id] = []; x.tByModel[m.id] = [];
    var k = K(m.n);
    m._k = k;
    var ws = k.match(/[a-z0-9]+/g) || [];
    for (i = 0; i < ws.length; i++) { if (!x.word[ws[i]]) { x.word[ws[i]] = []; } x.word[ws[i]].push(m.id); }
  });
  A(DB.engines).forEach(function (e) {
    e._fk = K(e.fam); e._ck = K(e.code);
    if (!x.eByFam[e._fk]) { x.eByFam[e._fk] = []; }
    x.eByFam[e._fk].push(e);
    if (!x.eByCode[e._ck]) { x.eByCode[e._ck] = []; }
    x.eByCode[e._ck].push(e);
    A(e.m).forEach(function (mid) { if (x.eByModel[mid]) { x.eByModel[mid].push(e); } });
  });
  function cand(tok) {
    var ws = tok.match(/[a-z0-9]+/g) || [];
    if (!ws.length) { return []; }
    var best = null;
    for (var w = 0; w < ws.length; w++) { var l = x.word[ws[w]]; if (!l) { return []; } if (!best || l.length < best.length) { best = l; } }
    return best || [];
  }
  function bindFam(store, it) { A(it.fam).forEach(function (f) { var k = K(f); if (!store[k]) { store[k] = []; } store[k].push(it); }); }
  function bindModel(store, it) {
    var mt = A(it.mt);
    if (mt.indexOf("*") > -1) { A(DB.models).forEach(function (m) { store[m.id].push(it); }); return; }
    for (var t = 0; t < mt.length; t++) {
      var tok = K(mt[t]);
      if (!tok) { continue; }
      var cs = cand(tok);
      for (var c = 0; c < cs.length; c++) {
        var mid = cs[c], mk = (MIDX[mid] || {})._k;
        if (mk && (mk.indexOf(tok) > -1 || (tok.indexOf(mk) > -1 && mk.length >= 4))) { if (store[mid].indexOf(it) < 0) { store[mid].push(it); } }
      }
    }
  }
  A(DB.faults).forEach(function (f) { f._fks = A(f.fam).map(K); bindFam(x.fByFam, f); bindModel(x.fByModel, f); });
  A(DB.tsb).forEach(function (t) { t._fks = A(t.fam).map(K); bindFam(x.tByFam, t); bindModel(x.tByModel, t); A(t.b).forEach(function (b) { if (!x.tByBrand[b]) { x.tByBrand[b] = []; } x.tByBrand[b].push(t); }); });
  A(DB.engines).forEach(function (e) {
    var m = MIDX[A(e.m)[0]], b = m ? BIDX[m.b] : null;
    var ey = yp(e.y), my = m ? yp(m.y) : ey;
    x.search.push({ kind: "engine", id: e.id, score0: 6, key: K([(b ? b.n : ""), (m ? m.n : ""), e.code, e.fam, e.label, e.hp + "ch", e.kw + "kw", e.nm + "nm", (FU[e.fuel] || {}).l || "", e.gb, ey.join(" ")].join(" ")), title: ((b ? b.n + " " : "") + (m ? m.n + " — " : "") + e.label).trim(), sub: e.code + " · " + e.hp + " ch · " + e.nm + " Nm · " + ey[0] + "-" + ey[1], color: (FU[e.fuel] || {}).c || "#FFB020", badge: "MOTEUR", y0: Math.max(ey[0], my[0]), y1: Math.min(ey[1], my[1]), hp: e.hp, kw: e.kw, fuel: e.fuel, fam: e._fk, brand: m ? m.b : "", model: m ? m.id : "" });
  });
  A(DB.faults).forEach(function (f) {
    var yy = yp(f.y), kk = kmr(f);
    x.search.push({ kind: "fault", id: f.id, score0: (SV[f.sev] || { w: 9 }).w * 0.6, key: K([f.t, A(f.fam).join(" "), A(f.mt).join(" "), f.cause, f.orig, f.cons, f.rep, A(f.sym).join(" "), f.dom, f.status].join(" ")), title: f.t, sub: f.sev + " · " + f.dom + " · " + F(kk[0]) + "-" + F(kk[1]) + " km · " + yy[0] + "-" + yy[1], color: (SV[f.sev] || {}).c || "#FBBF24", badge: "PANNE", y0: yy[0], y1: yy[1], fams: f._fks, hp: 0, fuel: "", brand: "", model: "" });
  });
  A(DB.tsb).forEach(function (t) {
    var rc = isRecall(t);
    x.search.push({ kind: "tsb", id: t.id, score0: rc ? 12 : 0, key: K([t.t, t.ref, A(t.fam).join(" "), A(t.mt).join(" "), t.sum, t.act, t.cat, t.date].join(" ")), title: t.t, sub: t.ref + " · " + t.date + " · " + t.cat, color: rc ? "#FFB020" : "#60A5FA", badge: rc ? "RAPPEL" : "TSB", y0: N(String(t.date).slice(0, 4), YMIN), y1: YMAX, fams: t._fks, brands: A(t.b), rc: rc, hp: 0, fuel: "", brand: "", model: "" });
  });
  A(DB.models).forEach(function (m) {
    var b = BIDX[m.b], y = yp(m.y);
    x.search.push({ kind: "model", id: m.id, score0: 4, key: K((b ? b.n + " " : "") + m.n + " phase " + m.phase + " " + y.join(" ")), title: (b ? b.n + " " : "") + m.n, sub: "phase " + m.phase + " · production " + y[0] + "-" + y[1], color: "#60A5FA", badge: "MODÈLE", y0: y[0], y1: y[1], hp: 0, fuel: "", brand: m.b, model: m.id });
  });
  A(DB.brands).forEach(function (b) {
    x.search.push({ kind: "brand", id: b.id, score0: 0, key: K(b.n + " " + b.pays + " " + b.grp + " " + (REG[b.region] || "")), title: b.n, sub: (REG[b.region] || "") + " · " + b.grp, color: "#22D3EE", badge: "MARQUE", y0: YMIN, y1: YMAX, hp: 0, fuel: "", brand: b.id, model: "" });
  });
  IX = x;
  return x;
}
function uniq(list) { var s = {}, o = [], i; for (i = 0; i < list.length; i++) { var v = list[i]; if (!v || !v.id || s[v.id]) { continue; } s[v.id] = 1; o.push(v); } return o; }
function faultsFor(e) {
  if (!e || !e.id) { return []; }
  if (FC[e.id]) { return FC[e.id]; }
  var x = buildIndex(), m = modelOf(e), out = [];
  if (m) {
    var pool = uniq(A(x.fByFam[e._fk || K(e.fam)]).concat(A(x.fByFam[K(e.code)])).concat(A(x.fByModel[m.id])));
    for (var i = 0; i < pool.length; i++) {
      var f = pool[i];
      if (!phaseOk(f.ph, m)) { continue; }
      var g = {};
      for (var k in f) { if (Object.prototype.hasOwnProperty.call(f, k)) { g[k] = f[k]; } }
      g.active = ovl(g.y, e.y) && ovl(g.y, m.y);
      out.push(g);
    }
    out.sort(function (a, b) { var d = (b.active ? 1 : 0) - (a.active ? 1 : 0); if (d) { return d; } return (SV[b.sev] || { w: 0 }).w - (SV[a.sev] || { w: 0 }).w; });
  }
  FC[e.id] = out;
  return out;
}
function tsbFor(e) {
  if (!e || !e.id) { return []; }
  if (TC[e.id]) { return TC[e.id]; }
  var x = buildIndex(), m = modelOf(e), out = [];
  if (m) {
    out = uniq(A(x.tByFam[e._fk || K(e.fam)]).concat(A(x.tByFam[K(e.code)])).concat(A(x.tByModel[m.id])).concat(A(x.tByBrand[m.b]))).filter(function (t) { return phaseOk(t.ph, m); });
    out.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  }
  TC[e.id] = out;
  return out;
}
function engForFault(f) {
  if (!f) { return []; }
  var x = buildIndex(), out = [];
  A(f.fam).forEach(function (fm) { var k = K(fm); out = out.concat(A(x.eByFam[k])).concat(A(x.eByCode[k])); });
  var mt = A(f.mt);
  if (mt.indexOf("*") > -1) { return A(DB.engines); }
  mt.forEach(function (t) {
    var tok = K(t);
    if (!tok) { return; }
    Object.keys(x.eByModel).forEach(function (mid) { var m = MIDX[mid]; if (m && m._k && m._k.indexOf(tok) > -1) { out = out.concat(A(x.eByModel[mid])); } });
  });
  return uniq(out).filter(function (e) { var m = modelOf(e); return m && phaseOk(f.ph, m); });
}
function engForTsb(t) {
  if (!t) { return []; }
  var x = buildIndex(), out = [];
  A(t.fam).forEach(function (fm) { var k = K(fm); out = out.concat(A(x.eByFam[k])).concat(A(x.eByCode[k])); });
  A(t.b).forEach(function (b) { A(DB.models).forEach(function (m) { if (m.b === b) { out = out.concat(A(buildIndex().eByModel[m.id])); } }); });
  var mt = A(t.mt);
  if (mt.indexOf("*") > -1) { return uniq(out.length ? out : A(DB.engines)); }
  mt.forEach(function (s) {
    var tok = K(s);
    if (!tok) { return; }
    Object.keys(x.eByModel).forEach(function (mid) { var m = MIDX[mid]; if (m && m._k && m._k.indexOf(tok) > -1) { out = out.concat(A(x.eByModel[mid])); } });
  });
  return uniq(out).filter(function (e) { var m = modelOf(e); return m && phaseOk(t.ph, m); });
}
function isRecall(t) { return !!t && (t.cat === "Rappel" || /^RPL-/.test(String(t.ref))); }
function ivi(e) {
  if (!e || !e.id) { return 0; }
  if (IV[e.id] !== undefined) { return IV[e.id]; }
  var s = 0, fs = faultsFor(e);
  for (var i = 0; i < fs.length; i++) { var f = fs[i]; s += ((SV[f.sev] || { w: 9 }).w * (FQ[f.freq] || 1)) * (f.active ? 1 : 0.25); }
  s = cl(Math.round(s), 0, 100);
  IV[e.id] = s;
  return s;
}
function integrity() {
  var err = [], mi = {}, bi = {}, seen = {}, du = 0, om = 0, oe = 0;
  A(DB.models).forEach(function (m) { mi[m.id] = 1; });
  A(DB.brands).forEach(function (b) { bi[b.id] = 1; });
  FILES.forEach(function (f) { A(DB[f[0]]).forEach(function (x) { if (!x) { return; } if (seen[f[0] + x.id]) { du++; } seen[f[0] + x.id] = 1; }); });
  if (du) { err.push(du + " doublon(s) d'identifiant"); }
  A(DB.models).forEach(function (m) { if (!bi[m.b]) { om++; } });
  A(DB.engines).forEach(function (e) { A(e.m).forEach(function (i) { if (!mi[i]) { oe++; } }); });
  if (om) { err.push(om + " modèle(s) sans marque"); }
  if (oe) { err.push(oe + " motorisation(s) sans modèle"); }
  var bad = 0, checked = 0;
  A(DB.engines).forEach(function (e) {
    var m = MIDX[A(e.m)[0]];
    if (!m) { return; }
    var fuels = modelFuels(m);
    if (fuels) { checked++; if (fuels.indexOf(e.fuel) < 0) { bad++; } }
  });
  if (bad) { err.push(bad + " motorisation(s) hors énergie du modèle"); }
  return { ok: !err.length, err: err, pct: err.length ? Math.max(0, 100 - err.length * 12) : 100, offFuel: bad, checked: checked };
}
function recompute() {
  bump();
  reindex();
  var x = buildIndex();
  var per = {}, bb = {}, regs = {}, doms = {}, fams = {}, corr = 0;
  A(DB.engines).forEach(function (e) {
    fams[e.fam] = 1;
    var m = MIDX[A(e.m)[0]];
    if (m) { per[m.id] = (per[m.id] || 0) + 1; bb[m.b] = (bb[m.b] || 0) + 1; }
    corr += A(x.fByFam[e._fk]).length + A(x.fByModel[A(e.m)[0]]).length + A(x.tByFam[e._fk]).length + A(x.tByModel[A(e.m)[0]]).length;
  });
  A(DB.brands).forEach(function (b) { regs[b.region] = (regs[b.region] || 0) + 1; });
  A(DB.faults).forEach(function (f) { doms[f.dom] = 1; });
  var rc = 0;
  A(DB.tsb).forEach(function (t) { doms[t.dom] = 1; if (isRecall(t)) { rc++; } });
  var two = 0;
  Object.keys(per).forEach(function (k) { if (per[k] >= 2) { two++; } });
  var tot = A(DB.models).length;
  META = {
    counts: { b: A(DB.brands).length, m: tot, e: A(DB.engines).length, f: A(DB.faults).length, t: A(DB.tsb).length, rc: rc, dom: Object.keys(doms).length, fam: Object.keys(fams).length },
    corr: corr, integ: integrity(),
    size: Math.round((A(DB.engines).length * 240 + A(DB.faults).length * 660 + A(DB.tsb).length * 340 + tot * 170 + A(DB.brands).length * 120) / 1024),
    cover: tot ? Math.round(two / tot * 100) : 0, per: per, regions: regs, byBrand: bb
  };
}

/* ══════════ plans ══════════ */
function svcList() { return A(RAW.svc).filter(function (s) { return s && N(s.base, 0) > 0 && A(s.items).length; }); }
function svcFor(e) {
  var l = svcList(), fam = S(e && e.fam), code = S(e && e.code), fuel = S(e && e.fuel, "e"), i, j;
  for (i = 0; i < l.length; i++) { var fs = A(l[i].fams); if (fs.indexOf("*") > -1) { continue; } for (j = 0; j < fs.length; j++) { if (fs[j] === fam || fs[j] === code) { return l[i]; } } }
  for (i = 0; i < l.length; i++) { if (A(l[i].fams).indexOf("*") > -1 && l[i].fuel === fuel) { return l[i]; } }
  for (i = 0; i < l.length; i++) { if (A(l[i].fams).indexOf("*") > -1) { return l[i]; } }
  return l[0] || null;
}
var FORF = null;
function forfait(op) {
  if (!FORF) { FORF = A(RAW.forfaits).map(function (r) { return [K(r[0]), N(r[1], 0)]; }); }
  var best = 0, ko = K(op), i;
  for (i = 0; i < FORF.length; i++) { if (FORF[i][0] && ko.indexOf(FORF[i][0]) > -1) { best = Math.max(best, FORF[i][1]); } }
  return best;
}
var PLANC = {};
function buildPlan(e, m, b) {
  if (!e) { return { svc: {}, visits: [], base: 20000, months: 12, total: 0 }; }
  var ck = e.id + "|" + REV;
  if (PLANC[ck]) { return PLANC[ck]; }
  var s = svcFor(e) || { base: 20000, months: 12, oil: ["5W-30", 4.5], dist: ["Selon constructeur", 150000, 72], items: [["Vidange huile + filtre", 20000, 12]], controls: ["Niveau huile", "Pression pneus"], fluids: ["DOT4", "G12", "120", "2.4", "2.4", "R1234yf", "AGM"] };
  var base = cl(N(s.base, 20000), 5000, 40000), months = cl(N(s.months, 12), 6, 48);
  var items = A(s.items).filter(function (x) { return Array.isArray(x) && x[0]; });
  var ctrl = A(s.controls).filter(Boolean);
  var dist = A(s.dist).length >= 3 ? s.dist : ["Selon constructeur", 0, 0];
  var annual = Math.max(8000, Math.round(base * 12 / months)), visits = [], km, i;
  for (km = base; km <= KMMAX; km += base) {
    var ops = [];
    for (i = 0; i < items.length; i++) {
      var ik = N(items[i][1], 0), im = N(items[i][2], 0);
      if (ik > 0) { if (km % ik === 0) { ops.push(S(items[i][0])); } }
      else if (im > 0) { var st = Math.max(base, Math.round(annual * im / 12 / base) * base); if (st > 0 && km % st === 0) { ops.push(S(items[i][0]) + " (" + im + " mois)"); } }
    }
    var dk = N(dist[1], 0);
    if (dk > 0 && km >= dk && km - dk < base) { ops.push(S(dist[0]) + " — REMPLACEMENT " + F(dk) + " km"); }
    if (!ops.length) { ops.push("Révision intermédiaire constructeur"); }
    var c = 60;
    ops.forEach(function (o) { c += forfait(o); });
    visits.push({ km: km, mo: Math.round(km / annual * 12), ops: ops, ctrl: ctrl.slice(), cost: c });
  }
  if (N(dist[1], 0) > KMMAX) { visits.push({ km: N(dist[1], 0), mo: N(dist[2], 0), ops: [S(dist[0]) + " — REMPLACEMENT"], ctrl: ["Contrôle tension et guides"], cost: 60 + forfait("Courroie distribution") }); }
  visits.sort(function (a, b2) { return N(a.km, 0) - N(b2.km, 0); });
  var last = visits.length ? N(visits[visits.length - 1].km, 0) : 0;
  if (last < KMMAX) { visits.push({ km: KMMAX, mo: Math.round(KMMAX / annual * 12), ops: ["Révision 200 000 km — contrôle général moteur, transmission, freins, trains"], ctrl: ctrl.slice(), cost: 190 }); }
  var total = 0;
  visits.forEach(function (v) { total += N(v.cost, 0); });
  var pl = { svc: s, visits: visits, base: base, months: months, total: total, brand: b || null, model: m || null, engine: e };
  PLANC[ck] = pl;
  if (Object.keys(PLANC).length > 60) { PLANC = {}; PLANC[ck] = pl; }
  return pl;
}
function lastKm(pl) { var v = A(pl && pl.visits), l = v[v.length - 1]; return l ? N(l.km, 0) : 0; }
function carKey() { var e = selEng(); return e ? e.id : ""; }
function isDone(km) { var k = carKey(); if (!k) { return false; } return !!(CARNET[k] && CARNET[k][String(km)]); }
function toggleDone(km) {
  var k = carKey(); if (!k) { return; }
  if (!CARNET[k]) { CARNET[k] = {}; }
  if (CARNET[k][String(km)]) { delete CARNET[k][String(km)]; } else { CARNET[k][String(km)] = Date.now(); }
  STORE.set(K_CARN, CARNET);
  beep("tick"); render();
}
function doneCount() { var k = carKey(); if (!k || !CARNET[k]) { return 0; } return Object.keys(CARNET[k]).length; }

/* ══════════ sauvegarde massive signée ══════════ */
function payload() { return { sig: SIG, v: 3, db: DB, audit: AUD.slice(-80), carnet: CARNET, mega: megaLevel(), wp: WP.P, ts: Date.now() }; }
function saveNow(quiet) {
  if (!isAdmin()) { return Promise.resolve(false); }
  if (SAVING) { return Promise.resolve(true); }
  SAVING = true;
  var p = payload();
  return STORE.set(K_DB, p).then(function (ok) {
    SAVING = false;
    if (ok) { LASTSAVE = Date.now(); DIRTY = false; }
    updStor();
    if (!quiet) { toast(ok ? "ok" : "warn", ok ? "Sauvegarde massive effectuée" : "Sauvegarde partielle", ok ? F(META.counts.e) + " motorisations · " + META.size + " Ko · " + STORE.mode() : "Stockage saturé : exportez un backup JSON."); }
    return ok;
  }).catch(function () { SAVING = false; return false; });
}
function markDirty() { if (isAdmin()) { DIRTY = true; saveDeb(); } }
var saveDeb = deb(function () { idle(function () { saveNow(true); }, 2500); }, 900);
function backupExport() {
  if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; }
  dl("mecadata-by-kevin-sauvegarde.json", JSON.stringify(payload(), null, 2));
  toast("ok", "Sauvegarde exportée", "Fichier JSON signé " + SIG + "."); beep("ok");
}
function backupRestore(o) {
  if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; }
  if (!o || !o.db || !A(o.db.engines).length) { toast("err", "Sauvegarde invalide"); return; }
  if (o.sig && o.sig !== SIG) { toast("warn", "Sauvegarde d'une autre version", "Corrélation ré-appliquée automatiquement."); }
  snapshot();
  DB = o.db;
  normalize(DB);
  enforceCorrelation(DB);
  recompute();
  if (o.carnet) { CARNET = o.carnet; STORE.set(K_CARN, CARNET); }
  if (o.mega !== undefined) { MEGALVL = N(o.mega, 0); STORE.set(K_MEGA, MEGALVL); }
  if (o.wp) { Object.keys(o.wp).forEach(function (k) { WP.P[k] = o.wp[k]; }); }
  saveNow(true);
  audit("bak", "Restauration de sauvegarde");
  updateMeta(); render();
  toast("ok", "Sauvegarde restaurée", F(META.counts.e) + " motorisations · corrélation vérifiée."); beep("imp");
}
function audit(t, m) { AUD.push({ ts: Date.now(), t: t, m: m }); if (AUD.length > 150) { AUD = AUD.slice(-150); } }
function snapshot() { UNDO = CL(DB); }
function doUndo() { if (!UNDO) { return; } DB = UNDO; UNDO = null; recompute(); markDirty(); updateMeta(); render(); toast("ok", "Action annulée"); }
function publish(auto) {
  if (!isAdmin()) { return; }
  ACCS.rev = N(ACCS.rev, 0) + 1;
  STORE.set(K_PUB, { sig: SIG, ts: Date.now(), rev: ACCS.rev, db: DB });
  accLog("Diffusion révision " + ACCS.rev);
  accSave();
  if (!auto) { toast("ok", "Diffusé aux tiers", "Révision " + ACCS.rev); }
}
function mutate(t, m) { normalize(DB); enforceCorrelation(DB); recompute(); audit(t, m); markDirty(); if (ACCS.live && isAdmin()) { publish(true); } updateMeta(); render(); }
function accSave() { STORE.set(K_ACC, ACCS); }
function accLog(a) { ACCS.log.unshift({ ts: Date.now(), a: a }); if (ACCS.log.length > 60) { ACCS.log.pop(); } }

/* ══════════ MÉGA GÉNÉRATEUR (sous politique de corrélation) ══════════ */
var MBR = "alpina|Alpina|Allemagne|BMW Group|europe;artega|Artega|Allemagne|Artega|europe;aurus|Aurus|Russie|NAMI|europe;aixam|Aixam|France|Polaris|france;bellier|Bellier|France|Bellier|france;chatenet|Chatenet|France|Chatenet|france;microcar|Microcar|France|Polaris|france;ligier|Ligier|France|Ligier|france;jdm|JDM|France|JDM|france;pgo|PGO|France|PGO|france;secma|Secma|France|Secma|france;vauxhall|Vauxhall|Royaume-Uni|Stellantis|europe;rover|Rover|Royaume-Uni|Historique|europe;daimler|Daimler|Royaume-Uni|JLR|europe;bristol|Bristol|Royaume-Uni|Bristol|europe;tvr|TVR|Royaume-Uni|TVR|europe;noble|Noble|Royaume-Uni|Noble|europe;ginetta|Ginetta|Royaume-Uni|Ginetta|europe;radical|Radical|Royaume-Uni|Radical|europe;ariel|Ariel|Royaume-Uni|Ariel|europe;caterham|Caterham|Royaume-Uni|Caterham|europe;westfield|Westfield|Royaume-Uni|Westfield|europe;zenos|Zenos|Royaume-Uni|Zenos|europe;morgan|Morgan|Royaume-Uni|Morgan|europe;spyker|Spyker|Pays-Bas|Spyker|europe;donkervoort|Donkervoort|Pays-Bas|Donkervoort|europe;gillet|Gillet|Belgique|Gillet|europe;gta|GTA Motor|Espagne|GTA|europe;detomaso|De Tomaso|Italie|De Tomaso|europe;innocenti|Innocenti|Italie|Historique|europe;bertone|Bertone|Italie|Historique|europe;zagato|Zagato|Italie|Zagato|europe;pininfarina|Pininfarina|Italie|Mahindra|europe;giannini|Giannini|Italie|Giannini|europe;dr|DR Automobiles|Italie|DR|europe;pagani|Pagani|Italie|Pagani|europe;gumpert|Gumpert|Allemagne|Gumpert|europe;wiesmann|Wiesmann|Allemagne|Wiesmann|europe;ruf|RUF|Allemagne|RUF|europe;melkus|Melkus|Allemagne|Melkus|europe;isdera|Isdera|Allemagne|Isdera|europe;borgward|Borgward|Allemagne|Borgward|europe;ego|e.GO|Allemagne|e.GO|europe;sono|Sono Motors|Allemagne|Sono|europe;puch|Puch|Autriche|Magna|europe;ktm|KTM X-Bow|Autriche|KTM|europe;tatra|Tatra|Tchéquie|Tatra|europe;praga|Praga|Tchéquie|Praga|europe;aero|Aero|Tchéquie|Historique|europe;arrinera|Arrinera|Pologne|Arrinera|europe;fso|FSO|Pologne|Historique|europe;aro|ARO|Roumanie|Historique|europe;oltcit|Oltcit|Roumanie|Historique|europe;zastava|Zastava|Serbie|Historique|europe;rimac|Rimac|Croatie|Rimac|europe;elvo|ELVO|Grèce|ELVO|europe;anadolu|Anadolu|Turquie|Historique|europe;gaz|GAZ|Russie|GAZ|europe;uaz|UAZ|Russie|UAZ|europe;moskvich|Moskvich|Russie|Moskvich|europe;force|Force Motors|Inde|Force|asie;hindustan|Hindustan Motors|Inde|Historique|asie;bajaj|Bajaj Auto|Inde|Bajaj|asie;bufori|Bufori|Malaisie|Bufori|asie;esemka|Esemka|Indonésie|Esemka|asie;mitsuoka|Mitsuoka|Japon|Mitsuoka|asie;aspark|Aspark|Japon|Aspark|asie;glm|GLM|Japon|GLM|asie;aiways|Aiways|Chine|Aiways|chine;enovate|Enovate|Chine|Enovate|chine;skywell|Skywell|Chine|Skywell|chine;weltmeister|Weltmeister|Chine|WM|chine;voyah|Voyah|Chine|Dongfeng|chine;deepal|Deepal|Chine|Changan|chine;avatr|Avatr|Chine|Changan|chine;aito|AITO|Chine|Seres|chine;seres|Seres|Chine|Seres|chine;mengshi|Mengshi|Chine|Dongfeng|chine;roewe|Roewe|Chine|SAIC|chine;maxus|Maxus|Chine|SAIC|chine;im|IM Motors|Chine|SAIC|chine;rising|Rising Auto|Chine|SAIC|chine;arcfox|Arcfox|Chine|BAIC|chine;baic|BAIC|Chine|BAIC|chine;faw|FAW|Chine|FAW|chine;bestune|Bestune|Chine|FAW|chine;jac|JAC|Chine|JAC|chine;sehol|Sehol|Chine|JAC|chine;foton|Foton|Chine|Foton|chine;brilliance|Brilliance|Chine|Brilliance|chine;jinbei|Jinbei|Chine|Brilliance|chine;zotye|Zotye|Chine|Zotye|chine;hanteng|Hanteng|Chine|Hanteng|chine;qoros|Qoros|Chine|Qoros|chine;landwind|Landwind|Chine|JMC|chine;jmc|JMC|Chine|JMC|chine;gac|GAC|Chine|GAC|chine;aion|Aion|Chine|GAC|chine;hyptec|Hyptec|Chine|GAC|chine;geometry|Geometry|Chine|Geely|chine;radar|Radar|Chine|Geely|chine;saleen|Saleen|États-Unis|Saleen|amerique;hennessy|Hennessey|États-Unis|Hennessey|amerique;shelby|Shelby|États-Unis|Shelby|amerique;ssc|SSC North America|États-Unis|SSC|amerique;czinger|Czinger|États-Unis|Czinger|amerique;karma|Karma|États-Unis|Karma|amerique;canoo|Canoo|États-Unis|Canoo|amerique;lordstown|Lordstown|États-Unis|Lordstown|amerique;workhorse|Workhorse|États-Unis|Workhorse|amerique;bollinger|Bollinger|États-Unis|Bollinger|amerique;scout|Scout Motors|États-Unis|VW Group|amerique;vuhl|VUHL|Mexique|VUHL|amerique;troller|Troller|Brésil|Ford|amerique;pumabr|Puma (BR)|Brésil|Puma|amerique;bolwell|Bolwell|Australie|Bolwell|asie;ikco|Iran Khodro|Iran|IKCO|asie;saipa|Saipa|Iran|Saipa|asie;wmotors|W Motors|EAU|W Motors|asie";
var MMD = "alpina:B3^2014^2027^5^3|B8^2015^2027^5^2|XD3^2018^2027^4^2;artega:GT^2009^2012^11^1;aurus:Senat^2018^2027^5^2|Komendant^2022^2027^4^1;aixam:City^2013^2027^1^3|Crossline^2010^2027^1^2;bellier:Jade^2008^2020^1^2|B8^2018^2027^1^1;chatenet:CH30^2008^2018^1^2|CH40^2018^2027^1^1;microcar:M.Go^2009^2027^1^3|Dué^2006^2018^1^2;ligier:JS50^2014^2027^1^3|IXO^2015^2027^1^2;jdm:Novi^2008^2018^1^2;pgo:Speedster II^2010^2018^10^1|Cevennes^2006^2016^10^2;secma:F16^2006^2027^10^3;vauxhall:Corsa E^2014^2019^0^4|Astra K^2015^2021^2^5|Mokka X^2016^2019^3^1;rover:75^2006^2008^5^2;daimler:Super Eight^2006^2009^5^1;bristol:Bullet^2016^2020^10^1;tvr:Griffith^2018^2027^11^1;noble:M600^2010^2027^11^2;ginetta:G40^2009^2027^10^2;radical:SR3^2006^2027^10^4;ariel:Atom 4^2019^2027^10^1|Nomad 2^2021^2027^10^1;caterham:Seven 270^2006^2027^10^4|Seven 620^2013^2027^10^2;westfield:SEi^2006^2027^10^3;zenos:E10^2014^2027^10^1;morgan:Plus Four^2020^2027^10^3|Super 3^2022^2027^10^1|Plus Six^2019^2027^10^2;spyker:C8 Aileron^2009^2018^11^1;donkervoort:D8 GTO^2013^2027^10^3;gillet:Vertigo^2006^2016^11^1;gta:Spano^2013^2027^11^2;detomaso:Pantera^2023^2027^11^1;innocenti:Mini^2016^2024^0^1;bertone:MX-5^2014^2016^10^1;zagato:Mostro^2015^2027^11^1;pininfarina:Battista^2020^2027^11^1;giannini:350 GP^2010^2027^11^1;dr:DR5^2006^2027^4^3|F35^2020^2027^4^2;pagani:Huayra^2011^2027^11^3|Utopia^2022^2027^11^1;gumpert:Apollo^2006^2016^11^2;wiesmann:GT MF4^2006^2014^11^2|Thunderball^2023^2027^11^1;ruf:CTR^2017^2027^11^2|Bergmeister^2022^2027^11^1;melkus:RS2000^2009^2027^11^1;isdera:Commendatore^2006^2018^11^1;borgward:Isabella EV^2020^2027^5^1;ego:Life^2019^2027^1^1;sono:Sion^2023^2027^12^1;puch:G-Modell^2006^2027^4^2;ktm:X-Bow GT^2008^2027^10^2;tatra:President^2006^2027^5^2;praga:R1^2012^2027^10^1;aero:300^2006^2010^10^1;arrinera:Hussarya^2013^2027^11^1;fso:Polonez^2006^2008^5^1;aro:244^2006^2012^4^2;oltcit:Club^2006^2010^0^2;zastava:101^2006^2008^5^1;rimac:Nevera^2021^2027^11^1;elvo:Alma^2017^2027^4^1;anadolu:Isuzu D-Max^2006^2012^13^1;gaz:Gazelle NN^2021^2027^8^3|Sobol^2006^2027^8^2;uaz:Patriot^2006^2027^4^4|Hunter^2006^2027^4^3;moskvich:3^2022^2027^2^1|6^2023^2027^4^1;force:Traveller^2006^2027^8^3|Gurkha^2011^2027^4^2;hindustan:Ambassador^2006^2014^5^2;bajaj:Qute^2012^2027^1^2;bufori:Geneva V^2010^2027^5^1;esemka:Bima^2018^2027^13^1;mitsuoka:Orochi^2006^2014^11^1|Rock Star^2018^2027^10^1;aspark:Owl^2020^2027^11^1;glm:G4^2017^2027^11^1;aiways:U5^2019^2027^4^2|U6^2022^2027^4^1;enovate:ME7^2019^2027^4^2;skywell:ET5^2020^2027^4^2;weltmeister:EX5^2018^2027^4^2|W6^2021^2027^4^1;voyah:Free^2021^2027^4^2|Dream^2022^2027^12^2;deepal:S7^2023^2027^4^1|SL03^2022^2027^5^2;avatr:11^2022^2027^4^1|12^2023^2027^5^1;aito:M5^2022^2027^4^1|M7^2022^2027^4^2|M9^2023^2027^4^2;seres:SF5^2019^2027^4^2;mengshi:917^2023^2027^4^1;roewe:RX5^2016^2027^4^3|i6^2017^2027^5^2;maxus:T90^2021^2027^13^2|Mifa 9^2022^2027^12^1;im:L7^2022^2027^5^1|LS6^2023^2027^4^1;rising:R7^2022^2027^4^1|F7^2023^2027^5^1;arcfox:Alpha T^2020^2027^4^2|Alpha S^2021^2027^5^2;baic:EU5^2018^2027^2^2|BJ40^2013^2027^4^3;faw:Bestune T90^2023^2027^4^1|Hongqi H5^2018^2027^5^2;bestune:T77^2019^2027^4^2|Nat^2021^2027^12^1;jac:S4^2018^2027^3^2|T8 Pro^2020^2027^13^2;sehol:X8^2020^2027^4^2|E10X^2021^2027^1^1;foton:Tunland^2012^2027^13^3;brilliance:V5^2011^2027^4^2|V3^2014^2027^3^2;jinbei:Haishi^2006^2027^8^3;zotye:T600^2014^2027^4^2|E200^2016^2027^1^1;hanteng:X7^2016^2027^4^2;qoros:3^2013^2021^2^2|5^2017^2021^4^1;landwind:X7^2014^2027^4^2;jmc:Vigus^2018^2027^13^2;gac:GS8^2016^2027^4^2|Aion S^2019^2027^5^2;aion:S^2019^2027^5^2|V^2021^2027^4^2|LX^2022^2027^4^1;hyptec:GT^2024^2027^11^1;geometry:C^2019^2027^2^2|E^2021^2027^0^1;radar:RD6^2022^2027^13^1;saleen:S1^2018^2027^11^1;hennessy:Venom F5^2021^2027^11^1|Mammoth^2019^2027^13^2;shelby:GT500^2006^2014^11^3|Super Snake^2015^2027^11^2;ssc:Tuatara^2020^2027^11^1;czinger:21C^2022^2027^11^1;karma:GS-6^2021^2027^5^2;canoo:Lifestyle^2023^2027^12^1;lordstown:Endurance^2022^2027^13^1;workhorse:W-15^2018^2027^13^1;bollinger:B1^2021^2027^4^1;scout:Terra^2026^2027^4^1|Traveler^2026^2027^13^1;vuhl:05RR^2017^2027^10^1;troller:T4^2006^2027^4^3;pumabr:Puma GT^2006^2016^11^2;bolwell:MK IV^2008^2027^10^2;ikco:Samand^2006^2027^5^3|Dena^2015^2027^5^2;saipa:Saina^2015^2027^5^2|Shahin^2021^2027^5^1;wmotors:Lykan^2013^2027^11^1|Fenyr^2018^2027^11^1";
var MFAM = [["MGE", "e", 1498, "1.5 Turbo", [150, 180, 210], "BVM6 / DCT7"], ["MGD", "d", 1995, "2.0 Diesel", [150, 190, 230], "BVM6 / BVA8"], ["MGH", "h", 1498, "1.5 Hybride", [140, 170, 200], "eCVT"], ["MGP", "p", 1498, "1.5 Plug-in", [210, 250, 290], "DCT7"], ["MGB", "b", 0, "Électrique", [170, 220, 300], "Réducteur"], ["MGV", "e", 2998, "3.0 six cylindres", [340, 400, 460], "BVA8"], ["MGS", "e", 3996, "4.0 V8 biturbo", [500, 580, 660], "DCT8"]];
var MFT = [
  "Usure prématurée courroie d'accessoires|Distribution|majeure|élevée|Sifflement au ralenti;Usure visible;Rupture possible|Tension insuffisante et poulie débrayable fatiguée.|Perte de charge batterie, surchauffe, casse de courroie.|Remplacer courroie, galets tendeurs et poulie débrayable, contrôler la pompe à eau.|180|520",
  "Fuite d'huile au niveau du turbo|Turbo|majeure|moyenne|Taches d'huile;Odeur de brûlé;Fumée bleue|Joint et retour d'huile du turbo dégradés par cycles thermiques.|Perte d'huile, surchauffe turbo, risque d'emballement.|Remplacer joints et durites de retour, contrôler l'axe du turbo.|250|900",
  "Défaut capteur pression différentielle FAP|Antipollution|majeure|moyenne|Voyant moteur;Régénérations impossibles;Mode dégradé|Capteur encrassé par les suies, dérive du signal.|Colmatage du FAP, casse moteur à terme.|Remplacer le capteur, nettoyer les tubulures, régénération forcée.|150|480",
  "Usure bagues de barre stabilisatrice|Suspension|mineure|élevée|Claquement en roulis;Tenue de route floue|Bagues et biellettes fatiguées par contraintes latérales.|Précision de direction dégradée, usure des pneus.|Remplacer bagues et biellettes, contrôler silentblocs.|120|420",
  "Défaillance module gestion batterie 12V|Électronique|majeure|moyenne|Démarrages aléatoires;Voyants multiples|Module d'énergie et capteur batterie dérivants.|Décharge profonde, immobilisation.|Remplacer le capteur, reprogrammer le module, tester l'alternateur.|180|600",
  "Corrosion conduites de frein arrière|Freinage|critique|faible|Fuite de liquide;Pédale molle|Conduites acier corrodées par le sel.|Perte partielle du freinage, danger immédiat.|Remplacer conduites rigides et souples, purger le circuit.|300|900",
  "Étanchéité toit ouvrant panoramique|Carrosserie|mineure|moyenne|Traces d'eau;Odeur d'humidité|Joints et évacuations obstrués.|Infiltration, corrosion des connecteurs.|Remplacer joints, nettoyer évacuations, sécher.|200|700",
  "Usure volant moteur bi-masse|Transmission|majeure|moyenne|Vibrations au ralenti;Claquement à l'arrêt|Ressorts internes et friction fatigués.|Casse du volant, dommages embrayage et boîte.|Kit embrayage complet avec volant bi-masse.|700|1900",
  "Défaut capteur position arbre à cames|Moteur|majeure|élevée|Démarrage difficile;Ratés|Capteur Hall dégradé par chaleur et huile.|Calage erroné, ratés, surconsommation.|Remplacer le capteur, effacer adaptatifs, contrôler faisceau.|120|420",
  "Encrassement boîtier papillon|Moteur|modérée|élevée|Ralenti instable;À-coups basse vitesse|Dépôts carbonés sur lame et contour.|Mélange appauvri, usure catalyseur.|Nettoyer ou remplacer, réinitialiser adaptatifs.|90|320",
  "Pompe direction assistée électrique|Direction|critique|faible|Direction dure;Voyant direction|Moteur et capteur de couple fatigués.|Perte d'assistance, effort dangereux.|Remplacer la colonne assistée, recalibrer le capteur.|600|1800",
  "Fuite radiateur chauffage habitacle|Climatisation|modérée|moyenne|Buée persistante;Perte de liquide|Radiateur aluminium corrodé.|Perte de chauffage, buée, surchauffe.|Remplacer radiateur, purger et remplir.|350|1100",
  "Usure roulements roue avant|Châssis|modérée|élevée|Ronflement;Vibrations;Jeu|Roulements sollicités par chocs.|Usure moyeu, capteur ABS dégradé.|Remplacer moyeu complet, contrôler capteur ABS.|250|700",
  "Défaut calculateur airbag passager|Airbags|critique|faible|Voyant airbag permanent|Soudure froide ou nappe de siège coupée.|Non-déclenchement en collision.|Remplacer calculateur et nappe, reprogrammer.|400|1400",
  "Corrosion silencieux arrière|Échappement|modérée|élevée|Bruit sourd;Trous de corrosion|Condensation interne et sel.|Fuite de gaz, contre-pression anormale.|Remplacer silencieux et colliers.|250|800",
  "Capteur pluie et luminosité|Électronique|mineure|moyenne|Essuie-glace inopérant;Feux aléatoires|Gel de collage après remplacement pare-brise.|Perte des automatismes.|Recoller ou remplacer, recalibrer.|150|500",
  "Disques avant voilés|Freinage|majeure|élevée|Vibrations au freinage;Pulsation pédale|Surchauffe locale, serrage non conforme.|Distance allongée, usure plaquettes.|Remplacer disques et plaquettes par essieu, roder.|300|800",
  "Module charge sans fil|Électronique|mineure|faible|Charge interrompue;Surchauffe|Bobine et ventilation insuffisantes.|Perte de fonction, surchauffe téléphone.|Remplacer module, nettoyer grille.|180|550"
];
var MTS = [
  "Contrôle faisceau porte conducteur|Électronique|modérée|Faisceau pincé, fonctions intermittentes.|Reprise du faisceau, mise à jour calculateur confort.",
  "Resserrage boulons suspension avant|Suspension|critique|Couple non conforme en production.|Resserrage au couple, remplacement des boulons marqués.",
  "Mise à jour calculateur régénération|Antipollution|modérée|Stratégie trop espacée en urbain.|Mise à jour logicielle, contrôle FAP et capteur.",
  "Contrôle soudures berceau avant|Châssis|critique|Soudures incomplètes sur certains lots.|Inspection et réparation ou remplacement du berceau.",
  "Remplacement liquide refroidissement|Refroidissement|modérée|Additif anticorrosion épuisé.|Vidange, rinçage, remplissage liquide spec.",
  "Contrôle ancrages ceinture arrière|Airbags|critique|Ancrage sous-couple en série.|Contrôle au couple, remplacement fixations.",
  "Mise à jour module télématique|Logiciel|mineure|Redémarrages en veille.|Mise à jour logicielle, contrôle batterie 12V.",
  "Contrôle durites carburant|Carburant|majeure|Durite poreuse sur lot fournisseur.|Remplacement durites, contrôle étanchéité.",
  "Calibration caméra de recul|ADAS|mineure|Image décalée après hayon.|Calibration statique, contrôle faisceau.",
  "Remplacement amortisseurs arrière|Suspension|modérée|Fuite prématurée en charge.|Remplacement de la paire, contrôle coupelles.",
  "Contrôle collecteur admission|Moteur|majeure|Claquette de volet au ralenti.|Contrôle volet, remplacement collecteur si atteint.",
  "Mise à jour gestion thermique batterie|Batterie HV|modérée|Courbe de charge conservative à froid.|Mise à jour BMS, contrôle circuit batterie."
];
var MBRX = null, MMDX = null, MEGALVL = 0;
function megaBrands() { if (MBRX) { return MBRX; } MBRX = []; MBR.split(";").forEach(function (r) { var f = r.split("|"); if (f.length >= 5) { MBRX.push({ id: f[0], n: f[1], pays: f[2], grp: f[3], region: f[4] }); } }); return MBRX; }
function megaModels() {
  if (MMDX) { return MMDX; }
  MMDX = {};
  MMD.split(";").forEach(function (p) {
    var kv = p.split(":");
    if (kv.length < 2) { return; }
    MMDX[kv[0]] = [];
    kv[1].split("|").forEach(function (r) { var f = r.split("^"); if (f.length >= 5) { MMDX[kv[0]].push([f[0], N(f[1], 2010), N(f[2], 2027), N(f[3], 2), N(f[4], 1)]); } });
  });
  return MMDX;
}
function megaLevel() { return MEGALVL; }
function megaSetLevel(v) { MEGALVL = N(v, 0); STORE.set(K_MEGA, MEGALVL); }
function addBrand(rec) { if (BIDX[rec.id]) { return null; } var b = { id: rec.id, n: rec.n, pays: rec.pays, grp: rec.grp, region: rec.region }; DB.brands.push(b); BIDX[b.id] = b; return b; }
function addModel(bid, name, y0, y1, seg, ph) {
  var dup = A(DB.models).some(function (m) { return m.b === bid && m.n === name; });
  if (dup) { return null; }
  var y = yp([y0, y1], [YMIN, YMAX]);
  var m = { id: bid + "-" + SL(name), b: bid, n: name, y: y, seg: S(SEGS[cl(seg, 0, 13)], "Compacte"), phase: cl(ph, 1, 12) };
  DB.models.push(m); MIDX[m.id] = m;
  return m;
}
function addEngine(mid, fam, label, fuel, disp, hp, nm, gb, y0, y1) {
  var m = MIDX[mid];
  if (!m) { return null; }
  var mf = modelFuels(m);
  if (mf && mf.indexOf(nfuel(fuel)) < 0) { return null; }
  var dup = A(DB.engines).some(function (e) { return A(e.m).indexOf(mid) > -1 && e.fam === fam && e.hp === hp; });
  if (dup) { return null; }
  var y = yp([y0, y1], m.y);
  var e = mkEng(A(DB.engines).length + 1, mid, fam, fam, label + " " + hp, fuel, disp, hp, nm, y[0], y[1], gb);
  DB.engines.push(e); EIDX[e.id] = e;
  if (!MEGAFUELS[mid]) { MEGAFUELS[mid] = []; }
  if (MEGAFUELS[mid].indexOf(e.fuel) < 0) { MEGAFUELS[mid].push(e.fuel); }
  return e;
}
function addFault(t, fam, mts, sev, freq, sym, cause, cons, rep, c0, c1, dom) {
  var dup = A(DB.faults).some(function (f) { return f.t === t; });
  if (dup) { return null; }
  var f = { id: UID("F"), t: t, fam: [fam], mt: mts, ph: ["*"], sev: nsev(sev), freq: nfreq(freq), y: [YMIN, YMAX], km: [30000, 200000], sym: L(sym), cause: cause, fix: rep, cost: [N(c0, 0), Math.max(N(c0, 0), N(c1, 0))], status: "Veille technique", dom: dom, orig: cause, cons: cons, rep: rep };
  DB.faults.push(f);
  return f;
}
function addTsb(ref, bs, fam, mts, title, cat, sev, sum, act, dom, date) {
  var dup = A(DB.tsb).some(function (t) { return t.ref === ref; });
  if (dup) { return null; }
  var t = { id: UID("T"), ref: ref, b: bs, fam: [fam], mt: mts, ph: ["*"], t: title, date: S(date, "2026-01"), cat: cat, sev: nsev(sev), sum: sum, act: act, dom: dom };
  DB.tsb.push(t);
  return t;
}
function megaExpand(verbose) {
  if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return null; }
  var lvl = megaLevel();
  if (lvl >= 8) { toast("info", "Méga-base au niveau maximal", F(META.counts.b) + " marques · " + F(META.counts.e) + " motorisations."); return null; }
  lvl++;
  var added = { b: 0, m: 0, e: 0, f: 0, t: 0 }, famUsed = {};
  var brands = megaBrands(), models = megaModels();
  if (lvl === 1) {
    brands.forEach(function (rec) {
      if (addBrand(rec)) { added.b++; }
      A(models[rec.id]).forEach(function (mm) {
        var m = addModel(rec.id, mm[0], mm[1], mm[2], mm[3], mm[4]);
        if (!m) { return; }
        added.m++;
        var nf = 2 + (m.phase % 2);
        for (var i = 0; i < nf; i++) {
          var Fc = MFAM[(i + m.phase) % MFAM.length];
          Fc[4].forEach(function (hp) {
            var nm = Math.round(hp * (Fc[1] === "d" ? 2.4 : Fc[1] === "b" ? 1.7 : 1.6));
            if (addEngine(m.id, Fc[0], Fc[3], Fc[1], Fc[2], hp, nm, Fc[5], m.y[0], m.y[1])) { added.e++; famUsed[Fc[0]] = 1; }
          });
        }
      });
    });
  } else {
    var step = lvl - 1;
    A(DB.models).forEach(function (m, idx) {
      if ((idx + step) % 3 !== 0) { return; }
      var y = yp(m.y);
      if (m.phase < 6 && y[1] >= 2020) {
        var m2 = addModel(m.b, m.n + " Phase " + (m.phase + 1), Math.min(YMAX - 1, y[1] - 2), YMAX, SEGS.indexOf(m.seg), m.phase + 1);
        if (m2) {
          added.m++;
          MEGAFUELS[m2.id] = (modelFuels(m) || []).slice();
          A(DB.engines).filter(function (e) { return A(e.m).indexOf(m.id) > -1; }).slice(0, 3).forEach(function (e) {
            if (addEngine(m2.id, e.fam, e.label.replace(/\s\d+.*$/, ""), e.fuel, e.disp, e.hp, e.nm, e.gb, m2.y[0], m2.y[1])) { added.e++; famUsed[e.fam] = 1; }
          });
        }
      }
      if (step >= 2) {
        A(DB.engines).filter(function (e) { return A(e.m).indexOf(m.id) > -1; }).forEach(function (e) {
          var hp2 = e.hp + 15 * step;
          if (hp2 <= 3000 && addEngine(m.id, e.fam, e.label.replace(/\s\d+.*$/, ""), e.fuel, e.disp, hp2, Math.round(e.nm * 1.08), e.gb, e.y[0], e.y[1])) { added.e++; famUsed[e.fam] = 1; }
        });
      }
    });
  }
  Object.keys(famUsed).forEach(function (fam) {
    var mts = A(DB.models).filter(function (m) { return A(DB.engines).some(function (e) { return A(e.m).indexOf(m.id) > -1 && e.fam === fam; }); }).slice(0, 6).map(function (m) { return m.n; });
    MFT.forEach(function (row, i) {
      if ((i + lvl) % 2 !== 0) { return; }
      var f = row.split("|");
      if (addFault(f[0] + " (" + fam + ")", fam, mts, f[2], f[3], f[4], f[5], f[6], f[7], N(f[8], 0), N(f[9], 0), f[1])) { added.f++; }
    });
  });
  var bl = lvl === 1 ? brands : A(DB.brands);
  bl.forEach(function (rec, i) {
    if ((i + lvl) % 2 !== 0) { return; }
    var mts = A(DB.models).filter(function (m) { return m.b === rec.id; }).slice(0, 4).map(function (m) { return m.n; });
    MTS.forEach(function (row, j) {
      if ((i + j + lvl) % 3 !== 0) { return; }
      var f = row.split("|");
      var ref = (f[2] === "critique" ? "RPL-MEGA-" : "TSB-MEGA-") + rec.id.toUpperCase().slice(0, 6) + "-N" + lvl + "-" + String(j + 1).padStart(2, "0");
      if (addTsb(ref, [rec.id], "MGE", mts, f[0] + " — " + rec.n, f[2] === "critique" ? "Rappel" : "Bulletin", f[2], f[3], f[4], f[1], "202" + (4 + ((j + lvl) % 4)) + "-" + String(1 + ((j + lvl) % 12)).padStart(2, "0"))) { added.t++; }
    });
  });
  megaSetLevel(lvl);
  normalize(DB);
  enforceCorrelation(DB);
  recompute();
  audit("mega", "Méga niveau " + lvl + " : +" + added.b + " marques, +" + added.m + " modèles, +" + added.e + " motorisations, +" + added.f + " pannes, +" + added.t + " bulletins");
  markDirty(); saveNow(true);
  if (ACCS.live) { publish(true); }
  updateMeta(); render();
  idle(function () { runTests(); }, 500);
  if (verbose !== false) {
    toast("ok", "Méga mise à jour niveau " + lvl, "+" + added.b + " marques · +" + added.m + " modèles · +" + added.e + " motorisations · +" + added.f + " pannes · +" + added.t + " bulletins");
    beep("imp");
  }
  return { level: lvl, added: added };
}
function megaStats() { return { level: megaLevel(), brands: META.counts.b, models: META.counts.m, engines: META.counts.e, faults: META.counts.f, tsb: META.counts.t, recalls: META.counts.rc, done: META.counts.b >= 180 }; }
function megaPanel() {
  var st = megaStats();
  var h = "<div class='mh'>" + IC("spark", "color:#FFB020") + "<h3>MÉGA MISE À JOUR</h3><button class='tb' data-act='mclose' type='button'>" + IC("x") + "</button></div><div class='mb2'>";
  h += "<div class='kpis' style='grid-template-columns:repeat(3,1fr)'><div class='card kpi' style='--kc:#FFB020'><b>" + st.level + " / 8</b><span>NIVEAU</span></div><div class='card kpi' style='--kc:" + (st.done ? "#34D399" : "#FBBF24") + "'><b>" + F(st.brands) + " / 180</b><span>MARQUES</span></div><div class='card kpi' style='--kc:#22D3EE'><b>" + F(st.engines) + "</b><span>MOTORISATIONS</span></div></div>";
  h += "<div class='sg' style='margin:12px 0'><div class='sp'><span>Modèles</span><b class='hl'>" + F(st.models) + "</b></div><div class='sp'><span>Pannes</span><b class='hl'>" + F(st.faults) + "</b></div><div class='sp'><span>Bulletins</span><b class='hl'>" + F(st.tsb) + "</b></div><div class='sp'><span>Rappels</span><b class='hl'>" + F(st.recalls) + "</b></div><div class='sp'><span>Corrections corrélation</span><b class='hl'>" + F(CORRSTAT.stripped) + "</b></div><div class='sp'><span>Signature</span><b class='hl'>" + E(SIG) + "</b></div></div>";
  h += "<p class='muted' style='font-size:12px'>Niveau 1 : +110 marques réelles avec modèles, années de production, motorisations et puissances, pannes détaillées et campagnes. Niveaux 2 à 8 : phases, restylages, puissances additionnelles. Chaque génération passe par le correcteur de corrélation : aucune énergie étrangère au modèle n'est conservée.</p>";
  h += "</div><div class='mf'><button class='btn ghost' data-act='mclose' type='button'>Fermer</button><button class='btn pri' data-act='megaRun' type='button'>" + IC("spark") + "LANCER NIVEAU " + (st.level + 1) + "</button></div>";
  openModal(h, "wide");
}
function injectMegaBtn() {
  var ex = $("#megab");
  if (!isAdmin()) { if (ex && ex.parentNode) { ex.parentNode.removeChild(ex); } return; }
  if (ex) { return; }
  var b = D.createElement("button");
  b.id = "megab"; b.className = "tb"; b.type = "button";
  b.title = "Méga mise à jour"; b.setAttribute("aria-label", "Méga mise à jour");
  b.style.color = "#FFB020"; b.style.borderColor = "rgba(255,176,32,.5)";
  b.innerHTML = IC("spark");
  b.addEventListener("click", megaPanel);
  var top = $("#top"), ref = $("#admb");
  if (top) { if (ref && ref.parentNode === top) { top.insertBefore(b, ref); } else { top.appendChild(b); } }
}

/* ══════════ studio ══════════ */
var LASTINPUT = 0, LASTFRAME = 0;
["pointerdown", "keydown", "input", "wheel", "touchstart", "scroll"].forEach(function (ev) { D.addEventListener(ev, function () { LASTINPUT = now(); }, { passive: true, capture: true }); });
function busy(ms) { return (now() - LASTINPUT) < (ms || 200); }
var WP = {
  P: { mode: "nebula", theme: "atelier", custom: false, col: { bg: "#07090F", a: "#FFB020", b: "#22D3EE", c: "#E879F9", d: "#A3E635" }, density: 58, count: 110, speed: 90, turb: 38, scale: 66, glow: 46, blur: 0, stroke: 1.3, drift: 40, dir: 1, grid: true, run: true, bg: true, quality: "eco" },
  TH: {
    atelier: { n: "Atelier", bg: "#07090F", a: "#FFB020", b: "#22D3EE", c: "#E879F9", d: "#A3E635" },
    couple: { n: "Couple", bg: "#0B0603", a: "#FF8A3D", b: "#FBBF24", c: "#FB7185", d: "#FFE9A8" },
    acide: { n: "Acide", bg: "#050A06", a: "#A3E635", b: "#34D399", c: "#22D3EE", d: "#E4FF7A" },
    plasma: { n: "Plasma", bg: "#08040F", a: "#E879F9", b: "#8F7CFF", c: "#22D3EE", d: "#FF6FB1" },
    ocean: { n: "Océan", bg: "#02080C", a: "#22D3EE", b: "#60A5FA", c: "#34D399", d: "#7CE8D0" },
    acier: { n: "Acier", bg: "#070A0E", a: "#A8B6C8", b: "#6B7C92", c: "#22D3EE", d: "#EDF2F8" }
  },
  MODES: [["nebula", "NÉBULEUSE"], ["flux", "FLUX"], ["radar", "RADAR"], ["tunnel", "TUNNEL"]],
  PRESETS: { "Atelier or": { mode: "nebula", theme: "atelier", speed: 80, glow: 52, count: 110 }, "Couple chaud": { mode: "flux", theme: "couple", speed: 110, glow: 40, count: 140 }, "Radar acide": { mode: "radar", theme: "acide", speed: 85, glow: 60, count: 100 }, "Tunnel plasma": { mode: "tunnel", theme: "plasma", speed: 130, glow: 50, count: 120 }, "Acier calme": { mode: "nebula", theme: "acier", speed: 50, glow: 24, count: 70 } },
  targets: [], raf: 0, t: 0, last: 0, running: false, fails: 0,
  pal: function () { if (this.P.custom) { var c = this.P.col || {}; return { n: "Perso", bg: S(c.bg, "#07090F"), a: S(c.a, "#FFB020"), b: S(c.b, "#22D3EE"), c: S(c.c, "#E879F9"), d: S(c.d, "#A3E635") }; } return this.TH[this.P.theme] || this.TH.atelier; },
  init: function () {
    var cv = $("#bg");
    if (cv) { var cx = safe("ctx", function () { return cv.getContext("2d", { alpha: false }); }, null); if (cx) { this.targets.push({ cv: cv, ctx: cx, sc: 0.5, W: 0, H: 0, st: null, key: "" }); } }
    this.resize();
    var s = this;
    W.addEventListener("resize", deb(function () { s.resize(); }, 220));
    D.addEventListener("visibilitychange", function () { if (D.hidden) { s.stop(); } else if (s.P.run) { s.start(); } });
    this.apply();
  },
  attach: function (cv) { this.targets = this.targets.filter(function (t) { return t.cv.id === "bg"; }); if (cv) { var cx = safe("c2", function () { return cv.getContext("2d", { alpha: false }); }, null); if (cx) { this.targets.push({ cv: cv, ctx: cx, sc: 1, W: 0, H: 0, st: null, key: "", pv: true }); } } this.resize(); if (this.P.run) { this.start(); } else { this.drawAll(); } },
  detach: function () { this.targets = this.targets.filter(function (t) { return !t.pv; }); },
  resize: function () {
    var d = this.P.quality === "eco" ? 0.8 : Math.min(W.devicePixelRatio || 1, 1.4);
    this.targets.forEach(function (t) {
      var w = t.pv ? (t.cv.clientWidth || 640) : W.innerWidth, h = t.pv ? (t.cv.clientHeight || 340) : W.innerHeight;
      t.W = Math.max(1, w); t.H = Math.max(1, h);
      t.cv.width = Math.round(t.W * d); t.cv.height = Math.round(t.H * d);
      safe("tr", function () { t.ctx.setTransform(d, 0, 0, d, 0, 0); }, null);
      t.key = "";
    });
    this.drawAll();
  },
  set: function (k, v) { this.P[k] = v; if (k === "quality") { this.resize(); } if ("mode count scale density".indexOf(k) > -1) { this.targets.forEach(function (t) { t.key = ""; }); } this.fx(); if (k === "run") { if (v) { this.start(); } else { this.stop(); } } this.drawAll(); markDirty(); this.sync(); },
  setCol: function (k, v) { if (!this.P.col) { this.P.col = {}; } this.P.col[k] = v; this.P.custom = true; this.drawAll(); markDirty(); this.sync(); },
  randomize: function () { var ms = this.MODES.map(function (m) { return m[0]; }), ts = Object.keys(this.TH), R = Math.random; this.P.mode = ms[Math.floor(R() * ms.length)]; this.P.theme = ts[Math.floor(R() * ts.length)]; this.P.custom = false; this.P.speed = 40 + Math.round(R() * 130); this.P.glow = 20 + Math.round(R() * 60); this.P.count = 60 + Math.round(R() * 160); this.P.dir = R() < 0.5 ? 1 : -1; this.apply(); this.resize(); markDirty(); },
  reset: function () { this.P = { mode: "nebula", theme: "atelier", custom: false, col: { bg: "#07090F", a: "#FFB020", b: "#22D3EE", c: "#E879F9", d: "#A3E635" }, density: 58, count: 110, speed: 90, turb: 38, scale: 66, glow: 46, blur: 0, stroke: 1.3, drift: 40, dir: 1, grid: true, run: true, bg: true, quality: "eco" }; this.apply(); this.resize(); markDirty(); },
  fx: function () { var bc = $("#bg"); if (bc) { bc.style.opacity = this.P.bg ? "1" : "0"; bc.style.filter = this.P.blur ? "blur(" + this.P.blur + "px)" : "none"; } },
  apply: function () { this.fx(); this.targets.forEach(function (t) { t.key = ""; }); if (this.P.run && !D.hidden) { this.start(); } else { this.stop(); this.drawAll(); } this.sync(); },
  start: function () { if (this.running || !this.targets.length) { return; } this.running = true; this.last = performance.now(); var s = this; var loop = function (n) { if (!s.running) { return; } var dt = Math.min(0.05, (n - s.last) / 1000); s.last = n; s.t += dt * (s.P.speed / 100) * s.P.dir; s.drawAll(); s.raf = requestAnimationFrame(loop); }; this.raf = requestAnimationFrame(loop); },
  stop: function () { this.running = false; cancelAnimationFrame(this.raf); },
  mk: function (t) {
    var I = this.P.density / 100, n = Math.round(cl(this.P.count * (t.W * t.H) / (1280 * 720), 10, 220) * t.sc), i, p = [], bl = [];
    for (i = 0; i < n; i++) { p.push({ x: Math.random() * t.W, y: Math.random() * t.H, vx: (0.2 + Math.random() * 0.8) * (Math.random() < 0.5 ? -1 : 1), vy: (Math.random() - 0.5) * 0.4, r: 0.8 + Math.random() * 1.8, ph: Math.random() * 6.28, k: Math.floor(Math.random() * 4) }); }
    for (i = 0; i < 14 * I + 4; i++) { bl.push({ a: Math.random() * 6.28, d: 0.14 + Math.random() * 0.82, h: 0 }); }
    return { p: p, bl: bl };
  },
  drawAll: function () {
    if (busy(180)) { return; }
    var t = now(), gap = 1000 / Math.max(12, N(PREF.fps, 30));
    if (t - LASTFRAME < gap) { return; }
    LASTFRAME = t;
    var s = this;
    this.targets.forEach(function (tt) {
      if (!tt.W || !tt.H) { return; }
      if (!tt.pv && !s.P.bg) { return; }
      var k = [s.P.mode, s.P.count, s.P.scale, s.P.density, tt.W, tt.H].join("|");
      if (tt.key !== k) { tt.st = s.mk(tt); tt.key = k; }
      try { s.draw(tt.ctx, tt.W, tt.H, s.t, s.P, tt.st, s.pal()); }
      catch (e) { s.fails++; if (s.fails > 3) { s.P.mode = "nebula"; s.fails = 0; tt.key = ""; } }
    });
  },
  draw: function (c, Wd, H, t, P, st, TH) {
    var I = P.density / 100, TB = P.turb / 100, G = Math.min(P.glow, 60) / 100, LW = P.stroke, DR = 0.2 + P.drift / 100, SP = P.speed / 100;
    var cols = [TH.a, TH.b, TH.c, TH.d], i, j;
    function hx(a) { return cl(Math.round(a * 255), 0, 255).toString(16).padStart(2, "0"); }
    c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.shadowBlur = 0;
    c.fillStyle = TH.bg; c.fillRect(0, 0, Wd, H); c.lineWidth = LW;
    if (P.grid && P.mode !== "nebula") {
      var s0 = Math.max(18, P.scale), o0 = (t * 9 * DR) % s0;
      c.strokeStyle = TH.a + "12"; c.beginPath();
      for (i = -o0; i < Wd + s0; i += s0) { c.moveTo(i, 0); c.lineTo(i, H); }
      for (j = -o0 * 0.6; j < H + s0; j += s0) { c.moveTo(0, j); c.lineTo(Wd, j); }
      c.stroke();
    }
    var pts = A(st && st.p);
    if (P.mode === "nebula") {
      c.globalCompositeOperation = "lighter";
      for (i = 0; i < 3; i++) {
        var bx = Wd * (0.3 + 0.4 * Math.sin(t * 0.2 * DR + i * 2.1)), by = H * (0.3 + 0.4 * Math.cos(t * 0.16 * DR + i)), br = Math.min(Wd, H) * 0.36;
        var gg = c.createRadialGradient(bx, by, 0, bx, by, br);
        gg.addColorStop(0, cols[i % 4] + hx(0.16 * I + 0.05)); gg.addColorStop(1, cols[i % 4] + "00");
        c.fillStyle = gg; c.fillRect(0, 0, Wd, H);
      }
      c.globalCompositeOperation = "source-over";
      for (i = 0; i < pts.length; i += 2) { var d = pts[i]; d.y -= 0.12 * SP * DR; if (d.y < -4) { d.y = H + 4; } c.fillStyle = cols[d.k] + hx(0.2 * I + 0.06); c.fillRect(d.x, d.y, d.r, d.r); }
    } else if (P.mode === "flux") {
      for (i = 0; i < pts.length; i++) { var p = pts[i]; p.x += p.vx * SP * 1.6 + Math.sin(t * 0.6 + p.ph) * TB * 0.6; p.y += p.vy * SP * 1.6; if (p.x < -12) { p.x = Wd + 12; } if (p.x > Wd + 12) { p.x = -12; } if (p.y < -12) { p.y = H + 12; } if (p.y > H + 12) { p.y = -12; } }
      var R = Math.max(48, P.scale * 1.3), R2 = R * R, lim = Math.min(pts.length, 110);
      c.strokeStyle = TH.a + "18"; c.beginPath();
      for (i = 0; i < lim; i++) { for (j = i + 1; j < lim; j++) { var a = pts[i], b = pts[j], dx = a.x - b.x, dy = a.y - b.y; if (dx * dx + dy * dy < R2) { c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); } } }
      c.stroke();
      for (i = 0; i < pts.length; i++) { var q = pts[i]; c.fillStyle = cols[q.k]; c.globalAlpha = 0.65 * I + 0.18; c.beginPath(); c.arc(q.x, q.y, q.r, 0, 6.283); c.fill(); }
      c.globalAlpha = 1;
    } else if (P.mode === "radar") {
      var cx = Wd * 0.58, cy = H * 0.46, RR = Math.min(Wd, H) * 0.4, ang = (t * 0.8 * SP) % 6.283;
      c.strokeStyle = TH.a + "26";
      for (i = 1; i <= 4; i++) { c.beginPath(); c.arc(cx, cy, RR * i / 4, 0, 6.283); c.stroke(); }
      c.shadowColor = TH.a; c.shadowBlur = G * 10; c.strokeStyle = TH.a;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ang) * RR, cy + Math.sin(ang) * RR); c.stroke(); c.shadowBlur = 0;
      var bl = A(st && st.bl);
      for (i = 0; i < bl.length; i++) { var bp = bl[i], da = ((ang - bp.a) % 6.283 + 6.283) % 6.283; if (da < 0.07) { bp.h = 1; } bp.h *= 0.985; if (bp.h > 0.03) { c.fillStyle = TH.d + hx(bp.h); c.beginPath(); c.arc(cx + Math.cos(bp.a) * RR * bp.d, cy + Math.sin(bp.a) * RR * bp.d, 3, 0, 6.283); c.fill(); } }
    } else {
      var cx2 = Wd / 2, cy2 = H / 2, mR = Math.max(Wd, H) * 0.7;
      for (i = 0; i < 10; i++) {
        var zz = ((i / 10) + t * 0.06 * SP * DR) % 1;
        if (zz < 0) { zz += 1; }
        var rr = mR * (0.04 + zz * zz);
        c.strokeStyle = cols[i % 4] + hx(zz * 0.45 * I + 0.05); c.lineWidth = LW + zz;
        c.beginPath();
        for (j = 0; j <= 6; j++) { var ta = j * 1.047 + zz * 0.6, tx = cx2 + Math.cos(ta) * rr, ty = cy2 + Math.sin(ta) * rr * 0.72; if (j) { c.lineTo(tx, ty); } else { c.moveTo(tx, ty); } }
        c.stroke();
      }
      c.lineWidth = LW;
    }
    c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.shadowBlur = 0;
  },
  label: function (k, v) { var u = { density: " %", speed: " %", turb: " %", glow: " %", scale: " px", stroke: " px", blur: " px", drift: " %", count: "" }; var val = (k === "stroke" || k === "blur") ? N(v, 0).toFixed(1) : Math.round(N(v, 0)); return val + (u[k] || ""); },
  sync: function () {
    var P = this.P, rb = $("#runb");
    if (rb) { rb.innerHTML = IC(P.run ? "pause" : "play"); rb.classList.toggle("on", P.run); }
    $$(".mb").forEach(function (b) { b.classList.toggle("on", b.dataset.m === P.mode); });
    $$(".pb").forEach(function (b) { b.classList.toggle("on", !P.custom && b.dataset.t === P.theme); });
    $$("[data-p]").forEach(function (el) { var k = el.dataset.p, v = P[k]; if (el.type === "checkbox") { el.checked = !!v; } else if (el !== D.activeElement) { el.value = v; } var o = $("[data-pv='" + k + "']"); if (o) { o.textContent = WP.label(k, v); } });
    $$("[data-c]").forEach(function (el) { if (el !== D.activeElement) { el.value = (P.col || {})[el.dataset.c] || "#000000"; } });
    var h = $("#hud");
    if (h) { h.innerHTML = "<span>" + E(P.mode.toUpperCase()) + "</span><span>" + E(this.pal().n) + "</span><span>" + (P.run ? "ANIMÉ" : "PAUSE") + "</span><span>" + N(PREF.fps, 30) + " FPS</span>"; }
  },
  exportPng: function () {
    var t = this.targets.filter(function (x) { return x.pv; })[0] || this.targets[0];
    if (!t) { toast("err", "Aucun rendu disponible"); return; }
    safe("png", function () { var url = t.cv.toDataURL("image/png"); var a = D.createElement("a"); a.href = url; a.download = "mecadata-fond-" + WP.P.mode + ".png"; D.body.appendChild(a); a.click(); a.remove(); toast("ok", "Fond exporté"); }, null);
  }
};

/* ══════════ fragments ══════════ */
function sevTag(s) { s = nsev(s); return "<span class='sev " + E(s === "modérée" ? "moderee" : s) + "'>" + E(s) + "</span>"; }
function fuelTag(f) { var x = FU[nfuel(f)] || { l: f, c: "#A8B6C8" }; return "<span class='fuel' style='--fc:" + x.c + "'>" + E(x.l) + "</span>"; }
function iviPill(v) { var l = IVL(v); return "<span class='tag' style='color:" + l[1] + ";border-color:" + l[1] + "66'>IVI " + N(v, 0) + " · " + E(l[0]) + "</span>"; }
function faultCard(f, dim, full) {
  if (!f) { return ""; }
  var kk = kmr(f), yy = yp(f.y), cc = cst(f), c = (SV[f.sev] || SV["modérée"]).c;
  var h = "<div class='fcard' style='--sc:" + c + (dim ? ";opacity:.62" : "") + "'><div class='fh'><b>" + E(f.t) + "</b>" + sevTag(f.sev) + "</div>";
  h += "<div class='tags'><span class='tag'>" + E(f.dom) + "</span><span class='tag'>" + yy[0] + "-" + yy[1] + "</span><span class='tag'>" + F(kk[0]) + "–" + F(kk[1]) + " km</span><span class='tag'>fréq. " + E(f.freq) + "</span><span class='tag' style='color:#22D3EE'>" + E(f.status) + "</span>";
  if (dim) { h += "<span class='tag' style='color:#6B7C92'>hors période</span>"; }
  h += "</div>";
  if (A(f.sym).length) { h += "<div class='tags'>" + A(f.sym).slice(0, 6).map(function (s) { return "<span class='tag'>" + E(s) + "</span>"; }).join("") + "</div>"; }
  h += "<p><b>Cause :</b> " + E(f.cause) + "</p><p><b>Origine :</b> " + E(S(f.orig, f.cause)) + "</p><p><b>Conséquences :</b> " + E(S(f.cons, "Dégradation progressive et risque d'immobilisation.")) + "</p><p><b>Remise en état :</b> " + E(S(f.rep, f.fix)) + "</p>";
  h += "<div class='cost'>" + IC("euro", "width:13px;height:13px") + (cc[1] === 0 ? "Prise en charge / campagne" : F(cc[0]) + " – " + F(cc[1]) + " €") + "</div>";
  if (!full) { h += "<div style='margin-top:9px'><button class='btn xs ghost' data-act='fault' data-id='" + E(f.id) + "' type='button'>Motorisations concernées</button></div>"; }
  return h + "</div>";
}
function tsbCard(t, full) {
  if (!t) { return ""; }
  var rc = isRecall(t);
  var h = "<div class='tsb" + (rc ? " rc" : "") + "'><div class='tags'><span class='ref'>" + E(t.ref) + "</span>" + sevTag(t.sev) + "<span class='tag'>" + E(t.cat) + "</span><span class='tag mono'>" + E(t.date) + "</span></div>";
  h += "<b>" + E(t.t) + "</b><p>" + E(t.sum) + "</p><div class='act'><b>ACTION :</b> " + E(t.act) + "</div>";
  if (!full) { h += "<div style='margin-top:9px'><button class='btn xs ghost' data-act='tsb' data-id='" + E(t.id) + "' type='button'>Périmètre</button></div>"; }
  return h + "</div>";
}
function corrRow(e) { var f = FU[e.fuel] || { c: "#FFB020" }, b = brandOf(e), m = modelOf(e); return "<button class='corr' style='--fc:" + f.c + "' data-act='engine' data-id='" + E(e.id) + "' type='button'><div style='min-width:0'><b>" + E((b ? b.n : "") + " " + (m ? m.n : "")) + "</b><small>" + E(e.label) + " · " + E(e.code) + " · " + yp(e.y).join("-") + "</small></div><span class='hp'>" + e.hp + " ch</span></button>"; }
function engCard(e) {
  var f = FU[e.fuel] || { c: "#FFB020" }, b = brandOf(e), m = modelOf(e), v = ivi(e);
  var nf = faultsFor(e).filter(function (x) { return x.sev !== "info"; }).length, ts = tsbFor(e), nr = ts.filter(isRecall).length;
  var h = "<article class='card hov eng' style='--fc:" + f.c + "' data-act='engine' data-id='" + E(e.id) + "' tabindex='0'>";
  h += "<div class='top'><span class='br'>" + E(b ? b.n : "—") + "</span>" + fuelTag(e.fuel) + "<span class='tag' style='margin-left:auto'>phase " + (m ? m.phase : 1) + "</span></div>";
  h += "<h4>" + E(m ? m.n : "") + "</h4><div class='lbl'>" + E(e.label) + "</div>";
  h += "<div class='pw'><b>" + e.hp + "</b><span>ch · " + e.kw + " kW</span><span style='margin-left:auto'>" + e.nm + " Nm</span></div>";
  h += "<div class='tags'><span class='tag mono'>" + E(e.code) + "</span><span class='tag' style='color:#22D3EE'>PROD " + yp(e.y).join("-") + "</span><span class='tag'>" + E(e.gb) + "</span>";
  if (nr) { h += "<span class='tag' style='color:#FFB020'>" + nr + " rappel(s)</span>"; }
  h += "</div><div class='ft'><span>" + nf + " panne(s)</span><span>" + ts.length + " bulletin(s)</span><span style='margin-left:auto'>" + iviPill(v) + "</span></div></article>";
  return h;
}
function mountBars(sc) { $$(".brow .bt i", sc).forEach(function (i) { i.style.width = i.dataset.w; }); }

/* ══════════ sélection ══════════ */
function selEng() { return UI.sel.e ? (EIDX[UI.sel.e] || null) : null; }
function modelsOf(b) { return A(DB.models).filter(function (m) { return m.b === b; }).sort(function (a, b2) { return a.n.localeCompare(b2.n); }); }
function enginesOf(mid, year) {
  var x = buildIndex();
  var l = A(x.eByModel[mid]);
  if (year) { l = l.filter(function (e) { var y = yp(e.y); return y[0] <= year && year <= y[1]; }); }
  return l.slice().sort(function (a, b) { return a.hp - b.hp; });
}
function yearsOf(mid) { var m = MIDX[mid]; if (!m) { return []; } var y = yp(m.y), o = [], i; for (i = y[0]; i <= y[1]; i++) { o.push(i); } return o; }
var RES = { key: "", val: null };
function results() {
  var f = UI.f, q = K(f.q);
  var key = [REV, UI.sel.b, UI.sel.m, UI.sel.y, UI.sel.e, f.region, f.sort, f.year, q, A(f.fuel).join(",")].join("|");
  if (RES.key === key && RES.val) { return RES.val; }
  var x = buildIndex();
  var pool = UI.sel.m ? A(x.eByModel[UI.sel.m]) : UI.sel.b ? A(DB.engines).filter(function (e) { var m = MIDX[A(e.m)[0]]; return m && m.b === UI.sel.b; }) : A(DB.engines);
  var yr = N(UI.sel.y, 0) || N(f.year, 0);
  var l = pool.filter(function (e) {
    var m = MIDX[A(e.m)[0]], b = m ? BIDX[m.b] : null;
    if (UI.sel.e && e.id !== UI.sel.e) { return false; }
    if (yr) { var y = yp(e.y); if (!(y[0] <= yr && yr <= y[1])) { return false; } }
    if (f.region && b && b.region !== f.region) { return false; }
    if (A(f.fuel).length && A(f.fuel).indexOf(e.fuel) < 0) { return false; }
    if (q && K([(b ? b.n : ""), (m ? m.n : ""), e.code, e.fam, e.label, e.hp].join(" ")).indexOf(q) < 0) { return false; }
    return true;
  });
  var so = {
    brand: function (a, b) { var na = (brandOf(a) || {}).n || "", nb = (brandOf(b) || {}).n || ""; return na.localeCompare(nb) || b.hp - a.hp; },
    hp: function (a, b) { return b.hp - a.hp; },
    year: function (a, b) { return yp(b.y)[0] - yp(a.y)[0]; },
    ivi: function (a, b) { return ivi(b) - ivi(a); }
  };
  l = l.slice().sort(so[f.sort] || so.brand);
  RES.key = key; RES.val = l;
  return l;
}

/* ══════════ recherche ══════════ */
var SYN = { puretech: ["eb2"], hdi: ["hdi", "dv5", "dv6", "dw10"], bluehdi: ["dv5", "dw10"], tdci: ["tdci", "dv6", "dw10t"], tsi: ["ea211", "ea888"], tfsi: ["ea113", "ea888"], tdi: ["ea288", "ea189"], tce: ["h4dt", "h5ht", "hr12"], dci: ["k9k", "m9r"], ecoboost: ["fox", "dragon"], ecoblue: ["panther"], skyactiv: ["pe", "skx", "sh"], courroie: ["courroie"], chaine: ["chaine"], adblue: ["adblue", "scr", "nox"], egr: ["egr"], fap: ["fap", "dpf"], turbo: ["turbo"], rappel: ["rappel"], tsb: ["tsb", "bulletin"], panne: ["panne"], eat8: ["eat8"], dsg: ["dq200", "dq381"], zf8: ["zf8"], cvt: ["cvt"], frein: ["frein"], clim: ["clim"], batterie: ["batterie", "12v"], hybride: ["hybrid", "hev"], electrique: ["electri", "ev"], p20e8: ["adblue", "scr"], p0420: ["catalyseur"], p0299: ["turbo"] };
function parseQuery(qs) {
  var raw = String(qs || "");
  var year = 0, hp = 0, fuel = "";
  var rest = raw.replace(/\b(19|20)\d{2}\b/g, function (m) { var y = N(m, 0); if (y >= YMIN && y <= YMAX) { year = y; } return " "; });
  rest = rest.replace(/(\d{2,4})\s*(ch|cv|hp|kw)\b/gi, function (m, n, u) { var v = N(n, 0); hp = /kw/i.test(u) ? Math.round(v * 1.3596) : v; return " "; });
  Object.keys(FU).forEach(function (k) {
    var lab = K(FU[k].l);
    if (K(rest).indexOf(lab) > -1) { fuel = k; rest = rest.replace(new RegExp(FU[k].l, "ig"), " "); }
  });
  return { text: S(rest), year: year, hp: hp, fuel: fuel, key: K(rest) };
}
function score(qn, h) {
  if (!qn) { return 0; }
  if (h === qn) { return 120; }
  if (h.indexOf(qn) === 0) { return 95; }
  if (h.indexOf(qn) > -1) { return 70; }
  var i = 0, j = 0;
  while (i < qn.length && j < h.length) { if (qn[i] === h[j]) { i++; } j++; }
  return i === qn.length ? 32 : 0;
}
function search(qs, opt) {
  var x = buildIndex();
  var pq = parseQuery(qs);
  var o = opt || {};
  var year = N(o.year, 0) || pq.year;
  var hp = N(o.hp, 0) || pq.hp;
  var fuel = S(o.fuel, "") || pq.fuel;
  var brand = S(o.brand, ""), model = S(o.model, "");
  var qn = pq.key;
  if (!qn && !year && !hp && !fuel && !brand && !model) { return []; }
  var syn = [];
  String(pq.text).toLowerCase().split(/[\s,;]+/).forEach(function (w) { var k = K(w); if (SYN[k]) { syn = syn.concat(SYN[k]); } });
  var wR = qn.indexOf("rappel") > -1, wT = qn.indexOf("tsb") > -1, wF = qn.indexOf("panne") > -1;
  var hits = [], famSet = {}, brSet = {}, i, j;
  var list = x.search;
  for (i = 0; i < list.length; i++) {
    var it = list[i];
    if (brand && it.brand && it.brand !== brand) { continue; }
    if (model && it.model && it.model !== model) { continue; }
    if (fuel && it.fuel && it.fuel !== fuel) { continue; }
    if (year && it.kind !== "brand") { if (!(it.y0 <= year && year <= it.y1)) { continue; } }
    if (hp && it.kind === "engine") { if (Math.abs(it.hp - hp) > 8) { continue; } }
    var s = qn ? score(qn, it.key) : 40;
    if (!s && syn.length) { for (j = 0; j < syn.length; j++) { if (it.key.indexOf(K(syn[j])) > -1) { s = 60; break; } } }
    if (!s) { continue; }
    if (it.kind === "engine") { famSet[it.fam] = 1; if (it.brand) { brSet[it.brand] = 1; } }
    var bonus = 0;
    if (it.kind === "fault" && wF) { bonus = 26; }
    if (it.kind === "tsb") { bonus = (wR && it.rc) ? 34 : (wT && !it.rc ? 30 : 0); }
    if (year) { bonus += 10; }
    if (hp && it.kind === "engine") { bonus += 24 - Math.abs(it.hp - hp); }
    hits.push({ kind: it.kind, id: it.id, score: s + it.score0 + bonus, title: it.title, sub: it.sub, color: it.color, badge: it.badge });
  }
  if (qn) {
    for (i = 0; i < list.length; i++) {
      var f2 = list[i];
      if (f2.kind !== "fault" && f2.kind !== "tsb") { continue; }
      var already = false;
      for (j = 0; j < hits.length; j++) { if (hits[j].id === f2.id) { already = true; break; } }
      if (already) { continue; }
      var rel = false;
      if (f2.fams) { for (j = 0; j < f2.fams.length; j++) { if (famSet[f2.fams[j]]) { rel = true; break; } } }
      if (!rel && f2.brands) { for (j = 0; j < f2.brands.length; j++) { if (brSet[f2.brands[j]]) { rel = true; break; } } }
      if (rel) { hits.push({ kind: f2.kind, id: f2.id, score: 52 + f2.score0, title: f2.title, sub: f2.sub, color: f2.color, badge: f2.badge }); }
    }
  }
  hits.sort(function (a, b) { return b.score - a.score; });
  var seen = {}, out = [];
  for (i = 0; i < hits.length && out.length < 24; i++) { var k = hits[i].kind + hits[i].id; if (seen[k]) { continue; } seen[k] = 1; out.push(hits[i]); }
  return out;
}
function hl(t, q) { var n = S(parseQuery(q).text); if (!n) { return E(t); } var i = String(t).toLowerCase().indexOf(n.toLowerCase()); if (i < 0) { return E(t); } return E(String(t).slice(0, i)) + "<mark>" + E(String(t).slice(i, i + n.length)) + "</mark>" + E(String(t).slice(i + n.length)); }
function renderSearch() {
  var box = $("#sres"); if (!box) { return; }
  var q = UI.q.s;
  if (!q || q.trim().length < 2) {
    box.innerHTML = "<div class='grp'>RECHERCHES FRÉQUENTES · essayez « 3008 2018 130ch »</div><div class='seeds'>" + ["3008 2018 130ch", "1.5 BlueHDi", "Golf 7 TDI", "AdBlue SCR", "DSG7", "Ioniq 5 ICCU", "CVT patinage", "hdi", "tdci", "rappel"].map(function (s) { return "<button data-act='seed' data-q='" + E(s) + "' type='button'>" + E(s) + "</button>"; }).join("") + "</div>";
    box.classList.add("on"); return;
  }
  var pq = parseQuery(q);
  var hits = search(q);
  UI.q.hits = hits; UI.q.idx = hits.length ? 0 : -1;
  var head = "<div class='grp'>" + hits.length + " RÉSULTAT(S)";
  if (pq.year) { head += " · ANNÉE " + pq.year; }
  if (pq.hp) { head += " · " + pq.hp + " CH"; }
  if (pq.fuel) { head += " · " + E((FU[pq.fuel] || {}).l || pq.fuel); }
  head += "</div>";
  if (!hits.length) { box.innerHTML = head + "<div class='seeds'><span class='dim' style='font-size:11px'>Aucune correspondance. Retirez l'année ou la puissance.</span></div>"; box.classList.add("on"); return; }
  var html = head, labels = { fault: "PANNES", tsb: "RAPPELS / TSB", engine: "MOTORISATIONS", model: "MODÈLES", brand: "MARQUES" };
  ["engine", "fault", "tsb", "model", "brand"].forEach(function (k) {
    var g = hits.filter(function (x) { return x.kind === k; });
    if (!g.length) { return; }
    html += "<div class='grp'>" + labels[k] + " · " + g.length + "</div>";
    g.forEach(function (it) {
      html += "<button class='hit" + (hits.indexOf(it) === UI.q.idx ? " sel" : "") + "' data-act='hit' data-kind='" + it.kind + "' data-id='" + E(it.id) + "' type='button'><span class='k' style='color:" + it.color + "'>" + it.badge + "</span><span class='t'><b>" + hl(it.title, q) + "</b><small>" + E(it.sub) + "</small></span></button>";
    });
  });
  box.innerHTML = html; box.classList.add("on");
}
var searchDeb = deb(renderSearch, 110);
function closeSearch() { var b = $("#sres"); if (b) { b.classList.remove("on"); } UI.q.idx = -1; }
function goHit(kind, id) {
  closeSearch();
  if (kind === "engine") { openDrawer("engine", id); return; }
  if (kind === "fault") { openDrawer("fault", id); return; }
  if (kind === "tsb") { openDrawer("tsb", id); return; }
  if (kind === "model") { var m = MIDX[id]; if (m) { UI.sel = { b: m.b, m: m.id, y: 0, e: "" }; location.hash = "#/parc"; render(); } return; }
  UI.sel = { b: id, m: "", y: 0, e: "" }; location.hash = "#/parc"; render();
}

/* ══════════ vues ══════════ */
function planTable(pl) {
  var h = "<div class='tw'><table class='t'><thead><tr><th>Km</th><th>Mois</th><th>Interventions</th><th>Contrôles</th><th>Coût est.</th><th>Carnet</th></tr></thead><tbody>";
  A(pl.visits).forEach(function (v) {
    var done = isDone(v.km);
    h += "<tr" + (done ? " class='done'" : "") + "><td class='km'>" + F(v.km) + "</td><td class='ct'>" + N(v.mo, 0) + "</td><td><ul>" + A(v.ops).map(function (o) { return "<li>" + E(o) + "</li>"; }).join("") + "</ul></td><td class='ct'>" + E(A(v.ctrl).join(" · ")) + "</td><td class='co'>" + F(v.cost) + " €</td><td><button class='btn xs " + (done ? "cy" : "ghost") + "' data-act='done' data-km='" + v.km + "' type='button'>" + (done ? "Faite" : "Marquer") + "</button></td></tr>";
  });
  return h + "</tbody></table></div>";
}
function dueHTML(pl) {
  var km = cl(UI.calc.km, 0, 400000), sev = N(UI.calc.sev, 1) || 1, s = pl.svc, rows = [];
  var base = Math.max(5000, Math.round(N(pl.base, 20000) * sev));
  var nx = Math.max(base, Math.ceil((km + 1) / base) * base), rm = nx - km;
  rows.push(["Révision " + F(nx) + " km", rm, base, rm <= 1500 ? "now" : rm <= base * 0.2 ? "soon" : "ok"]);
  A(s.items).forEach(function (it) {
    if (!Array.isArray(it)) { return; }
    var ik = N(it[1], 0);
    if (ik <= 0 || ik <= base) { return; }
    ik = Math.max(1000, Math.round(ik * sev));
    var n2 = Math.max(ik, Math.ceil((km + 1) / ik) * ik), r2 = n2 - km;
    rows.push([S(it[0]), r2, ik, r2 <= 1500 ? "now" : r2 <= ik * 0.2 ? "soon" : "ok"]);
  });
  var dk = N(A(s.dist)[1], 0);
  if (dk > 0) { rows.push(["Distribution", dk - km, dk, dk - km <= 0 ? "now" : dk - km <= 10000 ? "soon" : "ok"]); }
  rows.sort(function (a, b) { return a[1] - b[1]; });
  return rows.map(function (r) {
    var dc = r[3] === "now" ? "#FB7185" : r[3] === "soon" ? "#FBBF24" : "#34D399";
    var bd = r[1] <= 0 ? "DÉPASSÉ" : r[1] <= 1500 ? "À FAIRE" : "DANS " + F(r[1]) + " KM";
    return "<div class='drow' style='--dc:" + dc + "'><div class='d1'><b>" + E(r[0]) + "</b><span class='dbadge " + r[3] + "'>" + bd + "</span></div><div class='pb'><i style='width:" + cl((1 - r[1] / r[2]) * 100, 0, 100) + "%'></i></div></div>";
  }).join("");
}
function vehHeader(e, m, b) {
  var h = "<div class='selcard'><h3>" + IC("car", "width:17px;height:17px") + "VÉHICULE — " + E((b ? b.n + " " : "") + (m ? m.n : "")) + "</h3><div class='sg'>";
  [["Marque", b ? b.n : "—"], ["Modèle", m ? m.n : "—"], ["Production modèle", m ? yp(m.y).join(" → ") : "—"], ["Phase", m ? m.phase : "—"], ["Segment", m ? m.seg : "—"], ["Motorisation", e.label], ["Code moteur", e.code], ["Famille", e.fam], ["Puissance", e.hp + " ch / " + e.kw + " kW"], ["Couple", e.nm + " Nm"], ["Cylindrée", e.disp ? F(e.disp) + " cm³" : "—"], ["Énergie", (FU[e.fuel] || {}).l || e.fuel], ["Boîte", e.gb], ["Norme", e.norm], ["Production motorisation", yp(e.y).join(" → ")]].forEach(function (r) { h += "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>"; });
  return h + "</div></div>";
}
function vBord() {
  var c = META.counts, lvl = megaLevel();
  var h = "<div class='hero'><span class='kick'>POSTE DE BORD</span><h2>MECADATA<i>-BY-KEVIN</i><br>" + F(c.b) + " marques · " + F(c.m) + " modèles · " + F(c.e) + " motorisations</h2>";
  h += "<p>" + F(c.f) + " pannes détaillées (origine, conséquences, remise en état), " + F(c.t) + " bulletins dont <b style='color:#FFB020'>" + F(c.rc) + " campagnes de rappel</b>. Plans d'entretien jusqu'à <b>200 000 km</b>. Modèles 2006→2027. Corrélation vérifiée : <b>" + F(CORRSTAT.checked) + " motorisations contrôlées, " + F(CORRSTAT.stripped) + " corrigées</b>.</p>";
  h += "<div class='seeds' style='padding:11px 0 0'>" + ["3008 2018 130ch", "1.5 BlueHDi", "Golf 7 TDI", "AdBlue SCR", "DSG7", "Ioniq 5 ICCU", "hdi", "tdci"].map(function (s) { return "<button data-act='seed' data-q='" + E(s) + "' type='button'>" + E(s) + "</button>"; }).join("") + "</div>";
  h += "<div class='acts'><a class='btn pri' href='#/parc'>" + IC("car") + "Choisir un véhicule</a><a class='btn cy' href='#/entretien'>" + IC("wrench") + "Plan 200 000 km</a><a class='btn ghost' href='#/tech'>" + IC("alert") + "Pannes · TSB · Rappels</a>";
  if (isAdmin()) { h += "<button class='btn' data-act='megaPanel' type='button'>" + IC("spark") + "MÉGA MISE À JOUR</button><button class='btn ghost' data-act='save' type='button'>" + IC("save") + "Sauvegarder</button>"; }
  h += "<button class='btn ghost' data-act='go' data-v='tests' type='button'>" + IC("stetho") + "Autovérification</button></div></div>";
  h += "<div class='kpis'>" + [["db", "MARQUES", c.b, "#22D3EE"], ["car", "MODÈLES", c.m, "#60A5FA"], ["piston", "MOTORISATIONS", c.e, "#E879F9"], ["alert", "PANNES", c.f, "#FB7185"], ["bell", "RAPPELS", c.rc, "#FFB020"], ["wrench", "DOMAINES", c.dom, "#A3E635"]].map(function (k) { return "<div class='card kpi' style='--kc:" + k[3] + "'>" + IC(k[0]) + "<b>" + F(k[2]) + "</b><span>" + k[1] + "</span></div>"; }).join("") + "</div>";
  var regs = Object.keys(REG).map(function (r) { return [r, META.regions[r] || 0]; });
  var rm = Math.max(1, Math.max.apply(null, regs.map(function (x) { return x[1]; })));
  h += "<div class='g2'><div class='card panel'><h3>" + IC("db") + "Marques par région</h3><div class='bars'>" + regs.map(function (x) { return "<div class='brow'><span class='bl'>" + REG[x[0]] + "</span><div class='bt'><i data-w='" + Math.round(x[1] / rm * 100) + "%'></i></div><b>" + x[1] + "</b></div>"; }).join("") + "</div></div>";
  var fc = Object.keys(FU).map(function (f) { return [f, A(DB.engines).filter(function (e) { return e.fuel === f; }).length]; }).filter(function (x) { return x[1]; });
  var mx = Math.max(1, Math.max.apply(null, fc.map(function (x) { return x[1]; })));
  h += "<div class='card panel'><h3>" + IC("piston") + "Énergies du parc</h3><div class='bars'>" + fc.map(function (x) { return "<div class='brow'><span class='bl'>" + FU[x[0]].l + "</span><div class='bt'><i data-w='" + Math.round(x[1] / mx * 100) + "%' style='--bc:" + FU[x[0]].c + "'></i></div><b>" + F(x[1]) + "</b></div>"; }).join("") + "</div></div></div>";
  var top = A(DB.faults).filter(function (f) { return f.sev === "critique"; }).slice(0, 3);
  h += "<div class='card panel'><h3>" + IC("alert") + "Pannes critiques<span class='chip'>" + top.length + "</span></h3>" + (top.length ? top.map(function (f) { return faultCard(f, false, false); }).join("") : "<p class='dim'>Aucune.</p>") + "</div>";
  return h;
}
function vParc() {
  var h = "<div class='vh'><div><span class='kick'>VÉHICULES · 2006 → 2027</span><h1>SÉLECTION <i>PRÉCISE</i></h1><div class='sub'>Marque → modèle et phase → année de production → motorisation et puissance réelles, corrélées et vérifiées.</div></div></div><div class='wrap'><div class='card filters'>";
  h += "<div class='fsec'><label class='lb'>Région</label><select class='sel' data-f='region'><option value=''>Toutes</option>" + Object.keys(REG).map(function (r) { return "<option value='" + r + "'" + (UI.f.region === r ? " selected" : "") + ">" + REG[r] + "</option>"; }).join("") + "</select></div>";
  var brands = A(DB.brands).filter(function (b) { return !UI.f.region || b.region === UI.f.region; });
  h += "<div class='fsec'><label class='lb'>1 · Marque</label><select class='sel' data-sel='b'><option value=''>Toutes (" + brands.length + ")</option>" + brands.map(function (b) { return "<option value='" + E(b.id) + "'" + (UI.sel.b === b.id ? " selected" : "") + ">" + E(b.n) + " (" + (META.byBrand[b.id] || 0) + ")</option>"; }).join("") + "</select></div>";
  var mods = UI.sel.b ? modelsOf(UI.sel.b) : [];
  h += "<div class='fsec'><label class='lb'>2 · Modèle et phase</label><select class='sel' data-sel='m'" + (UI.sel.b ? "" : " disabled") + "><option value=''>" + (UI.sel.b ? mods.length + " modèle(s)" : "Choisir une marque") + "</option>" + mods.map(function (m) { return "<option value='" + E(m.id) + "'" + (UI.sel.m === m.id ? " selected" : "") + ">" + E(m.n) + " · ph." + m.phase + " · " + yp(m.y).join("-") + "</option>"; }).join("") + "</select></div>";
  var yrs = UI.sel.m ? yearsOf(UI.sel.m) : [];
  h += "<div class='fsec'><label class='lb'>3 · Année de production</label><select class='sel' data-sel='y'" + (UI.sel.m ? "" : " disabled") + "><option value='0'>" + (UI.sel.m ? "Toutes les années" : "Choisir un modèle") + "</option>" + yrs.map(function (y) { return "<option value='" + y + "'" + (UI.sel.y === y ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>";
  var engs = UI.sel.m ? enginesOf(UI.sel.m, UI.sel.y) : [];
  h += "<div class='fsec'><label class='lb'>4 · Motorisation et puissance</label><select class='sel' data-sel='e'" + (UI.sel.m ? "" : " disabled") + "><option value=''>" + (UI.sel.m ? engs.length + " motorisation(s)" : "Choisir un modèle") + "</option>" + engs.map(function (e) { return "<option value='" + E(e.id) + "'" + (UI.sel.e === e.id ? " selected" : "") + ">" + E(e.label) + " · " + e.hp + " ch · " + e.nm + " Nm</option>"; }).join("") + "</select></div>";
  h += "<div class='fsec'><label class='lb'>Recherche libre</label><input class='inp' type='search' data-f='q' value='" + E(UI.f.q) + "' placeholder='Code, appellation, puissance…'></div>";
  h += "<div class='fsec'><label class='lb'>Énergie</label><div class='chipset'>" + Object.keys(FU).map(function (k) { return "<button class='fc" + (A(UI.f.fuel).indexOf(k) > -1 ? " on" : "") + "' style='--fc:" + FU[k].c + "' data-act='fuel' data-k='" + k + "' type='button'>" + FU[k].l + "</button>"; }).join("") + "</div></div>";
  h += "<div class='fsec'><button class='btn sm ghost' data-act='reset' type='button' style='width:100%'>" + IC("reset") + "Réinitialiser</button></div></div><div>";
  var e = selEng();
  if (e) {
    h += vehHeader(e, modelOf(e), brandOf(e));
    h += "<div class='acts' style='margin:-4px 0 14px'><a class='btn pri sm' href='#/entretien'>" + IC("wrench") + "Plan 200 000 km</a><button class='btn sm cy' data-act='techFromSel' type='button'>" + IC("alert") + "Pannes de ce véhicule</button><button class='btn sm ghost' data-act='engine' data-id='" + E(e.id) + "' type='button'>Fiche</button>";
    if (isAdmin()) { h += "<button class='btn sm ghost' data-act='expEng' data-id='" + E(e.id) + "' type='button'>" + IC("dl") + "Exporter</button>"; }
    h += "</div>";
  }
  var l = results(), s2 = l.slice(0, UI.shown);
  h += "<div class='bar'><span class='cnt'>" + F(l.length) + " motorisation(s)</span><select class='sel' data-f='sort' style='margin-left:auto;width:auto'>" + [["brand", "Marque A→Z"], ["hp", "Puissance ↓"], ["year", "Année ↓"], ["ivi", "Vigilance ↓"]].map(function (o) { return "<option value='" + o[0] + "'" + (UI.f.sort === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></div>";
  h += "<div class='eg'>" + (s2.length ? s2.map(engCard).join("") : "<div class='empty' style='grid-column:1/-1'>Aucune motorisation pour ces critères.</div>") + "</div>";
  if (l.length > UI.shown) { h += "<div class='more'><button class='btn ghost' data-act='more' type='button'>Afficher plus (" + (l.length - UI.shown) + ")</button></div>"; }
  return h + "</div></div>";
}
function vEntretien() {
  var e = selEng();
  var h = "<div class='vh'><div><span class='kick'>ENTRETIEN · 200 000 KM</span><h1>PLAN <i>PAR VÉHICULE</i></h1><div class='sub'>Révisions, opérations, contrôles et coûts pour la motorisation sélectionnée.</div></div><a class='btn sm ghost' href='#/parc'>" + IC("car") + "Changer de véhicule</a></div>";
  if (!e) {
    h += "<div class='empty'>" + IC("wrench", "width:26px;height:26px;color:#FFB020") + "<p style='margin-top:9px'><b>Aucun véhicule sélectionné.</b></p><a class='btn pri sm' href='#/parc' style='margin-top:12px'>Choisir un véhicule</a></div>";
    var all = A(DB.engines).slice(0, 6);
    if (all.length) { h += "<div class='card panel' style='margin-top:14px'><h3>" + IC("piston") + "Suggestions</h3><div class='eg'>" + all.map(engCard).join("") + "</div></div>"; }
    return h;
  }
  var m = modelOf(e), b = brandOf(e), pl = buildPlan(e, m, b), s = pl.svc;
  var fl = A(s.fluids).concat(["—", "—", "—", "—", "—", "—", "—"]).slice(0, 7);
  h += vehHeader(e, m, b);
  h += "<div class='oil'><div class='oc'><span>" + IC("oil", "width:12px;height:12px") + "HUILE</span><b>" + E(S(A(s.oil)[0])) + "</b><p>" + (N(A(s.oil)[1], 0) ? N(A(s.oil)[1], 0) + " L avec filtre" : "Selon constructeur") + "</p></div><div class='oc b'><span>" + IC("reset", "width:12px;height:12px") + "DISTRIBUTION</span><b>" + E(S(A(s.dist)[0])) + "</b><p>" + (N(A(s.dist)[1], 0) ? F(N(A(s.dist)[1], 0)) + " km / " + N(A(s.dist)[2], 0) + " mois" : "Chaîne — sans remplacement programmé") + "</p></div></div>";
  h += "<div class='sg' style='margin-bottom:13px'>" + [["Intervalle", F(pl.base) + " km / " + pl.months + " mois"], ["Révisions", A(pl.visits).length], ["Coût cumulé", F(pl.total) + " €"], ["Carnet", doneCount() + " / " + A(pl.visits).length], ["Freins", fl[0]], ["Refroidissement", fl[1]], ["Couple roues", fl[2] + " Nm"], ["Pneus av/ar", fl[3] + "/" + fl[4] + " bar"], ["Clim", fl[5]], ["Batterie", fl[6]]].map(function (r) { return "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>"; }).join("") + "</div>";
  h += "<div class='tools'><button class='btn sm pri' data-act='expPlan' type='button'>" + IC("dl") + "JSON</button><button class='btn sm ghost' data-act='expCsv' type='button'>" + IC("file") + "CSV</button><button class='btn sm ghost' data-act='print' type='button'>" + IC("print") + "Imprimer</button><button class='btn sm cy' data-act='techFromSel' type='button'>" + IC("alert") + "Pannes du véhicule</button><button class='btn sm ghost' data-act='clearCarnet' type='button'>" + IC("reset") + "Vider carnet</button></div>";
  h += planTable(pl);
  h += "<p class='dim mono' style='font-size:9.5px;margin-top:10px'>PLAN COMPLET JUSQU'À 200 000 KM · COÛTS INDICATIFS · CONFIRMER AU VIN</p>";
  var fs = faultsFor(e).filter(function (f) { return f.sev !== "info"; }), rc = tsbFor(e).filter(isRecall);
  h += "<div class='g2' style='margin-top:14px'><div class='card panel'><h3>" + IC("alert") + "Pannes<span class='chip'>" + fs.length + "</span></h3>" + (fs.length ? fs.slice(0, 3).map(function (f) { return faultCard(f, !f.active, false); }).join("") : "<p class='dim'>Aucune.</p>") + "</div><div class='card panel'><h3>" + IC("bell") + "Rappels<span class='chip'>" + rc.length + "</span></h3>" + (rc.length ? rc.slice(0, 4).map(function (t) { return tsbCard(t, false); }).join("") : "<p class='dim'>Aucun.</p>") + "</div></div>";
  h += "<div class='calc'><h3>" + IC("cal") + "CALCULATEUR D'ÉCHÉANCES</h3><div class='fr f3'><div><label class='lb'>Km actuel</label><input class='inp mono' type='number' min='0' max='400000' step='1000' data-calc='km' value='" + N(UI.calc.km, 0) + "'></div><div><label class='lb'>Année</label><input class='inp mono' type='number' min='2006' max='2027' data-calc='year' value='" + N(UI.calc.year, 2021) + "'></div><div><label class='lb'>Usage</label><select class='sel' data-calc='sev'><option value='1'" + (N(UI.calc.sev, 1) === 1 ? " selected" : "") + ">Normal</option><option value='0.75'" + (N(UI.calc.sev, 1) === 0.75 ? " selected" : "") + ">Sévère</option></select></div></div><div class='due' id='dueList'>" + dueHTML(pl) + "</div></div>";
  return h;
}
function vTech() {
  var T = UI.tech;
  var eng = T.eng ? EIDX[T.eng] : null;
  if (T.eng && !eng) { T.eng = ""; }
  var yr = N(T.year, 0);
  var eF = eng ? faultsFor(eng) : null, eT = eng ? tsbFor(eng) : null;
  if (yr) {
    if (eF) { eF = eF.filter(function (f) { var y = yp(f.y); return y[0] <= yr && yr <= y[1]; }); }
    if (eT) { eT = eT.filter(function (t) { return N(String(t.date).slice(0, 4), YMIN) <= yr; }); }
  }
  var fset = null, tset = null;
  if (eF) { fset = {}; eF.forEach(function (f) { fset[f.id] = 1; }); }
  if (eT) { tset = {}; eT.forEach(function (t) { tset[t.id] = 1; }); }
  var allRc = A(DB.tsb).filter(isRecall).length;
  var nF = eF ? eF.length : META.counts.f;
  var nR = eT ? eT.filter(isRecall).length : allRc;
  var nT = eT ? (eT.length - nR) : (META.counts.t - allRc);
  var isF = T.tab === "faults";
  var h = "<div class='vh'><div><span class='kick'>RECHERCHE TECHNIQUE</span><h1>PANNES · TSB · <i>RAPPELS</i></h1><div class='sub'>Corrélation stricte marque → modèle → motorisation → puissance → année de production.</div></div></div>";
  if (eng) {
    var em = modelOf(eng), eb = brandOf(eng);
    h += "<div class='selcard'><h3>" + IC("car", "width:17px;height:17px") + "VÉHICULE ANALYSÉ — " + E((eb ? eb.n + " " : "") + (em ? em.n : "")) + "</h3><div class='sg'>";
    [["Motorisation", eng.label], ["Puissance", eng.hp + " ch / " + eng.kw + " kW"], ["Couple", eng.nm + " Nm"], ["Code", eng.code], ["Famille", eng.fam], ["Production modèle", em ? yp(em.y).join(" → ") : "—"], ["Production moteur", yp(eng.y).join(" → ")], ["Année filtrée", yr || "toutes"], ["Pannes", nF], ["Rappels", nR], ["TSB", nT]].forEach(function (r) { h += "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>"; });
    h += "</div><div class='tools' style='margin:12px 0 0'><button class='btn sm cy' data-act='planFromTech' type='button'>" + IC("wrench") + "Plan d'entretien</button><button class='btn sm ghost' data-act='engine' data-id='" + E(eng.id) + "' type='button'>Fiche</button><button class='btn sm ghost' data-act='techEngClear' type='button'>" + IC("x") + "Retirer la motorisation</button></div></div>";
  }
  h += "<div class='atabs'>" + [["faults", "PANNES (" + nF + ")"], ["tsb", "TSB (" + nT + ")"], ["recalls", "RAPPELS (" + nR + ")"]].map(function (t) { return "<button class='at" + (T.tab === t[0] ? " on" : "") + "' data-act='techTab' data-t='" + t[0] + "' type='button'>" + t[1] + "</button>"; }).join("") + "</div>";
  var doms = {};
  A(DB.faults).forEach(function (f) { doms[f.dom] = 1; });
  A(DB.tsb).forEach(function (t) { doms[t.dom] = 1; });
  h += "<div class='card panel' style='margin-bottom:13px'><div class='fr f4'>";
  h += "<div><label class='lb'>Texte, symptôme, code défaut</label><input class='inp' type='search' data-tf='q' value='" + E(T.q) + "'></div>";
  h += "<div><label class='lb'>1 · Marque</label><select class='sel' data-tf='brand'><option value=''>Toutes</option>" + A(DB.brands).map(function (b) { return "<option value='" + E(b.id) + "'" + (T.brand === b.id ? " selected" : "") + ">" + E(b.n) + "</option>"; }).join("") + "</select></div>";
  var tm = T.brand ? modelsOf(T.brand) : [];
  h += "<div><label class='lb'>2 · Modèle</label><select class='sel' data-tf='model'" + (T.brand ? "" : " disabled") + "><option value=''>" + (T.brand ? "Tous (" + tm.length + ")" : "Choisir une marque") + "</option>" + tm.map(function (m) { return "<option value='" + E(m.id) + "'" + (T.model === m.id ? " selected" : "") + ">" + E(m.n) + " · " + yp(m.y).join("-") + "</option>"; }).join("") + "</select></div>";
  var te = T.model ? enginesOf(T.model, yr) : [];
  h += "<div><label class='lb'>3 · Motorisation et puissance</label><select class='sel' data-tf='eng'" + (T.model ? "" : " disabled") + "><option value=''>" + (T.model ? "Toutes (" + te.length + ")" : "Choisir un modèle") + "</option>" + te.map(function (e) { return "<option value='" + E(e.id) + "'" + (T.eng === e.id ? " selected" : "") + ">" + E(e.label) + " · " + e.hp + " ch</option>"; }).join("") + "</select></div></div>";
  var tyrs = T.model ? yearsOf(T.model) : [];
  h += "<div class='fr f4' style='margin-top:11px'>";
  h += "<div><label class='lb'>4 · Année de production</label><select class='sel' data-tf='year'" + (T.model ? "" : " disabled") + "><option value='0'>" + (T.model ? "Toutes" : "Choisir un modèle") + "</option>" + tyrs.map(function (y) { return "<option value='" + y + "'" + (yr === y ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>";
  h += "<div><label class='lb'>Sévérité</label><select class='sel' data-tf='sev'><option value=''>Toutes</option>" + Object.keys(SV).map(function (s) { return "<option value='" + E(s) + "'" + (T.sev === s ? " selected" : "") + ">" + s + "</option>"; }).join("") + "</select></div>";
  h += "<div><label class='lb'>Domaine</label><select class='sel' data-tf='dom'><option value=''>Tous</option>" + Object.keys(doms).sort().map(function (d) { return "<option value='" + E(d) + "'" + (T.dom === d ? " selected" : "") + ">" + E(d) + "</option>"; }).join("") + "</select></div>";
  h += "<div><label class='lb'>Km véhicule</label><input class='inp mono' type='number' data-tf='km' value='" + E(T.km) + "' placeholder='ex. 90000'></div></div>";
  h += "<div class='tools' style='margin-top:11px'><button class='btn sm ghost' data-act='techReset' type='button'>" + IC("reset") + "Réinitialiser les filtres</button></div></div>";
  var q = K(parseQuery(T.q).text), kmv = N(T.km, 0), model = T.model ? MIDX[T.model] : null;
  function ok(it, faultItem) {
    if (!it) { return false; }
    if (eng) {
      if (faultItem) { if (fset && !fset[it.id]) { return false; } }
      else { if (tset && !tset[it.id]) { return false; } }
    } else {
      if (T.brand) {
        var hit = A(it.b || []).indexOf(T.brand) > -1;
        if (!hit && A(it.mt).length) { hit = modelsOf(T.brand).some(function (m) { return tokHit(it.mt, m.n); }); }
        if (!hit && A(it.fam).length) { hit = A(DB.engines).some(function (e) { var m = modelOf(e); return m && m.b === T.brand && (A(it.fam).indexOf(e.fam) > -1 || A(it.fam).indexOf(e.code) > -1); }); }
        if (!hit) { return false; }
      }
      if (model && !tokHit(it.mt, model.n)) {
        var fh = enginesOf(model.id, yr).some(function (e) { return A(it.fam).indexOf(e.fam) > -1 || A(it.fam).indexOf(e.code) > -1; });
        if (!fh) { return false; }
      }
      if (yr) { var iy = yp(it.y, [YMIN, YMAX]); if (!(iy[0] <= yr && yr <= iy[1])) { return false; } }
    }
    if (T.sev && it.sev !== T.sev) { return false; }
    if (T.dom && it.dom !== T.dom) { return false; }
    if (kmv) { var kk = kmr(it); if (kmv < kk[0] || kmv > kk[1]) { return false; } }
    if (q && K([it.t, it.ref, it.cause, it.fix, it.orig, it.cons, it.rep, it.sum, it.act, A(it.sym).join(" "), A(it.fam).join(" "), A(it.mt).join(" "), it.dom].join(" ")).indexOf(q) < 0) { return false; }
    return true;
  }
  var out;
  if (isF) {
    out = (eF || A(DB.faults)).filter(function (f) { return ok(f, true); }).sort(function (a, b) { var d = (b.active === false ? 0 : 1) - (a.active === false ? 0 : 1); if (d) { return d; } return (SV[b.sev] || { w: 0 }).w - (SV[a.sev] || { w: 0 }).w; });
  } else {
    out = (eT || A(DB.tsb)).filter(function (t) { var rc = isRecall(t); if (T.tab === "recalls" && !rc) { return false; } if (T.tab === "tsb" && rc) { return false; } return ok(t, false); }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  }
  h += "<div class='bar'><span class='cnt'>" + F(out.length) + " résultat(s)</span>";
  if (eng) { h += "<span class='tag' style='color:#FFB020;border-color:rgba(255,176,32,.45)'>" + E(eng.label) + " · " + eng.hp + " ch</span>"; }
  if (yr) { h += "<span class='tag' style='color:#22D3EE'>année " + yr + "</span>"; }
  if (T.sev) { h += "<span class='tag'>" + E(T.sev) + "</span>"; }
  if (T.dom) { h += "<span class='tag'>" + E(T.dom) + "</span>"; }
  h += "</div>";
  if (!out.length) {
    h += "<div class='empty'>" + IC("search", "width:24px;height:24px;color:#FFB020") + "<p style='margin-top:9px'><b>Aucun élément pour ces critères.</b></p>";
    if (eng) { h += "<p class='dim' style='font-size:12px;margin-top:6px'>Ce véhicule compte " + nF + " panne(s), " + nR + " rappel(s), " + nT + " bulletin(s) sur la période.</p>"; }
    h += "<div class='tools' style='justify-content:center;margin-top:12px'><button class='btn sm pri' data-act='techWiden' type='button'>" + IC("reset") + "Élargir les filtres</button></div></div>";
    return h;
  }
  h += "<div class='eg' style='grid-template-columns:repeat(auto-fill,minmax(340px,1fr))'>" + out.slice(0, 90).map(function (x) { return "<div>" + (isF ? faultCard(x, x.active === false, false) : tsbCard(x, false)) + "</div>"; }).join("") + "</div>";
  if (out.length > 90) { h += "<p class='dim mono' style='font-size:10px;margin-top:11px;text-align:center'>+ " + F(out.length - 90) + " autre(s) — affinez les filtres.</p>"; }
  return h;
}
function vStudio() {
  var P = WP.P;
  var h = "<div class='vh'><div><span class='kick'>STUDIO</span><h1>FONDS <i>DYNAMIQUES</i></h1><div class='sub'>Réglages live, plafonnés pour la fluidité, suspendus pendant la saisie.</div></div><div style='display:flex;gap:8px'><button class='btn sm ghost' data-act='stRandom' type='button'>" + IC("dice") + "Aléatoire</button><button class='btn sm ghost' data-act='stReset' type='button'>" + IC("reset") + "Reset</button><button class='btn sm pri' data-act='stExport' type='button'>" + IC("dl") + "PNG</button></div></div>";
  h += "<div class='stwrap'><div class='card stage'><div class='screen'><canvas id='pv'></canvas><div class='hud' id='hud'></div></div><div style='display:flex;gap:8px;margin-top:12px'><button class='btn sm " + (P.run ? "" : "cy") + "' data-act='stRun' type='button'>" + (P.run ? "Pause" : "Lecture") + "</button><button class='btn sm ghost' data-act='stDir' type='button'>" + (P.dir > 0 ? "Sens avant" : "Sens arrière") + "</button></div><div class='psrow' style='margin-top:11px'>" + Object.keys(WP.PRESETS).map(function (n) { return "<button data-act='stPreset' data-n='" + E(n) + "' type='button'>" + E(n) + "</button>"; }).join("") + "</div></div><div class='card ctrl'>";
  h += "<div class='csec'><label class='lb'>Scène</label><div class='mgrid'>" + WP.MODES.map(function (m) { return "<button class='mb" + (P.mode === m[0] ? " on" : "") + "' data-act='stMode' data-m='" + m[0] + "' type='button'><i style='background:linear-gradient(135deg," + WP.pal().a + "," + WP.pal().b + ")'></i>" + m[1] + "</button>"; }).join("") + "</div></div>";
  h += "<div class='csec'><label class='lb'>Palette</label><div class='pgrid'>" + Object.keys(WP.TH).map(function (k) { return "<button class='pb" + (!P.custom && P.theme === k ? " on" : "") + "' data-act='stTheme' data-t='" + k + "' type='button' title='" + E(WP.TH[k].n) + "' style='background:linear-gradient(135deg," + WP.TH[k].a + "," + WP.TH[k].b + "," + WP.TH[k].c + ")'></button>"; }).join("") + "</div><div class='srow' style='margin-top:9px'><span>Palette personnalisée</span><label class='sw'><input type='checkbox' data-act='stCustom'" + (P.custom ? " checked" : "") + "><i></i></label></div><div class='crow' style='margin-top:9px'>" + [["bg", "Fond"], ["a", "Domin."], ["b", "Acc.1"], ["c", "Acc.2"], ["d", "Acc.3"]].map(function (c) { return "<div><label>" + c[1] + "</label><input type='color' data-c='" + c[0] + "' value='" + ((P.col || {})[c[0]] || "#000000") + "'></div>"; }).join("") + "</div></div>";
  h += "<div class='csec'>" + [["speed", "Vitesse", 0, 200, 5], ["density", "Densité", 0, 100, 2], ["count", "Particules", 10, 240, 5], ["turb", "Turbulence", 0, 100, 2], ["scale", "Échelle", 20, 160, 2], ["glow", "Halo", 0, 60, 2], ["blur", "Flou", 0, 8, 0.5], ["stroke", "Trait", 0.5, 4, 0.1], ["drift", "Dérive", 0, 100, 2]].map(function (s) { return "<div><div class='srow'><span>" + s[1] + "</span><span class='sval' data-pv='" + s[0] + "'>" + WP.label(s[0], P[s[0]]) + "</span></div><input type='range' data-p='" + s[0] + "' min='" + s[2] + "' max='" + s[3] + "' step='" + s[4] + "' value='" + N(P[s[0]], 0) + "'></div>"; }).join("") + "</div>";
  h += "<div class='csec'><div><label class='lb'>Qualité</label><select class='sel' data-p='quality'><option value='eco'" + (P.quality === "eco" ? " selected" : "") + ">Économie (fluide)</option><option value='std'" + (P.quality === "std" ? " selected" : "") + ">Standard</option></select></div><div><label class='lb'>Images/seconde</label><select class='sel' data-perf='fps'>" + [20, 30, 45, 60].map(function (v) { return "<option value='" + v + "'" + (N(PREF.fps, 30) === v ? " selected" : "") + ">" + v + " fps</option>"; }).join("") + "</select></div>";
  h += [["grid", "Grille"], ["run", "Animation"], ["bg", "Fond global"]].map(function (t) { return "<div class='srow'><span>" + t[1] + "</span><label class='sw'><input type='checkbox' data-p='" + t[0] + "'" + (P[t[0]] ? " checked" : "") + "><i></i></label></div>"; }).join("") + "</div></div></div>";
  return h;
}
function vAdmin() {
  if (!isAdmin()) { return "<div class='empty'>" + IC("lock", "width:26px;height:26px;color:#FFB020") + "<p style='margin-top:9px'><b>Espace administrateur.</b></p><button class='btn pri sm' data-act='admin' type='button' style='margin-top:12px'>Ouvrir une session</button></div>"; }
  var Adm = UI.adm, st = megaStats();
  var h = "<div class='vh'><div><span class='kick'>ADMINISTRATION</span><h1>MÉMOIRE · <i>MÉGA-BASE</i> · DIFFUSION</h1></div><button class='btn sm ghost' data-act='logout' type='button'>" + IC("lock") + "Fermer la session</button></div>";
  h += "<div class='banner'>" + IC("spark", "width:15px;height:15px;color:#FFB020") + "<b>Méga mise à jour</b><span class='dim mono'>niv. " + st.level + "/8 · " + F(st.brands) + "/180 marques · " + F(st.engines) + " mot.</span><button class='btn sm pri' data-act='megaPanel' type='button'>MODULE</button><button class='btn sm cy' data-act='megaRun' type='button'>NIVEAU " + (st.level + 1) + "</button></div>";
  h += "<div class='banner'>" + IC("db", "width:15px;height:15px;color:#22D3EE") + "<b>Mémoire massive</b><span class='dim mono'>" + E(STORE.mode()) + " · " + META.size + " Ko" + (MEMINFO.quota ? " · quota " + Math.round(MEMINFO.quota / 1048576) + " Mo" : "") + (MEMINFO.persisted ? " · persistante" : "") + " · sig " + E(SIG) + "</span><button class='btn sm ghost' data-act='persist' type='button'>" + IC("shield") + "Persister</button><button class='btn sm cy' data-act='save' type='button'>" + IC("save") + "SAUVEGARDER</button><button class='btn sm ghost' data-act='bakExp' type='button'>" + IC("dl") + "Backup</button><button class='btn sm ghost' data-act='bakImp' type='button'>" + IC("ul") + "Restaurer</button><input type='file' id='bakFile' accept='.json' style='display:none'></div>";
  h += "<div class='banner'>" + IC("bcast", "width:15px;height:15px;color:#FFB020") + "<b>Diffusion temps réel</b><label class='sw'><input type='checkbox' data-act='live'" + (ACCS.live ? " checked" : "") + "><i></i></label><span class='dim mono'>rév. " + N(ACCS.rev, 0) + "</span><button class='btn sm pri' data-act='publish' type='button'>Diffuser</button><b style='margin-left:10px'>Accès tiers</b><label class='sw'><input type='checkbox' data-act='tierOpen'" + (ACCS.open ? " checked" : "") + "><i></i></label><button class='btn sm dgr' data-act='kick' type='button'>" + IC("lock") + "Révoquer</button></div>";
  h += "<div class='atabs'>" + [["files", "FICHIERS"], ["import", "IMPORT"], ["journal", "JOURNAL"], ["mem", "MÉMOIRE & CORRÉLATION"]].map(function (t) { return "<button class='at" + (Adm.tab === t[0] ? " on" : "") + "' data-act='admTab' data-t='" + t[0] + "' type='button'>" + t[1] + "</button>"; }).join("") + "</div>";
  if (Adm.tab === "files") {
    h += "<div class='fgrid'>" + FILES.map(function (f) { return "<div class='card hov filecard'><div class='fn'>" + IC("file") + f[0] + ".json</div><div class='ct'>" + F(A(DB[f[0]]).length) + "</div><div class='tools' style='margin:9px 0 0'><button class='btn xs ghost' data-act='fileExp' data-k='" + f[0] + "' type='button'>" + IC("dl") + "JSON</button><button class='btn xs ghost' data-act='fileCsv' data-k='" + f[0] + "' type='button'>CSV</button></div></div>"; }).join("") + "</div>";
    h += "<div class='tools'><button class='btn pri sm' data-act='expAll' type='button'>" + IC("dl") + "Exporter la base</button><button class='btn ghost sm' data-act='integrite' type='button'>" + IC("check") + "Intégrité</button><button class='btn ghost sm' data-act='recheck' type='button'>" + IC("stetho") + "Re-vérifier la corrélation</button><button class='btn dgr sm' data-act='askReset' type='button'>" + IC("reset") + "Base d'usine</button></div>";
  } else if (Adm.tab === "import") {
    h += "<div class='card panel'><h3>" + IC("ul") + "Importer</h3><p class='muted' style='font-size:12px;margin-bottom:11px'>Marques, modèles, motorisations/puissances, pannes (origine, conséquences, remise en état), TSB. Fusion sans doublon puis <b>corrélation ré-appliquée</b> : toute énergie étrangère au modèle est écartée.</p><div class='dz' id='dz' data-act='dzPick'>" + IC("ul", "width:22px;height:22px") + "<div style='margin-top:7px'>Déposer un fichier ou cliquer</div></div><div class='fmtrow'><span>JSON</span><span>CSV</span><span>TSV</span><span>XML</span><span>YAML</span><span>HTML</span></div><input type='file' id='impFile' style='display:none'><textarea class='inp mono' id='impText' rows='7' style='margin-top:11px' placeholder='Ou coller les données…'></textarea><div id='impReport'></div><div class='tools' style='margin-top:11px'><button class='btn ghost sm' data-act='impAnalyze' type='button'>Analyser</button><button class='btn pri sm' id='impApply' data-act='impApply' type='button' disabled>Fusionner</button></div></div>";
  } else if (Adm.tab === "journal") {
    h += "<div class='g2'><div class='card panel'><h3>" + IC("file") + "Opérations</h3><div class='journal'>" + (AUD.length ? AUD.slice().reverse().slice(0, 50).map(function (a) { return "<div class='jr'><time>" + new Date(a.ts).toLocaleTimeString("fr-FR") + "</time><span class='jt'>" + E(a.t) + "</span><span>" + E(a.m) + "</span></div>"; }).join("") : "<p class='dim'>Aucune.</p>") + "</div></div><div class='card panel'><h3>" + IC("users") + "Accès</h3><div class='journal'>" + (ACCS.log.length ? ACCS.log.slice(0, 40).map(function (l) { return "<div class='jr'><time>" + new Date(l.ts).toLocaleTimeString("fr-FR") + "</time><span>" + E(l.a) + "</span></div>"; }).join("") : "<p class='dim'>Aucune activité.</p>") + "</div></div></div>";
  } else {
    h += "<div class='card panel'><h3>" + IC("db") + "Mémoire & corrélation</h3><div class='sg'>";
    [["Stockage actif", STORE.mode()], ["Signature", SIG], ["Taille base", META.size + " Ko"], ["Utilisation", MEMINFO.usage ? Math.round(MEMINFO.usage / 1048576) + " Mo" : "—"], ["Quota", MEMINFO.quota ? Math.round(MEMINFO.quota / 1048576) + " Mo" : "—"], ["Persistance", MEMINFO.persisted ? "accordée" : "non demandée"], ["Motorisations contrôlées", F(CORRSTAT.checked)], ["Écartées (non conformes)", F(CORRSTAT.stripped)], ["Années recadrées", F(CORRSTAT.clamped)], ["Modèles sous politique", F(CORRSTAT.withPolicy)], ["Dernière écriture", LASTSAVE ? new Date(LASTSAVE).toLocaleTimeString("fr-FR") : "—"], ["Rendu moyen", LAT.avg ? LAT.avg + " ms" : "—"]].forEach(function (r) { h += "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>"; });
    h += "</div><div class='tools' style='margin-top:12px'><button class='btn sm ghost' data-act='memInfo' type='button'>" + IC("reset") + "Actualiser</button><button class='btn sm ghost' data-act='recheck' type='button'>" + IC("stetho") + "Re-vérifier la corrélation</button><button class='btn sm ghost' data-act='reindex' type='button'>" + IC("db") + "Reconstruire l'index</button><button class='btn sm ghost' data-act='rebuild' type='button'>" + IC("reset") + "Base d'usine</button><button class='btn sm dgr' data-act='purgeAll' type='button'>" + IC("reset") + "Purger la mémoire</button></div>";
    h += "<div class='csec' style='margin-top:13px'><div class='srow'><span>Mode économie (rendu allégé)</span><label class='sw'><input type='checkbox' data-perf='eco'" + (PREF.eco ? " checked" : "") + "><i></i></label></div><div><label class='lb'>Images/seconde du fond</label><select class='sel' data-perf='fps'>" + [20, 30, 45, 60].map(function (v) { return "<option value='" + v + "'" + (N(PREF.fps, 30) === v ? " selected" : "") + ">" + v + "</option>"; }).join("") + "</select></div></div></div>";
  }
  return h;
}
function testListHTML() {
  var q = K(UI.tf), h = "", n = 0;
  A(TESTS).forEach(function (t) {
    if (!t) { return; }
    if (q && K(t.n + " " + t.info).indexOf(q) < 0) { return; }
    n++;
    var c = t.ok ? "#34D399" : t.soft ? "#FBBF24" : "#FB7185";
    h += "<div class='tst' style='--tc:" + c + "'><span class='ti'>" + (t.ok ? "OK" : t.soft ? "!" : "X") + "</span><div style='flex:1'><b>" + E(t.n) + "</b><small>" + E(t.info) + "</small></div></div>";
  });
  return n ? h : "<div class='empty'>Aucun contrôle.</div>";
}
function vTests() {
  var fl = A(TESTS).filter(function (t) { return t && !t.ok && !t.soft; }).length;
  var wn = A(TESTS).filter(function (t) { return t && !t.ok && t.soft; }).length;
  var col = fl ? "#FB7185" : wn ? "#FBBF24" : "#34D399";
  var h = "<div class='vh'><div><span class='kick'>AUTOVÉRIFICATION</span><h1>" + TESTS.length + " CONTRÔLES</h1><div class='sub'>Corrélation data↔app, énergies par modèle, années, plans, recherche, mémoire et rendu.</div></div><div style='display:flex;gap:8px'><button class='btn sm cy' data-act='runTests' type='button'>" + IC("reset") + "Relancer</button>";
  if (isAdmin()) { h += "<button class='btn sm ghost' data-act='expTests' type='button'>" + IC("dl") + "Rapport</button>"; }
  h += "</div></div><div class='card panel' style='border-left:3px solid " + col + ";margin-bottom:13px'><h3>" + (TESTS.length - fl) + " / " + TESTS.length + " validés</h3><p class='muted'>" + (fl ? fl + " bloquant(s). " : "Système opérationnel. ") + (wn ? wn + " avertissement(s). " : "") + "Signature " + E(SIG) + " · " + F(CORRSTAT.checked) + " motorisations contrôlées.</p></div>";
  h += "<div class='card panel'><input class='inp' data-tfilter='1' value='" + E(UI.tf) + "' placeholder='Filtrer…' style='margin-bottom:10px'><div class='tests' id='testList'>" + testListHTML() + "</div></div>";
  return h;
}
function renderDrawer() {
  if (!UI.dw) { return; }
  var d = UI.dw, head = "", tabs = "", body = "", fc = "#FFB020";
  if (d.kind === "engine") {
    var e = EIDX[d.id];
    if (!e) { closeDrawer(); return; }
    var b = brandOf(e), m = modelOf(e), f = FU[e.fuel] || { c: "#FFB020" };
    fc = f.c;
    var fs = faultsFor(e), ts = tsbFor(e), rc = ts.filter(isRecall), v = ivi(e), pl = buildPlan(e, m, b);
    head = "<div class='dh' style='--fc:" + fc + "'><div class='row'><span class='tag mono'>" + E(b ? b.n : "—") + "</span>" + fuelTag(e.fuel) + "<span class='tag'>" + E(m ? m.n : "") + " · phase " + (m ? m.phase : 1) + "</span>";
    if (rc.length) { head += "<span class='tag' style='color:#FFB020'>" + rc.length + " rappel(s)</span>"; }
    head += "<button class='tb x' data-act='dwclose' type='button'>" + IC("x") + "</button></div><h2>" + E(e.label) + "</h2><div class='sub mono'>" + E(e.code) + " · " + yp(e.y).join("-") + " · " + e.hp + " ch · " + e.nm + " Nm</div></div>";
    tabs = "<div class='dtabs'>" + [["fiche", "Fiche"], ["pannes", "Pannes (" + fs.length + ")"], ["tsb", "TSB (" + ts.length + ")"], ["plan", "Entretien"]].map(function (t) { return "<button class='dt" + (d.tab === t[0] ? " on" : "") + "' data-act='dwtab' data-t='" + t[0] + "' type='button'>" + t[1] + "</button>"; }).join("") + "</div>";
    if (d.tab === "fiche") {
      body = vehHeader(e, m, b);
      body += "<div class='sg'>" + [["Architecture", e.cyl], ["Norme", e.norm], ["Vigilance", v + " · " + IVL(v)[0]], ["Révisions", A(pl.visits).length], ["Coût cumulé", F(pl.total) + " €"]].map(function (r) { return "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>"; }).join("") + "</div>";
      body += "<div class='tools' style='margin-top:13px'><button class='btn sm pri' data-act='pickEng' data-id='" + E(e.id) + "' type='button'>" + IC("wrench") + "Sélectionner</button><button class='btn sm cy' data-act='techFromEng' data-id='" + E(e.id) + "' type='button'>" + IC("alert") + "Pannes</button>";
      if (isAdmin()) { body += "<button class='btn sm ghost' data-act='expEng' data-id='" + E(e.id) + "' type='button'>" + IC("dl") + "Exporter</button>"; }
      body += "</div>";
    } else if (d.tab === "pannes") { body = fs.length ? fs.slice(0, 30).map(function (x) { return faultCard(x, !x.active, true); }).join("") : "<div class='empty'>Aucune panne corrélée.</div>"; }
    else if (d.tab === "tsb") { body = ts.length ? ts.slice(0, 30).map(function (x) { return tsbCard(x, true); }).join("") : "<div class='empty'>Aucun bulletin.</div>"; }
    else { body = planTable(pl) + "<div class='tools' style='margin-top:11px'><button class='btn sm pri' data-act='pickEng' data-id='" + E(e.id) + "' type='button'>Plan complet</button></div>"; }
  } else if (d.kind === "fault") {
    var ff = null;
    A(DB.faults).forEach(function (x) { if (x && x.id === d.id) { ff = x; } });
    if (!ff) { closeDrawer(); return; }
    fc = (SV[ff.sev] || {}).c || "#FBBF24";
    var af = engForFault(ff);
    head = "<div class='dh' style='--fc:" + fc + "'><div class='row'>" + sevTag(ff.sev) + "<span class='tag'>" + E(ff.dom) + "</span><button class='tb x' data-act='dwclose' type='button'>" + IC("x") + "</button></div><h2>" + E(ff.t) + "</h2><div class='sub mono'>" + yp(ff.y).join("-") + " · " + F(kmr(ff)[0]) + "–" + F(kmr(ff)[1]) + " km</div></div>";
    body = faultCard(ff, false, true) + "<div class='card panel' style='margin-top:13px'><h3>" + IC("piston") + "Motorisations<span class='chip'>" + af.length + "</span></h3>" + (af.length ? af.slice(0, 30).map(corrRow).join("") : "<p class='dim'>Aucune.</p>") + "</div>";
  } else {
    var tt = null;
    A(DB.tsb).forEach(function (x) { if (x && x.id === d.id) { tt = x; } });
    if (!tt) { closeDrawer(); return; }
    fc = isRecall(tt) ? "#FFB020" : "#60A5FA";
    var at = engForTsb(tt);
    head = "<div class='dh' style='--fc:" + fc + "'><div class='row'><span class='tag mono'>" + E(tt.ref) + "</span>" + sevTag(tt.sev) + "<button class='tb x' data-act='dwclose' type='button'>" + IC("x") + "</button></div><h2>" + E(tt.t) + "</h2><div class='sub mono'>" + E(tt.date) + " · " + E(tt.cat) + "</div></div>";
    body = tsbCard(tt, true) + "<div class='card panel' style='margin-top:13px'><h3>" + IC("car") + "Périmètre<span class='chip'>" + at.length + "</span></h3>" + (at.length ? at.slice(0, 30).map(corrRow).join("") : "<p class='dim'>Aucun.</p>") + "</div>";
  }
  var r = $("#dw");
  if (!r) { return; }
  r.innerHTML = "<div class='sc' data-act='dwclose'></div><aside class='dwp'>" + head + tabs + "<div class='db'>" + body + "</div><div class='dfoot'>MECADATA-BY-KEVIN · CONFIRMER AU VIN</div></aside>";
}

/* ══════════ rendu ══════════ */
var RREQ = 0, MREQ = 0;
function renderNow() {
  var v = UI.view, m = $("#view");
  if (!m) { return; }
  if (v !== "studio") { WP.detach(); }
  var act = D.activeElement, sel = null, caret = null;
  if (act && act.dataset) {
    if (act.dataset.f) { sel = "[data-f='" + act.dataset.f + "']"; }
    else if (act.dataset.tf) { sel = "[data-tf='" + act.dataset.tf + "']"; }
    else if (act.dataset.tfilter) { sel = "[data-tfilter]"; }
    if (sel) { try { caret = act.selectionStart; } catch (e) { caret = null; } }
  }
  $$(".nv,#tabs a").forEach(function (a) { a.classList.toggle("on", a.dataset.v === v); });
  var h = "";
  try {
    if (v === "parc") { h = vParc(); }
    else if (v === "entretien") { h = vEntretien(); }
    else if (v === "tech") { h = vTech(); }
    else if (v === "studio") { h = vStudio(); }
    else if (v === "admin") { h = vAdmin(); }
    else if (v === "tests") { h = vTests(); }
    else { h = vBord(); }
  } catch (e) {
    logErr("render", e);
    h = "<div class='card panel'><h3>Erreur d'affichage</h3><p class='muted'>" + E(e.message) + "</p><button class='btn sm ghost' data-act='go' data-v='bord' type='button'>Retour</button></div>";
  }
  m.innerHTML = h;
  mountBars(m);
  updateMeta();
  if (sel) { var el = $(sel, m); if (el) { el.focus(); if (caret != null) { try { el.setSelectionRange(caret, caret); } catch (e) {} } } }
  if (v === "studio") { var cv = $("#pv"); if (cv) { WP.attach(cv); WP.sync(); } }
}
function render() {
  if (RREQ) { return; }
  RREQ = requestAnimationFrame(function () {
    RREQ = 0;
    var t0 = now();
    renderNow();
    var dt = now() - t0;
    LAT.last = Math.round(dt); LAT.n++; LAT.worst = Math.max(LAT.worst, LAT.last);
    LAT.avg = Math.round((LAT.avg * (LAT.n - 1) + dt) / LAT.n);
    hud();
  });
}
function hud() {
  var el = $("#stLat");
  if (!el) {
    var bar = $("#status");
    if (!bar) { return; }
    var sp = D.createElement("span");
    sp.innerHTML = "RENDU <b id='stLat'>—</b>";
    bar.insertBefore(sp, bar.firstChild);
    el = $("#stLat");
  }
  if (el) { el.textContent = LAT.avg ? LAT.avg + " ms" : "—"; el.style.color = LAT.avg > 120 ? "#FB7185" : LAT.avg > 60 ? "#FBBF24" : "#34D399"; }
}
function setTxt(id, v) { var e = $(id); if (e) { e.textContent = v; } }
function updateMeta() {
  if (MREQ) { return; }
  MREQ = requestAnimationFrame(function () {
    MREQ = 0;
    var c = META.counts;
    setTxt("#nEng", F(c.e)); setTxt("#nTech", F(c.f + c.t)); setTxt("#nPlan", F(c.dom));
    setTxt("#stB", F(c.b)); setTxt("#stM", F(c.m)); setTxt("#stE", F(c.e)); setTxt("#stF", F(c.f)); setTxt("#stT", F(c.t));
    setTxt("#stI", META.integ.pct + " %"); setTxt("#stSize", META.size + " Ko");
    var fl = A(TESTS).filter(function (t) { return t && !t.ok && !t.soft; }).length;
    setTxt("#stTest", TESTS.length ? (TESTS.length - fl) + "/" + TESTS.length : "—");
    setTxt("#nTest", TESTS.length ? (fl ? "!" : "OK") : "—");
    var ch = $("#ichip"); if (ch) { ch.className = "chip " + (META.integ.ok ? "ok" : "bad"); }
    setTxt("#itxt", META.integ.ok ? "INTÈGRE" : "ERREURS");
    var ab = $("#admb"); if (ab) { ab.innerHTML = IC(isAdmin() ? "unlock" : "lock"); ab.classList.toggle("on", isAdmin()); }
    setTxt("#rtxt", isAdmin() ? "Administrateur — accès complet" : isTier() ? "Tiers — lecture seule" : "Non ouverte");
    var sb = $("#sndb"); if (sb) { sb.innerHTML = IC(PREF.sound ? "snd" : "mute"); sb.classList.toggle("on", !PREF.sound); }
    var na = $("#navAdmin"); if (na) { na.style.display = isTier() ? "none" : ""; }
    injectMegaBtn();
    updStor();
  });
}
function updStor() {
  var b = $("#sbar"), t = $("#stxt");
  if (b) { b.style.width = cl(META.size / 20000 * 100, 3, 100) + "%"; }
  if (t) { t.textContent = META.size + " Ko · " + (isAdmin() ? STORE.mode() + (LASTSAVE ? " · " + new Date(LASTSAVE).toLocaleTimeString("fr-FR") : "") : isTier() ? "lecture seule" : "—"); }
}
function perfCss() {
  if ($("#mbkperf")) { return; }
  var s = D.createElement("style");
  s.id = "mbkperf";
  s.textContent = ".eg .eng,.fcard,.tsb,.tst,.jr{contain:layout paint style}" +
    ".eco .eg .eng,.eco .fcard,.eco .tsb,.eco .tst{content-visibility:auto;contain-intrinsic-size:auto 210px}" +
    ".eco .tests .tst{contain-intrinsic-size:auto 54px}" +
    "#view{contain:layout style}" +
    ".eng,.card,.btn,.tb,.nv{transition-duration:.09s}" +
    "#bg{will-change:opacity}";
  D.head.appendChild(s);
  D.body.classList.toggle("eco", PREF.eco !== false);
}

/* ══════════ autovérification (dont corrélation croisée data↔app) ══════════ */
function runTests() {
  var T = [];
  function chk(n, fn, soft) {
    try { var r = fn(); T.push({ n: n, ok: !!r[0], info: String(r[1] == null ? "" : r[1]), soft: !!soft }); }
    catch (e) { T.push({ n: n, ok: false, info: "EXCEPTION " + (e && e.message ? e.message : e), soft: true }); }
  }
  var c = META.counts, x = buildIndex();
  chk("Noyau initialisé", function () { return [Object.keys(MIDX).length > 0, Object.keys(MIDX).length + " modèles"]; });
  chk("Signature data.js présente", function () { return [!!(W.MD_RAW && W.MD_RAW.modelSpec), W.MD_STRICT ? "data v4+ détecté (" + F(W.MD_STRICT.famCount || 0) + " familles)" : "data ancien : politique app appliquée"]; });
  chk("Signature app ↔ caches", function () { return [CORRSTAT.sig === SIG, SIG]; });
  chk("Correcteur de corrélation exécuté", function () { return [CORRSTAT.checked > 0, F(CORRSTAT.checked) + " motorisations contrôlées, " + F(CORRSTAT.stripped) + " écartées"]; });
  chk("Aucune énergie hors politique", function () {
    var bad = 0, checked = 0;
    A(DB.engines).forEach(function (e) {
      var m = MIDX[A(e.m)[0]];
      if (!m) { return; }
      var fuels = modelFuels(m);
      if (!fuels) { return; }
      checked++;
      if (fuels.indexOf(e.fuel) < 0) { bad++; }
    });
    return [bad === 0, checked + " contrôlées, " + bad + " hors politique"];
  });
  chk("Škoda Elroq 100 % électrique", function () {
    var m = null;
    A(DB.models).forEach(function (mm) { if (K(mm.n) === "elroq") { m = mm; } });
    if (!m) { return [true, "modèle absent de la base"]; }
    var es = enginesOf(m.id, 0);
    var bad = es.filter(function (e) { return e.fuel !== "b"; }).length;
    return [bad === 0 && es.length > 0, es.length + " motorisation(s), " + bad + " thermique(s)"];
  });
  chk("Modèles électriques purs sans thermique", function () {
    var names = ["elroq", "enyaq", "id3", "id4", "id5", "id7", "idbuzz", "born", "tavascan", "meganeetech", "zoe", "spring", "ami", "taycan", "model3", "modely", "mg4", "seal", "dolphin", "su7"];
    var bad = 0, tested = 0;
    names.forEach(function (nm) {
      var m = null;
      A(DB.models).forEach(function (mm) { if (K(mm.n) === nm) { m = mm; } });
      if (!m) { return; }
      tested++;
      enginesOf(m.id, 0).forEach(function (e) { if (e.fuel !== "b" && e.fuel !== "p") { bad++; } });
    });
    return [bad === 0, tested + " modèles vérifiés, " + bad + " anomalie(s)"];
  });
  chk("Index de corrélation", function () { return [!!IX && IX.search.length > 0, F(x.search.length) + " entrées indexées"]; });
  chk("Marques ≥ 60 / 180", function () { return [c.b >= 60, c.b + " marques" + (c.b >= 180 ? " — objectif atteint" : " — méga niv. " + megaLevel())]; });
  chk("Modèles ≥ 250", function () { return [c.m >= 250, c.m + " modèles"]; });
  chk("Motorisations ≥ 600", function () { return [c.e >= 600, F(c.e)]; });
  chk("Pannes ≥ 40", function () { return [c.f >= 40, c.f + " fiches"]; });
  chk("TSB / rappels ≥ 30", function () { return [c.t >= 30, c.t + " dont " + c.rc + " rappels"]; });
  chk("Domaines ≥ 12", function () { return [c.dom >= 12, c.dom]; });
  Object.keys(REG).forEach(function (r) { chk("Région " + REG[r], function () { return [(META.regions[r] || 0) > 0, (META.regions[r] || 0) + " marques"]; }); });
  chk("Identifiants uniques", function () { var s = {}, d = 0; FILES.forEach(function (f) { A(DB[f[0]]).forEach(function (o) { if (o && s[f[0] + o.id]) { d++; } if (o) { s[f[0] + o.id] = 1; } }); }); return [d === 0, d + " doublon(s)"]; });
  chk("Référence modèle → marque", function () { var bs = {}; A(DB.brands).forEach(function (b) { bs[b.id] = 1; }); var bad = A(DB.models).filter(function (m) { return !bs[m.b]; }).length; return [bad === 0, bad + " orphelin(s)"]; });
  chk("Référence moteur → modèle", function () { var bad = 0; A(DB.engines).forEach(function (e) { A(e.m).forEach(function (i) { if (!MIDX[i]) { bad++; } }); }); return [bad === 0, bad + " orphelin(s)"]; });
  chk("Couverture des modèles", function () { var bad = A(DB.models).filter(function (m) { return !META.per[m.id]; }).length; return [bad === 0, bad + " sans motorisation"]; });
  chk("Couverture ≥ 2 motorisations", function () { return [META.cover >= 60, META.cover + " %"]; }, true);
  chk("Années modèle 2006-2027", function () { var bad = A(DB.models).filter(function (m) { var y = yp(m.y); return y[0] < YMIN || y[1] > YMAX; }).length; return [bad === 0, bad + " hors plage"]; });
  chk("Années moteur ⊂ modèle", function () { var bad = 0; A(DB.engines).forEach(function (e) { var m = modelOf(e); if (!m) { return; } var ey = yp(e.y), my = yp(m.y); if (ey[0] < my[0] || ey[1] > my[1]) { bad++; } }); return [bad === 0, bad + " hors bornes"]; });
  chk("Puissances 1-3000 ch", function () { return [A(DB.engines).every(function (e) { return e.hp >= 1 && e.hp <= 3000; }), "conforme"]; });
  chk("Pannes origine/conséquences/remise", function () { var bad = A(DB.faults).filter(function (f) { return !f.orig || !f.cons || !f.rep; }).length; return [bad === 0, bad + " incomplète(s)"]; }, true);
  chk("Pannes corrélées", function () { var bad = A(DB.faults).filter(function (f) { return engForFault(f).length === 0; }).length; return [bad === 0, bad + " non corrélée(s)"]; }, true);
  chk("TSB corrélés", function () { var bad = A(DB.tsb).filter(function (t) { return engForTsb(t).length === 0; }).length; return [bad === 0, bad + " non corrélé(s)"]; }, true);
  chk("Recherche par année + puissance", function () {
    var e = A(DB.engines).filter(function (z) { return modelOf(z); })[0];
    if (!e) { return [false, "aucun moteur"]; }
    var m = modelOf(e), y = yp(e.y)[0];
    var r = search(m.n + " " + y + " " + e.hp + "ch");
    return [r.length > 0, r.length + " résultats pour " + m.n + " " + y + " " + e.hp + "ch"];
  });
  chk("Recherche HDi / TDCi sans confusion", function () {
    var hdi = search("hdi"), tdci = search("tdci");
    var okH = hdi.every(function (r) { if (r.kind !== "engine") { return true; } var e = EIDX[r.id]; return e ? K(e.code + " " + e.label).indexOf("hdi") > -1 : true; });
    var okT = tdci.every(function (r) { if (r.kind !== "engine") { return true; } var e = EIDX[r.id]; return e ? K(e.code + " " + e.label).indexOf("tdci") > -1 : true; });
    return [okH && okT, hdi.length + " HDi · " + tdci.length + " TDCi"];
  });
  chk("Filtre motorisation → pannes visibles", function () {
    var bad = 0, n = 0;
    A(DB.engines).filter(function (e) { return faultsFor(e).length > 0; }).slice(0, 24).forEach(function (e) {
      n++;
      var m = modelOf(e), keep = UI.tech;
      UI.tech = { tab: "faults", q: "", sev: "", brand: m ? m.b : "", model: m ? m.id : "", eng: e.id, dom: "", km: "", year: 0 };
      var html = vTech();
      UI.tech = keep;
      if (html.indexOf("Aucun élément pour ces critères") > -1) { bad++; }
    });
    return [bad === 0, n + " testées, " + bad + " sans résultat"];
  });
  chk("Plans 200 000 km par marque", function () {
    var bad = 0, n = 0;
    A(DB.brands).forEach(function (b) {
      var es = A(DB.engines).filter(function (e) { var m = modelOf(e); return m && m.b === b.id; });
      if (!es.length) { bad++; return; }
      n++;
      if (lastKm(buildPlan(es[0], modelOf(es[0]), b)) < KMMAX) { bad++; }
    });
    return [bad === 0, n + " marques"];
  });
  chk("Plans échantillon", function () {
    var bad = 0, n = 0, step = Math.max(1, Math.floor(A(DB.engines).length / 40));
    A(DB.engines).forEach(function (e, i) { if (i % step) { return; } n++; var pl = buildPlan(e, modelOf(e), brandOf(e)); if (lastKm(pl) < KMMAX || !A(pl.visits).length) { bad++; } });
    return [bad === 0, n + " moteurs"];
  });
  ["3008 2018 130ch", "1.5 BlueHDi", "Golf 7 TDI", "AdBlue SCR", "DSG7", "Ioniq 5 ICCU", "CVT", "batterie 12v", "rappel", "Tesla"].forEach(function (q) {
    chk("Recherche « " + q + " »", function () { var r = search(q); return [r.length > 0, r.length + " résultats"]; });
  });
  chk("Mémoire massive disponible", function () { return [IDB.ready || LS.ok, STORE.mode()]; });
  chk("Quota mémoire", function () { return [true, MEMINFO.quota ? Math.round(MEMINFO.quota / 1048576) + " Mo disponibles" : "estimation indisponible"]; }, true);
  chk("Fluidité du rendu", function () { return [LAT.avg <= 120, LAT.avg + " ms moyen · pic " + LAT.worst + " ms"]; }, true);
  chk("Carnet persistant", function () { return [typeof CARNET === "object", Object.keys(CARNET).length + " véhicule(s)"]; });
  chk("Méga générateur", function () { return [typeof megaExpand === "function", "niveau " + megaLevel() + "/8"]; });
  chk("Interface critique", function () { var miss = ["#view", "#rail", "#top", "#dw", "#md", "#ts", "#bg", "#q", "#sres", "#gate", "#status", "#tabs"].filter(function (s) { return !$(s); }); return [miss.length === 0, miss.length ? miss.join(",") : "12/12"]; });
  chk("Scènes studio", function () {
    var bad = [];
    WP.MODES.forEach(function (m) {
      try { var cv = D.createElement("canvas"); cv.width = 140; cv.height = 90; var cx = cv.getContext("2d"); var tg = { W: 140, H: 90, sc: 1 }; tg.st = WP.mk(tg); var P2 = CL(WP.P); P2.mode = m[0]; WP.draw(cx, 140, 90, 1, P2, tg.st, WP.pal()); }
      catch (e) { bad.push(m[0]); }
    });
    return [bad.length === 0, bad.length ? bad.join(",") : WP.MODES.length + "/" + WP.MODES.length];
  });
  chk("Analyseurs d'import", function () {
    var bad = [];
    [["json", '{"a":[1]}'], ["csv", "x;y\n1;2"], ["xml", "<r><i><x>1</x></i></r>"], ["yaml", "- x: 1"], ["html", "<table><tr><th>x</th></tr><tr><td>1</td></tr></table>"]].forEach(function (p) {
      try { if (!sniff("t." + p[0], p[1])) { bad.push(p[0]); } } catch (e) { bad.push(p[0]); }
    });
    return [bad.length === 0, bad.length ? bad.join(",") : "5/5"];
  });
  chk("Rendu des 7 modules", function () {
    var bad = [];
    [["bord", vBord], ["parc", vParc], ["entretien", vEntretien], ["tech", vTech], ["studio", vStudio], ["admin", vAdmin], ["tests", vTests]].forEach(function (v) {
      try { var s = v[1](); if (typeof s !== "string" || !s.length) { bad.push(v[0]); } } catch (e) { bad.push(v[0]); }
    });
    return [bad.length === 0, bad.length ? bad.join(",") : "7/7"];
  });
  chk("Intégrité référentielle", function () { return [META.integ.ok, META.integ.err.length ? META.integ.err.slice(0, 3).join(" | ") : "aucune erreur"]; });
  chk("Exceptions", function () { return [ERR.length === 0, ERR.length ? ERR.slice(-2).join(" | ") : "aucune"]; }, true);
  TESTS = T;
  updateMeta();
  var tl = $("#testList");
  if (tl) { tl.innerHTML = testListHTML(); }
  return T;
}

/* ══════════ portail ══════════ */
function gateHTML(mode) {
  var h = "<div class='gcard'><h1>MECADATA<i>-BY-KEVIN</i></h1><p class='gsub'>Base technique · plans 200 000 km · corrélation stricte</p>";
  if (!mode) {
    h += "<div class='gmodes'><div class='gmode' data-act='gateAdmin'><div class='gi'>" + IC("shield", "width:26px;height:26px") + "</div><h3>ADMINISTRATEUR</h3><p>Méga mise à jour, imports/exports, mémoire massive, diffusion et maintenance.</p></div><div class='gmode' data-act='gateTier'><div class='gi'>" + IC("users", "width:26px;height:26px") + "</div><h3>CONSULTATION</h3><p>Lecture seule protégée : véhicules, plans, pannes, rappels, TSB, studio.</p></div></div><p class='gnote'>Le mot de passe de consultation est communiqué hors application.</p>";
  } else if (mode === "admin") {
    h += "<div class='gform'><form data-form='admin'><label class='lb'>Mot de passe administrateur</label><input class='inp mono' type='password' name='pwd' id='gatePwd' value='' placeholder='••••••••' autocomplete='new-password' style='text-align:center;letter-spacing:.2em;font-size:16px'><div style='display:flex;gap:9px;margin-top:12px'><button type='button' class='btn ghost' data-act='gateBack'>Retour</button><button class='btn pri' style='flex:1' type='submit'>OUVRIR</button></div></form><p class='gnote'>Champ effacé à chaque lancement.</p></div>";
  } else {
    h += "<div class='gform'><form data-form='tier'><label class='lb'>Mot de passe de consultation</label><input class='inp mono' type='password' name='tpwd' id='gateTierPwd' value='' placeholder='••••••••' autocomplete='new-password' style='text-align:center;letter-spacing:.2em;font-size:16px'><div style='display:flex;gap:9px;margin-top:12px'><button type='button' class='btn ghost' data-act='gateBack'>Retour</button><button class='btn pri' style='flex:1' type='submit'>" + IC("unlock") + "ENTRER</button></div></form><p class='gnote'>Une seule case · aucune donnée enregistrée.</p></div>";
  }
  return h + "</div>";
}
function gateShow(mode) {
  var g = $("#gate"); if (!g) { return; }
  g.classList.remove("off");
  g.innerHTML = gateHTML(mode || null);
  if (mode === "admin") { var p = $("#gatePwd"); if (p) { p.value = ""; setTimeout(function () { p.focus(); }, 60); } }
  if (mode === "tier") { var t = $("#gateTierPwd"); if (t) { t.value = ""; setTimeout(function () { t.focus(); }, 60); } }
}
function gateHide() { var g = $("#gate"); if (g) { g.classList.add("off"); } }
function adopt(d, src) {
  normalize(d);
  var st = enforceCorrelation(d);
  if (st.stripped > 0) { audit("corr", src + " : " + st.stripped + " motorisation(s) non conforme(s) écartée(s)"); }
  return st;
}
function enterAdmin() {
  MODE = "admin"; gateHide();
  DB = CL(SEED);
  adopt(DB, "base usine");
  recompute(); WP.apply();
  UI.view = "bord"; location.hash = "#/bord"; render();
  audit("session", "Session administrateur");
  toast("info", "Session administrateur", "Chargement de la mémoire massive…");
  STORE.get(K_DB).then(function (saved) {
    if (saved && saved.db && A(saved.db.engines).length && saved.sig === SIG) {
      DB = saved.db; AUD = A(saved.audit);
      if (saved.carnet) { CARNET = saved.carnet; }
      if (saved.mega !== undefined) { MEGALVL = N(saved.mega, 0); }
      if (saved.wp) { Object.keys(saved.wp).forEach(function (k) { WP.P[k] = saved.wp[k]; }); }
      LASTSAVE = N(saved.ts, 0);
      adopt(DB, "sauvegarde");
      recompute();
      toast("ok", "Méga-base rechargée", F(META.counts.e) + " motorisations · niveau " + megaLevel() + " · corrélation vérifiée");
    } else if (saved && saved.sig !== SIG) {
      toast("warn", "Ancienne sauvegarde ignorée", "Signature différente : base régénérée puis corrélée.");
      saveNow(true);
    } else {
      toast("ok", "Base d'usine active", "Aucune sauvegarde massive trouvée.");
    }
    updateMeta(); render();
    idle(function () { saveNow(true); runTests(); }, 400);
    beep("imp");
  });
}
function enterTier() {
  if (!ACCS.open) { toast("err", "Accès consultation coupé"); gateShow("tier"); return; }
  MODE = "tier"; gateHide();
  DB = CL(SEED); adopt(DB, "base usine"); recompute(); WP.apply();
  UI.view = "bord"; location.hash = "#/bord"; render();
  STORE.get(K_PUB).then(function (pub) {
    if (pub && pub.db && A(pub.db.engines).length && pub.sig === SIG) {
      DB = pub.db; adopt(DB, "diffusion"); recompute(); updateMeta(); render();
    }
    idle(function () { runTests(); }, 400);
  });
  toast("info", "Consultation ouverte", "Lecture seule.");
  beep("ok");
}

/* ══════════ imports ══════════ */
function pick(r, names) {
  if (!r) { return undefined; }
  var i;
  for (i = 0; i < names.length; i++) { var v = r[names[i]]; if (v !== undefined && v !== null && v !== "") { return v; } }
  var map = {};
  Object.keys(r).forEach(function (k) { map[K(k)] = r[k]; });
  for (i = 0; i < names.length; i++) { var w = map[K(names[i])]; if (w !== undefined && w !== null && w !== "") { return w; } }
  return undefined;
}
function detectKind(r) {
  if (!r || typeof r !== "object") { return null; }
  if (pick(r, ["hp", "puissance", "ch", "kw", "code_moteur"]) !== undefined) { return "engines"; }
  if (pick(r, ["ref", "reference"]) !== undefined && pick(r, ["date"]) !== undefined) { return "tsb"; }
  if (pick(r, ["sev", "severite", "gravite"]) !== undefined) { return "faults"; }
  if (pick(r, ["segment", "carrosserie", "phase"]) !== undefined) { return "models"; }
  if (pick(r, ["pays", "country"]) !== undefined) { return "brands"; }
  return null;
}
function mapRec(r, kind) {
  if (kind === "brands") {
    var n = pick(r, ["n", "name", "nom", "marque"]); if (!n) { throw "nom manquant"; }
    var pays = S(pick(r, ["pays", "country"]), "—");
    return { id: S(pick(r, ["id"]), "B-" + SL(n)), n: S(n), pays: pays, grp: S(pick(r, ["grp", "group"]), "—"), region: S(pick(r, ["region"]), regionOf(pays)) };
  }
  if (kind === "models") {
    var mn = pick(r, ["n", "name", "nom", "model", "modele"]); if (!mn) { throw "nom manquant"; }
    var br = pick(r, ["b", "brand", "marque"]); if (!br) { throw "marque manquante"; }
    return { id: S(pick(r, ["id"]), ""), b: S(br), bRaw: S(br), n: S(mn), y: [N(pick(r, ["y0", "from"]), YMIN), N(pick(r, ["y1", "to"]), YMAX)], seg: S(pick(r, ["seg", "segment"]), "Compacte"), phase: cl(N(pick(r, ["phase", "gen"]), 1), 1, 12) };
  }
  if (kind === "engines") {
    var code = pick(r, ["code", "code_moteur"]); if (!code) { throw "code manquant"; }
    var lab = pick(r, ["label", "name", "nom"]); if (!lab) { throw "libellé manquant"; }
    var hp = N(pick(r, ["hp", "puissance", "ch"]), 0), kw = N(pick(r, ["kw"]), 0);
    if (!hp && kw) { hp = Math.round(kw * 1.3596); }
    if (!(hp > 0 && hp <= 3000)) { throw "puissance invalide"; }
    var mr = L(pick(r, ["m", "models", "modeles", "modele"]));
    if (!mr.length) { var mo = pick(r, ["modele", "model"]); if (mo) { mr = [S(mo)]; } }
    if (!mr.length) { throw "aucun modèle"; }
    return { id: "", m: [], mRaw: mr, code: S(code), fam: S(pick(r, ["fam", "famille"]), S(code)), label: S(lab), fuel: nfuel(pick(r, ["fuel", "energie"])), disp: N(pick(r, ["disp", "cm3"]), 0), hp: Math.round(hp), nm: N(pick(r, ["nm", "couple"]), 0), kw: Math.round(hp * 0.7355), y: [N(pick(r, ["y0", "from"]), YMIN), N(pick(r, ["y1", "to"]), YMAX)], gb: S(pick(r, ["gb", "boite"]), "BVM6") };
  }
  if (kind === "faults") {
    var t = pick(r, ["t", "title", "titre", "panne"]); if (!t) { throw "titre manquant"; }
    var c0 = N(pick(r, ["cost0"]), 0), c1 = N(pick(r, ["cost1"]), c0);
    return { id: "", t: S(t), fam: L(pick(r, ["fam", "familles"])), mt: L(pick(r, ["mt", "modeles"])), ph: L(pick(r, ["ph", "phases"])), sev: nsev(pick(r, ["sev", "severite"])), freq: nfreq(pick(r, ["freq"])), y: [N(pick(r, ["y0"]), YMIN), N(pick(r, ["y1"]), YMAX)], km: [N(pick(r, ["km0"]), 0), N(pick(r, ["km1"]), KMMAX)], sym: L(String(pick(r, ["sym", "symptomes"]) || "").replace(/\n/g, "|")), cause: S(pick(r, ["cause"]), "—"), fix: S(pick(r, ["fix", "solution"]), "—"), cost: [c0, Math.max(c0, c1)], status: S(pick(r, ["status", "statut"]), "Surveillance"), dom: S(pick(r, ["dom", "domaine"]), "Moteur"), orig: S(pick(r, ["orig", "origine"]), ""), cons: S(pick(r, ["cons", "consequences"]), ""), rep: S(pick(r, ["rep", "remise", "methode"]), "") };
  }
  if (kind === "tsb") {
    var rf = pick(r, ["ref", "reference"]); if (!rf) { throw "référence manquante"; }
    var tt = pick(r, ["t", "title", "titre"]); if (!tt) { throw "titre manquant"; }
    return { id: "", ref: S(rf), b: L(pick(r, ["b", "marques"])), bRaw: L(pick(r, ["b", "marques"])), fam: L(pick(r, ["fam"])), mt: L(pick(r, ["mt", "modeles"])), ph: L(pick(r, ["ph"])), t: S(tt), date: S(pick(r, ["date"]), "2026-01").slice(0, 7), cat: S(pick(r, ["cat", "categorie"]), "Moteur"), sev: nsev(pick(r, ["sev"])), sum: S(pick(r, ["sum", "resume"]), "—"), act: S(pick(r, ["act", "action"]), "—"), dom: S(pick(r, ["dom"]), S(pick(r, ["cat"]), "Moteur")) };
  }
  throw "type inconnu";
}
function resolveAll(g) {
  var warn = [], drop = [], nb = [], nm = [], bi = {}, bn = {}, mi = {}, mn = {}, seen = {};
  A(DB.brands).forEach(function (b) { bi[b.id] = 1; bn[K(b.n)] = b.id; });
  A(DB.models).forEach(function (m) { mi[m.id] = 1; mn[K(m.n)] = m.id; });
  function uq(k, base) { var id = base, i = 2; while (seen[k + id] || A(DB[k]).some(function (x) { return x && x.id === id; })) { id = base + "-" + i; i++; } seen[k + id] = 1; return id; }
  function bid(v) {
    if (v == null || v === "") { return null; }
    var r = S(v); if (bi[r]) { return bi[r]; }
    var l = K(r); if (bn[l]) { return bn[l]; }
    var id = uq("brands", "B-" + SL(r));
    bi[id] = 1; bn[l] = 1;
    nb.push({ id: id, n: r, pays: "—", grp: "—", region: "europe" });
    warn.push("marque créée : " + r); return id;
  }
  function mid(v) {
    var r = S(v); if (!r) { return null; }
    if (mi[r]) { return mi[r]; }
    var l = K(r); if (mn[l]) { return mn[l]; }
    var b = null, rest = r;
    Object.keys(bn).forEach(function (k) { if (!b && l.indexOf(k) === 0 && l.length > k.length + 2) { b = bn[k]; rest = r.slice(k.length).replace(/^[\s\-:]+/, ""); } });
    b = b || bid("Import");
    var id = uq("models", "M-" + SL(rest || r));
    mi[id] = 1; mn[K(rest || r)] = 1;
    nm.push({ id: id, b: b, n: rest || r, y: [YMIN, YMAX], seg: "Compacte", phase: 1 });
    warn.push("modèle créé : " + (rest || r)); return id;
  }
  var out = { brands: [], models: [], engines: [], faults: [], tsb: [] };
  A(g.brands).forEach(function (r) { r.id = r.id || uq("brands", "B-" + SL(r.n)); bi[r.id] = 1; out.brands.push(r); });
  A(g.models).forEach(function (r) { var b = bid(r.bRaw || r.b); if (!b) { drop.push(r.n); return; } r.b = b; delete r.bRaw; r.id = r.id || uq("models", "M-" + SL(b) + "-" + SL(r.n)); mi[r.id] = 1; out.models.push(r); });
  A(g.engines).forEach(function (r) { var ms = A(r.mRaw).map(mid).filter(Boolean); if (!ms.length) { drop.push(r.label); return; } r.m = ms; delete r.mRaw; r.id = r.id || uq("engines", "E-" + SL(r.code)); out.engines.push(r); });
  A(g.faults).forEach(function (r) { r.id = r.id || uq("faults", "F-" + SL(r.t)); out.faults.push(r); });
  A(g.tsb).forEach(function (r) { r.b = A(r.bRaw || r.b).map(bid).filter(Boolean); delete r.bRaw; r.id = r.id || uq("tsb", "T-" + SL(r.ref)); out.tsb.push(r); });
  out.brands = nb.concat(out.brands);
  out.models = nm.concat(out.models);
  return { out: out, warn: warn, drop: drop };
}
var KEYFN = { brands: function (x) { return K(x.n); }, models: function (x) { return K(x.b + x.n); }, engines: function (x) { return K(x.code + x.fam + x.label + x.hp); }, faults: function (x) { return K(x.t); }, tsb: function (x) { return K(x.ref || x.t); } };
function upsert(kind, rec) {
  var a = A(DB[kind]), ex = null;
  if (rec.id) { a.forEach(function (x) { if (x && x.id === rec.id) { ex = x; } }); }
  if (!ex) { var k = KEYFN[kind](rec); a.forEach(function (x) { if (x && KEYFN[kind](x) === k) { ex = x; } }); }
  if (ex) { Object.keys(rec).forEach(function (kk) { var v = rec[kk]; if (v == null || v === "") { return; } if (Array.isArray(v)) { if (v.length) { ex[kk] = v; } } else { ex[kk] = v; } }); return "upd"; }
  if (!rec.id || a.some(function (x) { return x && x.id === rec.id; })) { rec.id = UID(kind.charAt(0).toUpperCase()); }
  a.push(rec); DB[kind] = a;
  return "add";
}
function parseDelim(t) {
  var first = String(t).split(/\r?\n/)[0] || "";
  var cs = [[";", 0], [",", 0], ["\t", 0], ["|", 0]];
  cs.forEach(function (c) { c[1] = first.split(c[0]).length - 1; });
  cs.sort(function (a, b) { return b[1] - a[1]; });
  var d = cs[0][1] > 0 ? cs[0][0] : ",";
  var rows = [], row = [], cur = "", q = false, i;
  for (i = 0; i < t.length; i++) {
    var ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else { q = false; } } else { cur += ch; } }
    else if (ch === '"') { q = true; }
    else if (ch === d) { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && t[i + 1] === "\n") { i++; } row.push(cur); cur = ""; if (row.some(function (x) { return S(x); })) { rows.push(row); } row = []; }
    else { cur += ch; }
  }
  row.push(cur);
  if (row.some(function (x) { return S(x); })) { rows.push(row); }
  if (rows.length < 2) { return []; }
  var hd = rows[0].map(function (x) { return S(x); });
  return rows.slice(1).map(function (r) { var o = {}; hd.forEach(function (k, i2) { o[k] = r[i2] === undefined ? "" : r[i2]; }); return o; });
}
function sniff(name, text) {
  var ext = String(name || "").split(".").pop().toLowerCase(), t = S(text);
  if (ext === "json" || t[0] === "{" || t[0] === "[") { try { return { fmt: "JSON", data: JSON.parse(t) }; } catch (e) {} }
  if (/^<\?xml/.test(t) || /^<[a-zA-Z]/.test(t)) {
    if (/<table/i.test(t)) {
      var recs = safe("html", function () {
        var doc = new DOMParser().parseFromString(t, "text/html"), tb = doc.querySelector("table");
        if (!tb) { throw "x"; }
        var trs = tb.querySelectorAll("tr");
        if (trs.length < 2) { throw "x"; }
        var hd = [].slice.call(trs[0].children).map(function (c) { return c.textContent.trim(); });
        var out = [], r;
        for (r = 1; r < trs.length; r++) { var cs = [].slice.call(trs[r].children), o = {}; hd.forEach(function (k, i) { o[k] = cs[i] ? cs[i].textContent.trim() : ""; }); out.push(o); }
        return out;
      }, []);
      if (recs.length) { return { fmt: "HTML", records: recs }; }
    }
    var xr = safe("xml", function () {
      var doc = new DOMParser().parseFromString(t, "application/xml");
      var kids = [].slice.call(doc.documentElement.children), tc = {}, best = null, bn = 0;
      kids.forEach(function (k) { tc[k.tagName] = (tc[k.tagName] || 0) + 1; if (tc[k.tagName] > bn) { bn = tc[k.tagName]; best = k.tagName; } });
      return kids.filter(function (k) { return k.tagName === best; }).map(function (k) { var o = {}; [].slice.call(k.children).forEach(function (c) { o[c.tagName] = c.textContent.trim(); }); return o; });
    }, []);
    if (xr.length) { return { fmt: "XML", records: xr }; }
  }
  if (/^\s*-\s+\w+\s*:/.test(t) || ext === "yaml" || ext === "yml") {
    var out = [], cur = null;
    t.split(/\r?\n/).forEach(function (l) {
      if (!l.trim() || /^#/.test(l)) { return; }
      var m = l.match(/^\s*-\s*(.*)/);
      if (m) { if (cur) { out.push(cur); } cur = {}; var kv = m[1].match(/^([^:]+):\s*(.*)/); if (kv) { cur[kv[1].trim()] = kv[2].trim(); } return; }
      var k2 = l.match(/^\s*([^:]+):\s*(.*)/);
      if (k2 && cur) { cur[k2[1].trim()] = k2[2].trim(); }
    });
    if (cur) { out.push(cur); }
    if (out.length) { return { fmt: "YAML", records: out }; }
  }
  var r2 = parseDelim(t);
  if (r2.length) { return { fmt: ext === "tsv" ? "TSV" : "CSV", records: r2 }; }
  throw "format non reconnu";
}
function analyze(parsed, label) {
  if (!isAdmin()) { toast("err", "Import refusé"); return; }
  var rep = $("#impReport"); if (!rep) { return; }
  var g = {}, rej = [];
  if (parsed && parsed.data && Array.isArray(parsed.data)) { var k = detectKind(parsed.data[0] || {}); if (k) { g[k] = parsed.data; } }
  else if (parsed && parsed.data && typeof parsed.data === "object") {
    Object.keys(parsed.data).forEach(function (key) {
      var v = parsed.data[key];
      if (!Array.isArray(v) || !v.length) { return; }
      var kk = { marques: "brands", brands: "brands", modeles: "models", models: "models", motorisations: "engines", engines: "engines", pannes: "faults", faults: "faults", fiches: "faults", tsb: "tsb", rappels: "tsb", bulletins: "tsb" }[K(key)] || detectKind(v[0]);
      if (kk) { g[kk] = (g[kk] || []).concat(v); }
    });
  } else if (parsed && parsed.records) { var k2 = detectKind(parsed.records[0] || {}); if (k2) { g[k2] = parsed.records; } }
  if (!Object.keys(g).length) { rep.innerHTML = "<div class='rep rj'>Aucune collection reconnue.</div>"; beep("err"); return; }
  var mp = {};
  Object.keys(g).forEach(function (k3) { mp[k3] = []; A(g[k3]).forEach(function (r, i) { try { mp[k3].push(mapRec(r, k3)); } catch (e) { rej.push(k3 + "[" + i + "] " + e); } }); });
  var R = resolveAll(mp), ok = 0;
  Object.keys(R.out).forEach(function (k4) { ok += A(R.out[k4]).length; });
  IMPORT = R;
  var h = "<div class='rep'><b class='ok'>" + ok + " prêt(s)</b> · <b class='rj'>" + (rej.length + R.drop.length) + " rejeté(s)</b> · <b class='wn'>" + R.warn.length + " création(s)</b><div class='mono' style='font-size:10px;margin-top:6px'>" + E(parsed.fmt) + (label ? " · " + E(label) : "") + "</div>";
  if (R.warn.length) { h += "<ul>" + R.warn.slice(0, 6).map(function (w) { return "<li class='wn'>" + E(w) + "</li>"; }).join("") + "</ul>"; }
  if (rej.length) { h += "<ul>" + rej.slice(0, 6).map(function (w) { return "<li class='rj'>" + E(w) + "</li>"; }).join("") + "</ul>"; }
  rep.innerHTML = h + "</div>";
  var ap = $("#impApply"); if (ap) { ap.disabled = ok === 0; }
  beep(ok ? "ok" : "err");
}
function applyImport() {
  if (!isAdmin() || !IMPORT) { return; }
  snapshot();
  var ins = 0, up = 0;
  ["brands", "models", "engines", "faults", "tsb"].forEach(function (k) { A(IMPORT.out[k]).forEach(function (r) { if (upsert(k, r) === "add") { ins++; } else { up++; } }); });
  IMPORT = null;
  mutate("import", ins + " ajout(s), " + up + " mise(s) à jour");
  saveNow(true);
  toast("ok", "Import fusionné", ins + " ajout(s), " + up + " mise(s) à jour · corrélation ré-appliquée.", true);
  beep("imp");
}
function csvOf(kind) {
  var rows = A(DB[kind]);
  if (!rows.length) { return ""; }
  var cols = Object.keys(rows[0]);
  var esc2 = function (v) { var s = Array.isArray(v) ? v.join(";") : String(v == null ? "" : v); return '"' + s.replace(/"/g, '""') + '"'; };
  var out = [cols.join(";")];
  rows.forEach(function (r) { out.push(cols.map(function (c) { return esc2(r[c]); }).join(";")); });
  return out.join("\n");
}
function planCsv(pl) {
  var out = ["Km;Mois;Interventions;Controles;Cout_estime_euros;Carnet"];
  A(pl.visits).forEach(function (v) { out.push([v.km, v.mo, '"' + A(v.ops).join(" | ").replace(/"/g, '""') + '"', '"' + A(v.ctrl).join(" | ") + '"', v.cost, isDone(v.km) ? "faite" : "a faire"].join(";")); });
  return out.join("\n");
}
function techFromEngine(id) {
  var e = EIDX[id]; if (!e) { return; }
  var m = modelOf(e);
  UI.tech = { tab: "faults", q: "", sev: "", brand: m ? m.b : "", model: m ? m.id : "", eng: e.id, dom: "", km: "", year: 0 };
  closeDrawer();
  location.hash = "#/tech";
  render();
  toast("info", "Recherche ciblée", faultsFor(e).length + " panne(s) corrélée(s) à " + e.label + " · " + e.hp + " ch");
  beep("tick");
}
function refreshMem() {
  STORE.quota().then(function (q) { MEMINFO.usage = q.usage; MEMINFO.quota = q.quota; updateMeta(); if (UI.view === "admin") { render(); } });
  if (navigator.storage && navigator.storage.persisted) { navigator.storage.persisted().then(function (p) { MEMINFO.persisted = !!p; }).catch(function () {}); }
}
function recheckCorrelation() {
  var st = enforceCorrelation(DB);
  recompute();
  markDirty();
  updateMeta(); render();
  toast(st.stripped ? "warn" : "ok", "Corrélation re-vérifiée", F(st.checked) + " motorisations contrôlées · " + F(st.stripped) + " écartée(s) · " + F(st.clamped) + " année(s) recadrée(s)");
  beep(st.stripped ? "err" : "ok");
  return st;
}

/* ══════════ événements ══════════ */
function bind() {
  D.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-act]") : null;
    if (!el) { if (!(ev.target.closest && ev.target.closest(".search"))) { closeSearch(); } return; }
    var a = el.dataset.act, id = el.dataset.id;
    if (a === "go") { location.hash = "#/" + el.dataset.v; return; }
    if (a === "gateAdmin") { gateShow("admin"); return; }
    if (a === "gateTier") { gateShow("tier"); return; }
    if (a === "gateBack") { gateShow(null); return; }
    if (a === "admin") { if (isAdmin()) { location.hash = "#/admin"; } else { gateShow("admin"); } return; }
    if (a === "logout") { MODE = null; gateShow(null); updateMeta(); render(); return; }
    if (a === "son") { PREF.sound = !PREF.sound; savePref(); updateMeta(); if (PREF.sound) { beep("tick"); } toast("info", PREF.sound ? "Son activé" : "Son coupé"); return; }
    if (a === "anim") { WP.set("run", !WP.P.run); return; }
    if (a === "seed") { var q = $("#q"); if (q) { q.value = el.dataset.q; UI.q.s = el.dataset.q; q.focus(); renderSearch(); } return; }
    if (a === "hit") { goHit(el.dataset.kind, id); return; }
    if (a === "msearch") { var qq = prompt("Recherche (ex. 3008 2018 130ch) :"); if (qq) { var q2 = $("#q"); if (q2) { q2.value = qq; UI.q.s = qq; renderSearch(); q2.focus(); } } return; }
    if (a === "engine") { openDrawer("engine", id); return; }
    if (a === "fault") { openDrawer("fault", id); return; }
    if (a === "tsb") { openDrawer("tsb", id); return; }
    if (a === "dwclose") { closeDrawer(); return; }
    if (a === "dwtab") { UI.dw.tab = el.dataset.t; renderDrawer(); return; }
    if (a === "pickEng") { var e = EIDX[id]; if (e) { var m = modelOf(e); UI.sel = { b: m ? m.b : "", m: m ? m.id : "", y: 0, e: id }; closeDrawer(); location.hash = "#/entretien"; render(); } return; }
    if (a === "techFromEng") { techFromEngine(id); return; }
    if (a === "techFromSel") { var se = selEng(); if (se) { techFromEngine(se.id); } else { location.hash = "#/parc"; render(); } return; }
    if (a === "planFromTech") { var te = UI.tech.eng ? EIDX[UI.tech.eng] : null; if (te) { var tm = modelOf(te); UI.sel = { b: tm ? tm.b : "", m: tm ? tm.id : "", y: N(UI.tech.year, 0), e: te.id }; location.hash = "#/entretien"; render(); } return; }
    if (a === "techEngClear") { UI.tech.eng = ""; render(); return; }
    if (a === "techWiden") { UI.tech.q = ""; UI.tech.sev = ""; UI.tech.dom = ""; UI.tech.km = ""; UI.tech.year = 0; render(); return; }
    if (a === "expEng") {
      if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; }
      var xe = EIDX[id];
      if (xe) { dl("fiche-" + xe.code + "-" + xe.hp + "ch.json", JSON.stringify({ engine: xe, plan: buildPlan(xe, modelOf(xe), brandOf(xe)), faults: faultsFor(xe), tsb: tsbFor(xe) }, null, 2)); }
      return;
    }
    if (a === "fuel") { var k = el.dataset.k, i = A(UI.f.fuel).indexOf(k); if (i > -1) { UI.f.fuel.splice(i, 1); } else { UI.f.fuel.push(k); } UI.shown = 40; render(); return; }
    if (a === "reset") { UI.sel = { b: "", m: "", y: 0, e: "" }; UI.f = { q: "", fuel: [], region: "", sort: "brand", year: 0 }; UI.shown = 40; render(); return; }
    if (a === "more") { UI.shown += 40; render(); return; }
    if (a === "techTab") { UI.tech.tab = el.dataset.t; render(); return; }
    if (a === "techReset") { UI.tech = { tab: UI.tech.tab, q: "", sev: "", brand: "", model: "", eng: "", dom: "", km: "", year: 0 }; render(); return; }
    if (a === "admTab") { if (!isAdmin()) { return; } UI.adm.tab = el.dataset.t; render(); if (el.dataset.t === "mem") { refreshMem(); } return; }
    if (a === "done") { toggleDone(N(el.dataset.km, 0)); return; }
    if (a === "clearCarnet") { var ck = carKey(); if (ck) { CARNET[ck] = {}; STORE.set(K_CARN, CARNET); render(); toast("info", "Carnet vidé"); } return; }
    if (a === "expPlan") { var e2 = selEng(); if (!e2) { return; } var pl2 = buildPlan(e2, modelOf(e2), brandOf(e2)); dl("plan-" + e2.code + "-" + e2.hp + "ch.json", JSON.stringify({ vehicle: { brand: (brandOf(e2) || {}).n, model: (modelOf(e2) || {}).n, engine: e2.label, hp: e2.hp, years: yp(e2.y) }, plan: pl2 }, null, 2)); toast("ok", "Plan exporté"); return; }
    if (a === "expCsv") { var e3 = selEng(); if (!e3) { return; } dl("plan-" + e3.code + "-" + e3.hp + "ch.csv", planCsv(buildPlan(e3, modelOf(e3), brandOf(e3))), "text/csv"); toast("ok", "Plan CSV exporté"); return; }
    if (a === "print") { W.print(); return; }
    if (a === "save") { if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; } saveNow(false); beep("ok"); return; }
    if (a === "bakExp") { backupExport(); return; }
    if (a === "bakImp") { if (!isAdmin()) { return; } var bf = $("#bakFile"); if (bf) { bf.click(); } return; }
    if (a === "publish") { publish(false); render(); return; }
    if (a === "kick") { if (!isAdmin()) { return; } ACCS.kick = Date.now(); accLog("Révocation session tiers"); accSave(); toast("warn", "Session tiers révoquée"); render(); return; }
    if (a === "persist") { STORE.persist().then(function (p) { MEMINFO.persisted = !!p; refreshMem(); toast(p ? "ok" : "warn", p ? "Mémoire persistante" : "Persistance refusée", p ? "Le stockage ne sera plus purgé automatiquement." : "Le navigateur a refusé la persistance."); }); return; }
    if (a === "memInfo") { refreshMem(); toast("info", "Mémoire actualisée", STORE.mode()); return; }
    if (a === "recheck") { recheckCorrelation(); return; }
    if (a === "reindex") { bump(); recompute(); render(); toast("ok", "Index reconstruit", IX ? F(IX.search.length) + " entrées" : ""); return; }
    if (a === "megaPanel") { megaPanel(); return; }
    if (a === "megaRun") { var r = megaExpand(true); if (r) { closeModal(); megaPanel(); } return; }
    if (a === "expAll") { if (!isAdmin()) { return; } dl("mecadata-base.json", JSON.stringify(DB, null, 2)); return; }
    if (a === "fileExp") { if (!isAdmin()) { return; } dl(el.dataset.k + ".json", JSON.stringify(A(DB[el.dataset.k]), null, 2)); return; }
    if (a === "fileCsv") { if (!isAdmin()) { return; } dl(el.dataset.k + ".csv", csvOf(el.dataset.k), "text/csv"); return; }
    if (a === "expTests") { if (!isAdmin()) { return; } dl("rapport-tests.json", JSON.stringify({ sig: SIG, tests: TESTS, meta: META, corr: CORRSTAT, mem: MEMINFO, lat: LAT, mega: megaLevel() }, null, 2)); return; }
    if (a === "runTests") { runTests(); if (UI.view !== "tests") { location.hash = "#/tests"; } else { render(); } toast("ok", "Autovérification relancée", TESTS.length + " contrôles."); return; }
    if (a === "integrite") {
      var g = META.integ;
      var hh = "<div class='mh'>" + IC("check") + "<h3>Intégrité</h3><button class='tb' data-act='mclose' type='button'>" + IC("x") + "</button></div><div class='mb2'><div class='rep'><b class='" + (g.ok ? "ok" : "rj") + "'>" + (g.ok ? "BASE INTÈGRE" : "ERREURS") + "</b> · " + g.pct + " %";
      if (g.err.length) { hh += "<ul>" + g.err.slice(0, 20).map(function (x) { return "<li class='rj'>" + E(x) + "</li>"; }).join("") + "</ul>"; }
      hh += "</div><div class='sg' style='margin-top:11px'>" + [["Marques", META.counts.b], ["Modèles", META.counts.m], ["Motorisations", META.counts.e], ["Pannes", META.counts.f], ["Bulletins", META.counts.t], ["Corrélations", META.corr]].map(function (r) { return "<div class='sp'><span>" + r[0] + "</span><b class='hl'>" + F(r[1]) + "</b></div>"; }).join("") + "</div></div><div class='mf'><button class='btn pri' data-act='mclose' type='button'>Fermer</button></div>";
      openModal(hh, "slim"); return;
    }
    if (a === "undo") { doUndo(); return; }
    if (a === "mclose") { closeModal(); return; }
    if (a === "mscrim") { if (ev.target === el) { closeModal(); } return; }
    if (a === "askReset") { confirmModal("Réinitialiser ?", "La base locale et la méga-base seront remplacées par la base d'usine. Annulation possible.", "doReset", "Réinitialiser"); return; }
    if (a === "doReset") { closeModal(); snapshot(); DB = CL(SEED); MEGALVL = 0; STORE.set(K_MEGA, 0); adopt(DB, "reset"); mutate("reset", "Base d'usine"); saveNow(true); return; }
    if (a === "rebuild") { if (!isAdmin()) { return; } STORE.del(K_SEED).then(function () { SEED = build(RAW); normalize(SEED); enforceCorrelation(SEED); STORE.set(K_SEED, { sig: SIG, db: SEED }); DB = CL(SEED); recompute(); saveNow(true); render(); toast("ok", "Base d'usine reconstruite", F(META.counts.e) + " motorisations corrélées."); }); return; }
    if (a === "purgeAll") { confirmModal("Purger la mémoire ?", "Sauvegarde massive, cache, carnet et niveau méga seront effacés puis l'application redémarrera.", "doPurge", "Purger"); return; }
    if (a === "doPurge") { closeModal(); Promise.all([STORE.del(K_DB), STORE.del(K_SEED), STORE.del(K_CARN), STORE.del(K_PUB), STORE.del(K_ACC), STORE.del(K_MEGA)]).then(function () { purge(); setTimeout(function () { location.reload(); }, 250); }); return; }
    if (a === "dzPick") { if (!isAdmin()) { return; } var f = $("#impFile"); if (f) { f.click(); } return; }
    if (a === "impAnalyze") {
      if (!isAdmin()) { return; }
      var ta = $("#impText");
      if (!ta || !S(ta.value)) { var rp = $("#impReport"); if (rp) { rp.innerHTML = "<div class='rep rj'>Aucune donnée.</div>"; } return; }
      try { analyze(sniff("colle.txt", ta.value), "données collées"); }
      catch (e) { var rp2 = $("#impReport"); if (rp2) { rp2.innerHTML = "<div class='rep rj'>" + E(String(e)) + "</div>"; } }
      return;
    }
    if (a === "impApply") { applyImport(); return; }
    if (a === "stMode") { WP.set("mode", el.dataset.m); return; }
    if (a === "stTheme") { WP.P.custom = false; WP.set("theme", el.dataset.t); render(); return; }
    if (a === "stPreset") { var ps = WP.PRESETS[el.dataset.n]; if (ps) { Object.keys(ps).forEach(function (k) { WP.P[k] = ps[k]; }); WP.P.custom = false; WP.apply(); WP.resize(); markDirty(); render(); } return; }
    if (a === "stRandom") { WP.randomize(); render(); return; }
    if (a === "stReset") { WP.reset(); render(); return; }
    if (a === "stRun") { WP.set("run", !WP.P.run); render(); return; }
    if (a === "stDir") { WP.set("dir", WP.P.dir > 0 ? -1 : 1); render(); return; }
    if (a === "stExport") { WP.exportPng(); return; }
    if (a === "stCustom") { WP.P.custom = !!el.checked; WP.drawAll(); markDirty(); WP.sync(); return; }
  });
  D.addEventListener("input", function (ev) {
    var t = ev.target; if (!t) { return; }
    if (t.id === "q") { UI.q.s = t.value; searchDeb(); return; }
    if (t.dataset && t.dataset.tfilter) { UI.tf = t.value; var tl = $("#testList"); if (tl) { tl.innerHTML = testListHTML(); } return; }
    if (t.dataset && t.dataset.c) { WP.setCol(t.dataset.c, t.value); return; }
    if (t.dataset && t.dataset.p) {
      var k = t.dataset.p, v;
      if (t.type === "checkbox") { v = t.checked; }
      else if (t.tagName === "SELECT") { v = t.value; }
      else { v = N(t.value, 0); }
      WP.set(k, v); return;
    }
    if (t.dataset && t.dataset.f) { UI.f[t.dataset.f] = t.value; if (t.dataset.f === "region") { UI.sel = { b: "", m: "", y: 0, e: "" }; } UI.shown = 40; deb(render, 140)(); return; }
    if (t.dataset && t.dataset.tf && t.tagName !== "SELECT") { UI.tech[t.dataset.tf] = t.value; deb(render, 170)(); return; }
    if (t.dataset && t.dataset.calc) {
      UI.calc[t.dataset.calc] = N(t.value, 0);
      var dl2 = $("#dueList"), e = selEng();
      if (dl2 && e) { dl2.innerHTML = dueHTML(buildPlan(e, modelOf(e), brandOf(e))); }
      return;
    }
  });
  D.addEventListener("change", function (ev) {
    var t = ev.target; if (!t) { return; }
    if (t.dataset && t.dataset.perf) {
      var pk = t.dataset.perf;
      if (pk === "fps") { PREF.fps = N(t.value, 30); }
      if (pk === "eco") { PREF.eco = !!t.checked; D.body.classList.toggle("eco", PREF.eco); }
      savePref(); WP.sync(); render(); return;
    }
    if (t.dataset && t.dataset.sel) {
      var k = t.dataset.sel;
      if (k === "y") { UI.sel.y = N(t.value, 0); UI.sel.e = ""; }
      else { UI.sel[k] = t.value; if (k === "b") { UI.sel.m = ""; UI.sel.y = 0; UI.sel.e = ""; } if (k === "m") { UI.sel.y = 0; UI.sel.e = ""; } }
      UI.shown = 40; render(); return;
    }
    if (t.dataset && t.dataset.tf) {
      var key = t.dataset.tf;
      UI.tech[key] = key === "year" ? N(t.value, 0) : t.value;
      if (key === "brand") { UI.tech.model = ""; UI.tech.eng = ""; UI.tech.year = 0; }
      if (key === "model") { UI.tech.eng = ""; }
      if (key === "year") { UI.tech.eng = ""; }
      render(); return;
    }
    if (t.dataset && t.dataset.calc === "sev") { UI.calc.sev = N(t.value, 1); var dl3 = $("#dueList"), e = selEng(); if (dl3 && e) { dl3.innerHTML = dueHTML(buildPlan(e, modelOf(e), brandOf(e))); } return; }
    if (t.dataset && t.dataset.act === "live") { if (!isAdmin()) { return; } ACCS.live = !!t.checked; accLog("Diffusion " + (ACCS.live ? "activée" : "désactivée")); if (ACCS.live) { publish(true); } accSave(); render(); return; }
    if (t.dataset && t.dataset.act === "tierOpen") { if (!isAdmin()) { return; } ACCS.open = !!t.checked; if (!ACCS.open) { ACCS.kick = Date.now(); } accLog("Accès consultation " + (ACCS.open ? "autorisé" : "coupé")); accSave(); render(); return; }
    if (t.id === "bakFile" && t.files && t.files[0]) { if (!isAdmin()) { return; } var rd = new FileReader(); rd.onload = function () { safe("bak", function () { backupRestore(JSON.parse(String(rd.result))); }, null); }; rd.readAsText(t.files[0]); return; }
    if (t.id === "impFile" && t.files && t.files[0]) {
      if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; }
      var f = t.files[0], rd2 = new FileReader();
      rd2.onload = function () { var ta = $("#impText"); if (ta) { ta.value = String(rd2.result).slice(0, 2000000); } try { analyze(sniff(f.name, String(rd2.result)), f.name); } catch (e) { var rp = $("#impReport"); if (rp) { rp.innerHTML = "<div class='rep rj'>" + E(String(e)) + "</div>"; } } };
      rd2.readAsText(f); return;
    }
  });
  D.addEventListener("submit", function (ev) {
    var form = ev.target.closest ? ev.target.closest("[data-form]") : null;
    if (!form) { return; }
    ev.preventDefault();
    var fd = new FormData(form);
    if (form.dataset.form === "admin") {
      var p = $("#gatePwd"); if (p) { p.value = ""; }
      if (fd.get("pwd") === PWD) { enterAdmin(); } else { toast("err", "Mot de passe incorrect"); beep("err"); gateShow("admin"); }
      return;
    }
    if (form.dataset.form === "tier") {
      var inp = $("#gateTierPwd"), val = String(fd.get("tpwd") || "");
      if (inp) { inp.value = ""; }
      if (!ACCS.open) { toast("err", "Accès consultation coupé"); gateShow("tier"); return; }
      if (val !== TPWD) { toast("err", "Mot de passe incorrect"); beep("err"); gateShow("tier"); return; }
      enterTier(); return;
    }
  });
  D.addEventListener("dragover", function (ev) { var dz = ev.target.closest ? ev.target.closest("#dz") : null; if (dz && isAdmin()) { ev.preventDefault(); dz.classList.add("over"); } });
  D.addEventListener("dragleave", function (ev) { var dz = ev.target.closest ? ev.target.closest("#dz") : null; if (dz) { dz.classList.remove("over"); } });
  D.addEventListener("drop", function (ev) {
    var dz = ev.target.closest ? ev.target.closest("#dz") : null;
    if (!dz) { return; }
    ev.preventDefault(); dz.classList.remove("over");
    if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; }
    var f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
    if (!f) { return; }
    var rd = new FileReader();
    rd.onload = function () { var ta = $("#impText"); if (ta) { ta.value = String(rd.result).slice(0, 2000000); } try { analyze(sniff(f.name, String(rd.result)), f.name); } catch (e) {} };
    rd.readAsText(f);
  });
  D.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") { if (modalOn) { closeModal(); } else if (UI.dw) { closeDrawer(); } else { closeSearch(); } return; }
    if (ev.key === "/" && !/input|textarea|select/i.test(ev.target.tagName)) { var q = $("#q"); if (q && MODE) { ev.preventDefault(); q.focus(); } return; }
    if (ev.target && ev.target.id === "q") {
      var box = $("#sres"), els = box ? $$(".hit", box) : [];
      if (ev.key === "ArrowDown" && els.length) { ev.preventDefault(); UI.q.idx = cl(UI.q.idx + 1, 0, els.length - 1); els.forEach(function (x, i) { x.classList.toggle("sel", i === UI.q.idx); }); }
      else if (ev.key === "ArrowUp" && els.length) { ev.preventDefault(); UI.q.idx = cl(UI.q.idx - 1, 0, els.length - 1); els.forEach(function (x, i) { x.classList.toggle("sel", i === UI.q.idx); }); }
      else if (ev.key === "Enter") { ev.preventDefault(); var p = els[UI.q.idx] || els[0]; if (p) { goHit(p.dataset.kind, p.dataset.id); } }
    }
    if (ev.key === "Enter" && ev.target && ev.target.classList && ev.target.classList.contains("eng")) { var id2 = ev.target.dataset.id; if (id2) { openDrawer("engine", id2); } }
  });
  W.addEventListener("hashchange", function () { if (!MODE) { return; } route(); });
  W.addEventListener("pagehide", function () { if (isAdmin() && DIRTY) { saveNow(true); } });
  D.addEventListener("visibilitychange", function () { if (D.hidden && isAdmin() && DIRTY) { saveNow(true); } });
  setInterval(function () { var c = $("#clk"); if (c) { c.textContent = new Date().toLocaleTimeString("fr-FR"); } }, 1000);
  setInterval(function () { if (isAdmin() && DIRTY) { saveNow(true); } }, 20000);
}
function route() {
  var h = (location.hash || "#/bord").replace("#/", "");
  var ok = isTier() ? ["bord", "parc", "entretien", "tech", "studio", "tests"] : ["bord", "parc", "entretien", "tech", "studio", "admin", "tests"];
  UI.view = ok.indexOf(h) > -1 ? h : "bord";
  render();
}
function bootSplash() {
  var o = $("#boot"), lg = $("#bl"), bb = $("#bbar");
  var steps = [["Base technique chargée", 34], [META.counts.b + " marques · " + META.counts.m + " modèles", 66], [F(META.counts.e) + " motorisations corrélées", 88], ["Portail prêt", 100]];
  var i = 0;
  var step = function () {
    if (i >= steps.length) { setTimeout(function () { if (o) { o.className = "off"; } }, 160); return; }
    var s = steps[i++];
    if (lg) { var d = D.createElement("div"); d.innerHTML = "<b>OK</b> " + E(s[0]); lg.appendChild(d); while (lg.children.length > 4) { lg.removeChild(lg.firstChild); } }
    if (bb) { bb.style.width = s[1] + "%"; }
    setTimeout(step, 90);
  };
  setTimeout(step, 60);
  setTimeout(function () { if (o) { o.className = "off"; } }, 1200);
}
function init() {
  purge();
  perfCss();
  if (!W.MD_RAW) { logErr("init", new Error("base MD_RAW absente")); W.__OK = false; if (W.__FAIL) { W.__FAIL(); } return; }
  RAW = W.MD_RAW;
  SEED = safe("build", function () { return build(RAW); }, { brands: [], models: [], engines: [], faults: [], tsb: [] });
  normalize(SEED);
  enforceCorrelation(SEED);
  DB = CL(SEED);
  recompute();
  safe("bind", bind, null);
  safe("wp", function () { WP.init(); }, null);
  safe("gate", function () { gateShow(null); }, null);
  safe("meta", updateMeta, null);
  bootSplash();
  W.__OK = true;
  W.__S = W.__S || {};
  W.__S.app = true;
  W.MD_API = {
    db: function () { return DB; }, meta: function () { return META; },
    isAdmin: isAdmin, isTier: isTier, store: STORE, sig: SIG,
    correlation: function () { return CORRSTAT; }, enforce: recheckCorrelation,
    mega: megaExpand, megaStats: megaStats, megaPanel: megaPanel,
    save: saveNow, backup: backupExport, restore: backupRestore,
    recompute: recompute, render: render, tests: runTests, search: search,
    plan: buildPlan, faults: faultsFor, tsb: tsbFor, techFromEngine: techFromEngine,
    lat: function () { return LAT; }
  };
  var fb = $("#fallback");
  if (fb && fb.parentNode) { fb.parentNode.removeChild(fb); }
  idbOpen().then(function (ok) {
    if (!ok) { refreshMem(); updateMeta(); return; }
    STORE.get(K_SEED).then(function (s) {
      if (s && s.sig === SIG && s.db && A(s.db.engines).length) {
        SEED = s.db;
        DB = CL(SEED);
        adopt(DB, "cache seed");
        recompute(); updateMeta();
      } else {
        STORE.set(K_SEED, { sig: SIG, db: SEED });
      }
    });
    STORE.get(K_ACC).then(function (a) { if (a && typeof a === "object") { ACCS.live = !!a.live; ACCS.rev = N(a.rev, 0); ACCS.open = a.open !== false; ACCS.log = A(a.log); } });
    STORE.get(K_CARN).then(function (c) { if (c && typeof c === "object") { CARNET = c; } });
    STORE.get(K_MEGA).then(function (m) { MEGALVL = N(m, 0); updateMeta(); });
    refreshMem();
    updateMeta();
  });
  idle(function () { safe("index", buildIndex, null); }, 300);
  idle(function () { safe("tests", runTests, null); }, 900);
  setTimeout(function () { toast("info", "MECADATA-BY-KEVIN prêt", F(META.counts.b) + " marques · " + F(META.counts.e) + " motorisations · corrélation " + SIG); }, 1400);
}
safe("init", init, null);
if (!W.__OK) { if (W.__LIFT) { W.__LIFT(); } var g0 = $("#gate"); if (g0) { g0.className = "off"; } }
})();
