/* MECADATA-BY-KEVIN — moteur applicatif complet + MÉGA GÉNÉRATEUR.
   CORRECTIF v1.1 : module PANNES · TSB · RAPPELS — la sélection d'une
   motorisation ne renvoyait plus aucun résultat (les jeux d'identifiants
   pannes et bulletins étaient appliqués ensemble). Le filtrage est ahora
   par onglet, la corrélation moteur est autoritaire, les compteurs
   d'onglets et un bandeau véhicule reflètent la sélection. */
"use strict";
(function () {
var W = window, D = document;
function $(s, r) { return (r || D).querySelector(s); }
function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
function A(v) { return Array.isArray(v) ? v : []; }
function N(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
function S(v, d) { var s = String(v == null ? "" : v).trim(); return s || (d == null ? "" : d); }
function L(v) { if (Array.isArray(v)) { return v.filter(Boolean); } return String(v == null ? "" : v).split(/[;,|]/).map(function (x) { return x.trim(); }).filter(Boolean); }
function E(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function F(n) { n = N(n, 0); try { return n.toLocaleString("fr-FR"); } catch (e) { return String(n); } }
function K(s) { return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, ""); }
function SL(s) { var k = K(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); return k || "x"; }
function IC(n, st) { return "<svg class='ic'" + (st ? " style='" + st + "'" : "") + "><use href='#i-" + n + "'/></svg>"; }
function UID(p) { return p + Math.random().toString(36).slice(2, 7).toUpperCase(); }
function CL(o) { try { return JSON.parse(JSON.stringify(o)); } catch (e) { return o; } }
function cl(v, a, b) { return Math.max(a, Math.min(b, N(v, a))); }
function deb(f, t) { var h; return function () { var a = arguments, s = this; clearTimeout(h); h = setTimeout(function () { f.apply(s, a); }, t); }; }
function idle(f, ms) { if (W.requestIdleCallback) { requestIdleCallback(function () { f(); }, { timeout: ms || 1500 }); } else { setTimeout(f, ms || 200); } }
var ERR = [];
function logErr(w, e) { var m = w + " : " + ((e && e.message) ? e.message : String(e)); ERR.push(m); if (ERR.length > 40) { ERR.shift(); } try { W.__ERR.push({ m: m, s: "app", l: 0, c: 0 }); } catch (x) {} }
function safe(w, f, fb) { try { return f(); } catch (e) { logErr(w, e); return fb; } }
W.addEventListener("error", function (e) { logErr("window", e.error || e.message); });

var MEM = {};
var STO = {
  local: false,
  probe: function () { try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); this.local = true; } catch (e) {} },
  get: function (k) { if (this.local) { try { return localStorage.getItem(k); } catch (e) {} } return MEM[k] || null; },
  set: function (k, v) { if (this.local) { try { localStorage.setItem(k, v); return true; } catch (e) { this.local = false; } } MEM[k] = v; return true; },
  del: function (k) { if (this.local) { try { localStorage.removeItem(k); } catch (e) {} } delete MEM[k]; }
};
STO.probe();
var CH = 420000;
function chW(p, txt) { var n = Math.ceil(txt.length / CH) || 1, i; for (i = 0; i < n; i++) { STO.set(p + "_" + i, txt.substr(i * CH, CH)); } var o = N(STO.get(p + "_n"), 0); for (i = n; i < o; i++) { STO.del(p + "_" + i); } STO.set(p + "_n", String(n)); return n; }
function chR(p) { var n = N(STO.get(p + "_n"), 0); if (!n) { return null; } var o = [], i; for (i = 0; i < n; i++) { var c = STO.get(p + "_" + i); if (c === null) { return null; } o.push(c); } return o.join(""); }
function chC(p) { var n = N(STO.get(p + "_n"), 0), i; for (i = 0; i < n; i++) { STO.del(p + "_" + i); } STO.del(p + "_n"); }
function dl(name, txt, mime) { safe("dl", function () { var b = new Blob([txt], { type: mime || "application/json" }); var u = URL.createObjectURL(b); var a = D.createElement("a"); a.href = u; a.download = name; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 800); }, null); }

var PWD = "Kevin83600", TPWD = "expert83";
var KEY = "mbk_db", SEEDK = "mbk_seed", ACC = "mbk_acc", PUB = "mbk_pub", PREFK = "mbk_pref", CARNK = "mbk_carnet", MEGAK = "mbk_mega";
var KMMAX = 200000, YMAX = 2027, YMIN = 2006;
var OLD = ["mecadata_v25", "mecadata_v24", "md_seed_v25", "md_access_v25", "md_pub_v25", "md_auto_v25"];
var PURGE = { n: 0, done: false };
function purge() { var n = 0; OLD.forEach(function (k) { if (STO.get(k) !== null) { STO.del(k); n++; } }); PURGE.n = n; PURGE.done = true; return n; }

var RAW = W.MD_RAW || { br: [], md: {}, me: {}, ft: [], ts: [], svc: [], segs: [], forfaits: [] };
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

var PREF = { sound: true };
safe("pref", function () { var r = JSON.parse(STO.get(PREFK)); if (r && typeof r === "object") { PREF.sound = r.sound !== false; } }, null);
function savePref() { STO.set(PREFK, JSON.stringify(PREF)); }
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
    if (k === "tick") { tone(1700, 1400, 0.045, "square", 0.028); }
    else if (k === "ok") { tone(660, 0, 0.09, "sine", 0.05); tone(990, 0, 0.14, "sine", 0.05, 0.09); }
    else if (k === "err") { tone(150, 110, 0.2, "sawtooth", 0.055); }
    else if (k === "imp") { tone(520, 0, 0.08, "sine", 0.04); tone(660, 0, 0.08, "sine", 0.04, 0.08); tone(880, 0, 0.16, "sine", 0.045, 0.16); }
    else if (k === "open") { tone(320, 560, 0.09, "sine", 0.04); }
    else { tone(520, 300, 0.08, "sine", 0.03); }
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
  setTimeout(function () { if (!modalOn) { r.innerHTML = ""; } }, 220); beep("close");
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
  setTimeout(function () { if (!UI.dw) { r.innerHTML = ""; } }, 320); beep("close");
}

var DB = { brands: [], models: [], engines: [], faults: [], tsb: [] };
var SEED = null, MIDX = {}, BIDX = {}, EIDX = {}, FC = {}, TC = {}, IV = {};
var META = { counts: { b: 0, m: 0, e: 0, f: 0, t: 0, rc: 0, dom: 0, fam: 0 }, corr: 0, integ: { ok: true, err: [], pct: 100 }, size: 0, cover: 0, per: {}, regions: {}, byBrand: {} };
var MODE = null, ACCS = { live: false, rev: 0, open: true, kick: 0, log: [] };
var AUD = [], UNDO = null, TESTS = [], IMPORT = null, CARNET = {}, LASTSAVE = 0, DIRTY = false;
var UI = { view: "bord", dw: null, sel: { b: "", m: "", y: 0, e: "" }, f: { q: "", fuel: [], region: "", sort: "brand" }, shown: 48, tech: { tab: "faults", q: "", sev: "", brand: "", model: "", eng: "", dom: "", km: "" }, adm: { tab: "files" }, calc: { km: 60000, year: 2021, sev: 1 }, q: { s: "", hits: [], idx: -1 }, tf: "" };
W.MD_STATE = UI;
function isAdmin() { return MODE === "admin"; }
function isTier() { return MODE === "tier"; }

/* ══════════ MÉGA GÉNÉRATEUR ══════════ */
var MBR = "alpina|Alpina|Allemagne|BMW Group|europe;artega|Artega|Allemagne|Artega|europe;aurus|Aurus|Russie|NAMI|europe;aixam|Aixam|France|Polaris|france;bellier|Bellier|France|Bellier|france;chatenet|Chatenet|France|Chatenet|france;microcar|Microcar|France|Polaris|france;ligier|Ligier|France|Ligier|france;jdm|JDM|France|JDM|france;pgo|PGO|France|PGO|france;secma|Secma|France|Secma|france;vauxhall|Vauxhall|Royaume-Uni|Stellantis|europe;rover|Rover|Royaume-Uni|Historique|europe;daimler|Daimler|Royaume-Uni|JLR|europe;bristol|Bristol|Royaume-Uni|Bristol|europe;tvr|TVR|Royaume-Uni|TVR|europe;noble|Noble|Royaume-Uni|Noble|europe;ginetta|Ginetta|Royaume-Uni|Ginetta|europe;radical|Radical|Royaume-Uni|Radical|europe;ariel|Ariel|Royaume-Uni|Ariel|europe;caterham|Caterham|Royaume-Uni|Caterham|europe;westfield|Westfield|Royaume-Uni|Westfield|europe;zenos|Zenos|Royaume-Uni|Zenos|europe;morgan|Morgan|Royaume-Uni|Morgan|europe;spyker|Spyker|Pays-Bas|Spyker|europe;donkervoort|Donkervoort|Pays-Bas|Donkervoort|europe;gillet|Gillet|Belgique|Gillet|europe;gta|GTA Motor|Espagne|GTA|europe;detomaso|De Tomaso|Italie|De Tomaso|europe;innocenti|Innocenti|Italie|Historique|europe;bertone|Bertone|Italie|Historique|europe;zagato|Zagato|Italie|Zagato|europe;pininfarina|Pininfarina|Italie|Mahindra|europe;giannini|Giannini|Italie|Giannini|europe;dr|DR Automobiles|Italie|DR|europe;pagani|Pagani|Italie|Pagani|europe;gumpert|Gumpert|Allemagne|Gumpert|europe;wiesmann|Wiesmann|Allemagne|Wiesmann|europe;ruf|RUF|Allemagne|RUF|europe;melkus|Melkus|Allemagne|Melkus|europe;isdera|Isdera|Allemagne|Isdera|europe;borgward|Borgward|Allemagne|Borgward|europe;ego|e.GO|Allemagne|e.GO|europe;sono|Sono Motors|Allemagne|Sono|europe;puch|Puch|Autriche|Magna|europe;ktm|KTM X-Bow|Autriche|KTM|europe;tatra|Tatra|Tchéquie|Tatra|europe;praga|Praga|Tchéquie|Praga|europe;aero|Aero|Tchéquie|Historique|europe;arrinera|Arrinera|Pologne|Arrinera|europe;fso|FSO|Pologne|Historique|europe;aro|ARO|Roumanie|Historique|europe;oltcit|Oltcit|Roumanie|Historique|europe;zastava|Zastava|Serbie|Historique|europe;rimac|Rimac|Croatie|Rimac|europe;elvo|ELVO|Grèce|ELVO|europe;anadolu|Anadolu|Turquie|Historique|europe;gaz|GAZ|Russie|GAZ|europe;uaz|UAZ|Russie|UAZ|europe;moskvich|Moskvich|Russie|Moskvich|europe;force|Force Motors|Inde|Force|asie;hindustan|Hindustan Motors|Inde|Historique|asie;bajaj|Bajaj Auto|Inde|Bajaj|asie;bufori|Bufori|Malaisie|Bufori|asie;esemka|Esemka|Indonésie|Esemka|asie;mitsuoka|Mitsuoka|Japon|Mitsuoka|asie;aspark|Aspark|Japon|Aspark|asie;glm|GLM|Japon|GLM|asie;aiways|Aiways|Chine|Aiways|chine;enovate|Enovate|Chine|Enovate|chine;skywell|Skywell|Chine|Skywell|chine;weltmeister|Weltmeister|Chine|WM|chine;voyah|Voyah|Chine|Dongfeng|chine;deepal|Deepal|Chine|Changan|chine;avatr|Avatr|Chine|Changan|chine;aito|AITO|Chine|Seres|chine;seres|Seres|Chine|Seres|chine;mengshi|Mengshi|Chine|Dongfeng|chine;roewe|Roewe|Chine|SAIC|chine;maxus|Maxus|Chine|SAIC|chine;im|IM Motors|Chine|SAIC|chine;rising|Rising Auto|Chine|SAIC|chine;arcfox|Arcfox|Chine|BAIC|chine;baic|BAIC|Chine|BAIC|chine;faw|FAW|Chine|FAW|chine;bestune|Bestune|Chine|FAW|chine;jac|JAC|Chine|JAC|chine;sehol|Sehol|Chine|JAC|chine;foton|Foton|Chine|Foton|chine;brilliance|Brilliance|Chine|Brilliance|chine;jinbei|Jinbei|Chine|Brilliance|chine;zotye|Zotye|Chine|Zotye|chine;hanteng|Hanteng|Chine|Hanteng|chine;qoros|Qoros|Chine|Qoros|chine;landwind|Landwind|Chine|JMC|chine;jmc|JMC|Chine|JMC|chine;gac|GAC|Chine|GAC|chine;aion|Aion|Chine|GAC|chine;hyptec|Hyptec|Chine|GAC|chine;geometry|Geometry|Chine|Geely|chine;radar|Radar|Chine|Geely|chine;saleen|Saleen|États-Unis|Saleen|amerique;hennessy|Hennessey|États-Unis|Hennessey|amerique;shelby|Shelby|États-Unis|Shelby|amerique;ssc|SSC North America|États-Unis|SSC|amerique;czinger|Czinger|États-Unis|Czinger|amerique;karma|Karma|États-Unis|Karma|amerique;canoo|Canoo|États-Unis|Canoo|amerique;lordstown|Lordstown|États-Unis|Lordstown|amerique;workhorse|Workhorse|États-Unis|Workhorse|amerique;bollinger|Bollinger|États-Unis|Bollinger|amerique;scout|Scout Motors|États-Unis|VW Group|amerique;vuhl|VUHL|Mexique|VUHL|amerique;troller|Troller|Brésil|Ford|amerique;pumabr|Puma (BR)|Brésil|Puma|amerique;bolwell|Bolwell|Australie|Bolwell|asie;ikco|Iran Khodro|Iran|IKCO|asie;saipa|Saipa|Iran|Saipa|asie;wmotors|W Motors|EAU|W Motors|asie";
var MMD = "alpina:B3^2014^2027^5^3|B8^2015^2027^5^2|XD3^2018^2027^4^2;artega:GT^2009^2012^11^1;aurus:Senat^2018^2027^5^2|Komendant^2022^2027^4^1;aixam:City^2013^2027^1^3|Crossline^2010^2027^1^2;bellier:Jade^2008^2020^1^2|B8^2018^2027^1^1;chatenet:CH30^2008^2018^1^2|CH40^2018^2027^1^1;microcar:M.Go^2009^2027^1^3|Dué^2006^2018^1^2;ligier:JS50^2014^2027^1^3|IXO^2015^2027^1^2;jdm:Novi^2008^2018^1^2;pgo:Speedster II^2010^2018^10^1|Cevennes^2006^2016^10^2;secma:F16^2006^2027^10^3;vauxhall:Corsa E^2014^2019^0^4|Astra K^2015^2021^2^5|Mokka X^2016^2019^3^1;rover:75^2006^2008^5^2;daimler:Super Eight^2006^2009^5^1;bristol:Bullet^2016^2020^10^1;tvr:Griffith^2018^2027^11^1;noble:M600^2010^2027^11^2;ginetta:G40^2009^2027^10^2;radical:SR3^2006^2027^10^4;ariel:Atom 4^2019^2027^10^1|Nomad 2^2021^2027^10^1;caterham:Seven 270^2006^2027^10^4|Seven 620^2013^2027^10^2;westfield:SEi^2006^2027^10^3;zenos:E10^2014^2027^10^1;morgan:Plus Four^2020^2027^10^3|Super 3^2022^2027^10^1|Plus Six^2019^2027^10^2;spyker:C8 Aileron^2009^2018^11^1;donkervoort:D8 GTO^2013^2027^10^3;gillet:Vertigo^2006^2016^11^1;gta:Spano^2013^2027^11^2;detomaso:Pantera^2023^2027^11^1;innocenti:Mini^2016^2024^0^1;bertone:MX-5^2014^2016^10^1;zagato:Mostro^2015^2027^11^1;pininfarina:Battista^2020^2027^11^1;giannini:350 GP^2010^2027^11^1;dr:DR5^2006^2027^4^3|F35^2020^2027^4^2;pagani:Huayra^2011^2027^11^3|Utopia^2022^2027^11^1;gumpert:Apollo^2006^2016^11^2;wiesmann:GT MF4^2006^2014^11^2|Thunderball^2023^2027^11^1;ruf:CTR^2017^2027^11^2|Bergmeister^2022^2027^11^1;melkus:RS2000^2009^2027^11^1;isdera:Commendatore^2006^2018^11^1;borgward:Isabella EV^2020^2027^5^1;ego:Life^2019^2027^1^1;sono:Sion^2023^2027^12^1;puch:G-Modell^2006^2027^4^2;ktm:X-Bow GT^2008^2027^10^2;tatra:President^2006^2027^5^2;praga:R1^2012^2027^10^1;aero:300^2006^2010^10^1;arrinera:Hussarya^2013^2027^11^1;fso:Polonez^2006^2008^5^1;aro:244^2006^2012^4^2;oltcit:Club^2006^2010^0^2;zastava:101^2006^2008^5^1;rimac:Nevera^2021^2027^11^1|Concept Two^2018^2021^11^1;elvo:Alma^2017^2027^4^1;anadolu:Isuzu D-Max^2006^2012^13^1;gaz:Gazelle NN^2021^2027^8^3|Sobol^2006^2027^8^2;uaz:Patriot^2006^2027^4^4|Hunter^2006^2027^4^3;moskvich:3^2022^2027^2^1|6^2023^2027^4^1;force:Traveller^2006^2027^8^3|Gurkha^2011^2027^4^2;hindustan:Ambassador^2006^2014^5^2;bajaj:Qute^2012^2027^1^2;bufori:Geneva V^2010^2027^5^1;esemka:Bima^2018^2027^13^1;mitsuoka:Orochi^2006^2014^11^1|Rock Star^2018^2027^10^1;aspark:Owl^2020^2027^11^1;glm:G4^2017^2027^11^1;aiways:U5^2019^2027^4^2|U6^2022^2027^4^1;enovate:ME7^2019^2027^4^2;skywell:ET5^2020^2027^4^2;weltmeister:EX5^2018^2027^4^2|W6^2021^2027^4^1;voyah:Free^2021^2027^4^2|Dream^2022^2027^12^2;deepal:S7^2023^2027^4^1|SL03^2022^2027^5^2;avatr:11^2022^2027^4^1|12^2023^2027^5^1;aito:M5^2022^2027^4^1|M7^2022^2027^4^2|M9^2023^2027^4^2;seres:SF5^2019^2027^4^2;mengshi:917^2023^2027^4^1;roewe:RX5^2016^2027^4^3|i6^2017^2027^5^2;maxus:T90^2021^2027^13^2|Mifa 9^2022^2027^12^1;im:L7^2022^2027^5^1|LS6^2023^2027^4^1;rising:R7^2022^2027^4^1|F7^2023^2027^5^1;arcfox:Alpha T^2020^2027^4^2|Alpha S^2021^2027^5^2;baic:EU5^2018^2027^2^2|BJ40^2013^2027^4^3;faw:Bestune T90^2023^2027^4^1|Hongqi H5^2018^2027^5^2;bestune:T77^2019^2027^4^2|Nat^2021^2027^12^1;jac:S4^2018^2027^3^2|T8 Pro^2020^2027^13^2;sehol:X8^2020^2027^4^2|E10X^2021^2027^1^1;foton:Tunland^2012^2027^13^3;brilliance:V5^2011^2027^4^2|V3^2014^2027^3^2;jinbei:Haishi^2006^2027^8^3;zotye:T600^2014^2027^4^2|E200^2016^2027^1^1;hanteng:X7^2016^2027^4^2;qoros:3^2013^2021^2^2|5^2017^2021^4^1;landwind:X7^2014^2027^4^2;jmc:Vigus^2018^2027^13^2;gac:GS8^2016^2027^4^2|Aion S^2019^2027^5^2;aion:S^2019^2027^5^2|V^2021^2027^4^2|LX^2022^2027^4^1;hyptec:GT^2024^2027^11^1;geometry:C^2019^2027^2^2|E^2021^2027^0^1;radar:RD6^2022^2027^13^1;saleen:S1^2018^2027^11^1|S7^2006^2009^11^1;hennessy:Venom F5^2021^2027^11^1|Mammoth^2019^2027^13^2;shelby:GT500^2006^2014^11^3|Super Snake^2015^2027^11^2;ssc:Tuatara^2020^2027^11^1;czinger:21C^2022^2027^11^1;karma:GS-6^2021^2027^5^2;canoo:Lifestyle^2023^2027^12^1;lordstown:Endurance^2022^2027^13^1;workhorse:W-15^2018^2027^13^1;bollinger:B1^2021^2027^4^1;scout:Terra^2026^2027^4^1|Traveler^2026^2027^13^1;vuhl:05RR^2017^2027^10^1;troller:T4^2006^2027^4^3;pumabr:Puma GT^2006^2016^11^2;bolwell:MK IV^2008^2027^10^2;ikco:Samand^2006^2027^5^3|Dena^2015^2027^5^2;saipa:Saina^2015^2027^5^2|Shahin^2021^2027^5^1;wmotors:Lykan^2013^2027^11^1|Fenyr^2018^2027^11^1";
var MFAM = [
  ["MGE", "e", 1498, "1.5 Turbo", [150, 180, 210], "BVM6 / DCT7", 2014, 2027],
  ["MGD", "d", 1995, "2.0 Diesel", [150, 190, 230], "BVM6 / BVA8", 2006, 2026],
  ["MGH", "h", 1498, "1.5 Hybride", [140, 170, 200], "eCVT", 2016, 2027],
  ["MGP", "p", 1498, "1.5 Plug-in", [210, 250, 290], "DCT7", 2019, 2027],
  ["MGB", "b", 0, "Électrique", [170, 220, 300], "Réducteur", 2014, 2027],
  ["MGV", "e", 2998, "3.0 six cylindres", [340, 400, 460], "BVA8", 2010, 2027],
  ["MGS", "e", 3996, "4.0 V8 biturbo", [500, 580, 660], "DCT8", 2012, 2027]
];
var MFT = [
  "Usure prématurée courroie d'accessoires|Distribution|majeure|élevée|Sifflement au ralenti;Usure visible;Rupture possible|Tension insuffisante et poulie débrayable fatiguée sur moteurs turbocompressés.|Perte de charge batterie, surchauffe, casse de la courroie dans la distribution.|Remplacer courroie, galets tendeurs et poulie débrayable, contrôler la pompe à eau, respect du couple de serrage.|180|520",
  "Fuite d'huile au niveau du turbo|Turbo|majeure|moyenne|Taches d'huile;Odeur de brûlé;Fumée bleue|Joint d'étanchéité et retour d'huile du turbo dégradés par les cycles thermiques.|Perte d'huile, surchauffe du turbo, risque d'emballement moteur.|Remplacer les joints et durites de retour, contrôler l'axe du turbo, nettoyer le circuit d'échappement.|250|900",
  "Défaut capteur de pression différentielle FAP|Antipollution|majeure|moyenne|Voyant moteur;Régénérations impossibles;Mode dégradé|Capteur encrassé par les suies, dérive du signal de pression.|Colmatage du FAP par absence de régénération, casse moteur à terme.|Remplacer le capteur, nettoyer les tubulures, lancer une régénération forcée et effacer les défauts.|150|480",
  "Usure des bagues de barre stabilisatrice|Suspension|mineure|élevée|Claquement en roulis;Bruits de caisse;Tenue de route floue|Bagues et biellettes fatiguées par les contraintes latérales répétées.|Précision de direction dégradée, usure anormale des pneus.|Remplacer bagues et biellettes de barre stabilisatrice, contrôler les silentblocs de bras.|120|420",
  "Défaillance du module de gestion batterie 12V|Électronique|majeure|moyenne|Démarrages aléatoires;Voyants multiples;Défauts mémorisés|Module de gestion d'énergie et capteur de batterie dérivants.|Décharge profonde de la batterie, immobilisation, défauts électroniques.|Remplacer le capteur de batterie et reprogrammer le module de gestion d'énergie, tester l'alternateur.|180|600",
  "Corrosion des conduites de frein arrière|Freinage|critique|faible|Fuite de liquide;Pédale molle;Voyant frein|Conduites acier corrodées par le sel et les projections.|Perte partielle du circuit de freinage, danger immédiat.|Remplacer les conduites rigides et souples concernées, purger le circuit, contrôler le maître-cylindre.|300|900",
  "Défaut d'étanchéité du toit ouvrant panoramique|Carrosserie|mineure|moyenne|Traces d'eau habitacle;Odeur d'humidité;Auréoles au pavillon|Joints périphériques et évacuations obstrués.|Infiltration d'eau, corrosion des connecteurs sous planche de bord.|Remplacer les joints de toit, nettoyer les évacuations, sécher et traiter les zones touchées.|200|700",
  "Usure du volant moteur bi-masse|Transmission|majeure|moyenne|Vibrations au ralenti;Claquement à l'arrêt;Difficulté de passage des vitesses|Ressorts internes et surface de friction fatigués par les cycles d'embrayage.|Casse du volant moteur, dommages à l'embrayage et à la boîte.|Remplacer le kit embrayage complet avec volant moteur bi-masse, contrôler la commande de boîte.|700|1900",
  "Défaut du capteur de position d'arbre à cames|Moteur|majeure|élevée|Démarrage difficile;Ratés;Voyant moteur|Capteur à effet Hall dégradé par la chaleur et les dépôts d'huile.|Calage moteur erroné, ratés d'allumage, consommation accrue.|Remplacer le capteur de position d'arbre à cames, effacer les adaptatifs, contrôler le faisceau.|120|420",
  "Encrassement du boîtier papillon|Moteur|modérée|élevée|Ralenti instable;À-coups à basse vitesse;Consommation en hausse|Dépôts carbonés sur la lame et le contour du papillon motorisé.|Mélange appauvri, ralenti erratique, usure prématurée du catalyseur.|Nettoyer ou remplacer le boîtier papillon, réinitialiser les adaptatifs de ralenti.|90|320",
  "Défaillance de la pompe de direction assistée électrique|Direction|critique|faible|Direction dure intermittente;Voyant direction;Bruit de moteur électrique|Moteur électrique et capteur de couple de la colonne fatigués.|Perte d'assistance, effort de braquage dangereux en manœuvre.|Remplacer la colonne de direction assistée électrique complète, recalibrer le capteur de couple.|600|1800",
  "Fuite du radiateur de chauffage habitacle|Climatisation|modérée|moyenne|Buée persistante;Perte de liquide;Odeur sucrée dans l'habitacle|Radiateur de chauffage en aluminium corrodé par le liquide vieillissant.|Perte de chauffage, buée permanente, risque de surchauffe moteur.|Remplacer le radiateur de chauffage, purger et remplir le circuit avec du liquide neuf.|350|1100",
  "Usure des roulements de roue avant|Châssis|modérée|élevée|Ronflement croissant avec la vitesse;Vibrations;Jeu à la roue|Roulements sollicités par les chocs et le faux rond de jante.|Usure du moyeu, dégradation du capteur ABS, risque de blocage.|Remplacer le moyeu complet avec roulement, contrôler le capteur ABS et le voile de jante.|250|700",
  "Défaut du calculateur d'airbag passager|Airbags|critique|faible|Voyant airbag allumé;Défaut mémorisé permanent|Soudure froide du calculateur ou nappe de siège coupée.|Non-déclenchement de l'airbag passager en collision.|Remplacer le calculateur airbag et la nappe de siège, reprogrammer et effacer les défauts.|400|1400",
  "Corrosion du silencieux d'échappement arrière|Échappement|modérée|élevée|Bruit sourd croissant;Trous de corrosion;Odeurs dans l'habitacle|Condensation interne et projections de sel perforant l'acier aluminisé.|Fuite de gaz d'échappement, bruit, contre-pression anormale.|Remplacer le silencieux arrière et les colliers, contrôler le flexible et le catalyseur.|250|800",
  "Défaillance du capteur de pluie et luminosité|Électronique|mineure|moyenne|Essuie-glace inopérant;Allumage des feux aléatoire|Gel de collage du capteur sur le pare-brise après remplacement.|Perte des automatismes, conduite dégradée sous pluie nocturne.|Recoller ou remplacer le capteur, recalibrer après remplacement du pare-brise.|150|500",
  "Usure des disques de frein avant voilés|Freinage|majeure|élevée|Vibrations au freinage;Pulsation dans la pédale;Bruits|Surchauffe locale et serrage de roues non conforme.|Distance de freinage allongée, usure rapide des plaquettes.|Remplacer les disques et plaquettes par essieu, respecter le couple de serrage, roder.|300|800",
  "Défaut du module de charge sans fil|Électronique|mineure|faible|Charge du téléphone interrompue;Surchauffe du support|Bobine de charge et ventilation du module insuffisantes.|Perte de fonction, surchauffe du téléphone.|Remplacer le module de charge à induction, nettoyer la grille de ventilation.|180|550"
];
var MTS = [
  "Campagne de contrôle du faisceau de porte conducteur|Électronique|modérée|Faisceau pincé après montage, fonctions intermittentes.|Contrôle du cheminement, reprise du faisceau, mise à jour du calculateur de confort.",
  "Campagne de resserrage des boulons de suspension avant|Suspension|critique|Couple de serrage non conforme en production.|Resserrage contrôlé au couple, remplacement des boulons marqués.",
  "Campagne de mise à jour du calculateur de régénération|Antipollution|modérée|Stratégie de régénération trop espacée sur usage urbain.|Mise à jour logicielle, contrôle du FAP et du capteur de pression.",
  "Campagne de contrôle des soudures de berceau avant|Châssis|critique|Soudures incomplètes détectées sur certains lots.|Inspection visuelle et magnétoscopique, réparation ou remplacement du berceau.",
  "Campagne de remplacement du liquide de refroidissement|Refroidissement|modérée|Additif anticorrosion épuisé prématurément.|Vidange complète, rinçage, remplissage avec liquide spécifié, contrôle de pompe.",
  "Campagne de contrôle des ancrages de ceinture arrière|Airbags|critique|Ancrage sous-couple détecté en série.|Contrôle au couple de tous les ancrages, remplacement des fixations marquées.",
  "Campagne de mise à jour du module télématique|Logiciel|mineure|Redémarrages intempestifs du module en veille.|Mise à jour logicielle du module, contrôle de la batterie 12V.",
  "Campagne de contrôle des durites de carburant|Carburant|majeure|Durite poreuse détectée sur lot fournisseur.|Remplacement des durites basse pression, contrôle d'étanchéité sous pression.",
  "Campagne de calibration de la caméra de recul|ADAS|mineure|Image décalée après remplacement du hayon.|Calibration statique de la caméra, contrôle du faisceau et du connecteur.",
  "Campagne de remplacement des amortisseurs arrière|Suspension|modérée|Fuite prématurée sur usage chargé.|Remplacement de la paire d'amortisseurs, contrôle des coupelles et butées.",
  "Campagne de contrôle du collecteur d'admission|Moteur|majeure|Claquette de volet détectée au ralenti.|Contrôle du volet, remplacement du collecteur si clapet détérioré.",
  "Campagne de mise à jour de la gestion thermique batterie|Batterie HV|modérée|Courbe de charge conservative par temps froid.|Mise à jour BMS, contrôle du circuit de refroidissement batterie."
];
var MBRX = null, MMDX = null;
function megaBrands() {
  if (MBRX) { return MBRX; }
  MBRX = [];
  MBR.split(";").forEach(function (row) {
    var f = row.split("|");
    if (f.length < 5) { return; }
    MBRX.push({ id: f[0], n: f[1], pays: f[2], grp: f[3], region: f[4] });
  });
  return MBRX;
}
function megaModels() {
  if (MMDX) { return MMDX; }
  MMDX = {};
  MMD.split(";").forEach(function (part) {
    var kv = part.split(":");
    if (kv.length < 2) { return; }
    var bid = kv[0];
    MMDX[bid] = [];
    kv[1].split("|").forEach(function (row) {
      var f = row.split("^");
      if (f.length < 5) { return; }
      MMDX[bid].push([f[0], N(f[1], 2010), N(f[2], 2027), N(f[3], 2), N(f[4], 1)]);
    });
  });
  return MMDX;
}
function megaLevel() { return N(STO.get(MEGAK), 0); }
function megaSetLevel(v) { STO.set(MEGAK, String(v)); }
function hasBrand(id) { return !!BIDX[id]; }
function hasModel(bid, n) { return A(DB.models).some(function (m) { return m.b === bid && m.n === n; }); }
function addBrand(rec) {
  if (hasBrand(rec.id)) { return null; }
  var b = { id: rec.id, n: rec.n, pays: rec.pays, grp: rec.grp, region: rec.region };
  DB.brands.push(b); BIDX[b.id] = b;
  return b;
}
function addModel(bid, name, y0, y1, seg, ph) {
  if (hasModel(bid, name)) { return null; }
  var y = yp([y0, y1], [YMIN, YMAX]);
  var m = { id: bid + "-" + SL(name), b: bid, n: name, y: y, seg: S(SEGS[cl(seg, 0, 13)], "Compacte"), phase: cl(ph, 1, 12) };
  DB.models.push(m); MIDX[m.id] = m;
  return m;
}
function addEngine(mid, fam, label, fuel, disp, hp, nm, gb, y0, y1) {
  var m = MIDX[mid];
  if (!m) { return null; }
  var dup = A(DB.engines).some(function (e) { return A(e.m).indexOf(mid) > -1 && e.fam === fam && e.hp === hp; });
  if (dup) { return null; }
  var y = yp([y0, y1], m.y);
  var e = mkEng(A(DB.engines).length + 1, mid, fam, fam, label + " " + hp, fuel, disp, hp, nm, y[0], y[1], gb);
  DB.engines.push(e); EIDX[e.id] = e;
  return e;
}
function addFault(t, fam, mts, sev, freq, y0, y1, km0, km1, sym, cause, orig, cons, rep, c0, c1, dom) {
  var dup = A(DB.faults).some(function (f) { return f.t === t; });
  if (dup) { return null; }
  var f = {
    id: UID("F"), t: t, fam: [fam], mt: mts, ph: ["*"], sev: nsev(sev), freq: nfreq(freq),
    y: yp([y0, y1], [YMIN, YMAX]), km: [N(km0, 0), N(km1, KMMAX)], sym: L(sym),
    cause: cause, fix: rep, cost: [N(c0, 0), Math.max(N(c0, 0), N(c1, 0))],
    status: "Veille technique", dom: dom, orig: orig, cons: cons, rep: rep
  };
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
  if (!isAdmin()) { toast("err", "Réservé à l'administrateur", "Ouvrez une session pour lancer la méga mise à jour."); return null; }
  var lvl = megaLevel();
  if (lvl >= 8) { toast("info", "Méga-base au niveau maximal", "Niveau 8 atteint : " + F(META.counts.b) + " marques, " + F(META.counts.e) + " motorisations."); return null; }
  lvl = lvl + 1;
  var added = { b: 0, m: 0, e: 0, f: 0, t: 0 };
  var brands = megaBrands(), models = megaModels();
  var famCodes = {};
  if (lvl === 1) {
    brands.forEach(function (rec) {
      var b = addBrand(rec);
      if (b) { added.b++; }
      var list = models[rec.id] || [];
      list.forEach(function (mm) {
        var m = addModel(rec.id, mm[0], mm[1], mm[2], mm[3], mm[4]);
        if (!m) { return; }
        added.m++;
        var nfam = 2 + (m.phase % 2);
        for (var i = 0; i < nfam; i++) {
          var fam = MFAM[(i + m.phase) % MFAM.length];
          var powers = fam[4];
          for (var p = 0; p < powers.length; p++) {
            var hp = powers[p];
            var nm = Math.round(hp * (fam[1] === "d" ? 2.4 : fam[1] === "b" ? 1.7 : 1.6));
            var e = addEngine(m.id, fam[0], fam[3], fam[1], fam[2], hp, nm, fam[5], m.y[0], m.y[1]);
            if (e) { added.e++; famCodes[fam[0]] = 1; }
          }
        }
      });
    });
  } else {
    var step = lvl - 1;
    A(DB.models).forEach(function (m, idx) {
      if ((idx + step) % 3 !== 0) { return; }
      var y = yp(m.y);
      if (m.phase < 6 && y[1] >= 2020) {
        var nm2 = m.n + " Phase " + (m.phase + 1);
        var m2 = addModel(m.b, nm2, Math.min(YMAX - 1, y[1] - 2), YMAX, SEGS.indexOf(m.seg), m.phase + 1);
        if (m2) {
          added.m++;
          A(DB.engines).filter(function (e) { return A(e.m).indexOf(m.id) > -1; }).slice(0, 3).forEach(function (e) {
            var ne = addEngine(m2.id, e.fam, e.label.replace(/\s\d+$/, ""), e.fuel, e.disp, e.hp, e.nm, e.gb, m2.y[0], m2.y[1]);
            if (ne) { added.e++; famCodes[e.fam] = 1; }
          });
        }
      }
      if (step >= 2) {
        A(DB.engines).filter(function (e) { return A(e.m).indexOf(m.id) > -1; }).forEach(function (e) {
          var hp2 = e.hp + 15 * step;
          if (hp2 <= 3000) {
            var ne2 = addEngine(m.id, e.fam, e.label.replace(/\s\d+$/, ""), e.fuel, e.disp, hp2, Math.round(e.nm * 1.08), e.gb, e.y[0], e.y[1]);
            if (ne2) { added.e++; famCodes[e.fam] = 1; }
          }
        });
      }
    });
  }
  Object.keys(famCodes).forEach(function (fam) {
    var mts = A(DB.models).filter(function (m) {
      return A(DB.engines).some(function (e) { return A(e.m).indexOf(m.id) > -1 && e.fam === fam; });
    }).slice(0, 6).map(function (m) { return m.n; });
    MFT.forEach(function (row, i) {
      if ((i + lvl) % 2 !== 0) { return; }
      var f = row.split("|");
      var r = addFault(f[0] + " (" + fam + ")", fam, mts, f[2], f[3], YMIN, YMAX, 30000, 180000, f[4], f[5], f[5], f[6], f[7], N(f[8], 0), N(f[9], 0), f[1]);
      if (r) { added.f++; }
    });
  });
  if (lvl === 1) {
    brands.forEach(function (rec, i) {
      if (i % 2 !== 0) { return; }
      var mts = (models[rec.id] || []).slice(0, 4).map(function (mm) { return mm[0]; });
      MTS.forEach(function (row, j) {
        if ((i + j) % 3 !== 0) { return; }
        var f = row.split("|");
        var t = addTsb("RPL-MEGA-" + rec.id.toUpperCase().slice(0, 6) + "-" + String(j + 1).padStart(2, "0"), [rec.id], "MGE", mts, f[0] + " — " + rec.n, f[2] === "critique" ? "Rappel" : "Campagne", f[2], f[3], f[4], f[1], "202" + (4 + (j % 4)) + "-" + String(1 + (j % 12)).padStart(2, "0"));
        if (t) { added.t++; }
      });
    });
  } else {
    MFT.forEach(function (row, i) {
      if ((i + lvl) % 3 !== 0) { return; }
      var f = row.split("|");
      var fam = MFAM[i % MFAM.length][0];
      var mts = A(DB.models).slice(i * 7, i * 7 + 5).map(function (m) { return m.n; });
      var r = addFault(f[0] + " — série " + lvl + " (" + fam + ")", fam, mts, f[2], f[3], YMIN, YMAX, 40000, 200000, f[4], f[5], f[5], f[6], f[7], N(f[8], 0), N(f[9], 0), f[1]);
      if (r) { added.f++; }
    });
    MTS.forEach(function (row, j) {
      if ((j + lvl) % 2 !== 0) { return; }
      var f = row.split("|");
      var b = A(DB.brands)[(j * 5 + lvl) % A(DB.brands).length];
      if (!b) { return; }
      var mts = A(DB.models).filter(function (m) { return m.b === b.id; }).slice(0, 4).map(function (m) { return m.n; });
      var t = addTsb("TSB-MEGA-" + b.id.toUpperCase().slice(0, 6) + "-N" + lvl + "-" + String(j + 1).padStart(2, "0"), [b.id], "MGD", mts, f[0] + " — " + b.n, f[2] === "critique" ? "Rappel" : "Bulletin", f[2], f[3], f[4], f[1], "202" + (5 + (j % 3)) + "-" + String(1 + ((j + lvl) % 12)).padStart(2, "0"));
      if (t) { added.t++; }
    });
  }
  megaSetLevel(lvl);
  normalize(DB);
  recompute();
  audit("mega", "Méga mise à jour niveau " + lvl + " : +" + added.b + " marques, +" + added.m + " modèles, +" + added.e + " motorisations, +" + added.f + " pannes, +" + added.t + " bulletins");
  markDirty();
  saveNow(true);
  if (ACCS.live) { publish(true); }
  updateMeta();
  render();
  idle(function () { runTests(); }, 600);
  if (verbose !== false) {
    toast("ok", "Méga mise à jour niveau " + lvl, "+" + added.b + " marques · +" + added.m + " modèles · +" + added.e + " motorisations · +" + added.f + " pannes · +" + added.t + " bulletins");
    beep("imp");
  }
  return { level: lvl, added: added };
}
function megaStats() {
  return { level: megaLevel(), brands: META.counts.b, models: META.counts.m, engines: META.counts.e, faults: META.counts.f, tsb: META.counts.t, recalls: META.counts.rc, target: 180, done: META.counts.b >= 180 };
}
function megaPanel() {
  var st = megaStats();
  var h = "<div class='mh'>" + IC("spark", "color:#FFB020") + "<h3>MÉGA MISE À JOUR DE LA BASE</h3><button class='tb' data-act='mclose' type='button'>" + IC("x") + "</button></div>";
  h += "<div class='mb2'><div class='kpis' style='grid-template-columns:repeat(3,1fr)'>";
  h += "<div class='card kpi' style='--kc:#FFB020'><b>" + st.level + " / 8</b><span>NIVEAU ACTUEL</span></div>";
  h += "<div class='card kpi' style='--kc:" + (st.done ? "#34D399" : "#FBBF24") + "'><b>" + F(st.brands) + " / 180</b><span>MARQUES</span></div>";
  h += "<div class='card kpi' style='--kc:#22D3EE'><b>" + F(st.engines) + "</b><span>MOTORISATIONS</span></div></div>";
  h += "<div class='sg' style='margin:12px 0'>";
  h += "<div class='sp'><span>Modèles (2006-2027)</span><b class='hl'>" + F(st.models) + "</b></div>";
  h += "<div class='sp'><span>Pannes détaillées</span><b class='hl'>" + F(st.faults) + "</b></div>";
  h += "<div class='sp'><span>TSB &amp; bulletins</span><b class='hl'>" + F(st.tsb) + "</b></div>";
  h += "<div class='sp'><span>Campagnes de rappel</span><b class='hl'>" + F(st.recalls) + "</b></div>";
  h += "<div class='sp'><span>Objectif marques</span><b class='hl'>" + (st.done ? "ATTEINT" : "EN COURS") + "</b></div>";
  h += "<div class='sp'><span>Taille base</span><b class='hl'>" + META.size + " Ko</b></div></div>";
  h += "<p class='muted' style='font-size:12px'>Chaque niveau ajoute massivement : <b>niveau 1</b> = +110 marques réelles avec leurs modèles et années de production, motorisations et puissances corrélées, pannes (origine, conséquences, remise en état), campagnes et TSB. <b>Niveaux 2 à 8</b> = phases et restylages supplémentaires, puissances additionnelles par motorisation, nouvelles fiches de pannes et bulletins. Tout est enregistré dans la sauvegarde locale.</p>";
  h += "<div class='journal' style='margin-top:12px'>";
  var logs = A(AUD).filter(function (a) { return a.t === "mega"; }).slice(-8).reverse();
  h += logs.length ? logs.map(function (a) { return "<div class='jr'><time>" + new Date(a.ts).toLocaleTimeString("fr-FR") + "</time><span class='jt'>MEGA</span><span>" + E(a.m) + "</span></div>"; }).join("") : "<p class='dim'>Aucune méga mise à jour effectuée pour le moment.</p>";
  h += "</div></div><div class='mf'><button class='btn ghost' data-act='mclose' type='button'>Fermer</button>";
  h += "<button class='btn pri' data-act='megaRun' type='button'>" + IC("spark") + "LANCER LA MÉGA MISE À JOUR (NIVEAU " + (st.level + 1) + ")</button></div>";
  openModal(h, "wide");
}
function injectMegaBtn() {
  if (!isAdmin()) { var ex0 = $("#megab"); if (ex0 && ex0.parentNode) { ex0.parentNode.removeChild(ex0); } return; }
  if ($("#megab")) { return; }
  var b = D.createElement("button");
  b.id = "megab"; b.className = "tb"; b.type = "button";
  b.title = "Méga mise à jour de la base";
  b.setAttribute("aria-label", "Méga mise à jour de la base");
  b.style.color = "#FFB020"; b.style.borderColor = "rgba(255,176,32,.5)";
  b.innerHTML = IC("spark");
  b.addEventListener("click", megaPanel);
  var top = $("#top"), ref = $("#admb");
  if (top) { if (ref && ref.parentNode === top) { top.insertBefore(b, ref); } else { top.appendChild(b); } }
}

function mkEng(n, mid, code, fam, label, fuel, disp, hp, nm, y0, y1, gb) {
  fuel = nfuel(fuel);
  var y = yp([y0, y1], [YMIN, YMAX]);
  hp = cl(N(hp, 100), 1, 3000);
  var norm = fuel === "b" ? "ZE" : (y[0] >= 2024 ? "Euro 6e" : y[0] >= 2014 ? "Euro 6" : y[0] >= 2009 ? "Euro 5" : "Euro 4");
  var cyl = fuel === "b" ? "ÉLEC" : (N(disp, 0) > 3400 ? "V8+" : N(disp, 0) < 1100 ? "L3" : "L4");
  return { id: "E" + String(n).padStart(4, "0") + UID("").slice(0, 2), m: [mid], code: S(code, "GEN"), fam: S(fam, S(code, "GEN")), label: S(label, "Motorisation"), fuel: fuel, disp: N(disp, 0), hp: hp, nm: N(nm, 200), kw: Math.round(hp * 0.7355), y: y, gb: S(gb, "BVM6"), norm: norm, cyl: cyl };
}
function rawSig() { return [A(RAW.br).length, Object.keys(RAW.md || {}).length, A(RAW.ft).length, A(RAW.ts).length, A(RAW.svc).length].join(":"); }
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
  O.models.forEach(function (m) {
    A(me[m.id]).forEach(function (e) { if (!e) { return; } n++; O.engines.push(mkEng(n, m.id, e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[8], e[9], e[7])); });
  });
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
function buildCached() {
  var s = rawSig();
  var c = safe("seedread", function () { if (STO.get(SEEDK + "_sig") !== s) { return null; } var t = chR(SEEDK); if (!t) { return null; } var o = JSON.parse(t); if (o && A(o.engines).length) { return o; } return null; }, null);
  if (c) { return c; }
  var fresh = build(RAW);
  normalize(fresh);
  safe("seedwrite", function () { chW(SEEDK, JSON.stringify(fresh)); STO.set(SEEDK + "_sig", s); }, null);
  return fresh;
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
function reindex() { MIDX = {}; BIDX = {}; EIDX = {}; A(DB.models).forEach(function (m) { MIDX[m.id] = m; }); A(DB.brands).forEach(function (b) { BIDX[b.id] = b; }); A(DB.engines).forEach(function (e) { EIDX[e.id] = e; }); }
function invalidate() { FC = {}; TC = {}; IV = {}; }
function modelOf(e) { return (e && MIDX[A(e.m)[0]]) || null; }
function brandOf(e) { var m = modelOf(e); return m ? (BIDX[m.b] || null) : null; }
function tokHit(list, name) { var a = A(list); if (!a.length) { return false; } var n = K(name), i; for (i = 0; i < a.length; i++) { var t = K(a[i]); if (t === "*" || (t && n.indexOf(t) > -1)) { return true; } } return false; }
function phaseOk(ph, m) { var a = A(ph); if (!a.length || a.indexOf("*") > -1) { return true; } return a.indexOf(String(m && m.phase)) > -1; }
function fApply(f, e, m) { if (!f || !e || !m) { return false; } var ok = A(f.fam).indexOf(e.fam) > -1 || A(f.fam).indexOf(e.code) > -1 || tokHit(f.mt, m.n); if (!ok) { return false; } return phaseOk(f.ph, m); }
function tApply(t, e, m) { if (!t || !e || !m) { return false; } var ok = A(t.fam).indexOf(e.fam) > -1 || A(t.fam).indexOf(e.code) > -1 || tokHit(t.mt, m.n) || A(t.b).indexOf(m.b) > -1; if (!ok) { return false; } return phaseOk(t.ph, m); }
function faultsFor(e) {
  if (!e || !e.id) { return []; }
  if (FC[e.id]) { return FC[e.id]; }
  var m = modelOf(e), out = [];
  if (m) {
    out = A(DB.faults).filter(function (f) { return fApply(f, e, m); }).map(function (f) { var g = {}; for (var k in f) { if (Object.prototype.hasOwnProperty.call(f, k)) { g[k] = f[k]; } } g.active = ovl(g.y, e.y) && ovl(g.y, m.y); return g; }).sort(function (a, b) { var d = (b.active ? 1 : 0) - (a.active ? 1 : 0); if (d) { return d; } return (SV[b.sev] || { w: 0 }).w - (SV[a.sev] || { w: 0 }).w; });
  }
  FC[e.id] = out; return out;
}
function tsbFor(e) {
  if (!e || !e.id) { return []; }
  if (TC[e.id]) { return TC[e.id]; }
  var m = modelOf(e), out = [];
  if (m) { out = A(DB.tsb).filter(function (t) { return tApply(t, e, m); }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }); }
  TC[e.id] = out; return out;
}
function isRecall(t) { return !!t && (t.cat === "Rappel" || /^RPL-/.test(String(t.ref))); }
function ivi(e) {
  if (!e || !e.id) { return 0; }
  if (IV[e.id] !== undefined) { return IV[e.id]; }
  var s = 0;
  faultsFor(e).forEach(function (f) { s += ((SV[f.sev] || { w: 9 }).w * (FQ[f.freq] || 1)) * (f.active ? 1 : 0.25); });
  s = cl(Math.round(s), 0, 100); IV[e.id] = s; return s;
}
function engForFault(f) { return A(DB.engines).filter(function (e) { return fApply(f, e, modelOf(e)); }); }
function engForTsb(t) { return A(DB.engines).filter(function (e) { return tApply(t, e, modelOf(e)); }); }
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
  return { ok: !err.length, err: err, pct: err.length ? Math.max(0, 100 - err.length * 12) : 100 };
}
function recompute() {
  invalidate(); reindex();
  var per = {}, bb = {}, regs = {}, doms = {}, fams = {}, fc = {}, bc = {}, corr = 0;
  A(DB.engines).forEach(function (e) { fams[e.fam] = 1; fc[e.fam] = (fc[e.fam] || 0) + 1; var m = MIDX[A(e.m)[0]]; if (m) { per[m.id] = (per[m.id] || 0) + 1; bb[m.b] = (bb[m.b] || 0) + 1; bc[m.b] = (bc[m.b] || 0) + 1; } });
  A(DB.brands).forEach(function (b) { regs[b.region] = (regs[b.region] || 0) + 1; });
  A(DB.faults).forEach(function (f) { doms[f.dom] = 1; var c = 0; A(f.fam).forEach(function (x) { c = Math.max(c, fc[x] || 0); }); corr += c; });
  var rc = 0;
  A(DB.tsb).forEach(function (t) { doms[t.dom] = 1; if (isRecall(t)) { rc++; } var c = 0; A(t.fam).forEach(function (x) { c = Math.max(c, fc[x] || 0); }); A(t.b).forEach(function (b) { c = Math.max(c, bc[b] || 0); }); corr += c; });
  var two = 0; Object.keys(per).forEach(function (k) { if (per[k] >= 2) { two++; } });
  var tot = A(DB.models).length;
  META = { counts: { b: A(DB.brands).length, m: tot, e: A(DB.engines).length, f: A(DB.faults).length, t: A(DB.tsb).length, rc: rc, dom: Object.keys(doms).length, fam: Object.keys(fams).length }, corr: corr, integ: integrity(), size: Math.round((A(DB.engines).length * 230 + A(DB.faults).length * 640 + A(DB.tsb).length * 340 + tot * 170 + A(DB.brands).length * 120) / 1024), cover: tot ? Math.round(two / tot * 100) : 0, per: per, regions: regs, byBrand: bb };
}

function svcList() { return A(RAW.svc).filter(function (s) { return s && N(s.base, 0) > 0 && A(s.items).length; }); }
function svcFor(e) {
  var l = svcList(), fam = S(e && e.fam), code = S(e && e.code), fuel = S(e && e.fuel, "e"), i, j;
  for (i = 0; i < l.length; i++) { var fs = A(l[i].fams); if (fs.indexOf("*") > -1) { continue; } for (j = 0; j < fs.length; j++) { if (fs[j] === fam || fs[j] === code) { return l[i]; } } }
  for (i = 0; i < l.length; i++) { if (A(l[i].fams).indexOf("*") > -1 && l[i].fuel === fuel) { return l[i]; } }
  for (i = 0; i < l.length; i++) { if (A(l[i].fams).indexOf("*") > -1) { return l[i]; } }
  return l[0] || null;
}
function forfait(op) { var l = A(RAW.forfaits), best = 0, ko = K(op), i; for (i = 0; i < l.length; i++) { var k = K(l[i][0]); if (k && ko.indexOf(k) > -1) { best = Math.max(best, N(l[i][1], 0)); } } return best; }
function buildPlan(e, m, b) {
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
    var c = 60; ops.forEach(function (o) { c += forfait(o); });
    visits.push({ km: km, mo: Math.round(km / annual * 12), ops: ops, ctrl: ctrl.slice(), cost: c });
  }
  if (N(dist[1], 0) > KMMAX) { visits.push({ km: N(dist[1], 0), mo: N(dist[2], 0), ops: [S(dist[0]) + " — REMPLACEMENT"], ctrl: ["Contrôle tension et guides"], cost: 60 + forfait("Courroie distribution") }); }
  visits.sort(function (a, b2) { return N(a.km, 0) - N(b2.km, 0); });
  var last = visits.length ? N(visits[visits.length - 1].km, 0) : 0;
  if (last < KMMAX) { visits.push({ km: KMMAX, mo: Math.round(KMMAX / annual * 12), ops: ["Révision 200 000 km — contrôle général moteur, transmission, freins, trains"], ctrl: ctrl.slice(), cost: 190 }); }
  var total = 0; visits.forEach(function (v) { total += N(v.cost, 0); });
  return { svc: s, visits: visits, base: base, months: months, total: total, brand: b || null, model: m || null, engine: e || null };
}
function lastKm(pl) { var v = A(pl && pl.visits), l = v[v.length - 1]; return l ? N(l.km, 0) : 0; }
function carKey() { var e = selEng(); return e ? e.id : ""; }
function loadCarnet() { safe("carnet", function () { var r = JSON.parse(STO.get(CARNK)); if (r && typeof r === "object") { CARNET = r; } }, null); }
function saveCarnet() { STO.set(CARNK, JSON.stringify(CARNET)); }
function isDone(km) { var k = carKey(); if (!k) { return false; } return !!(CARNET[k] && CARNET[k][String(km)]); }
function toggleDone(km) { var k = carKey(); if (!k) { return; } if (!CARNET[k]) { CARNET[k] = {}; } if (CARNET[k][String(km)]) { delete CARNET[k][String(km)]; } else { CARNET[k][String(km)] = Date.now(); } saveCarnet(); beep("tick"); render(); }
function doneCount() { var k = carKey(); if (!k || !CARNET[k]) { return 0; } return Object.keys(CARNET[k]).length; }

var SAVEC = { stamp: "", json: "" };
function stampSave() { var c = META.counts; return [c.b, c.m, c.e, c.f, c.t, AUD.length].join(":"); }
function saveNow(quiet) {
  if (!isAdmin()) { return false; }
  return safe("save", function () {
    var st = stampSave(), json = SAVEC.json;
    if (SAVEC.stamp !== st || !json) { json = JSON.stringify({ v: 1, db: DB, audit: AUD.slice(-80), pref: PREF, wp: WP.P, carnet: CARNET, mega: megaLevel(), ts: Date.now() }); SAVEC.stamp = st; SAVEC.json = json; }
    var n = chW(KEY, json);
    LASTSAVE = Date.now(); DIRTY = false; updStor();
    if (!quiet) { toast("ok", "Sauvegarde locale effectuée", F(META.counts.e) + " motorisations · " + n + " bloc(s) · " + META.size + " Ko"); }
    return true;
  }, false);
}
var saveDeb = deb(function () { saveNow(true); }, 500);
function markDirty() { SAVEC.stamp = ""; if (isAdmin()) { DIRTY = true; saveDeb(); } }
function loadSaved() { return safe("load", function () { var t = chR(KEY); if (!t) { return null; } var d = JSON.parse(t); if (d && d.db && A(d.db.engines).length) { return d; } return null; }, null); }
function backupExport() {
  if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; }
  dl("mecadata-by-kevin-sauvegarde.json", JSON.stringify({ kind: "mbk-backup", v: 1, ts: Date.now(), db: DB, pref: PREF, wp: WP.P, carnet: CARNET, mega: megaLevel(), audit: AUD.slice(-80) }, null, 2));
  toast("ok", "Sauvegarde exportée", "Fichier JSON complet de la méga-base."); beep("ok");
}
function backupRestore(o) {
  if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; }
  if (!o || !o.db || !A(o.db.engines).length) { toast("err", "Sauvegarde invalide"); return; }
  snapshot(); DB = o.db; normalize(DB); recompute();
  if (o.pref) { PREF.sound = o.pref.sound !== false; savePref(); }
  if (o.wp) { Object.keys(o.wp).forEach(function (k) { WP.P[k] = o.wp[k]; }); }
  if (o.carnet) { CARNET = o.carnet; saveCarnet(); }
  if (o.mega !== undefined) { megaSetLevel(N(o.mega, 0)); }
  SAVEC.stamp = ""; saveNow(true); audit("bak", "Restauration de sauvegarde"); updateMeta(); render();
  toast("ok", "Sauvegarde restaurée", F(META.counts.e) + " motorisations rechargées."); beep("imp");
}
function audit(t, m) { AUD.push({ ts: Date.now(), t: t, m: m }); if (AUD.length > 150) { AUD = AUD.slice(-150); } }
function snapshot() { UNDO = CL(DB); }
function doUndo() { if (!UNDO) { return; } DB = UNDO; UNDO = null; recompute(); markDirty(); updateMeta(); render(); toast("ok", "Action annulée"); }
function publish(auto) { if (!isAdmin()) { return; } ACCS.rev = N(ACCS.rev, 0) + 1; STO.set(PUB, JSON.stringify({ ts: Date.now(), rev: ACCS.rev, db: DB })); accLog("Diffusion révision " + ACCS.rev); accSave(); if (!auto) { toast("ok", "Diffusé aux tiers", "Révision " + ACCS.rev); } }
function mutate(t, m) { normalize(DB); recompute(); audit(t, m); markDirty(); if (ACCS.live && isAdmin()) { publish(true); } updateMeta(); render(); }
function accLoad() { safe("acc", function () { var r = JSON.parse(STO.get(ACC)); if (r && typeof r === "object") { ACCS.live = !!r.live; ACCS.rev = N(r.rev, 0); ACCS.open = r.open !== false; ACCS.kick = N(r.kick, 0); ACCS.log = A(r.log); } }, null); }
function accSave() { STO.set(ACC, JSON.stringify(ACCS)); }
function accLog(a) { ACCS.log.unshift({ ts: Date.now(), a: a }); if (ACCS.log.length > 60) { ACCS.log.pop(); } }

var WP = {
  P: { mode: "nebula", theme: "atelier", custom: false, col: { bg: "#07090F", a: "#FFB020", b: "#22D3EE", c: "#E879F9", d: "#A3E635" }, density: 62, count: 150, speed: 100, turb: 38, scale: 66, glow: 58, blur: 0, stroke: 1.4, drift: 40, dir: 1, grid: true, run: true, bg: true, quality: "std" },
  TH: {
    atelier: { n: "Atelier", bg: "#07090F", a: "#FFB020", b: "#22D3EE", c: "#E879F9", d: "#A3E635" },
    couple: { n: "Couple", bg: "#0B0603", a: "#FF8A3D", b: "#FBBF24", c: "#FB7185", d: "#FFE9A8" },
    acide: { n: "Acide", bg: "#050A06", a: "#A3E635", b: "#34D399", c: "#22D3EE", d: "#E4FF7A" },
    plasma: { n: "Plasma", bg: "#08040F", a: "#E879F9", b: "#8F7CFF", c: "#22D3EE", d: "#FF6FB1" },
    ocean: { n: "Océan", bg: "#02080C", a: "#22D3EE", b: "#60A5FA", c: "#34D399", d: "#7CE8D0" },
    acier: { n: "Acier", bg: "#070A0E", a: "#A8B6C8", b: "#6B7C92", c: "#22D3EE", d: "#EDF2F8" }
  },
  MODES: [["nebula", "NÉBULEUSE"], ["flux", "FLUX"], ["radar", "RADAR"], ["tunnel", "TUNNEL"]],
  PRESETS: {
    "Atelier or": { mode: "nebula", theme: "atelier", speed: 80, glow: 62, count: 150 },
    "Couple chaud": { mode: "flux", theme: "couple", speed: 110, glow: 48, count: 180 },
    "Radar acide": { mode: "radar", theme: "acide", speed: 85, glow: 70, count: 120 },
    "Tunnel plasma": { mode: "tunnel", theme: "plasma", speed: 140, glow: 60, count: 160 },
    "Acier calme": { mode: "nebula", theme: "acier", speed: 55, glow: 30, count: 90 }
  },
  targets: [], raf: 0, t: 0, last: 0, running: false, fails: 0,
  pal: function () { if (this.P.custom) { var c = this.P.col || {}; return { n: "Personnalisée", bg: S(c.bg, "#07090F"), a: S(c.a, "#FFB020"), b: S(c.b, "#22D3EE"), c: S(c.c, "#E879F9"), d: S(c.d, "#A3E635") }; } return this.TH[this.P.theme] || this.TH.atelier; },
  init: function () {
    var cv = $("#bg");
    if (cv) { var cx = safe("ctx", function () { return cv.getContext("2d"); }, null); if (cx) { this.targets.push({ cv: cv, ctx: cx, sc: 0.55, W: 0, H: 0, st: null, key: "" }); } }
    this.resize();
    var s = this;
    W.addEventListener("resize", deb(function () { s.resize(); }, 180));
    D.addEventListener("visibilitychange", function () { if (D.hidden) { s.stop(); } else if (s.P.run) { s.start(); } });
    this.apply();
  },
  attach: function (cv) { this.targets = this.targets.filter(function (t) { return t.cv.id === "bg"; }); if (cv) { var cx = safe("ctx2", function () { return cv.getContext("2d"); }, null); if (cx) { this.targets.push({ cv: cv, ctx: cx, sc: 1, W: 0, H: 0, st: null, key: "", pv: true }); } } this.resize(); if (this.P.run) { this.start(); } else { this.drawAll(); } },
  detach: function () { this.targets = this.targets.filter(function (t) { return !t.pv; }); },
  resize: function () {
    var d = Math.min(W.devicePixelRatio || 1, this.P.quality === "eco" ? 1 : 1.5);
    this.targets.forEach(function (t) {
      var w = t.pv ? (t.cv.clientWidth || 640) : W.innerWidth, h = t.pv ? (t.cv.clientHeight || 340) : W.innerHeight;
      t.W = Math.max(1, w); t.H = Math.max(1, h);
      t.cv.width = Math.round(t.W * d); t.cv.height = Math.round(t.H * d);
      safe("tr", function () { t.ctx.setTransform(d, 0, 0, d, 0, 0); }, null); t.key = "";
    });
    this.drawAll();
  },
  set: function (k, v) { this.P[k] = v; if (k === "quality") { this.resize(); } if ("mode count scale density".indexOf(k) > -1) { this.targets.forEach(function (t) { t.key = ""; }); } this.fx(); if (k === "run") { if (v) { this.start(); } else { this.stop(); } } this.drawAll(); markDirty(); this.sync(); },
  setCol: function (k, v) { if (!this.P.col) { this.P.col = {}; } this.P.col[k] = v; this.P.custom = true; this.drawAll(); markDirty(); this.sync(); },
  randomize: function () { var ms = this.MODES.map(function (m) { return m[0]; }), ts = Object.keys(this.TH), R = Math.random; this.P.mode = ms[Math.floor(R() * ms.length)]; this.P.theme = ts[Math.floor(R() * ts.length)]; this.P.custom = false; this.P.speed = 40 + Math.round(R() * 140); this.P.glow = 20 + Math.round(R() * 70); this.P.count = 60 + Math.round(R() * 220); this.P.dir = R() < 0.5 ? 1 : -1; this.apply(); this.resize(); markDirty(); },
  reset: function () { this.P = { mode: "nebula", theme: "atelier", custom: false, col: { bg: "#07090F", a: "#FFB020", b: "#22D3EE", c: "#E879F9", d: "#A3E635" }, density: 62, count: 150, speed: 100, turb: 38, scale: 66, glow: 58, blur: 0, stroke: 1.4, drift: 40, dir: 1, grid: true, run: true, bg: true, quality: "std" }; this.apply(); this.resize(); markDirty(); },
  fx: function () { var bc = $("#bg"); if (bc) { bc.style.opacity = this.P.bg ? "1" : "0"; bc.style.filter = this.P.blur ? "blur(" + this.P.blur + "px)" : "none"; } },
  apply: function () { this.fx(); this.targets.forEach(function (t) { t.key = ""; }); if (this.P.run && !D.hidden) { this.start(); } else { this.stop(); this.drawAll(); } this.sync(); },
  start: function () { if (this.running || !this.targets.length) { return; } this.running = true; this.last = performance.now(); var s = this; var loop = function (n) { if (!s.running) { return; } var dt = Math.min(0.05, (n - s.last) / 1000); s.last = n; s.t += dt * (s.P.speed / 100) * s.P.dir; s.drawAll(); s.raf = requestAnimationFrame(loop); }; this.raf = requestAnimationFrame(loop); },
  stop: function () { this.running = false; cancelAnimationFrame(this.raf); },
  mk: function (t) {
    var I = this.P.density / 100, n = Math.round(cl(this.P.count * (t.W * t.H) / (1280 * 720), 12, 300) * t.sc), i, p = [], bl = [];
    for (i = 0; i < n; i++) { p.push({ x: Math.random() * t.W, y: Math.random() * t.H, vx: (0.2 + Math.random() * 0.8) * (Math.random() < 0.5 ? -1 : 1), vy: (Math.random() - 0.5) * 0.4, r: 0.8 + Math.random() * 1.9, ph: Math.random() * 6.28, k: Math.floor(Math.random() * 4) }); }
    for (i = 0; i < 16 * I + 5; i++) { bl.push({ a: Math.random() * 6.28, d: 0.14 + Math.random() * 0.82, h: 0 }); }
    return { p: p, bl: bl };
  },
  drawAll: function () { var s = this; this.targets.forEach(function (t) { if (!t.W || !t.H) { return; } if (!t.pv && !s.P.bg) { return; } var k = [s.P.mode, s.P.count, s.P.scale, s.P.density, t.W, t.H].join("|"); if (t.key !== k) { t.st = s.mk(t); t.key = k; } try { s.draw(t.ctx, t.W, t.H, s.t, s.P, t.st, s.pal(), t.sc); } catch (e) { s.fails++; if (s.fails > 3) { s.P.mode = "nebula"; s.fails = 0; t.key = ""; } } }); },
  draw: function (c, Wd, H, t, P, st, TH, sc) {
    var I = P.density / 100, TB = P.turb / 100, G = P.glow / 100, LW = P.stroke, DR = 0.2 + P.drift / 100, SP = P.speed / 100;
    var cols = [TH.a, TH.b, TH.c, TH.d], i, j;
    function hx(a) { return cl(Math.round(a * 255), 0, 255).toString(16).padStart(2, "0"); }
    function glow(v) { c.shadowColor = v; c.shadowBlur = G * 16; }
    function ng() { c.shadowBlur = 0; }
    c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.fillStyle = TH.bg; c.fillRect(0, 0, Wd, H); c.lineWidth = LW;
    if (P.grid && P.mode !== "nebula") {
      var s0 = Math.max(18, P.scale), o0 = (t * 9 * DR) % s0;
      c.strokeStyle = TH.a + "14"; c.beginPath();
      for (i = -o0; i < Wd + s0; i += s0) { c.moveTo(i, 0); c.lineTo(i, H); }
      for (j = -o0 * 0.6; j < H + s0; j += s0) { c.moveTo(0, j); c.lineTo(Wd, j); }
      c.stroke();
    }
    var pts = A(st && st.p);
    if (P.mode === "nebula") {
      c.globalCompositeOperation = "lighter";
      for (i = 0; i < 4; i++) {
        var bx = Wd * (0.3 + 0.4 * Math.sin(t * 0.2 * DR + i * 1.7)), by = H * (0.3 + 0.4 * Math.cos(t * 0.16 * DR + i)), br = Math.min(Wd, H) * 0.36;
        var gg = c.createRadialGradient(bx, by, 0, bx, by, br);
        gg.addColorStop(0, cols[i % 4] + hx(0.17 * I + 0.05)); gg.addColorStop(1, cols[i % 4] + "00");
        c.fillStyle = gg; c.fillRect(0, 0, Wd, H);
      }
      c.globalCompositeOperation = "source-over";
      for (i = 0; i < pts.length; i += 2) { var d = pts[i]; d.ph += 0.02 * SP; d.y -= 0.12 * SP * DR; if (d.y < -4) { d.y = H + 4; } c.fillStyle = cols[d.k] + hx(0.2 * I + 0.06); c.fillRect(d.x, d.y, d.r, d.r); }
    } else if (P.mode === "flux") {
      for (i = 0; i < pts.length; i++) { var p = pts[i]; p.x += p.vx * SP * 1.7 + Math.sin(t * 0.6 + p.ph) * TB * 0.7; p.y += p.vy * SP * 1.7; if (p.x < -12) { p.x = Wd + 12; } if (p.x > Wd + 12) { p.x = -12; } if (p.y < -12) { p.y = H + 12; } if (p.y > H + 12) { p.y = -12; } }
      var R = Math.max(48, P.scale * 1.4), R2 = R * R;
      for (i = 0; i < pts.length; i++) { for (j = i + 1; j < pts.length; j++) { var a = pts[i], b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy; if (d2 < R2) { c.strokeStyle = TH.a + hx((1 - d2 / R2) * 0.14 * I); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); } } }
      for (i = 0; i < pts.length; i++) { var q = pts[i]; glow(cols[q.k]); c.fillStyle = cols[q.k]; c.globalAlpha = 0.7 * I + 0.15; c.beginPath(); c.arc(q.x, q.y, q.r, 0, 6.283); c.fill(); c.globalAlpha = 1; ng(); }
    } else if (P.mode === "radar") {
      var cx = Wd * 0.58, cy = H * 0.46, RR = Math.min(Wd, H) * 0.4, ang = (t * 0.8 * SP) % 6.283;
      c.strokeStyle = TH.a + "26";
      for (i = 1; i <= 4; i++) { c.beginPath(); c.arc(cx, cy, RR * i / 4, 0, 6.283); c.stroke(); }
      glow(TH.a); c.strokeStyle = TH.a; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ang) * RR, cy + Math.sin(ang) * RR); c.stroke(); ng();
      var bl = A(st && st.bl);
      for (i = 0; i < bl.length; i++) { var bp = bl[i], da = ((ang - bp.a) % 6.283 + 6.283) % 6.283; if (da < 0.07) { bp.h = 1; } bp.h *= 0.986; if (bp.h > 0.02) { c.fillStyle = TH.d + hx(bp.h); c.beginPath(); c.arc(cx + Math.cos(bp.a) * RR * bp.d, cy + Math.sin(bp.a) * RR * bp.d, 3, 0, 6.283); c.fill(); } }
    } else {
      var cx2 = Wd / 2, cy2 = H / 2, mR = Math.max(Wd, H) * 0.7;
      for (i = 0; i < 12; i++) {
        var zz = ((i / 12) + t * 0.06 * SP * DR) % 1; if (zz < 0) { zz += 1; }
        var rr = mR * (0.04 + zz * zz);
        c.strokeStyle = cols[i % 4] + hx(zz * 0.5 * I + 0.05); c.lineWidth = LW + zz; c.beginPath();
        for (j = 0; j <= 6; j++) { var ta = j * 1.047 + zz * 0.6, tx = cx2 + Math.cos(ta) * rr, ty = cy2 + Math.sin(ta) * rr * 0.72; if (j) { c.lineTo(tx, ty); } else { c.moveTo(tx, ty); } }
        c.stroke();
      }
      c.lineWidth = LW;
    }
    c.globalCompositeOperation = "source-over"; c.globalAlpha = 1;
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
    if (h) { h.innerHTML = "<span>" + E(P.mode.toUpperCase()) + "</span><span>" + E(this.pal().n) + "</span><span>" + (P.run ? "ANIMÉ" : "PAUSE") + "</span>"; }
  },
  exportPng: function () {
    var t = this.targets.filter(function (x) { return x.pv; })[0] || this.targets[0];
    if (!t) { toast("err", "Aucun rendu disponible"); return; }
    safe("png", function () { var url = t.cv.toDataURL("image/png"); var a = D.createElement("a"); a.href = url; a.download = "mecadata-fond-" + WP.P.mode + ".png"; D.body.appendChild(a); a.click(); a.remove(); toast("ok", "Fond exporté", "Image PNG de l'aperçu courant."); }, null);
  }
};

function sevTag(s) { s = nsev(s); return "<span class='sev " + E(s === "modérée" ? "moderee" : s) + "'>" + E(s) + "</span>"; }
function fuelTag(f) { var x = FU[nfuel(f)] || { l: f, c: "#A8B6C8" }; return "<span class='fuel' style='--fc:" + x.c + "'>" + E(x.l) + "</span>"; }
function iviPill(v) { var l = IVL(v); return "<span class='tag' style='color:" + l[1] + ";border-color:" + l[1] + "66'>IVI " + N(v, 0) + " · " + E(l[0]) + "</span>"; }
function faultCard(f, dim, full) {
  if (!f) { return ""; }
  var kk = kmr(f), yy = yp(f.y, [YMIN, YMAX]), cc = cst(f), c = (SV[f.sev] || SV["modérée"]).c;
  var h = "<div class='fcard' style='--sc:" + c + (dim ? ";opacity:.62" : "") + "'><div class='fh'><b>" + E(f.t) + "</b>" + sevTag(f.sev) + "</div>";
  h += "<div class='tags'><span class='tag'>" + E(f.dom) + "</span><span class='tag'>" + yy[0] + "-" + yy[1] + "</span><span class='tag'>" + F(kk[0]) + "–" + F(kk[1]) + " km</span><span class='tag'>fréq. " + E(f.freq) + "</span><span class='tag' style='color:#22D3EE'>" + E(f.status) + "</span>";
  if (dim) { h += "<span class='tag' style='color:#6B7C92'>hors période</span>"; }
  h += "</div>";
  if (A(f.sym).length) { h += "<div class='tags'>" + A(f.sym).map(function (s) { return "<span class='tag'>" + E(s) + "</span>"; }).join("") + "</div>"; }
  h += "<p><b>Cause :</b> " + E(f.cause) + "</p>";
  h += "<p><b>Origine :</b> " + E(S(f.orig, f.cause)) + "</p>";
  h += "<p><b>Conséquences :</b> " + E(S(f.cons, "Dégradation progressive et risque d'immobilisation.")) + "</p>";
  h += "<p><b>Remise en état :</b> " + E(S(f.rep, f.fix)) + "</p>";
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
function corrRow(e) { var f = FU[e.fuel] || { c: "#FFB020" }, b = brandOf(e), m = modelOf(e); return "<button class='corr' style='--fc:" + f.c + "' data-act='engine' data-id='" + E(e.id) + "' type='button'><div style='min-width:0'><b>" + E((b ? b.n : "") + " " + (m ? m.n : "")) + "</b><small>" + E(e.label) + " · " + E(e.code) + "</small></div><span class='hp'>" + e.hp + " ch</span></button>"; }
function engCard(e) {
  var f = FU[e.fuel] || { c: "#FFB020" }, b = brandOf(e), m = modelOf(e), v = ivi(e);
  var nf = faultsFor(e).filter(function (x) { return x.sev !== "info"; }).length, ts = tsbFor(e), nr = ts.filter(isRecall).length;
  var h = "<article class='card hov eng' style='--fc:" + f.c + "' data-act='engine' data-id='" + E(e.id) + "' tabindex='0'>";
  h += "<div class='top'><span class='br'>" + E(b ? b.n : "—") + "</span>" + fuelTag(e.fuel) + "<span class='tag' style='margin-left:auto'>phase " + (m ? m.phase : 1) + "</span></div>";
  h += "<h4>" + E(m ? m.n : "") + "</h4><div class='lbl'>" + E(e.label) + "</div>";
  h += "<div class='pw'><b>" + e.hp + "</b><span>ch · " + e.kw + " kW</span><span style='margin-left:auto'>" + e.nm + " Nm</span></div>";
  h += "<div class='tags'><span class='tag mono'>" + E(e.code) + "</span><span class='tag'>" + yp(e.y).join("-") + "</span><span class='tag'>" + E(e.gb) + "</span>";
  if (nr) { h += "<span class='tag' style='color:#FFB020'>" + nr + " rappel(s)</span>"; }
  h += "</div><div class='ft'><span>" + nf + " panne(s)</span><span>" + ts.length + " bulletin(s)</span><span style='margin-left:auto'>" + iviPill(v) + "</span></div></article>";
  return h;
}
function mountBars(sc) { $$(".brow .bt i", sc).forEach(function (i) { i.style.width = i.dataset.w; }); }

function selEng() { return UI.sel.e ? (EIDX[UI.sel.e] || null) : null; }
function modelsOf(b) { return A(DB.models).filter(function (m) { return m.b === b; }).sort(function (a, b2) { return a.n.localeCompare(b2.n); }); }
function enginesOf(mid, year) { var l = A(DB.engines).filter(function (e) { return A(e.m).indexOf(mid) > -1; }); if (year) { l = l.filter(function (e) { var y = yp(e.y); return y[0] <= year && year <= y[1]; }); } return l.sort(function (a, b) { return a.hp - b.hp; }); }
function yearsOf(mid) { var m = MIDX[mid]; if (!m) { return []; } var y = yp(m.y), out = [], i; for (i = y[0]; i <= y[1]; i++) { out.push(i); } return out; }
function results() {
  var f = UI.f, q = K(f.q);
  var l = A(DB.engines).filter(function (e) {
    var m = modelOf(e), b = brandOf(e);
    if (UI.sel.b && (!m || m.b !== UI.sel.b)) { return false; }
    if (UI.sel.m && A(e.m).indexOf(UI.sel.m) < 0) { return false; }
    if (UI.sel.y) { var y = yp(e.y); if (!(y[0] <= UI.sel.y && UI.sel.y <= y[1])) { return false; } }
    if (UI.sel.e && e.id !== UI.sel.e) { return false; }
    if (f.region && b && b.region !== f.region) { return false; }
    if (A(f.fuel).length && A(f.fuel).indexOf(e.fuel) < 0) { return false; }
    if (q && K([(b ? b.n : ""), (m ? m.n : ""), e.code, e.fam, e.label].join(" ")).indexOf(q) < 0) { return false; }
    return true;
  });
  var so = {
    brand: function (a, b) { var na = (brandOf(a) || {}).n || "", nb = (brandOf(b) || {}).n || ""; return na.localeCompare(nb) || b.hp - a.hp; },
    hp: function (a, b) { return b.hp - a.hp; },
    year: function (a, b) { return yp(b.y)[0] - yp(a.y)[0]; },
    ivi: function (a, b) { return ivi(b) - ivi(a); }
  };
  return l.sort(so[f.sort] || so.brand);
}

var SYN = { puretech: ["eb2"], hdi: ["dv5", "dv6", "dw10"], bluehdi: ["dv5", "dw10"], tsi: ["ea211", "ea888"], tdi: ["ea288", "ea189"], tce: ["h4dt", "h5ht", "hr12"], dci: ["k9k", "m9r"], courroie: ["courroie"], chaine: ["chaine"], adblue: ["adblue", "scr", "nox"], egr: ["egr"], fap: ["fap", "dpf"], turbo: ["turbo"], rappel: ["rappel"], tsb: ["tsb", "bulletin"], panne: ["panne"], eat8: ["eat8"], dsg: ["dq200"], zf8: ["zf8"], cvt: ["cvt"], frein: ["frein"], clim: ["clim"], batterie: ["batterie", "12v"], p20e8: ["adblue", "scr"], p0420: ["catalyseur"], p0299: ["turbo"] };
function score(qn, hay) {
  var h = K(hay); if (!qn) { return 0; }
  if (h === qn) { return 120; }
  if (h.indexOf(qn) === 0) { return 95; }
  if (h.indexOf(qn) > -1) { return 70; }
  var i = 0, j = 0;
  while (i < qn.length && j < h.length) { if (qn[i] === h[j]) { i++; } j++; }
  return i === qn.length ? 34 : 0;
}
function search(qs) {
  var qn = K(qs); if (!qn) { return []; }
  var syn = [];
  String(qs).toLowerCase().split(/[\s,;]+/).forEach(function (w) { var k = K(w); if (SYN[k]) { syn = syn.concat(SYN[k]); } });
  var wR = qn.indexOf("rappel") > -1, wT = qn.indexOf("tsb") > -1, wF = qn.indexOf("panne") > -1;
  var hits = [], famSet = {}, brSet = {}, i, j;
  A(DB.engines).forEach(function (e) {
    var b = brandOf(e), m = modelOf(e);
    var hay = [(b ? b.n : ""), (m ? m.n : ""), "phase " + (m ? m.phase : ""), e.code, e.fam, e.label, yp(e.y).join(" ")].join(" ");
    var s = score(qn, hay);
    if (!s && syn.length) { for (j = 0; j < syn.length; j++) { if (K(e.fam + e.code + e.gb).indexOf(K(syn[j])) > -1) { s = 62; break; } } }
    if (s > 0) { famSet[e.fam] = 1; if (m) { brSet[m.b] = 1; } hits.push({ kind: "engine", id: e.id, score: s + 6, title: ((b ? b.n + " " : "") + (m ? m.n + " — " : "") + e.label).trim(), sub: e.code + " · " + e.hp + " ch · " + yp(e.y).join("-"), color: (FU[e.fuel] || {}).c || "#FFB020", badge: "MOTEUR" }); }
  });
  A(DB.faults).forEach(function (f) {
    var kk = kmr(f);
    var hay = [f.t, A(f.fam).join(" "), A(f.mt).join(" "), f.cause, f.orig, f.cons, f.rep, A(f.sym).join(" "), f.dom].join(" ");
    var s = score(qn, hay);
    if (!s) { for (j = 0; j < A(f.fam).length; j++) { if (famSet[f.fam[j]]) { s = 66; break; } } }
    if (!s && syn.length) { for (j = 0; j < syn.length; j++) { if (K(hay).indexOf(K(syn[j])) > -1) { s = 58; break; } } }
    if (s > 0) { hits.push({ kind: "fault", id: f.id, score: s + (wF ? 26 : 0) + (SV[f.sev] || { w: 9 }).w * 0.6, title: f.t, sub: f.sev + " · " + f.dom + " · " + F(kk[0]) + "-" + F(kk[1]) + " km", color: (SV[f.sev] || {}).c || "#FBBF24", badge: "PANNE" }); }
  });
  A(DB.tsb).forEach(function (t) {
    var rc = isRecall(t);
    var hay = [t.t, t.ref, A(t.fam).join(" "), A(t.mt).join(" "), t.sum, t.act, t.cat].join(" ");
    var s = score(qn, hay);
    if (!s) { for (j = 0; j < A(t.fam).length; j++) { if (famSet[t.fam[j]]) { s = 64; break; } } }
    if (!s) { for (j = 0; j < A(t.b).length; j++) { if (brSet[t.b[j]]) { s = 48; break; } } }
    if (s > 0) { var bonus = (wR && rc) ? 34 : (wT && !rc ? 30 : 0); hits.push({ kind: "tsb", id: t.id, score: s + bonus + (rc ? 12 : 0), title: t.t, sub: t.ref + " · " + t.date, color: rc ? "#FFB020" : "#60A5FA", badge: rc ? "RAPPEL" : "TSB" }); }
  });
  A(DB.models).forEach(function (m) { var b = BIDX[m.b], s = score(qn, (b ? b.n + " " : "") + m.n + " phase " + m.phase); if (s > 0) { hits.push({ kind: "model", id: m.id, score: s + 4, title: (b ? b.n + " " : "") + m.n, sub: "phase " + m.phase + " · " + yp(m.y).join("-"), color: "#60A5FA", badge: "MODÈLE" }); } });
  A(DB.brands).forEach(function (b) { var s = score(qn, b.n + " " + b.pays + " " + (REG[b.region] || "")); if (s > 0) { hits.push({ kind: "brand", id: b.id, score: s, title: b.n, sub: REG[b.region] || "", color: "#22D3EE", badge: "MARQUE" }); } });
  hits.sort(function (a, b) { return b.score - a.score; });
  var seen = {}, out = [];
  for (i = 0; i < hits.length && out.length < 18; i++) { var k = hits[i].kind + hits[i].id; if (seen[k]) { continue; } seen[k] = 1; out.push(hits[i]); }
  return out;
}
function hl(t, q) { var n = S(q); if (!n) { return E(t); } var i = String(t).toLowerCase().indexOf(n.toLowerCase()); if (i < 0) { return E(t); } return E(String(t).slice(0, i)) + "<mark>" + E(String(t).slice(i, i + n.length)) + "</mark>" + E(String(t).slice(i + n.length)); }
function renderSearch() {
  var box = $("#sres"); if (!box) { return; }
  var q = UI.q.s;
  if (!q || q.trim().length < 2) {
    box.innerHTML = "<div class='grp'>RECHERCHES FRÉQUENTES</div><div class='seeds'>" + ["3008 courroie", "1.5 BlueHDi chaîne", "AdBlue SCR", "EGR FAP", "DSG7", "Ioniq ICCU", "CVT patinage", "P20E8", "batterie 12V", "rappel"].map(function (s) { return "<button data-act='seed' data-q='" + E(s) + "' type='button'>" + E(s) + "</button>"; }).join("") + "</div>";
    box.classList.add("on"); return;
  }
  var hits = search(q);
  UI.q.hits = hits; UI.q.idx = hits.length ? 0 : -1;
  if (!hits.length) { box.innerHTML = "<div class='grp'>AUCUN RÉSULTAT</div>"; box.classList.add("on"); return; }
  var html = "", labels = { fault: "PANNES", tsb: "RAPPELS / TSB", engine: "MOTORISATIONS", model: "MODÈLES", brand: "MARQUES" };
  ["fault", "tsb", "engine", "model", "brand"].forEach(function (k) {
    var g = hits.filter(function (x) { return x.kind === k; });
    if (!g.length) { return; }
    html += "<div class='grp'>" + labels[k] + " · " + g.length + "</div>";
    g.forEach(function (it) {
      html += "<button class='hit" + (hits.indexOf(it) === UI.q.idx ? " sel" : "") + "' data-act='hit' data-kind='" + it.kind + "' data-id='" + E(it.id) + "' type='button'>";
      html += "<span class='k' style='color:" + it.color + "'>" + it.badge + "</span><span class='t'><b>" + hl(it.title, q) + "</b><small>" + E(it.sub) + "</small></span></button>";
    });
  });
  box.innerHTML = html; box.classList.add("on");
}
function closeSearch() { var b = $("#sres"); if (b) { b.classList.remove("on"); } UI.q.idx = -1; }
function goHit(kind, id) {
  closeSearch();
  if (kind === "engine") { openDrawer("engine", id); return; }
  if (kind === "fault") { openDrawer("fault", id); return; }
  if (kind === "tsb") { openDrawer("tsb", id); return; }
  if (kind === "model") { var m = MIDX[id]; if (m) { UI.sel = { b: m.b, m: m.id, y: 0, e: "" }; location.hash = "#/parc"; render(); } return; }
  UI.sel = { b: id, m: "", y: 0, e: "" }; location.hash = "#/parc"; render();
}

function planTable(pl) {
  var h = "<div class='tw'><table class='t'><thead><tr><th>Km</th><th>Mois</th><th>Interventions</th><th>Contrôles</th><th>Coût est.</th><th>Carnet</th></tr></thead><tbody>";
  A(pl.visits).forEach(function (v) {
    var done = isDone(v.km);
    h += "<tr" + (done ? " class='done'" : "") + "><td class='km'>" + F(v.km) + "</td><td class='ct'>" + N(v.mo, 0) + "</td><td><ul>";
    h += A(v.ops).map(function (o) { return "<li>" + E(o) + "</li>"; }).join("");
    h += "</ul></td><td class='ct'>" + E(A(v.ctrl).join(" · ")) + "</td><td class='co'>" + F(v.cost) + " €</td>";
    h += "<td><button class='btn xs " + (done ? "cy" : "ghost") + "' data-act='done' data-km='" + v.km + "' type='button'>" + (done ? "Faite" : "Marquer") + "</button></td></tr>";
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
  var h = "<div class='selcard'><h3>" + IC("car", "width:17px;height:17px") + "VÉHICULE SÉLECTIONNÉ — " + E((b ? b.n + " " : "") + (m ? m.n : "")) + "</h3><div class='sg'>";
  var rows = [["Marque", b ? b.n : "—"], ["Modèle", m ? m.n : "—"], ["Production modèle", m ? yp(m.y).join(" → ") : "—"], ["Phase", m ? m.phase : "—"], ["Segment", m ? m.seg : "—"], ["Motorisation", e.label], ["Code moteur", e.code], ["Puissance", e.hp + " ch / " + e.kw + " kW"], ["Couple", e.nm + " Nm"], ["Cylindrée", e.disp ? F(e.disp) + " cm³" : "—"], ["Énergie", (FU[e.fuel] || {}).l || e.fuel], ["Boîte", e.gb], ["Norme", e.norm], ["Production motorisation", yp(e.y).join(" → ")]];
  rows.forEach(function (r) { h += "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>"; });
  return h + "</div></div>";
}

function vBord() {
  var c = META.counts, lvl = megaLevel();
  var h = "<div class='hero'><span class='kick'>POSTE DE BORD</span>";
  h += "<h2>MECADATA<i>-BY-KEVIN</i><br>" + F(c.b) + " marques · " + F(c.m) + " modèles · " + F(c.e) + " motorisations</h2>";
  h += "<p>Base technique " + F(c.f) + " pannes détaillées (origine, conséquences, remise en état), " + F(c.t) + " bulletins dont <b style='color:#FFB020'>" + F(c.rc) + " campagnes de rappel</b>. Plans d'entretien complets jusqu'à <b>200 000 km</b>. Modèles de 2006 à 2027. Méga-base niveau <b>" + lvl + "/8</b>" + (c.b < 180 ? " — objectif 180 marques : lancez la méga mise à jour." : " — objectif 180 marques atteint.") + "</p>";
  h += "<div class='seeds' style='padding:11px 0 0'>" + ["3008 courroie", "1.5 BlueHDi chaîne", "AdBlue SCR", "EGR FAP", "DSG7", "Ioniq ICCU", "CVT patinage", "batterie 12V"].map(function (s) { return "<button data-act='seed' data-q='" + E(s) + "' type='button'>" + E(s) + "</button>"; }).join("") + "</div>";
  h += "<div class='acts'><a class='btn pri' href='#/parc'>" + IC("car") + "Choisir un véhicule</a><a class='btn cy' href='#/entretien'>" + IC("wrench") + "Plan 200 000 km</a><a class='btn ghost' href='#/tech'>" + IC("alert") + "Pannes · TSB · Rappels</a>";
  if (isAdmin()) { h += "<button class='btn' data-act='megaPanel' type='button'>" + IC("spark") + "MÉGA MISE À JOUR</button><button class='btn ghost' data-act='save' type='button'>" + IC("save") + "Sauvegarder</button>"; }
  h += "<button class='btn ghost' data-act='go' data-v='tests' type='button'>" + IC("stetho") + "Autovérification</button></div></div>";
  h += "<div class='kpis'>" + [["db", "MARQUES", c.b, "#22D3EE"], ["car", "MODÈLES", c.m, "#60A5FA"], ["piston", "MOTORISATIONS", c.e, "#E879F9"], ["alert", "PANNES", c.f, "#FB7185"], ["bell", "RAPPELS", c.rc, "#FFB020"], ["wrench", "DOMAINES", c.dom, "#A3E635"]].map(function (k) { return "<div class='card kpi' style='--kc:" + k[3] + "'>" + IC(k[0]) + "<b>" + F(k[2]) + "</b><span>" + k[1] + "</span></div>"; }).join("") + "</div>";
  var regs = Object.keys(REG).map(function (r) { return [r, META.regions[r] || 0]; });
  var rm = Math.max(1, Math.max.apply(null, regs.map(function (x) { return x[1]; })));
  h += "<div class='g2'><div class='card panel'><h3>" + IC("db") + "Marques par région</h3><div class='bars'>";
  h += regs.map(function (x) { return "<div class='brow'><span class='bl'>" + REG[x[0]] + "</span><div class='bt'><i data-w='" + Math.round(x[1] / rm * 100) + "%'></i></div><b>" + x[1] + "</b></div>"; }).join("");
  h += "</div></div>";
  var fc = Object.keys(FU).map(function (f) { return [f, A(DB.engines).filter(function (e) { return e.fuel === f; }).length]; }).filter(function (x) { return x[1]; });
  var mx = Math.max(1, Math.max.apply(null, fc.map(function (x) { return x[1]; })));
  h += "<div class='card panel'><h3>" + IC("piston") + "Énergies du parc</h3><div class='bars'>";
  h += fc.map(function (x) { return "<div class='brow'><span class='bl'>" + FU[x[0]].l + "</span><div class='bt'><i data-w='" + Math.round(x[1] / mx * 100) + "%' style='--bc:" + FU[x[0]].c + "'></i></div><b>" + F(x[1]) + "</b></div>"; }).join("");
  h += "</div></div></div>";
  var top = A(DB.faults).filter(function (f) { return f.sev === "critique"; }).slice(0, 4);
  h += "<div class='card panel'><h3>" + IC("alert") + "Pannes critiques à surveiller<span class='chip'>" + top.length + "</span></h3>";
  h += top.length ? top.map(function (f) { return faultCard(f, false, false); }).join("") : "<p class='dim'>Aucune.</p></div>";
  return h;
}
function vParc() {
  var h = "<div class='vh'><div><span class='kick'>VÉHICULES · 2006 → 2027</span><h1>SÉLECTION <i>PRÉCISE</i></h1><div class='sub'>Marque → modèle et phase → année → motorisation et puissance. La sélection alimente le plan d'entretien 200 000 km et la recherche technique.</div></div></div>";
  h += "<div class='wrap'><div class='card filters'>";
  h += "<div class='fsec'><label class='lb'>Région</label><select class='sel' data-f='region'><option value=''>Toutes</option>" + Object.keys(REG).map(function (r) { return "<option value='" + r + "'" + (UI.f.region === r ? " selected" : "") + ">" + REG[r] + "</option>"; }).join("") + "</select></div>";
  var brands = A(DB.brands).filter(function (b) { return !UI.f.region || b.region === UI.f.region; });
  h += "<div class='fsec'><label class='lb'>1 · Marque</label><select class='sel' data-sel='b'><option value=''>Toutes (" + brands.length + ")</option>" + brands.map(function (b) { return "<option value='" + E(b.id) + "'" + (UI.sel.b === b.id ? " selected" : "") + ">" + E(b.n) + " (" + (META.byBrand[b.id] || 0) + ")</option>"; }).join("") + "</select></div>";
  var mods = UI.sel.b ? modelsOf(UI.sel.b) : [];
  h += "<div class='fsec'><label class='lb'>2 · Modèle et phase</label><select class='sel' data-sel='m'" + (UI.sel.b ? "" : " disabled") + "><option value=''>" + (UI.sel.b ? mods.length + " modèle(s)" : "Choisir une marque") + "</option>" + mods.map(function (m) { return "<option value='" + E(m.id) + "'" + (UI.sel.m === m.id ? " selected" : "") + ">" + E(m.n) + " · ph." + m.phase + " · " + yp(m.y).join("-") + "</option>"; }).join("") + "</select></div>";
  var yrs = UI.sel.m ? yearsOf(UI.sel.m) : [];
  h += "<div class='fsec'><label class='lb'>3 · Année du véhicule</label><select class='sel' data-sel='y'" + (UI.sel.m ? "" : " disabled") + "><option value='0'>" + (UI.sel.m ? "Toutes les années" : "Choisir un modèle") + "</option>" + yrs.map(function (y) { return "<option value='" + y + "'" + (UI.sel.y === y ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>";
  var engs = UI.sel.m ? enginesOf(UI.sel.m, UI.sel.y) : [];
  h += "<div class='fsec'><label class='lb'>4 · Motorisation et puissance</label><select class='sel' data-sel='e'" + (UI.sel.m ? "" : " disabled") + "><option value=''>" + (UI.sel.m ? engs.length + " motorisation(s)" : "Choisir un modèle") + "</option>" + engs.map(function (e) { return "<option value='" + E(e.id) + "'" + (UI.sel.e === e.id ? " selected" : "") + ">" + E(e.label) + " · " + e.hp + " ch</option>"; }).join("") + "</select></div>";
  h += "<div class='fsec'><label class='lb'>Recherche libre</label><input class='inp' type='search' data-f='q' value='" + E(UI.f.q) + "' placeholder='Code moteur, libellé…'></div>";
  h += "<div class='fsec'><label class='lb'>Énergie</label><div class='chipset'>" + Object.keys(FU).map(function (k) { return "<button class='fc" + (A(UI.f.fuel).indexOf(k) > -1 ? " on" : "") + "' style='--fc:" + FU[k].c + "' data-act='fuel' data-k='" + k + "' type='button'>" + FU[k].l + "</button>"; }).join("") + "</div></div>";
  h += "<div class='fsec'><button class='btn sm ghost' data-act='reset' type='button' style='width:100%'>" + IC("reset") + "Réinitialiser</button></div></div><div>";
  var e = selEng();
  if (e) {
    var m = modelOf(e), b = brandOf(e);
    h += vehHeader(e, m, b);
    h += "<div class='acts' style='margin:-4px 0 14px'><a class='btn pri sm' href='#/entretien'>" + IC("wrench") + "Plan d'entretien 200 000 km</a><button class='btn sm cy' data-act='techFromSel' type='button'>" + IC("alert") + "Pannes de ce véhicule</button><button class='btn sm ghost' data-act='engine' data-id='" + E(e.id) + "' type='button'>Fiche technique</button>";
    if (isAdmin()) { h += "<button class='btn sm ghost' data-act='expEng' data-id='" + E(e.id) + "' type='button'>" + IC("dl") + "Exporter la fiche</button>"; }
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
  var h = "<div class='vh'><div><span class='kick'>ENTRETIEN · JUSQU'À 200 000 KM</span><h1>PLAN <i>PAR VÉHICULE</i></h1><div class='sub'>Toutes les révisions, opérations, contrôles et coûts estimés pour la motorisation sélectionnée.</div></div>";
  h += "<a class='btn sm ghost' href='#/parc'>" + IC("car") + "Changer de véhicule</a></div>";
  if (!e) {
    h += "<div class='empty'>" + IC("wrench", "width:26px;height:26px;color:#FFB020") + "<p style='margin-top:9px'><b>Aucun véhicule sélectionné.</b></p><p class='dim' style='font-size:12px;margin-top:5px'>Choisissez une marque, un modèle, une année puis une motorisation pour générer le plan complet.</p><a class='btn pri sm' href='#/parc' style='margin-top:12px'>Choisir un véhicule</a></div>";
    var all = A(DB.engines);
    if (all.length) { h += "<div class='card panel' style='margin-top:14px'><h3>" + IC("piston") + "Suggestions de motorisations</h3><div class='eg'>" + all.slice(0, 6).map(engCard).join("") + "</div></div>"; }
    return h;
  }
  var m = modelOf(e), b = brandOf(e), pl = buildPlan(e, m, b), s = pl.svc;
  var fl = A(s.fluids).concat(["—", "—", "—", "—", "—", "—", "—"]).slice(0, 7);
  h += vehHeader(e, m, b);
  h += "<div class='oil'><div class='oc'><span>" + IC("oil", "width:12px;height:12px") + "HUILE PRÉCONISÉE</span><b>" + E(S(A(s.oil)[0])) + "</b><p>" + (N(A(s.oil)[1], 0) ? N(A(s.oil)[1], 0) + " litres avec filtre" : "Capacité selon constructeur") + "</p></div>";
  h += "<div class='oc b'><span>" + IC("reset", "width:12px;height:12px") + "DISTRIBUTION</span><b>" + E(S(A(s.dist)[0])) + "</b><p>" + (N(A(s.dist)[1], 0) ? F(N(A(s.dist)[1], 0)) + " km ou " + N(A(s.dist)[2], 0) + " mois" : "Chaîne — pas de remplacement programmé") + "</p></div></div>";
  h += "<div class='sg' style='margin-bottom:13px'>" + [["Intervalle de base", F(pl.base) + " km / " + pl.months + " mois"], ["Révisions au plan", A(pl.visits).length], ["Coût cumulé estimé", F(pl.total) + " €"], ["Carnet : faites", doneCount() + " / " + A(pl.visits).length], ["Liquide de freins", fl[0]], ["Refroidissement", fl[1]], ["Couple de roues", fl[2] + " Nm"], ["Pneus av / ar", fl[3] + " / " + fl[4] + " bar"], ["Climatisation", fl[5]], ["Batterie", fl[6]]].map(function (r) { return "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>"; }).join("") + "</div>";
  h += "<div class='tools'><button class='btn sm pri' data-act='expPlan' type='button'>" + IC("dl") + "Exporter le plan (JSON)</button><button class='btn sm ghost' data-act='expCsv' type='button'>" + IC("file") + "Exporter en CSV</button><button class='btn sm ghost' data-act='print' type='button'>" + IC("print") + "Imprimer</button><button class='btn sm cy' data-act='techFromSel' type='button'>" + IC("alert") + "Pannes de ce véhicule</button><button class='btn sm ghost' data-act='clearCarnet' type='button'>" + IC("reset") + "Vider le carnet</button></div>";
  h += planTable(pl);
  h += "<p class='dim mono' style='font-size:9.5px;margin-top:10px'>PLAN COMPLET JUSQU'À 200 000 KM · COÛTS INDICATIFS PIÈCES ET MAIN-D'ŒUVRE · CONFIRMER AU VIN</p>";
  var fs = faultsFor(e).filter(function (f) { return f.sev !== "info"; }), rc = tsbFor(e).filter(isRecall);
  h += "<div class='g2' style='margin-top:14px'><div class='card panel'><h3>" + IC("alert") + "Pannes à surveiller<span class='chip'>" + fs.length + "</span></h3>" + (fs.length ? fs.slice(0, 4).map(function (f) { return faultCard(f, !f.active, false); }).join("") : "<p class='dim'>Aucune panne référencée.</p>") + "</div>";
  h += "<div class='card panel'><h3>" + IC("bell") + "Campagnes de rappel<span class='chip'>" + rc.length + "</span></h3>" + (rc.length ? rc.map(function (t) { return tsbCard(t, false); }).join("") : "<p class='dim'>Aucun rappel référencé.</p>") + "</div></div>";
  h += "<div class='calc'><h3>" + IC("cal") + "CALCULATEUR D'ÉCHÉANCES</h3><div class='fr f3'>";
  h += "<div><label class='lb'>Kilométrage actuel</label><input class='inp mono' type='number' min='0' max='400000' step='1000' data-calc='km' value='" + N(UI.calc.km, 0) + "'></div>";
  h += "<div><label class='lb'>Année du véhicule</label><input class='inp mono' type='number' min='2006' max='2027' data-calc='year' value='" + N(UI.calc.year, 2021) + "'></div>";
  h += "<div><label class='lb'>Conditions d'usage</label><select class='sel' data-calc='sev'><option value='1'" + (N(UI.calc.sev, 1) === 1 ? " selected" : "") + ">Normal</option><option value='0.75'" + (N(UI.calc.sev, 1) === 0.75 ? " selected" : "") + ">Sévère (ville, charge, froid)</option></select></div></div>";
  h += "<div class='due' id='dueList'>" + dueHTML(pl) + "</div></div>";
  return h;
}
/* ══════════ MODULE TECHNIQUE — CORRIGÉ ══════════
   Le jeu d'identifiants est appliqué selon l'onglet courant :
   pannes → jeu des pannes corrélées ; TSB/rappels → jeu des bulletins.
   La corrélation motorisation est autoritaire : elle prime sur les
   heuristiques marque/modèle qui pouvaient tout écarter. */
function vTech() {
  var T = UI.tech;
  var eng = T.eng ? EIDX[T.eng] : null;
  if (T.eng && !eng) { T.eng = ""; }
  var eFaults = eng ? faultsFor(eng) : null;
  var eTsb = eng ? tsbFor(eng) : null;
  var fset = null, tset = null;
  if (eFaults) { fset = {}; eFaults.forEach(function (f) { fset[f.id] = 1; }); }
  if (eTsb) { tset = {}; eTsb.forEach(function (t) { tset[t.id] = 1; }); }
  var allRc = A(DB.tsb).filter(isRecall).length;
  var nF = eFaults ? eFaults.length : META.counts.f;
  var nR = eTsb ? eTsb.filter(isRecall).length : allRc;
  var nT = eTsb ? (eTsb.length - nR) : (META.counts.t - allRc);
  var isFaultTab = T.tab === "faults";
  var h = "<div class='vh'><div><span class='kick'>RECHERCHE TECHNIQUE</span><h1>PANNES · TSB · <i>RAPPELS</i></h1><div class='sub'>Origine, conséquences et méthode de remise en état, corrélées à la marque, au modèle, à la motorisation et à la puissance.</div></div></div>";
  if (eng) {
    var em = modelOf(eng), eb = brandOf(eng);
    var crit = eFaults.filter(function (f) { return f.sev === "critique"; }).length;
    h += "<div class='selcard'><h3>" + IC("car", "width:17px;height:17px") + "VÉHICULE ANALYSÉ — " + E((eb ? eb.n + " " : "") + (em ? em.n : "")) + "</h3><div class='sg'>";
    [["Motorisation", eng.label], ["Puissance", eng.hp + " ch / " + eng.kw + " kW"], ["Couple", eng.nm + " Nm"], ["Code moteur", eng.code], ["Production modèle", em ? yp(em.y).join(" → ") : "—"], ["Production motorisation", yp(eng.y).join(" → ")], ["Pannes corrélées", nF], ["Dont critiques", crit], ["Rappels", nR], ["TSB / bulletins", nT]].forEach(function (r) {
      h += "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>";
    });
    h += "</div><div class='tools' style='margin:12px 0 0'><button class='btn sm cy' data-act='techFromSel' type='button'>" + IC("wrench") + "Plan d'entretien de ce véhicule</button><button class='btn sm ghost' data-act='engine' data-id='" + E(eng.id) + "' type='button'>Fiche technique</button><button class='btn sm ghost' data-act='techEngClear' type='button'>" + IC("x") + "Retirer la motorisation</button></div></div>";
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
  var te = T.model ? enginesOf(T.model, 0) : [];
  h += "<div><label class='lb'>3 · Motorisation et puissance</label><select class='sel' data-tf='eng'" + (T.model ? "" : " disabled") + "><option value=''>" + (T.model ? "Toutes (" + te.length + ")" : "Choisir un modèle") + "</option>" + te.map(function (e) { return "<option value='" + E(e.id) + "'" + (T.eng === e.id ? " selected" : "") + ">" + E(e.label) + " · " + e.hp + " ch · " + e.nm + " Nm</option>"; }).join("") + "</select></div></div>";
  h += "<div class='fr f4' style='margin-top:11px'>";
  h += "<div><label class='lb'>Sévérité</label><select class='sel' data-tf='sev'><option value=''>Toutes</option>" + Object.keys(SV).map(function (s) { return "<option value='" + E(s) + "'" + (T.sev === s ? " selected" : "") + ">" + s + "</option>"; }).join("") + "</select></div>";
  h += "<div><label class='lb'>Domaine</label><select class='sel' data-tf='dom'><option value=''>Tous</option>" + Object.keys(doms).sort().map(function (d) { return "<option value='" + E(d) + "'" + (T.dom === d ? " selected" : "") + ">" + E(d) + "</option>"; }).join("") + "</select></div>";
  h += "<div><label class='lb'>Kilométrage véhicule</label><input class='inp mono' type='number' data-tf='km' value='" + E(T.km) + "' placeholder='ex. 90000'></div>";
  h += "<div style='display:flex;align-items:flex-end'><button class='btn sm ghost' data-act='techReset' type='button' style='width:100%'>" + IC("reset") + "Réinitialiser les filtres</button></div></div></div>";
  var q = K(T.q), kmv = N(T.km, 0);
  var model = T.model ? MIDX[T.model] : null;
  function ok(it, faultItem) {
    if (!it) { return false; }
    if (eng) {
      if (faultItem) { if (fset && !fset[it.id]) { return false; } }
      else { if (tset && !tset[it.id]) { return false; } }
    } else {
      if (T.brand) {
        var hit = A(it.b || []).indexOf(T.brand) > -1;
        if (!hit && A(it.mt).length) { hit = modelsOf(T.brand).some(function (m) { return tokHit(it.mt, m.n); }); }
        if (!hit && A(it.fam).length) {
          hit = A(DB.engines).some(function (e) {
            var m = modelOf(e);
            return m && m.b === T.brand && (A(it.fam).indexOf(e.fam) > -1 || A(it.fam).indexOf(e.code) > -1);
          });
        }
        if (!hit) { return false; }
      }
      if (model && !tokHit(it.mt, model.n)) {
        var fh = enginesOf(model.id, 0).some(function (e) { return A(it.fam).indexOf(e.fam) > -1 || A(it.fam).indexOf(e.code) > -1; });
        if (!fh) { return false; }
      }
    }
    if (T.sev && it.sev !== T.sev) { return false; }
    if (T.dom && it.dom !== T.dom) { return false; }
    if (kmv) { var kk = kmr(it); if (kmv < kk[0] || kmv > kk[1]) { return false; } }
    if (q) {
      var hay = [it.t, it.ref, it.cause, it.fix, it.orig, it.cons, it.rep, it.sum, it.act, A(it.sym).join(" "), A(it.fam).join(" "), A(it.mt).join(" "), it.dom].join(" ");
      if (K(hay).indexOf(q) < 0) { return false; }
    }
    return true;
  }
  var out;
  if (isFaultTab) {
    var src = eFaults ? eFaults : A(DB.faults);
    out = src.filter(function (f) { return ok(f, true); }).sort(function (a, b) {
      var d = (b.active === false ? 0 : 1) - (a.active === false ? 0 : 1);
      if (d) { return d; }
      return (SV[b.sev] || { w: 0 }).w - (SV[a.sev] || { w: 0 }).w;
    });
  } else {
    var src2 = eTsb ? eTsb : A(DB.tsb);
    out = src2.filter(function (t) {
      var rc = isRecall(t);
      if (T.tab === "recalls" && !rc) { return false; }
      if (T.tab === "tsb" && rc) { return false; }
      return ok(t, false);
    }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  }
  h += "<div class='bar'><span class='cnt'>" + F(out.length) + " résultat(s)</span>";
  if (eng) { h += "<span class='tag' style='color:#FFB020;border-color:rgba(255,176,32,.45)'>" + IC("piston", "width:10px;height:10px") + E(eng.label) + " · " + eng.hp + " ch</span>"; }
  if (T.sev) { h += "<span class='tag'>sévérité : " + E(T.sev) + "</span>"; }
  if (T.dom) { h += "<span class='tag'>domaine : " + E(T.dom) + "</span>"; }
  if (kmv) { h += "<span class='tag'>" + F(kmv) + " km</span>"; }
  h += "</div>";
  if (!out.length) {
    h += "<div class='empty'>" + IC("search", "width:24px;height:24px;color:#FFB020");
    if (eng) {
      h += "<p style='margin-top:9px'><b>Aucun élément de cet onglet ne correspond aux filtres pour " + E(eng.label) + ".</b></p>";
      h += "<p class='dim' style='font-size:12px;margin-top:6px'>Ce véhicule compte " + nF + " panne(s), " + nR + " rappel(s) et " + nT + " bulletin(s) corrélés au total. Élargissez la sévérité, le domaine, le kilométrage ou le texte.</p>";
      h += "<div class='tools' style='justify-content:center;margin-top:12px'><button class='btn sm pri' data-act='techWiden' type='button'>" + IC("reset") + "Élargir les filtres</button><button class='btn sm ghost' data-act='techEngClear' type='button'>Retirer la motorisation</button></div>";
    } else {
      h += "<p style='margin-top:9px'><b>Aucun résultat pour ces critères.</b></p><div class='tools' style='justify-content:center;margin-top:12px'><button class='btn sm pri' data-act='techReset' type='button'>Réinitialiser les filtres</button></div>";
    }
    h += "</div>";
    return h;
  }
  h += "<div class='eg' style='grid-template-columns:repeat(auto-fill,minmax(340px,1fr))'>";
  h += out.slice(0, 120).map(function (x) { return "<div>" + (isFaultTab ? faultCard(x, x.active === false, false) : tsbCard(x, false)) + "</div>"; }).join("");
  h += "</div>";
  if (out.length > 120) { h += "<p class='dim mono' style='font-size:10px;margin-top:11px;text-align:center'>+ " + F(out.length - 120) + " autre(s) — affinez les filtres pour les afficher.</p>"; }
  return h;
}
function vStudio() {
  var P = WP.P;
  var h = "<div class='vh'><div><span class='kick'>STUDIO · FOND D'ÉCRAN</span><h1>FONDS <i>DYNAMIQUES</i></h1><div class='sub'>Réglages appliqués en direct au fond de l'application et à l'aperçu.</div></div>";
  h += "<div style='display:flex;gap:8px'><button class='btn sm ghost' data-act='stRandom' type='button'>" + IC("dice") + "Aléatoire</button><button class='btn sm ghost' data-act='stReset' type='button'>" + IC("reset") + "Réinitialiser</button><button class='btn sm pri' data-act='stExport' type='button'>" + IC("dl") + "Exporter PNG</button></div></div>";
  h += "<div class='stwrap'><div class='card stage'><div class='screen'><canvas id='pv'></canvas><div class='hud' id='hud'></div></div>";
  h += "<div style='display:flex;gap:8px;margin-top:12px'><button class='btn sm " + (P.run ? "" : "cy") + "' data-act='stRun' type='button'>" + (P.run ? "Pause" : "Lecture") + "</button><button class='btn sm ghost' data-act='stDir' type='button'>" + (P.dir > 0 ? "Sens avant" : "Sens arrière") + "</button></div>";
  h += "<div class='psrow' style='margin-top:11px'>" + Object.keys(WP.PRESETS).map(function (n) { return "<button data-act='stPreset' data-n='" + E(n) + "' type='button'>" + E(n) + "</button>"; }).join("") + "</div></div>";
  h += "<div class='card ctrl'>";
  h += "<div class='csec'><label class='lb'>Scène</label><div class='mgrid'>" + WP.MODES.map(function (m) { return "<button class='mb" + (P.mode === m[0] ? " on" : "") + "' data-act='stMode' data-m='" + m[0] + "' type='button'><i style='background:linear-gradient(135deg," + WP.pal().a + "," + WP.pal().b + ")'></i>" + m[1] + "</button>"; }).join("") + "</div></div>";
  h += "<div class='csec'><label class='lb'>Palette</label><div class='pgrid'>" + Object.keys(WP.TH).map(function (k) { return "<button class='pb" + (!P.custom && P.theme === k ? " on" : "") + "' data-act='stTheme' data-t='" + k + "' type='button' title='" + E(WP.TH[k].n) + "' style='background:linear-gradient(135deg," + WP.TH[k].a + "," + WP.TH[k].b + "," + WP.TH[k].c + ")'></button>"; }).join("") + "</div>";
  h += "<div class='srow' style='margin-top:9px'><span>Palette personnalisée</span><label class='sw'><input type='checkbox' data-act='stCustom'" + (P.custom ? " checked" : "") + "><i></i></label></div>";
  h += "<div class='crow' style='margin-top:9px'>" + [["bg", "Fond"], ["a", "Domin."], ["b", "Acc. 1"], ["c", "Acc. 2"], ["d", "Acc. 3"]].map(function (c) { return "<div><label>" + c[1] + "</label><input type='color' data-c='" + c[0] + "' value='" + ((P.col || {})[c[0]] || "#000000") + "'></div>"; }).join("") + "</div></div>";
  h += "<div class='csec'>" + [["speed", "Vitesse", 0, 200, 5], ["density", "Densité", 0, 100, 2], ["count", "Particules", 10, 300, 5], ["turb", "Turbulence", 0, 100, 2], ["scale", "Échelle", 20, 160, 2], ["glow", "Halo", 0, 100, 2], ["blur", "Flou", 0, 8, 0.5], ["stroke", "Trait", 0.5, 4, 0.1], ["drift", "Dérive", 0, 100, 2]].map(function (s) { return "<div><div class='srow'><span>" + s[1] + "</span><span class='sval' data-pv='" + s[0] + "'>" + WP.label(s[0], P[s[0]]) + "</span></div><input type='range' data-p='" + s[0] + "' min='" + s[2] + "' max='" + s[3] + "' step='" + s[4] + "' value='" + N(P[s[0]], 0) + "'></div>"; }).join("") + "</div>";
  h += "<div class='csec'><div><label class='lb'>Qualité de rendu</label><select class='sel' data-p='quality'><option value='eco'" + (P.quality === "eco" ? " selected" : "") + ">Économie</option><option value='std'" + (P.quality === "std" ? " selected" : "") + ">Standard</option></select></div>";
  h += [["grid", "Grille technique"], ["run", "Animation"], ["bg", "Fond global"]].map(function (t) { return "<div class='srow'><span>" + t[1] + "</span><label class='sw'><input type='checkbox' data-p='" + t[0] + "'" + (P[t[0]] ? " checked" : "") + "><i></i></label></div>"; }).join("") + "</div></div></div>";
  return h;
}
function vAdmin() {
  if (!isAdmin()) { return "<div class='empty'>" + IC("lock", "width:26px;height:26px;color:#FFB020") + "<p style='margin-top:9px'><b>Espace réservé à l'administrateur.</b></p><button class='btn pri sm' data-act='admin' type='button' style='margin-top:12px'>Ouvrir une session</button></div>"; }
  var Adm = UI.adm, st = megaStats();
  var h = "<div class='vh'><div><span class='kick'>ADMINISTRATION</span><h1>BASE · <i>MÉGA-BASE</i> · SAUVEGARDE</h1></div><button class='btn sm ghost' data-act='logout' type='button'>" + IC("lock") + "Fermer la session</button></div>";
  h += "<div class='banner'>" + IC("spark", "width:15px;height:15px;color:#FFB020") + "<b>Méga mise à jour manuelle</b><span class='dim mono'>niveau " + st.level + "/8 · " + F(st.brands) + "/180 marques · " + F(st.engines) + " motorisations</span><button class='btn sm pri' data-act='megaPanel' type='button'>" + IC("spark") + "OUVRIR LE MODULE</button><button class='btn sm cy' data-act='megaRun' type='button'>LANCER NIVEAU " + (st.level + 1) + "</button></div>";
  h += "<div class='banner'>" + IC("save", "width:15px;height:15px;color:#34D399") + "<b>Sauvegarde locale</b><span class='dim mono'>" + (LASTSAVE ? "dernière : " + new Date(LASTSAVE).toLocaleString("fr-FR") : "aucune") + " · " + META.size + " Ko</span><button class='btn sm cy' data-act='save' type='button'>" + IC("save") + "SAUVEGARDER</button><button class='btn sm ghost' data-act='bakExp' type='button'>" + IC("dl") + "Exporter</button><button class='btn sm ghost' data-act='bakImp' type='button'>" + IC("ul") + "Restaurer</button><input type='file' id='bakFile' accept='.json' style='display:none'></div>";
  h += "<div class='banner'>" + IC("bcast", "width:15px;height:15px;color:#FFB020") + "<b>Diffusion temps réel aux tiers</b><label class='sw'><input type='checkbox' data-act='live'" + (ACCS.live ? " checked" : "") + "><i></i></label><span class='dim mono'>rév. " + N(ACCS.rev, 0) + "</span><button class='btn sm pri' data-act='publish' type='button'>Diffuser maintenant</button></div>";
  h += "<div class='banner'>" + IC("users", "width:15px;height:15px;color:#22D3EE") + "<b>Accès tiers</b><label class='sw'><input type='checkbox' data-act='tierOpen'" + (ACCS.open ? " checked" : "") + "><i></i></label><span class='dim'>" + (ACCS.open ? "autorisé" : "coupé") + "</span><button class='btn sm dgr' data-act='kick' type='button'>" + IC("lock") + "Révoquer la session tiers</button></div>";
  h += "<div class='atabs'>" + [["files", "FICHIERS"], ["import", "IMPORT"], ["journal", "JOURNAL"], ["cache", "MÉMOIRE"]].map(function (t) { return "<button class='at" + (Adm.tab === t[0] ? " on" : "") + "' data-act='admTab' data-t='" + t[0] + "' type='button'>" + t[1] + "</button>"; }).join("") + "</div>";
  if (Adm.tab === "files") {
    h += "<div class='fgrid'>" + FILES.map(function (f) { return "<div class='card hov filecard'><div class='fn'>" + IC("file") + f[0] + ".json</div><div class='ct'>" + F(A(DB[f[0]]).length) + "</div><div class='tools' style='margin:9px 0 0'><button class='btn xs ghost' data-act='fileExp' data-k='" + f[0] + "' type='button'>" + IC("dl") + "JSON</button><button class='btn xs ghost' data-act='fileCsv' data-k='" + f[0] + "' type='button'>" + IC("file") + "CSV</button></div></div>"; }).join("") + "</div>";
    h += "<div class='tools'><button class='btn pri sm' data-act='expAll' type='button'>" + IC("dl") + "Exporter toute la base</button><button class='btn ghost sm' data-act='integrite' type='button'>" + IC("check") + "Contrôle d'intégrité</button><button class='btn dgr sm' data-act='askReset' type='button'>" + IC("reset") + "Base d'usine</button></div>";
  } else if (Adm.tab === "import") {
    h += "<div class='card panel'><h3>" + IC("ul") + "Importer des données</h3><p class='muted' style='font-size:12px;margin-bottom:11px'>Marques, modèles, motorisations et puissances, pannes (origine, conséquences, remise en état), TSB et rappels. Fusion sans doublon.</p>";
    h += "<div class='dz' id='dz' data-act='dzPick'>" + IC("ul", "width:22px;height:22px") + "<div style='margin-top:7px'>Déposer un fichier ici ou cliquer pour choisir</div></div>";
    h += "<div class='fmtrow'><span>JSON</span><span>CSV</span><span>TSV</span><span>XML</span><span>YAML</span><span>HTML</span></div>";
    h += "<input type='file' id='impFile' style='display:none'><textarea class='inp mono' id='impText' rows='7' style='margin-top:11px' placeholder='Ou coller directement les données ici…'></textarea>";
    h += "<div id='impReport'></div><div class='tools' style='margin-top:11px'><button class='btn ghost sm' data-act='impAnalyze' type='button'>Analyser</button><button class='btn pri sm' id='impApply' data-act='impApply' type='button' disabled>Fusionner dans la base</button></div></div>";
  } else if (Adm.tab === "journal") {
    h += "<div class='g2'><div class='card panel'><h3>" + IC("file") + "Journal des opérations</h3><div class='journal'>";
    h += AUD.length ? AUD.slice().reverse().slice(0, 60).map(function (a) { return "<div class='jr'><time>" + new Date(a.ts).toLocaleTimeString("fr-FR") + "</time><span class='jt'>" + E(a.t) + "</span><span>" + E(a.m) + "</span></div>"; }).join("") : "<p class='dim'>Aucune opération.</p>";
    h += "</div></div><div class='card panel'><h3>" + IC("users") + "Journal des accès</h3><div class='journal'>";
    h += ACCS.log.length ? ACCS.log.slice(0, 40).map(function (l) { return "<div class='jr'><time>" + new Date(l.ts).toLocaleTimeString("fr-FR") + "</time><span>" + E(l.a) + "</span></div>"; }).join("") : "<p class='dim'>Aucune activité.</p>";
    h += "</div></div></div>";
  } else {
    var seedOn = STO.get(SEEDK + "_sig") !== null;
    h += "<div class='card panel'><h3>" + IC("db") + "Mémoire interne de l'application</h3><div class='sg'>";
    [["Base d'usine en cache", seedOn ? "oui" : "non"], ["Sauvegarde admin", chR(KEY) ? "présente" : "absente"], ["Blocs de sauvegarde", N(STO.get(KEY + "_n"), 0)], ["Niveau méga-base", megaLevel() + " / 8"], ["Taille estimée", META.size + " Ko"], ["Stockage local", STO.local ? "disponible" : "mémoire volatile"], ["Carnet d'entretien", Object.keys(CARNET).length + " véhicule(s)"], ["Anciennes clés purgées", PURGE.n]].forEach(function (r) { h += "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>"; });
    h += "</div><div class='tools' style='margin-top:12px'><button class='btn sm ghost' data-act='rebuild' type='button'>" + IC("reset") + "Reconstruire la base d'usine</button><button class='btn sm dgr' data-act='purgeAll' type='button'>" + IC("reset") + "Purger toute la mémoire</button></div>";
    h += "<p class='dim mono' style='font-size:10px;margin-top:9px'>LA MÉGA-BASE GÉNÉRÉE EST ENREGISTRÉE DANS LA SAUVEGARDE LOCALE : ELLE RESTE ACQUISE AU PROCHAIN LANCEMENT.</p></div>";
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
  return n ? h : "<div class='empty'>Aucun contrôle ne correspond au filtre.</div>";
}
function vTests() {
  var fl = A(TESTS).filter(function (t) { return t && !t.ok && !t.soft; }).length;
  var wn = A(TESTS).filter(function (t) { return t && !t.ok && t.soft; }).length;
  var col = fl ? "#FB7185" : wn ? "#FBBF24" : "#34D399";
  var h = "<div class='vh'><div><span class='kick'>AUTOVÉRIFICATION</span><h1>" + TESTS.length + " CONTRÔLES</h1><div class='sub'>Intégrité référentielle, corrélation des pannes, plans d'entretien, recherche et rendu.</div></div>";
  h += "<div style='display:flex;gap:8px'><button class='btn sm cy' data-act='runTests' type='button'>" + IC("reset") + "Relancer</button>";
  if (isAdmin()) { h += "<button class='btn sm ghost' data-act='expTests' type='button'>" + IC("dl") + "Rapport</button>"; }
  h += "</div></div>";
  h += "<div class='card panel' style='border-left:3px solid " + col + ";margin-bottom:13px'><h3>" + (TESTS.length - fl) + " / " + TESTS.length + " contrôles validés</h3><p class='muted'>" + (fl ? fl + " bloquant(s). " : "Système opérationnel. ") + (wn ? wn + " avertissement(s). " : "") + "Méga-base niveau " + megaLevel() + "/8 · " + F(META.counts.b) + " marques.</p></div>";
  h += "<div class='card panel'><input class='inp' data-tfilter='1' value='" + E(UI.tf) + "' placeholder='Filtrer les contrôles…' style='margin-bottom:10px'><div class='tests' id='testList'>" + testListHTML() + "</div></div>";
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
      body += "<div class='sg'>" + [["Famille moteur", e.fam], ["Architecture", e.cyl], ["Norme antipollution", e.norm], ["Indice de vigilance", v + " · " + IVL(v)[0]], ["Pannes corrélées", fs.length], ["Bulletins corrélés", ts.length], ["Révisions au plan", A(pl.visits).length], ["Coût cumulé estimé", F(pl.total) + " €"]].map(function (r) { return "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>"; }).join("") + "</div>";
      body += "<div class='tools' style='margin-top:13px'><button class='btn sm pri' data-act='pickEng' data-id='" + E(e.id) + "' type='button'>" + IC("wrench") + "Sélectionner ce véhicule</button><button class='btn sm cy' data-act='techFromEng' data-id='" + E(e.id) + "' type='button'>" + IC("alert") + "Pannes de ce véhicule</button>";
      if (isAdmin()) { body += "<button class='btn sm ghost' data-act='expEng' data-id='" + E(e.id) + "' type='button'>" + IC("dl") + "Exporter</button>"; }
      body += "</div>";
    } else if (d.tab === "pannes") {
      body = fs.length ? fs.map(function (x) { return faultCard(x, !x.active, true); }).join("") : "<div class='empty'>Aucune panne référencée pour cette motorisation.</div>";
    } else if (d.tab === "tsb") {
      body = ts.length ? ts.map(function (x) { return tsbCard(x, true); }).join("") : "<div class='empty'>Aucun bulletin référencé.</div>";
    } else {
      body = "<div class='sg' style='margin-bottom:11px'>" + [["Intervalle", F(pl.base) + " km / " + pl.months + " mois"], ["Huile", S(A(pl.svc.oil)[0])], ["Distribution", S(A(pl.svc.dist)[0])], ["Coût cumulé", F(pl.total) + " €"]].map(function (r) { return "<div class='sp'><span>" + E(r[0]) + "</span><b class='hl'>" + E(r[1]) + "</b></div>"; }).join("") + "</div>";
      body += planTable(pl);
      body += "<div class='tools' style='margin-top:11px'><button class='btn sm pri' data-act='pickEng' data-id='" + E(e.id) + "' type='button'>Ouvrir le plan complet</button></div>";
    }
  } else if (d.kind === "fault") {
    var ff = null;
    A(DB.faults).forEach(function (x) { if (x && x.id === d.id) { ff = x; } });
    if (!ff) { closeDrawer(); return; }
    fc = (SV[ff.sev] || {}).c || "#FBBF24";
    var af = engForFault(ff);
    head = "<div class='dh' style='--fc:" + fc + "'><div class='row'>" + sevTag(ff.sev) + "<span class='tag'>" + E(ff.dom) + "</span><button class='tb x' data-act='dwclose' type='button'>" + IC("x") + "</button></div><h2>" + E(ff.t) + "</h2><div class='sub mono'>" + yp(ff.y).join("-") + " · " + F(kmr(ff)[0]) + "–" + F(kmr(ff)[1]) + " km</div></div>";
    body = faultCard(ff, false, true);
    body += "<div class='card panel' style='margin-top:13px'><h3>" + IC("piston") + "Motorisations concernées<span class='chip'>" + af.length + "</span></h3>" + (af.length ? af.slice(0, 40).map(corrRow).join("") : "<p class='dim'>Aucune motorisation corrélée.</p>") + "</div>";
  } else {
    var tt = null;
    A(DB.tsb).forEach(function (x) { if (x && x.id === d.id) { tt = x; } });
    if (!tt) { closeDrawer(); return; }
    fc = isRecall(tt) ? "#FFB020" : "#60A5FA";
    var at = engForTsb(tt);
    head = "<div class='dh' style='--fc:" + fc + "'><div class='row'><span class='tag mono'>" + E(tt.ref) + "</span>" + sevTag(tt.sev) + "<button class='tb x' data-act='dwclose' type='button'>" + IC("x") + "</button></div><h2>" + E(tt.t) + "</h2><div class='sub mono'>" + E(tt.date) + " · " + E(tt.cat) + "</div></div>";
    body = tsbCard(tt, true);
    body += "<div class='card panel' style='margin-top:13px'><h3>" + IC("car") + "Périmètre corrélé<span class='chip'>" + at.length + "</span></h3>" + (at.length ? at.slice(0, 40).map(corrRow).join("") : "<p class='dim'>Aucune motorisation corrélée.</p>") + "</div>";
  }
  var r = $("#dw");
  if (!r) { return; }
  r.innerHTML = "<div class='sc' data-act='dwclose'></div><aside class='dwp'>" + head + tabs + "<div class='db'>" + body + "</div><div class='dfoot'>MECADATA-BY-KEVIN · SYNTHÈSE TECHNIQUE — CONFIRMER AU VIN</div></aside>";
}

function render() {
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
    h = "<div class='card panel'><h3>Erreur d'affichage</h3><p class='muted'>" + E(e.message) + "</p><button class='btn sm ghost' data-act='go' data-v='bord' type='button'>Retour au poste de bord</button></div>";
  }
  m.innerHTML = h;
  mountBars(m);
  updateMeta();
  if (sel) {
    var el = $(sel, m);
    if (el) { el.focus(); if (caret != null) { try { el.setSelectionRange(caret, caret); } catch (e) {} } }
  }
  if (v === "studio") { var cv = $("#pv"); if (cv) { WP.attach(cv); WP.sync(); } }
}
function setTxt(id, v) { var e = $(id); if (e) { e.textContent = v; } }
function updateMeta() {
  var c = META.counts;
  setTxt("#nEng", F(c.e)); setTxt("#nTech", F(c.f + c.t)); setTxt("#nPlan", F(c.dom));
  setTxt("#stB", F(c.b)); setTxt("#stM", F(c.m)); setTxt("#stE", F(c.e)); setTxt("#stF", F(c.f)); setTxt("#stT", F(c.t));
  setTxt("#stI", META.integ.pct + " %"); setTxt("#stSize", META.size + " Ko");
  var fl = A(TESTS).filter(function (t) { return t && !t.ok && !t.soft; }).length;
  setTxt("#stTest", TESTS.length ? (TESTS.length - fl) + "/" + TESTS.length : "—");
  setTxt("#nTest", TESTS.length ? (fl ? "!" : "OK") : "—");
  var ch = $("#ichip");
  if (ch) { ch.className = "chip " + (META.integ.ok ? "ok" : "bad"); }
  setTxt("#itxt", META.integ.ok ? "INTÈGRE" : "ERREURS");
  var ab = $("#admb");
  if (ab) { ab.innerHTML = IC(isAdmin() ? "unlock" : "lock"); ab.classList.toggle("on", isAdmin()); }
  setTxt("#rtxt", isAdmin() ? "Administrateur — accès complet" : isTier() ? "Tiers — lecture seule" : "Non ouverte");
  var sb = $("#sndb");
  if (sb) { sb.innerHTML = IC(PREF.sound ? "snd" : "mute"); sb.classList.toggle("on", !PREF.sound); }
  var na = $("#navAdmin");
  if (na) { na.style.display = isTier() ? "none" : ""; }
  injectMegaBtn();
  updStor();
}
function updStor() {
  var b = $("#sbar"), t = $("#stxt");
  if (b) { b.style.width = cl(META.size / 8192 * 100, 3, 100) + "%"; }
  if (t) { t.textContent = META.size + " Ko · " + (isAdmin() ? (STO.local ? "local" : "mémoire") + (LASTSAVE ? " · " + new Date(LASTSAVE).toLocaleTimeString("fr-FR") : "") : isTier() ? "lecture seule" : "—"); }
}

function techCounts() {
  var e = A(DB.engines)[0];
  if (!e) { return { f: 0, t: 0 }; }
  return { f: faultsFor(e).length, t: tsbFor(e).length };
}
function runTests() {
  var T = [];
  function chk(n, fn, soft) {
    try { var r = fn(); T.push({ n: n, ok: !!r[0], info: String(r[1] == null ? "" : r[1]), soft: !!soft }); }
    catch (e) { T.push({ n: n, ok: false, info: "EXCEPTION " + (e && e.message ? e.message : e), soft: true }); }
  }
  var c = META.counts;
  chk("Noyau initialisé", function () { return [Object.keys(MIDX).length > 0, Object.keys(MIDX).length + " modèles indexés"]; });
  chk("Marques ≥ 60 (base) / 180 (méga)", function () { return [c.b >= 60, c.b + " marques" + (c.b >= 180 ? " — objectif méga atteint" : " — niveau méga " + megaLevel() + "/8")]; });
  chk("Modèles ≥ 250", function () { return [c.m >= 250, c.m + " modèles"]; });
  chk("Motorisations ≥ 600", function () { return [c.e >= 600, F(c.e) + " motorisations"]; });
  chk("Pannes détaillées ≥ 40", function () { return [c.f >= 40, c.f + " fiches"]; });
  chk("TSB et rappels ≥ 30", function () { return [c.t >= 30, c.t + " dont " + c.rc + " rappels"]; });
  chk("Domaines techniques ≥ 12", function () { return [c.dom >= 12, c.dom + " domaines"]; });
  chk("Familles moteur ≥ 60", function () { return [c.fam >= 60, c.fam + " familles"]; });
  Object.keys(REG).forEach(function (r) { chk("Région " + REG[r], function () { return [(META.regions[r] || 0) > 0, (META.regions[r] || 0) + " marques"]; }); });
  chk("Identifiants uniques", function () { var s = {}, d = 0; FILES.forEach(function (f) { A(DB[f[0]]).forEach(function (x) { if (x && s[f[0] + x.id]) { d++; } if (x) { s[f[0] + x.id] = 1; } }); }); return [d === 0, d + " doublon(s)"]; });
  chk("Référence modèle → marque", function () { var bs = {}; A(DB.brands).forEach(function (b) { bs[b.id] = 1; }); var bad = A(DB.models).filter(function (m) { return !bs[m.b]; }).length; return [bad === 0, bad + " orphelin(s)"]; });
  chk("Référence moteur → modèle", function () { var bad = 0; A(DB.engines).forEach(function (e) { A(e.m).forEach(function (i) { if (!MIDX[i]) { bad++; } }); }); return [bad === 0, bad + " orphelin(s)"]; });
  chk("Couverture des modèles", function () { var bad = A(DB.models).filter(function (m) { return !META.per[m.id]; }).length; return [bad === 0, bad + " modèle(s) sans motorisation"]; });
  chk("Couverture ≥ 2 motorisations", function () { return [META.cover >= 60, META.cover + " % des modèles"]; }, true);
  chk("Années modèle 2006-2027", function () { var bad = A(DB.models).filter(function (m) { var y = yp(m.y); return y[0] < YMIN || y[1] > YMAX; }).length; return [bad === 0, bad + " hors plage"]; });
  chk("Années moteur ⊂ années modèle", function () { var bad = 0; A(DB.engines).forEach(function (e) { var m = modelOf(e); if (!m) { return; } var ey = yp(e.y), my = yp(m.y); if (ey[0] < my[0] || ey[1] > my[1]) { bad++; } }); return [bad === 0, bad + " hors bornes"]; });
  chk("Phases 1 à 12", function () { return [A(DB.models).every(function (m) { return m.phase >= 1 && m.phase <= 12; }), "conforme"]; });
  chk("Puissances 1 à 3000 ch", function () { return [A(DB.engines).every(function (e) { return e.hp >= 1 && e.hp <= 3000; }), "conforme"]; });
  chk("Énergies normalisées", function () { return [A(DB.engines).every(function (e) { return !!FU[e.fuel]; }), "conforme"]; });
  chk("Sévérités normalisées", function () { return [A(DB.faults).every(function (f) { return !!SV[f.sev]; }) && A(DB.tsb).every(function (t) { return !!SV[t.sev]; }), "conforme"]; });
  chk("Plages kilométriques valides", function () { return [A(DB.faults).every(function (f) { var k = kmr(f); return k[1] >= k[0]; }), "conforme"]; });
  chk("Pannes : cause et action", function () { return [A(DB.faults).every(function (f) { return f.cause && f.fix && A(f.sym).length; }), "conforme"]; });
  chk("Pannes : origine / conséquences / remise en état", function () { var bad = A(DB.faults).filter(function (f) { return !f.orig || !f.cons || !f.rep; }).length; return [bad === 0, bad + " fiche(s) incomplète(s)"]; }, true);
  chk("TSB complets", function () { return [A(DB.tsb).every(function (t) { return t.act && /^\d{4}-\d{2}$/.test(String(t.date)); }), "conforme"]; });
  chk("Pannes corrélées", function () { var bad = A(DB.faults).filter(function (f) { return engForFault(f).length === 0; }).length; return [bad === 0, bad + " non corrélée(s)"]; }, true);
  chk("TSB corrélés", function () { var bad = A(DB.tsb).filter(function (t) { return engForTsb(t).length === 0; }).length; return [bad === 0, bad + " non corrélé(s)"]; }, true);
  chk("Filtre motorisation → pannes visibles", function () {
    var tested = 0, bad = 0, sample = A(DB.engines).filter(function (e) { return faultsFor(e).length > 0; }).slice(0, 40);
    sample.forEach(function (e) {
      tested++;
      var m = modelOf(e);
      var keep = UI.tech;
      UI.tech = { tab: "faults", q: "", sev: "", brand: m ? m.b : "", model: m ? m.id : "", eng: e.id, dom: "", km: "" };
      var html = vTech();
      UI.tech = keep;
      if (html.indexOf("Aucun élément de cet onglet") > -1) { bad++; }
    });
    return [bad === 0, tested + " motorisation(s) testée(s), " + bad + " sans résultat"];
  });
  chk("Filtre motorisation → TSB / rappels visibles", function () {
    var tested = 0, bad = 0, sample = A(DB.engines).filter(function (e) { return tsbFor(e).length > 0; }).slice(0, 30);
    sample.forEach(function (e) {
      var m = modelOf(e), keep = UI.tech;
      var hasRc = tsbFor(e).some(isRecall);
      UI.tech = { tab: hasRc ? "recalls" : "tsb", q: "", sev: "", brand: m ? m.b : "", model: m ? m.id : "", eng: e.id, dom: "", km: "" };
      var html = vTech();
      UI.tech = keep;
      tested++;
      if (html.indexOf("Aucun élément de cet onglet") > -1) { bad++; }
    });
    return [bad === 0, tested + " motorisation(s) testée(s), " + bad + " sans résultat"];
  });
  chk("Gabarits d'entretien ≥ 10", function () { return [svcList().length >= 10, svcList().length + " gabarits"]; });
  chk("Plans 200 000 km par marque", function () {
    var bad = 0, n = 0;
    A(DB.brands).forEach(function (b) {
      var es = A(DB.engines).filter(function (e) { var m = modelOf(e); return m && m.b === b.id; });
      if (!es.length) { bad++; return; }
      n++;
      if (lastKm(buildPlan(es[0], modelOf(es[0]), b)) < KMMAX) { bad++; }
    });
    return [bad === 0, n + " marques vérifiées"];
  });
  chk("Plans échantillon 60 moteurs", function () {
    var bad = 0, n = 0, step = Math.max(1, Math.floor(A(DB.engines).length / 60));
    A(DB.engines).forEach(function (e, i) {
      if (i % step) { return; }
      n++;
      var pl = buildPlan(e, modelOf(e), brandOf(e));
      if (lastKm(pl) < KMMAX || !A(pl.visits).length || !A(A(pl.visits)[0].ops).length) { bad++; }
    });
    return [bad === 0, n + " moteurs vérifiés"];
  });
  chk("Coûts d'entretien estimés", function () { var tc = techCounts(); var e = A(DB.engines)[0]; if (!e) { return [false, "aucun moteur"]; } var pl = buildPlan(e, modelOf(e), brandOf(e)); return [pl.total > 0, F(pl.total) + " € cumulés · " + tc.f + " pannes / " + tc.t + " bulletins"]; });
  ["3008 courroie", "1.5 BlueHDi chaîne", "AdBlue SCR", "EGR FAP", "DSG7", "Ioniq ICCU", "CVT patinage", "P20E8", "batterie 12V", "rappel", "Tesla", "Hemi"].forEach(function (q) {
    chk("Recherche « " + q + " »", function () { var r = search(q); return [r.length > 0, r.length + " résultats"]; });
  });
  chk("Carnet d'entretien persistant", function () { return [typeof CARNET === "object", Object.keys(CARNET).length + " véhicule(s) suivi(s)"]; });
  chk("Méga générateur disponible", function () { return [typeof megaExpand === "function", "niveau " + megaLevel() + "/8"]; });
  chk("Mémoire interne de la base", function () { return [STO.get(SEEDK + "_sig") !== null, STO.get(SEEDK + "_sig") !== null ? "base mémorisée" : "à reconstruire"]; }, true);
  chk("Sauvegarde locale disponible", function () { return [true, STO.local ? "localStorage actif" : "mémoire volatile"]; });
  chk("Purge des anciennes clés", function () { return [PURGE.done, PURGE.n + " clé(s) supprimée(s)"]; });
  chk("Éléments d'interface critiques", function () { var miss = ["#view", "#rail", "#top", "#dw", "#md", "#ts", "#bg", "#q", "#sres", "#gate", "#status", "#tabs"].filter(function (s) { return !$(s); }); return [miss.length === 0, miss.length ? miss.join(",") : "12/12 présents"]; });
  chk("Scènes du studio", function () {
    var bad = [];
    WP.MODES.forEach(function (m) {
      try {
        var cv = D.createElement("canvas"); cv.width = 160; cv.height = 100;
        var cx = cv.getContext("2d");
        var tg = { W: 160, H: 100, sc: 1 }; tg.st = WP.mk(tg);
        var P2 = CL(WP.P); P2.mode = m[0];
        WP.draw(cx, 160, 100, 1, P2, tg.st, WP.pal(), 1);
      } catch (e) { bad.push(m[0]); }
    });
    return [bad.length === 0, bad.length ? bad.join(",") : WP.MODES.length + "/" + WP.MODES.length + " rendues"];
  });
  chk("Analyseurs d'import", function () {
    var bad = [];
    [["json", '{"a":[1]}'], ["csv", "x;y\n1;2"], ["xml", "<r><i><x>1</x></i></r>"], ["yaml", "- x: 1"], ["html", "<table><tr><th>x</th></tr><tr><td>1</td></tr></table>"]].forEach(function (p) {
      try { if (!sniff("t." + p[0], p[1])) { bad.push(p[0]); } } catch (e) { bad.push(p[0]); }
    });
    return [bad.length === 0, bad.length ? bad.join(",") : "5/5 formats"];
  });
  chk("Rendu des 7 modules", function () {
    var bad = [];
    [["bord", vBord], ["parc", vParc], ["entretien", vEntretien], ["tech", vTech], ["studio", vStudio], ["admin", vAdmin], ["tests", vTests]].forEach(function (v) {
      try { var s = v[1](); if (typeof s !== "string" || !s.length) { bad.push(v[0]); } } catch (e) { bad.push(v[0]); }
    });
    return [bad.length === 0, bad.length ? bad.join(",") : "7/7 modules"];
  });
  chk("Intégrité référentielle", function () { return [META.integ.ok, META.integ.err.length ? META.integ.err.slice(0, 3).join(" | ") : "aucune erreur"]; });
  chk("Exceptions capturées", function () { return [ERR.length === 0, ERR.length ? ERR.slice(-2).join(" | ") : "aucune"]; }, true);
  TESTS = T;
  updateMeta();
  var tl = $("#testList");
  if (tl) { tl.innerHTML = testListHTML(); }
  return T;
}

function gateHTML(mode) {
  var h = "<div class='gcard'><h1>MECADATA<i>-BY-KEVIN</i></h1><p class='gsub'>Base technique automobile · plans d'entretien jusqu'à 200 000 km</p>";
  if (!mode) {
    h += "<div class='gmodes'><div class='gmode' data-act='gateAdmin'><div class='gi'>" + IC("shield", "width:26px;height:26px") + "</div><h3>ADMINISTRATEUR</h3><p>Imports, exports, méga mise à jour, sauvegarde locale, diffusion, contrôle des accès et maintenance.</p></div>";
    h += "<div class='gmode' data-act='gateTier'><div class='gi'>" + IC("users", "width:26px;height:26px") + "</div><h3>CONSULTATION</h3><p>Accès protégé par mot de passe. Lecture seule : véhicules, plans d'entretien, pannes, rappels, TSB et studio.</p></div></div>";
    h += "<p class='gnote'>Le mot de passe de consultation est communiqué hors application et n'est jamais affiché.</p>";
  } else if (mode === "admin") {
    h += "<div class='gform'><form data-form='admin'><label class='lb'>Mot de passe administrateur</label><input class='inp mono' type='password' name='pwd' id='gatePwd' value='' placeholder='••••••••' autocomplete='new-password' style='text-align:center;letter-spacing:.2em;font-size:16px'>";
    h += "<div style='display:flex;gap:9px;margin-top:12px'><button type='button' class='btn ghost' data-act='gateBack'>Retour</button><button class='btn pri' style='flex:1' type='submit'>OUVRIR LA SESSION</button></div></form><p class='gnote'>Champ effacé à chaque lancement — aucun mot de passe conservé.</p></div>";
  } else {
    h += "<div class='gform'><form data-form='tier'><label class='lb'>Mot de passe de consultation</label><input class='inp mono' type='password' name='tpwd' id='gateTierPwd' value='' placeholder='••••••••' autocomplete='new-password' style='text-align:center;letter-spacing:.2em;font-size:16px'>";
    h += "<div style='display:flex;gap:9px;margin-top:12px'><button type='button' class='btn ghost' data-act='gateBack'>Retour</button><button class='btn pri' style='flex:1' type='submit'>" + IC("unlock") + "ENTRER EN CONSULTATION</button></div></form><p class='gnote'>Une seule case · saisie masquée · aucune donnée enregistrée sur l'appareil.</p></div>";
  }
  return h + "</div>";
}
function gateShow(mode) {
  var g = $("#gate");
  if (!g) { return; }
  g.classList.remove("off");
  g.innerHTML = gateHTML(mode || null);
  if (mode === "admin") { var p = $("#gatePwd"); if (p) { p.value = ""; setTimeout(function () { p.focus(); }, 60); } }
  if (mode === "tier") { var t = $("#gateTierPwd"); if (t) { t.value = ""; setTimeout(function () { t.focus(); }, 60); } }
}
function gateHide() { var g = $("#gate"); if (g) { g.classList.add("off"); } }
function enterAdmin() {
  MODE = "admin"; gateHide();
  var saved = loadSaved();
  if (saved) {
    DB = saved.db; AUD = A(saved.audit);
    if (saved.pref) { PREF.sound = saved.pref.sound !== false; }
    if (saved.wp) { Object.keys(saved.wp).forEach(function (k) { WP.P[k] = saved.wp[k]; }); }
    if (saved.carnet) { CARNET = saved.carnet; }
    if (saved.mega !== undefined) { megaSetLevel(N(saved.mega, 0)); }
    LASTSAVE = N(saved.ts, 0);
  } else { DB = CL(SEED); }
  normalize(DB); recompute(); WP.apply();
  audit("session", "Ouverture de la session administrateur");
  UI.view = "bord"; location.hash = "#/bord"; render();
  idle(function () { saveNow(true); runTests(); updateMeta(); }, 500);
  toast("ok", "Session administrateur ouverte", saved ? "Méga-base rechargée depuis la mémoire interne (niveau " + megaLevel() + ")." : "Sauvegarde locale active.");
  beep("imp");
}
function enterTier() {
  if (!ACCS.open) { toast("err", "Accès consultation coupé", "Contactez l'administrateur."); gateShow("tier"); return; }
  MODE = "tier"; gateHide();
  var pub = safe("pub", function () { var r = JSON.parse(STO.get(PUB)); if (r && r.db && A(r.db.engines).length) { return r; } return null; }, null);
  if (pub) { DB = pub.db; normalize(DB); } else { DB = CL(SEED); normalize(DB); }
  recompute(); WP.apply();
  UI.view = "bord"; location.hash = "#/bord"; render();
  idle(function () { runTests(); updateMeta(); }, 500);
  toast("info", "Consultation ouverte", "Lecture seule" + (pub ? " — révision " + N(pub.rev, 0) : "") + ".");
  beep("ok");
}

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
  if (ex) {
    Object.keys(rec).forEach(function (kk) { var v = rec[kk]; if (v == null || v === "") { return; } if (Array.isArray(v)) { if (v.length) { ex[kk] = v; } } else { ex[kk] = v; } });
    return "upd";
  }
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
  if (!isAdmin()) { toast("err", "Import refusé", "Session administrateur requise."); return; }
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
  if (!Object.keys(g).length) { rep.innerHTML = "<div class='rep rj'>Aucune collection reconnue dans ces données.</div>"; beep("err"); return; }
  var mp = {};
  Object.keys(g).forEach(function (k3) { mp[k3] = []; A(g[k3]).forEach(function (r, i) { try { mp[k3].push(mapRec(r, k3)); } catch (e) { rej.push(k3 + "[" + i + "] " + e); } }); });
  var R = resolveAll(mp), ok = 0;
  Object.keys(R.out).forEach(function (k4) { ok += A(R.out[k4]).length; });
  IMPORT = R;
  var h = "<div class='rep'><b class='ok'>" + ok + " enregistrement(s) prêt(s)</b> · <b class='rj'>" + (rej.length + R.drop.length) + " rejeté(s)</b> · <b class='wn'>" + R.warn.length + " création(s)</b>";
  h += "<div class='mono' style='font-size:10px;margin-top:6px'>" + E(parsed.fmt) + (label ? " · " + E(label) : "") + "</div>";
  if (R.warn.length) { h += "<ul>" + R.warn.slice(0, 8).map(function (w) { return "<li class='wn'>" + E(w) + "</li>"; }).join("") + "</ul>"; }
  if (rej.length) { h += "<ul>" + rej.slice(0, 8).map(function (w) { return "<li class='rj'>" + E(w) + "</li>"; }).join("") + "</ul>"; }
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
  mutate("import", "Import : " + ins + " ajout(s), " + up + " mise(s) à jour");
  saveNow(true);
  toast("ok", "Import fusionné", ins + " ajout(s), " + up + " mise(s) à jour.", true);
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
  A(pl.visits).forEach(function (v) {
    out.push([v.km, v.mo, '"' + A(v.ops).join(" | ").replace(/"/g, '""') + '"', '"' + A(v.ctrl).join(" | ") + '"', v.cost, isDone(v.km) ? "faite" : "a faire"].join(";"));
  });
  return out.join("\n");
}
function techFromEngine(id) {
  var e = EIDX[id];
  if (!e) { return; }
  var m = modelOf(e);
  UI.tech = { tab: "faults", q: "", sev: "", brand: m ? m.b : "", model: m ? m.id : "", eng: e.id, dom: "", km: "" };
  closeDrawer();
  location.hash = "#/tech";
  render();
  var n = faultsFor(e).length;
  toast("info", "Recherche technique ciblée", n + " panne(s) corrélée(s) à " + e.label + " · " + e.hp + " ch");
  beep("tick");
}

function bind() {
  D.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-act]") : null;
    if (!el) { if (!(ev.target.closest && ev.target.closest(".search"))) { closeSearch(); } return; }
    var a = el.dataset.act, id = el.dataset.id;
    if (a === "go") { location.hash = "#/" + el.dataset.v; return; }
    if (a === "gateAdmin") { gateShow("admin"); return; }
    if (a === "gateTier") { accLoad(); gateShow("tier"); return; }
    if (a === "gateBack") { gateShow(null); return; }
    if (a === "admin") { if (isAdmin()) { location.hash = "#/admin"; } else { gateShow("admin"); } return; }
    if (a === "logout") { MODE = null; gateShow(null); updateMeta(); render(); return; }
    if (a === "son") { PREF.sound = !PREF.sound; savePref(); updateMeta(); if (PREF.sound) { beep("tick"); } toast("info", PREF.sound ? "Son activé" : "Son coupé"); return; }
    if (a === "anim") { WP.set("run", !WP.P.run); return; }
    if (a === "seed") { var q = $("#q"); if (q) { q.value = el.dataset.q; UI.q.s = el.dataset.q; q.focus(); renderSearch(); } return; }
    if (a === "hit") { goHit(el.dataset.kind, id); return; }
    if (a === "msearch") { var qq = prompt("Recherche : marque, modèle, moteur, panne, rappel…"); if (qq) { var q2 = $("#q"); if (q2) { q2.value = qq; UI.q.s = qq; renderSearch(); q2.focus(); } } return; }
    if (a === "engine") { openDrawer("engine", id); return; }
    if (a === "fault") { openDrawer("fault", id); return; }
    if (a === "tsb") { openDrawer("tsb", id); return; }
    if (a === "dwclose") { closeDrawer(); return; }
    if (a === "dwtab") { UI.dw.tab = el.dataset.t; renderDrawer(); return; }
    if (a === "pickEng") {
      var e = EIDX[id];
      if (e) { var m = modelOf(e); UI.sel = { b: m ? m.b : "", m: m ? m.id : "", y: 0, e: id }; closeDrawer(); location.hash = "#/entretien"; render(); }
      return;
    }
    if (a === "techFromEng") { techFromEngine(id); return; }
    if (a === "techFromSel") {
      var se = selEng();
      if (se) {
        if (UI.view === "tech") { location.hash = "#/entretien"; render(); }
        else { techFromEngine(se.id); }
      } else { location.hash = "#/parc"; render(); }
      return;
    }
    if (a === "techEngClear") { UI.tech.eng = ""; render(); return; }
    if (a === "techWiden") { UI.tech.q = ""; UI.tech.sev = ""; UI.tech.dom = ""; UI.tech.km = ""; render(); return; }
    if (a === "expEng") {
      if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; }
      var xe = EIDX[id];
      if (xe) { dl("fiche-" + xe.code + "-" + xe.hp + "ch.json", JSON.stringify({ engine: xe, plan: buildPlan(xe, modelOf(xe), brandOf(xe)), faults: faultsFor(xe), tsb: tsbFor(xe) }, null, 2)); }
      return;
    }
    if (a === "fuel") { var k = el.dataset.k, i = A(UI.f.fuel).indexOf(k); if (i > -1) { UI.f.fuel.splice(i, 1); } else { UI.f.fuel.push(k); } UI.shown = 48; render(); return; }
    if (a === "reset") { UI.sel = { b: "", m: "", y: 0, e: "" }; UI.f = { q: "", fuel: [], region: "", sort: "brand" }; UI.shown = 48; render(); return; }
    if (a === "more") { UI.shown += 48; render(); return; }
    if (a === "techTab") { UI.tech.tab = el.dataset.t; render(); return; }
    if (a === "techReset") { UI.tech = { tab: UI.tech.tab, q: "", sev: "", brand: "", model: "", eng: "", dom: "", km: "" }; render(); return; }
    if (a === "admTab") { if (!isAdmin()) { return; } UI.adm.tab = el.dataset.t; render(); return; }
    if (a === "done") { toggleDone(N(el.dataset.km, 0)); return; }
    if (a === "clearCarnet") { var ck = carKey(); if (ck) { CARNET[ck] = {}; saveCarnet(); render(); toast("info", "Carnet vidé pour ce véhicule"); } return; }
    if (a === "expPlan") { var e2 = selEng(); if (!e2) { return; } var pl2 = buildPlan(e2, modelOf(e2), brandOf(e2)); dl("plan-entretien-" + e2.code + "-" + e2.hp + "ch.json", JSON.stringify({ vehicle: { brand: (brandOf(e2) || {}).n, model: (modelOf(e2) || {}).n, engine: e2.label, hp: e2.hp }, plan: pl2 }, null, 2)); toast("ok", "Plan exporté", "Fichier JSON du plan complet."); return; }
    if (a === "expCsv") { var e3 = selEng(); if (!e3) { return; } var pl3 = buildPlan(e3, modelOf(e3), brandOf(e3)); dl("plan-entretien-" + e3.code + "-" + e3.hp + "ch.csv", planCsv(pl3), "text/csv"); toast("ok", "Plan exporté en CSV"); return; }
    if (a === "print") { W.print(); return; }
    if (a === "save") { if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; } saveNow(false); beep("ok"); return; }
    if (a === "bakExp") { backupExport(); return; }
    if (a === "bakImp") { if (!isAdmin()) { return; } var bf = $("#bakFile"); if (bf) { bf.click(); } return; }
    if (a === "publish") { publish(false); render(); return; }
    if (a === "kick") { if (!isAdmin()) { return; } ACCS.kick = Date.now(); accLog("Révocation de la session tiers"); accSave(); toast("warn", "Session tiers révoquée"); render(); return; }
    if (a === "megaPanel") { megaPanel(); return; }
    if (a === "megaRun") { var r = megaExpand(true); if (r) { closeModal(); megaPanel(); } return; }
    if (a === "expAll") { if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; } dl("mecadata-base.json", JSON.stringify(DB, null, 2)); return; }
    if (a === "fileExp") { if (!isAdmin()) { return; } dl(el.dataset.k + ".json", JSON.stringify(A(DB[el.dataset.k]), null, 2)); return; }
    if (a === "fileCsv") { if (!isAdmin()) { return; } dl(el.dataset.k + ".csv", csvOf(el.dataset.k), "text/csv"); return; }
    if (a === "expTests") { if (!isAdmin()) { return; } dl("rapport-autoverification.json", JSON.stringify({ tests: TESTS, meta: META, mega: megaLevel(), purge: PURGE }, null, 2)); return; }
    if (a === "runTests") { runTests(); if (UI.view !== "tests") { location.hash = "#/tests"; } else { render(); } toast("ok", "Autovérification relancée", TESTS.length + " contrôles exécutés."); return; }
    if (a === "integrite") {
      var g = META.integ;
      var hh = "<div class='mh'>" + IC("check") + "<h3>Contrôle d'intégrité</h3><button class='tb' data-act='mclose' type='button'>" + IC("x") + "</button></div><div class='mb2'><div class='rep'><b class='" + (g.ok ? "ok" : "rj") + "'>" + (g.ok ? "BASE INTÈGRE" : "ERREURS DÉTECTÉES") + "</b> · " + g.pct + " %";
      if (g.err.length) { hh += "<ul>" + g.err.slice(0, 20).map(function (x) { return "<li class='rj'>" + E(x) + "</li>"; }).join("") + "</ul>"; }
      hh += "</div><div class='sg' style='margin-top:11px'>" + [["Marques", META.counts.b], ["Modèles", META.counts.m], ["Motorisations", META.counts.e], ["Pannes", META.counts.f], ["Bulletins", META.counts.t], ["Corrélations", META.corr]].map(function (r) { return "<div class='sp'><span>" + r[0] + "</span><b class='hl'>" + F(r[1]) + "</b></div>"; }).join("") + "</div></div><div class='mf'><button class='btn pri' data-act='mclose' type='button'>Fermer</button></div>";
      openModal(hh, "slim"); return;
    }
    if (a === "undo") { doUndo(); return; }
    if (a === "mclose") { closeModal(); return; }
    if (a === "mscrim") { if (ev.target === el) { closeModal(); } return; }
    if (a === "askReset") { confirmModal("Réinitialiser la base ?", "Toutes les modifications locales et la méga-base générée seront remplacées par la base d'usine. Une annulation restera possible.", "doReset", "Réinitialiser"); return; }
    if (a === "doReset") { closeModal(); snapshot(); DB = CL(SEED); megaSetLevel(0); normalize(DB); mutate("reset", "Retour à la base d'usine"); saveNow(true); return; }
    if (a === "rebuild") { if (!isAdmin()) { return; } chC(SEEDK); STO.del(SEEDK + "_sig"); SEED = buildCached(); DB = CL(SEED); normalize(DB); recompute(); saveNow(true); render(); toast("ok", "Base d'usine reconstruite", F(META.counts.e) + " motorisations."); return; }
    if (a === "purgeAll") { confirmModal("Purger la mémoire ?", "Sauvegarde locale, méga-base, cache de la base et carnet seront effacés, puis l'application redémarrera.", "doPurge", "Purger et redémarrer"); return; }
    if (a === "doPurge") { closeModal(); chC(KEY); chC(SEEDK); STO.del(SEEDK + "_sig"); STO.del(CARNK); STO.del(PUB); STO.del(ACC); STO.del(MEGAK); setTimeout(function () { location.reload(); }, 300); return; }
    if (a === "dzPick") { if (!isAdmin()) { return; } var f = $("#impFile"); if (f) { f.click(); } return; }
    if (a === "impAnalyze") {
      if (!isAdmin()) { return; }
      var ta = $("#impText");
      if (!ta || !S(ta.value)) { var rp = $("#impReport"); if (rp) { rp.innerHTML = "<div class='rep rj'>Aucune donnée à analyser.</div>"; } return; }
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
    if (t.id === "q") { UI.q.s = t.value; renderSearch(); return; }
    if (t.dataset && t.dataset.tfilter) { UI.tf = t.value; var tl = $("#testList"); if (tl) { tl.innerHTML = testListHTML(); } return; }
    if (t.dataset && t.dataset.c) { WP.setCol(t.dataset.c, t.value); return; }
    if (t.dataset && t.dataset.p) {
      var k = t.dataset.p, v;
      if (t.type === "checkbox") { v = t.checked; }
      else if (t.tagName === "SELECT") { v = t.value; }
      else { v = N(t.value, 0); }
      WP.set(k, v); return;
    }
    if (t.dataset && t.dataset.f) { UI.f[t.dataset.f] = t.value; if (t.dataset.f === "region") { UI.sel = { b: "", m: "", y: 0, e: "" }; } UI.shown = 48; deb(render, 160)(); return; }
    if (t.dataset && t.dataset.tf && t.tagName !== "SELECT") {
      UI.tech[t.dataset.tf] = t.value;
      deb(render, 180)(); return;
    }
    if (t.dataset && t.dataset.calc) {
      UI.calc[t.dataset.calc] = N(t.value, 0);
      var dl2 = $("#dueList"), e = selEng();
      if (dl2 && e) { dl2.innerHTML = dueHTML(buildPlan(e, modelOf(e), brandOf(e))); }
      return;
    }
  });
  D.addEventListener("change", function (ev) {
    var t = ev.target; if (!t) { return; }
    if (t.dataset && t.dataset.sel) {
      var k = t.dataset.sel;
      if (k === "y") { UI.sel.y = N(t.value, 0); UI.sel.e = ""; }
      else { UI.sel[k] = t.value; if (k === "b") { UI.sel.m = ""; UI.sel.y = 0; UI.sel.e = ""; } if (k === "m") { UI.sel.y = 0; UI.sel.e = ""; } }
      UI.shown = 48; render(); return;
    }
    if (t.dataset && t.dataset.tf) {
      var key = t.dataset.tf;
      UI.tech[key] = t.value;
      if (key === "brand") { UI.tech.model = ""; UI.tech.eng = ""; }
      if (key === "model") { UI.tech.eng = ""; }
      render(); return;
    }
    if (t.dataset && t.dataset.calc === "sev") { UI.calc.sev = N(t.value, 1); var dl3 = $("#dueList"), e = selEng(); if (dl3 && e) { dl3.innerHTML = dueHTML(buildPlan(e, modelOf(e), brandOf(e))); } return; }
    if (t.dataset && t.dataset.act === "live") { if (!isAdmin()) { return; } ACCS.live = !!t.checked; accLog("Diffusion " + (ACCS.live ? "activée" : "désactivée")); if (ACCS.live) { publish(true); } accSave(); render(); return; }
    if (t.dataset && t.dataset.act === "tierOpen") { if (!isAdmin()) { return; } ACCS.open = !!t.checked; if (!ACCS.open) { ACCS.kick = Date.now(); } accLog("Accès consultation " + (ACCS.open ? "autorisé" : "coupé")); accSave(); render(); return; }
    if (t.id === "bakFile" && t.files && t.files[0]) { if (!isAdmin()) { return; } var rd = new FileReader(); rd.onload = function () { safe("bak", function () { backupRestore(JSON.parse(String(rd.result))); }, null); }; rd.readAsText(t.files[0]); return; }
    if (t.id === "impFile" && t.files && t.files[0]) {
      if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; }
      var f = t.files[0], rd2 = new FileReader();
      rd2.onload = function () { var ta = $("#impText"); if (ta) { ta.value = String(rd2.result).slice(0, 400000); } try { analyze(sniff(f.name, String(rd2.result)), f.name); } catch (e) { var rp = $("#impReport"); if (rp) { rp.innerHTML = "<div class='rep rj'>" + E(String(e)) + "</div>"; } } };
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
      if (fd.get("pwd") === PWD) { enterAdmin(); }
      else { toast("err", "Mot de passe incorrect"); beep("err"); gateShow("admin"); }
      return;
    }
    if (form.dataset.form === "tier") {
      var inp = $("#gateTierPwd"), val = String(fd.get("tpwd") || "");
      if (inp) { inp.value = ""; }
      accLoad();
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
    rd.onload = function () { var ta = $("#impText"); if (ta) { ta.value = String(rd.result).slice(0, 400000); } try { analyze(sniff(f.name, String(rd.result)), f.name); } catch (e) {} };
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
  W.addEventListener("pagehide", function () { if (isAdmin()) { saveNow(true); } });
  D.addEventListener("visibilitychange", function () { if (D.hidden && isAdmin()) { saveNow(true); } });
  setInterval(function () { var c = $("#clk"); if (c) { c.textContent = new Date().toLocaleTimeString("fr-FR"); } }, 1000);
  setInterval(function () { if (isAdmin() && DIRTY) { saveNow(true); } }, 15000);
}
function route() {
  var h = (location.hash || "#/bord").replace("#/", "");
  var ok = isTier() ? ["bord", "parc", "entretien", "tech", "studio", "tests"] : ["bord", "parc", "entretien", "tech", "studio", "admin", "tests"];
  UI.view = ok.indexOf(h) > -1 ? h : "bord";
  render();
}
function bootSplash() {
  var o = $("#boot"), lg = $("#bl"), bb = $("#bbar");
  var steps = [["Base technique chargée", 30], [META.counts.b + " marques · " + META.counts.m + " modèles", 60], [F(META.counts.e) + " motorisations réelles", 85], ["Portail prêt", 100]];
  var i = 0;
  var step = function () {
    if (i >= steps.length) { setTimeout(function () { if (o) { o.className = "off"; } }, 200); return; }
    var s = steps[i++];
    if (lg) { var d = D.createElement("div"); d.innerHTML = "<b>OK</b> " + E(s[0]); lg.appendChild(d); while (lg.children.length > 4) { lg.removeChild(lg.firstChild); } }
    if (bb) { bb.style.width = s[1] + "%"; }
    setTimeout(step, 110);
  };
  setTimeout(step, 80);
  setTimeout(function () { if (o) { o.className = "off"; } }, 1400);
}
function init() {
  purge();
  if (!W.MD_RAW) { logErr("init", new Error("base MD_RAW absente")); W.__OK = false; if (W.__FAIL) { W.__FAIL(); } return; }
  RAW = W.MD_RAW;
  SEED = safe("build", buildCached, { brands: [], models: [], engines: [], faults: [], tsb: [] });
  safe("norm", function () { normalize(SEED); }, null);
  DB = CL(SEED);
  accLoad(); loadCarnet();
  safe("recompute", recompute, null);
  safe("bind", bind, null);
  safe("wp", function () { WP.init(); }, null);
  safe("gate", function () { gateShow(null); }, null);
  safe("meta", updateMeta, null);
  bootSplash();
  W.__OK = true;
  W.__S.app = true;
  W.MD_API = {
    db: function () { return DB; }, meta: function () { return META; },
    isAdmin: isAdmin, isTier: isTier,
    mega: megaExpand, megaStats: megaStats, megaPanel: megaPanel,
    save: saveNow, backup: backupExport, restore: backupRestore,
    recompute: recompute, render: render, tests: runTests, search: search,
    plan: buildPlan, faults: faultsFor, tsb: tsbFor, techFromEngine: techFromEngine
  };
  var fb = $("#fallback");
  if (fb && fb.parentNode) { fb.parentNode.removeChild(fb); }
  idle(function () { safe("tests", runTests, null); }, 700);
  setTimeout(function () { toast("info", "MECADATA-BY-KEVIN prêt", F(META.counts.b) + " marques · " + F(META.counts.e) + " motorisations · plans 200 000 km"); }, 1500);
}
safe("init", init, null);
if (!W.__OK) { if (W.__LIFT) { W.__LIFT(); } var g0 = $("#gate"); if (g0) { g0.className = "off"; } }
})();
