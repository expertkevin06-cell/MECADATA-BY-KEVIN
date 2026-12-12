/* MECADATA-BY-KEVIN — CANVAS ECM.
   Fond d'écran piloté par l'administrateur : import d'une image depuis l'appareil,
   rendu sur un canvas dédié (couverture, zoom, position, filtres, voile, vignette,
   grain, poussière, rayons, Ken Burns, parallaxe), mémorisé dans la mémoire de
   l'application et DIFFUSÉ aux sessions tiers via la révision publiée.
   Les tiers voient le fond imposé ; seuls les administrateurs le modifient. */
"use strict";
(function () {
  var W = window, D = document;
  var DBNAME = "mbk_ecm", STORE = "kv", KEY = "wall";
  var LOCAL = ["assets/wallpaper.jpg", "assets/wallpaper.png", "assets/wallpaper.webp", "icons/wallpaper.jpg"];

  function N(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, N(v, a))); }
  function S(v, d) { var s = String(v == null ? "" : v).trim(); return s || (d == null ? "" : d); }
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function now() { return (W.performance && performance.now) ? performance.now() : Date.now(); }
  function deb(f, t) { var h; return function () { var a = arguments, s = this; clearTimeout(h); h = setTimeout(function () { f.apply(s, a); }, t); }; }
  function api() { return W.MD_API || null; }
  function isAdmin() { var a = api(); return !!(a && a.isAdmin && a.isAdmin()); }
  function isTier() { var a = api(); return !!(a && a.isTier && a.isTier()); }

  /* ── illustration de secours ── */
  var FALLBACK = (function () {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080">' +
      '<defs>' +
      '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26364E"/><stop offset=".5" stop-color="#5E7488"/><stop offset="1" stop-color="#CBD7DE"/></linearGradient>' +
      '<linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8095A8"/><stop offset="1" stop-color="#3B5165"/></linearGradient>' +
      '<linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#56697C"/><stop offset="1" stop-color="#212F3D"/></linearGradient>' +
      '<linearGradient id="rock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6B6153"/><stop offset="1" stop-color="#282420"/></linearGradient>' +
      '<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#484C53"/><stop offset="1" stop-color="#171A1F"/></linearGradient>' +
      '<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DA" stop-opacity=".5"/><stop offset="1" stop-color="#FFF6DA" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="car" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1B4FD8"/><stop offset=".44" stop-color="#F2F5F8"/><stop offset=".64" stop-color="#E11D2E"/><stop offset="1" stop-color="#A8101C"/></linearGradient>' +
      '<radialGradient id="dust" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#D9CDB8" stop-opacity=".7"/><stop offset="1" stop-color="#D9CDB8" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<rect width="1920" height="1080" fill="url(#sky)"/>' +
      '<g opacity=".45"><polygon points="600,0 880,0 740,620 540,620" fill="url(#ray)"/><polygon points="820,0 980,0 940,600 800,600" fill="url(#ray)"/></g>' +
      '<path d="M0 470 L180 330 L300 420 L470 250 L640 400 L780 300 L900 460 L1040 380 L1180 500 L1180 700 L0 700Z" fill="url(#m1)" opacity=".85"/>' +
      '<path d="M0 560 L200 440 L360 530 L520 400 L700 540 L860 470 L1020 580 L1180 520 L1180 760 L0 760Z" fill="url(#m2)"/>' +
      '<path d="M1180 0 L1500 120 L1660 60 L1920 200 L1920 760 L1180 700Z" fill="url(#rock)"/>' +
      '<path d="M0 760 L1180 700 L1920 760 L1920 1080 L0 1080Z" fill="url(#road)"/>' +
      '<path d="M0 900 L700 830 L1300 850 L1920 940" stroke="#EDEFF2" stroke-width="10" fill="none" opacity=".5"/>' +
      '<g stroke="#9AA3AD" stroke-width="9" fill="none" opacity=".85"><path d="M0 742 L520 706 L900 700"/><path d="M60 742 L60 792"/><path d="M240 730 L240 782"/><path d="M420 718 L420 770"/><path d="M600 710 L600 762"/></g>' +
      '<ellipse cx="1330" cy="880" rx="330" ry="120" fill="url(#dust)"/>' +
      '<g transform="translate(560 520) scale(1.05)">' +
      '<ellipse cx="420" cy="392" rx="360" ry="42" fill="#000" opacity=".45"/>' +
      '<path d="M60 330 L120 250 L300 206 L520 196 L700 226 L790 286 L800 344 L720 372 L180 372 Z" fill="url(#car)"/>' +
      '<path d="M250 214 L360 150 L560 146 L640 214 Z" fill="#0E1620" opacity=".92"/>' +
      '<rect x="330" y="120" width="230" height="26" rx="10" fill="#D81324"/>' +
      '<g fill="#12161C"><ellipse cx="360" cy="116" rx="17" ry="13"/><ellipse cx="404" cy="112" rx="17" ry="13"/><ellipse cx="448" cy="110" rx="17" ry="13"/><ellipse cx="492" cy="112" rx="17" ry="13"/><ellipse cx="536" cy="116" rx="17" ry="13"/></g>' +
      '<path d="M700 196 L830 176 L840 206 L716 232 Z" fill="#14181F"/>' +
      '<g fill="#F7FAFC"><circle cx="210" cy="360" r="66"/><circle cx="690" cy="356" r="66"/></g>' +
      '<g fill="#1B2028"><circle cx="210" cy="360" r="34"/><circle cx="690" cy="356" r="34"/></g>' +
      '</g></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  })();

  /* ── réglages ── */
  var DEF = {
    on: true, opacity: 1, zoom: 1.08, px: 50, py: 54, blur: 0, sat: 1.06, bright: 0.94,
    contrast: 1.08, vig: 0.5, grain: 0.16, tint: "#0A1424", tintA: 0.26,
    parallax: true, parAmt: 16, dust: true, dustAmt: 62, rays: true, raysAmt: 0.5,
    ken: true, kenSpeed: 0.35, blend: "screen", fxOpacity: 0.6, fps: 30
  };
  var P = {};
  Object.keys(DEF).forEach(function (k) { P[k] = DEF[k]; });
  var PRESETS = {
    "Montagne": { opacity: 1, zoom: 1.08, px: 50, py: 54, blur: 0, sat: 1.06, bright: 0.94, contrast: 1.08, vig: 0.5, grain: 0.16, tint: "#0A1424", tintA: 0.26, dust: true, dustAmt: 62, rays: true, raysAmt: 0.5, ken: true, kenSpeed: 0.35, blend: "screen", fxOpacity: 0.6 },
    "Atelier sombre": { opacity: 0.44, zoom: 1.16, px: 56, py: 60, blur: 3, sat: 0.7, bright: 0.55, contrast: 1.15, vig: 0.78, grain: 0.26, tint: "#05080F", tintA: 0.55, dust: true, dustAmt: 34, rays: false, raysAmt: 0.2, ken: true, kenSpeed: 0.18, blend: "screen", fxOpacity: 0.85 },
    "Vitrine": { opacity: 1, zoom: 1.02, px: 50, py: 50, blur: 0, sat: 1.18, bright: 1.06, contrast: 1.04, vig: 0.26, grain: 0.08, tint: "#101A2C", tintA: 0.1, dust: false, dustAmt: 20, rays: true, raysAmt: 0.7, ken: false, kenSpeed: 0.2, blend: "normal", fxOpacity: 0.35 },
    "Nuit rallye": { opacity: 0.82, zoom: 1.2, px: 44, py: 62, blur: 1.5, sat: 0.85, bright: 0.5, contrast: 1.3, vig: 0.85, grain: 0.3, tint: "#04060C", tintA: 0.62, dust: true, dustAmt: 80, rays: true, raysAmt: 0.32, ken: true, kenSpeed: 0.5, blend: "screen", fxOpacity: 0.9 },
    "Cinéma": { opacity: 0.95, zoom: 1.12, px: 52, py: 48, blur: 0.6, sat: 0.92, bright: 0.86, contrast: 1.22, vig: 0.66, grain: 0.22, tint: "#12203A", tintA: 0.34, dust: true, dustAmt: 48, rays: true, raysAmt: 0.62, ken: true, kenSpeed: 0.28, blend: "soft-light", fxOpacity: 0.7 }
  };

  /* ── mémoire partagée (admin + tiers) ── */
  var IDB = { db: null, ready: false, failed: false };
  function open() {
    return new Promise(function (res) {
      if (IDB.ready || IDB.failed) { res(IDB.ready); return; }
      if (!W.indexedDB) { IDB.failed = true; res(false); return; }
      var rq;
      try { rq = indexedDB.open(DBNAME, 1); } catch (e) { IDB.failed = true; res(false); return; }
      rq.onupgradeneeded = function () { var d = rq.result; if (!d.objectStoreNames.contains(STORE)) { d.createObjectStore(STORE); } };
      rq.onsuccess = function () { IDB.db = rq.result; IDB.ready = true; res(true); };
      rq.onerror = function () { IDB.failed = true; res(false); };
      rq.onblocked = function () { IDB.failed = true; res(false); };
      setTimeout(function () { if (!IDB.ready && !IDB.failed) { IDB.failed = true; res(false); } }, 3000);
    });
  }
  function idbGet(k) { return open().then(function (ok) { if (!ok) { return null; } return new Promise(function (res) { try { var rq = IDB.db.transaction(STORE, "readonly").objectStore(STORE).get(k); rq.onsuccess = function () { res(rq.result || null); }; rq.onerror = function () { res(null); }; } catch (e) { res(null); } }); }); }
  function idbSet(k, v) { return open().then(function (ok) { if (!ok) { try { localStorage.setItem("ecm_" + k, JSON.stringify(v)); return true; } catch (e) { return false; } } return new Promise(function (res) { try { var tx = IDB.db.transaction(STORE, "readwrite"); tx.objectStore(STORE).put(v, k); tx.oncomplete = function () { res(true); }; tx.onerror = function () { res(false); }; } catch (e) { res(false); } }); }); }
  function idbDel(k) { try { localStorage.removeItem("ecm_" + k); } catch (e) {} return open().then(function (ok) { if (!ok) { return true; } return new Promise(function (res) { try { var tx = IDB.db.transaction(STORE, "readwrite"); tx.objectStore(STORE).delete(k); tx.oncomplete = function () { res(true); }; tx.onerror = function () { res(false); }; } catch (e) { res(false); } }); }); }
  function lsCfg() { try { var r = JSON.parse(localStorage.getItem("ecm_cfg") || "null"); if (r && typeof r === "object") { return r; } } catch (e) {} return null; }
  function saveCfg() { try { localStorage.setItem("ecm_cfg", JSON.stringify(P)); } catch (e) {} }

  function toast(type, title, msg) {
    var box = $("#ts"); if (!box) { return; }
    var el = D.createElement("div");
    el.className = "to " + type;
    var ic = type === "ok" ? "check" : type === "err" ? "alert" : "info";
    el.innerHTML = "<svg class='ic'><use href='#i-" + ic + "'/></svg><div style='flex:1;min-width:0'><b>" + title + "</b>" + (msg ? "<p>" + msg + "</p>" : "") + "</div><span class='pg' style='animation-duration:4.4s'></span>";
    box.appendChild(el);
    setTimeout(function () { el.classList.add("out"); setTimeout(function () { if (el.parentNode) { el.parentNode.removeChild(el); } }, 260); }, 4400);
  }

  /* ── DOM ── */
  var cv, ctx, dock, fileInp, noise;
  var IMG = null, SRC = "", KIND = "illustration", OWNER = "—";
  var Wd = 0, Hd = 0, DPR = 1;
  function build() {
    if ($("#ecm")) { return; }
    var st = D.createElement("style");
    st.id = "ecmcss";
    st.textContent =
      "#ecm{position:fixed;inset:0;z-index:0;width:100%;height:100%;display:block;pointer-events:none;background:#07090F}" +
      "body.ecmon #ecm{z-index:1}" +
      "body.ecmon #bg{z-index:2}" +
      "body.ecmon #grain{z-index:3}" +
      "body.ecmon #shell{z-index:4}" +
      "body.ecmoff #ecm{display:none}" +
      "#ecmdock{position:fixed;top:calc(var(--top,56px) + 12px);right:12px;z-index:95;width:min(340px,calc(100vw - 24px));max-height:calc(100vh - var(--top,56px) - 92px);overflow:auto;padding:14px;display:none;flex-direction:column;gap:11px;background:rgba(11,17,26,.985);border:1px solid var(--ln2,rgba(255,176,32,.46));border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.72)}" +
      "#ecmdock.on{display:flex}" +
      "#ecmdock h4{display:flex;align-items:center;gap:8px;font:700 12.5px var(--fd,system-ui);color:var(--go,#FFD84D)}" +
      "#ecmdock h4 .sp{margin-left:auto;font:400 8.5px var(--fm,monospace);color:var(--t3,#6B7C92);border:1px solid var(--ln,rgba(255,176,32,.16));border-radius:10px;padding:2px 7px}" +
      "#ecmdock::-webkit-scrollbar{width:10px}" +
      "#ecmdock::-webkit-scrollbar-track{background:#0B1119;border-left:1px solid rgba(27,79,216,.2)}" +
      "#ecmdock::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#1B4FD8,#E11D2E);border:2px solid #0B1119;border-radius:9px}" +
      "#ecmdock::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,#3C6BFF,#FF3A4C)}" +
      ".esec{border-top:1px solid var(--ln,rgba(255,176,32,.16));padding-top:10px;display:flex;flex-direction:column;gap:7px}" +
      ".esec:first-of-type{border-top:0;padding-top:0}" +
      ".erow{display:flex;align-items:center;justify-content:space-between;gap:9px;font-size:11.5px;color:var(--t2,#A8B6C8)}" +
      ".eval{font:600 10px var(--fm,monospace);color:var(--go,#FFD84D);min-width:50px;text-align:right}" +
      ".ebtns{display:flex;flex-wrap:wrap;gap:6px}" +
      ".eps{display:flex;flex-wrap:wrap;gap:6px}" +
      ".eps button{font:500 9px var(--fm,monospace);padding:4px 9px;border-radius:13px;border:1px solid rgba(27,79,216,.5);color:#9DB8FF;background:rgba(27,79,216,.12);cursor:pointer}" +
      ".eps button:hover{background:rgba(27,79,216,.26)}" +
      ".enote{font:400 9.5px var(--fm,monospace);color:var(--t3,#6B7C92);line-height:1.55}" +
      ".ebadge{display:inline-flex;align-items:center;gap:5px;font:600 9px var(--fm,monospace);padding:3px 8px;border-radius:11px;border:1px solid rgba(52,211,153,.45);color:#34D399;background:rgba(52,211,153,.1)}" +
      "@media(max-width:880px){#ecmdock{top:auto;bottom:70px;right:8px;left:8px;width:auto;max-height:56vh}}";
    D.head.appendChild(st);

    cv = D.createElement("canvas");
    cv.id = "ecm";
    cv.setAttribute("aria-hidden", "true");
    D.body.insertBefore(cv, D.body.firstChild);
    ctx = cv.getContext("2d", { alpha: false });

    noise = D.createElement("canvas");
    noise.width = noise.height = 128;
    var nc = noise.getContext("2d");
    var id = nc.createImageData(128, 128);
    for (var i = 0; i < id.data.length; i += 4) {
      var v = 118 + Math.random() * 74;
      id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
      id.data[i + 3] = 255;
    }
    nc.putImageData(id, 0, 0);

    fileInp = D.createElement("input");
    fileInp.type = "file";
    fileInp.accept = "image/*";
    fileInp.id = "ecmFile";
    fileInp.style.display = "none";
    D.body.appendChild(fileInp);
    fileInp.addEventListener("change", function () {
      var f = fileInp.files && fileInp.files[0];
      fileInp.value = "";
      if (!f) { return; }
      if (!isAdmin()) { toast("err", "Import refusé", "Seul l'administrateur charge le fond d'écran."); return; }
      var rd = new FileReader();
      rd.onload = function () {
        var data = String(rd.result || "");
        loadImage(data, "image admin", function (ok) {
          if (!ok) { toast("err", "Image illisible", "Choisissez un fichier JPG, PNG ou WEBP."); return; }
          OWNER = "administrateur";
          persist().then(function (saved) {
            toast("ok", "Fond d'écran chargé", saved ? "Image mémorisée dans l'application." : "Image appliquée (mémoire limitée).");
            broadcast(true);
          });
        });
      };
      rd.readAsDataURL(f);
    });

    dock = D.createElement("aside");
    dock.id = "ecmdock";
    dock.setAttribute("aria-label", "Réglages du canvas ECM");
    D.body.appendChild(dock);

    var defs = D.querySelector("svg[aria-hidden='true'] defs");
    if (defs && !D.getElementById("i-photo")) {
      var sym = D.createElementNS("http://www.w3.org/2000/svg", "symbol");
      sym.setAttribute("id", "i-photo");
      sym.setAttribute("viewBox", "0 0 24 24");
      sym.innerHTML = "<rect x='3' y='5' width='18' height='14' rx='2'/><circle cx='8.5' cy='10' r='1.6'/><path d='m4 17 5-5 4 4 3-2 4 4'/>";
      defs.appendChild(sym);
    }
    var top = $("#top"), ref = $("#sndb");
    if (top && !$("#ecmb")) {
      var b = D.createElement("button");
      b.id = "ecmb"; b.className = "tb"; b.type = "button";
      b.title = "Canvas ECM · fond d'écran"; b.setAttribute("aria-label", "Réglages du fond d'écran");
      b.innerHTML = "<svg class='ic'><use href='#i-photo'/></svg>";
      b.addEventListener("click", function () { dock.classList.toggle("on"); sync(); });
      if (ref && ref.parentNode === top) { top.insertBefore(b, ref); } else { top.appendChild(b); }
    }
    renderDock();
  }

  /* ── panneau ── */
  function slider(k, label, min, max, step) {
    return "<div><div class='erow'><span>" + label + "</span><span class='eval' data-ev='" + k + "'>—</span></div>" +
      "<input type='range' data-e='" + k + "' min='" + min + "' max='" + max + "' step='" + step + "' value='" + P[k] + "'></div>";
  }
  function toggle(k, label) {
    return "<div class='erow'><span>" + label + "</span><label class='sw'><input type='checkbox' data-e='" + k + "'" + (P[k] ? " checked" : "") + "><i></i></label></div>";
  }
  function controlsHTML() {
    var h = "";
    h += "<div class='esec'>" + toggle("on", "Canvas ECM actif") +
      "<div class='ebtns'><button class='btn xs pri' data-eact='import' type='button'>Charger une image</button><button class='btn xs cy' data-eact='broadcast' type='button'>Diffuser aux tiers</button><button class='btn xs ghost' data-eact='export' type='button'>Exporter PNG</button><button class='btn xs ghost' data-eact='remove' type='button'>Image par défaut</button></div>" +
      "<div class='enote'>L'image chargée est mémorisée dans l'APK puis <b>diffusée à toutes les sessions</b>, y compris les tiers en consultation.</div></div>";
    h += "<div class='esec'><div class='eps'>" + Object.keys(PRESETS).map(function (n) { return "<button data-eact='preset' data-n='" + n + "' type='button'>" + n + "</button>"; }).join("") + "</div></div>";
    h += "<div class='esec'>" + slider("opacity", "Opacité", 0, 1, 0.02) + slider("zoom", "Zoom", 1, 1.8, 0.01) +
      slider("px", "Position X", 0, 100, 1) + slider("py", "Position Y", 0, 100, 1) + "</div>";
    h += "<div class='esec'>" + slider("blur", "Flou", 0, 12, 0.5) + slider("sat", "Saturation", 0, 2, 0.02) +
      slider("bright", "Luminosité", 0.2, 1.6, 0.02) + slider("contrast", "Contraste", 0.5, 2, 0.02) + "</div>";
    h += "<div class='esec'>" + slider("vig", "Vignette", 0, 1, 0.02) + slider("grain", "Grain", 0, 0.6, 0.02) +
      slider("tintA", "Voile coloré", 0, 0.9, 0.02) +
      "<div class='erow'><span>Couleur du voile</span><input type='color' data-e='tint' value='" + P.tint + "' style='width:64px;height:26px'></div></div>";
    h += "<div class='esec'>" + toggle("ken", "Mouvement Ken Burns") + slider("kenSpeed", "Vitesse du mouvement", 0, 1, 0.02) +
      toggle("parallax", "Parallaxe au pointeur") + slider("parAmt", "Amplitude parallaxe", 0, 40, 1) + "</div>";
    h += "<div class='esec'>" + toggle("dust", "Poussière de gravier") + slider("dustAmt", "Densité poussière", 0, 140, 2) +
      toggle("rays", "Rayons de soleil") + slider("raysAmt", "Intensité rayons", 0, 1, 0.02) + "</div>";
    h += "<div class='esec'><div class='erow'><span>Fusion avec l'animation</span><select class='sel' data-e='blend' style='width:auto'><option value='screen'>Lumière</option><option value='soft-light'>Douce</option><option value='normal'>Normale</option></select></div>" +
      slider("fxOpacity", "Force de l'animation", 0, 1, 0.02) + slider("fps", "Images/seconde", 12, 60, 2) +
      "<div class='ebtns'><button class='btn xs ghost' data-eact='random' type='button'>Aléatoire</button><button class='btn xs ghost' data-eact='reset' type='button'>Réinitialiser</button></div></div>";
    return h;
  }
  function renderDock() {
    if (!dock) { return; }
    if (!isAdmin()) {
      dock.innerHTML = "<h4><svg class='ic'><use href='#i-photo'/></svg>CANVAS ECM<span class='sp'>" + KIND + "</span></h4>" +
        "<div class='esec'><span class='ebadge'>FOND DIFFUSÉ</span><p class='enote'>Le fond d'écran est défini et diffusé par l'administrateur de l'application. Il s'applique automatiquement à votre session de consultation.</p></div>";
      return;
    }
    dock.innerHTML = "<h4><svg class='ic'><use href='#i-photo'/></svg>CANVAS ECM<span class='sp' id='ecmSrcTag'>" + KIND + "</span></h4>" + controlsHTML();
    sync();
  }

  /* ── image ── */
  function loadImage(src, kind, cb) {
    var im = new Image();
    im.decoding = "async";
    im.onload = function () {
      IMG = im; SRC = src; KIND = kind || "image";
      resize(); paintOnce(); sync();
      if (cb) { cb(true); }
    };
    im.onerror = function () { if (cb) { cb(false); } };
    im.src = src;
  }
  function probe(list, i, done) {
    if (i >= list.length) { done(null); return; }
    var im = new Image();
    im.onload = function () { done(list[i]); };
    im.onerror = function () { probe(list, i + 1, done); };
    im.src = list[i];
  }
  function exportWall() { return { img: SRC && SRC.indexOf("data:") === 0 ? SRC : "", cfg: P, kind: KIND, owner: OWNER, ts: Date.now() }; }
  function applyWall(rec, silent) {
    if (!rec) { return; }
    if (rec.cfg && typeof rec.cfg === "object") { Object.keys(DEF).forEach(function (k) { if (rec.cfg[k] !== undefined) { P[k] = rec.cfg[k]; } }); }
    OWNER = S(rec.owner, OWNER);
    saveCfg();
    seed();
    if (rec.img) { loadImage(rec.img, "image admin", function () { paintOnce(); sync(); }); }
    else { paintOnce(); sync(); }
    if (!silent) { renderDock(); }
  }
  function persist() { return idbSet(KEY, exportWall()); }

  /* ── diffusion aux tiers ── */
  function broadcast(silent) {
    var a = api();
    if (!a || !isAdmin()) { if (!silent) { toast("err", "Diffusion refusée", "Session administrateur requise."); } return Promise.resolve(false); }
    var payload = { sig: a.sig || "mbk-v6", ts: Date.now(), rev: Date.now(), db: a.db ? a.db() : null, wall: exportWall() };
    return a.store.set("pub", payload).then(function (ok) {
      if (!silent) { toast(ok ? "ok" : "warn", ok ? "Fond diffusé aux tiers" : "Diffusion partielle", ok ? "Toutes les sessions de consultation afficheront ce fond." : "Mémoire saturée : le fond reste actif localement."); }
      return ok;
    });
  }
  function hookApp() {
    var a = api();
    if (!a || a.__ecmHooked) { return; }
    a.__ecmHooked = true;
    if (a.store && typeof a.store.set === "function") {
      var origSet = a.store.set;
      a.store.set = function (k, v) {
        if ((k === "pub" || k === "db") && v && typeof v === "object" && !v.wall) {
          try { v.wall = exportWall(); } catch (e) {}
        }
        return origSet(k, v);
      };
    }
    if (typeof a.restore === "function") {
      var origRestore = a.restore;
      a.restore = function (o) { origRestore(o); if (o && o.wall) { applyWall(o.wall); persist(); } };
    }
  }

  /* ── rendu canvas ── */
  var parts = [], raf = 0, running = false, lastF = 0, t0 = now(), pxx = 0, pyy = 0, dirty = true;
  function resize() {
    DPR = Math.min(W.devicePixelRatio || 1, 1.5);
    Wd = W.innerWidth; Hd = W.innerHeight;
    cv.width = Math.round(Wd * DPR); cv.height = Math.round(Hd * DPR);
    cv.style.width = Wd + "px"; cv.style.height = Hd + "px";
    if (ctx) { ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
    seed(); dirty = true; paintOnce();
  }
  function seed() {
    var n = Math.round(cl(P.dustAmt, 0, 140));
    parts = [];
    for (var i = 0; i < n; i++) {
      parts.push({ x: Math.random() * Wd, y: Hd * (0.55 + Math.random() * 0.45), r: 0.6 + Math.random() * 2.6, vx: -(0.25 + Math.random() * 1.5), vy: -(0.05 + Math.random() * 0.35), a: 0.06 + Math.random() * 0.3, ph: Math.random() * 6.28 });
    }
  }
  function draw() {
    if (!ctx) { return; }
    var t = (now() - t0) / 1000;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.filter = "none";
    ctx.fillStyle = "#07090F";
    ctx.fillRect(0, 0, Wd, Hd);
    if (!P.on) { return; }
    ctx.globalAlpha = cl(P.opacity, 0, 1);
    if (IMG) {
      var k = P.ken ? cl(P.kenSpeed, 0, 1) : 0;
      var zoom = cl(P.zoom, 1, 1.8) + (k ? Math.sin(t * 0.12 * (0.4 + k)) * 0.02 * (0.5 + k) : 0);
      var dx = (P.parallax ? pxx * cl(P.parAmt, 0, 40) : 0) + (k ? Math.sin(t * 0.09 * (0.4 + k)) * 8 * k : 0);
      var dy = (P.parallax ? pyy * cl(P.parAmt, 0, 40) : 0) + (k ? Math.cos(t * 0.07 * (0.4 + k)) * 6 * k : 0);
      var sc = Math.max(Wd / IMG.width, Hd / IMG.height) * zoom;
      var dw = IMG.width * sc, dh = IMG.height * sc;
      var ox = (Wd - dw) * (cl(P.px, 0, 100) / 100) + dx;
      var oy = (Hd - dh) * (cl(P.py, 0, 100) / 100) + dy;
      var f = "blur(" + cl(P.blur, 0, 12) + "px) saturate(" + cl(P.sat, 0, 2) + ") brightness(" + cl(P.bright, 0.2, 1.6) + ") contrast(" + cl(P.contrast, 0.5, 2) + ")";
      try { ctx.filter = f; } catch (e) { cv.style.filter = f; }
      ctx.drawImage(IMG, ox, oy, dw, dh);
      ctx.filter = "none";
    }
    ctx.globalAlpha = 1;
    if (P.rays && N(P.raysAmt, 0) > 0.01) {
      var amt = cl(P.raysAmt, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var r = 0; r < 4; r++) {
        var rx = Wd * (0.30 + r * 0.075) + Math.sin(t * 0.07 + r) * 16;
        var g = ctx.createLinearGradient(rx, 0, rx + Wd * 0.10, Hd * 0.78);
        g.addColorStop(0, "rgba(255,246,218," + (0.16 * amt).toFixed(3) + ")");
        g.addColorStop(1, "rgba(255,246,218,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(rx - 26, 0); ctx.lineTo(rx + 42, 0);
        ctx.lineTo(rx + Wd * 0.14, Hd * 0.8); ctx.lineTo(rx + Wd * 0.03, Hd * 0.8);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    if (P.dust && parts.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx; p.y += p.vy; p.ph += 0.02;
        p.x += Math.sin(p.ph) * 0.25;
        if (p.x < -12) { p.x = Wd + 12; p.y = Hd * (0.55 + Math.random() * 0.45); }
        if (p.y < Hd * 0.35) { p.y = Hd * (0.6 + Math.random() * 0.4); }
        ctx.fillStyle = "rgba(226,214,192," + (p.a * 0.8).toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    }
    if (N(P.tintA, 0) > 0.005) {
      ctx.globalAlpha = cl(P.tintA, 0, 0.9);
      ctx.fillStyle = P.tint;
      ctx.fillRect(0, 0, Wd, Hd);
      ctx.globalAlpha = 1;
    }
    if (N(P.vig, 0) > 0.005) {
      var vg = ctx.createRadialGradient(Wd / 2, Hd * 0.45, Math.min(Wd, Hd) * 0.28, Wd / 2, Hd * 0.45, Math.max(Wd, Hd) * 0.8);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, "rgba(0,0,0," + (cl(P.vig, 0, 1) * 0.92).toFixed(3) + ")");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, Wd, Hd);
    }
    if (N(P.grain, 0) > 0.005 && noise) {
      ctx.save();
      ctx.globalAlpha = cl(P.grain, 0, 0.6);
      ctx.globalCompositeOperation = "overlay";
      var pat = ctx.createPattern(noise, "repeat");
      if (pat) { ctx.fillStyle = pat; ctx.fillRect(0, 0, Wd, Hd); }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }
  function paintOnce() { dirty = true; draw(); }
  function loop() {
    if (!running) { return; }
    raf = requestAnimationFrame(loop);
    var t = now();
    var gap = 1000 / cl(P.fps, 12, 60);
    if (t - lastF < gap) { return; }
    lastF = t;
    var moving = (P.ken && N(P.kenSpeed, 0) > 0) || (P.dust && parts.length) || (P.rays && N(P.raysAmt, 0) > 0.01);
    if (!moving && !dirty) { return; }
    dirty = false;
    draw();
  }
  function start() { if (running) { return; } running = true; lastF = 0; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  function applyBlend() {
    D.body.classList.toggle("ecmon", !!P.on);
    D.body.classList.toggle("ecmoff", !P.on);
    var bg = $("#bg");
    if (bg) { bg.style.mixBlendMode = P.on ? P.blend : "normal"; bg.style.opacity = P.on ? String(cl(P.fxOpacity, 0, 1)) : "1"; }
  }
  function fmt(k) {
    var v = P[k];
    if (k === "opacity" || k === "vig" || k === "grain" || k === "tintA" || k === "raysAmt" || k === "fxOpacity") { return Math.round(N(v, 0) * 100) + " %"; }
    if (k === "zoom" || k === "sat" || k === "bright" || k === "contrast" || k === "kenSpeed") { return N(v, 0).toFixed(2) + " ×"; }
    if (k === "blur") { return N(v, 0).toFixed(1) + " px"; }
    if (k === "px" || k === "py") { return Math.round(N(v, 0)) + " %"; }
    if (k === "parAmt") { return Math.round(N(v, 0)) + " px"; }
    if (k === "fps") { return Math.round(N(v, 30)) + " fps"; }
    return String(Math.round(N(v, 0)));
  }
  function sync() {
    applyBlend();
    $$("[data-e]").forEach(function (el) {
      var k = el.dataset.e;
      if (!(k in P)) { return; }
      if (el.type === "checkbox") { el.checked = !!P[k]; }
      else if (el !== D.activeElement) { el.value = P[k]; }
    });
    $$("[data-ev]").forEach(function (el) { var k = el.dataset.ev; if (k in P) { el.textContent = fmt(k); } });
    var tag = $("#ecmSrcTag"); if (tag) { tag.textContent = KIND; }
    var b = $("#ecmb");
    if (b) { b.classList.toggle("on", !!P.on); b.style.display = ""; }
    var st = $("#stEcm");
    if (!st) {
      var bar = $("#status");
      if (bar) { var sp = D.createElement("span"); sp.innerHTML = "ECM <b id='stEcm'>—</b>"; bar.appendChild(sp); st = $("#stEcm"); }
    }
    if (st) { st.textContent = P.on ? KIND.toUpperCase() : "OFF"; st.style.color = P.on ? "#34D399" : "#6B7C92"; }
  }
  function set(k, v) {
    P[k] = v;
    if (k === "dustAmt") { seed(); }
    if (k === "on" || k === "blend" || k === "fxOpacity") { applyBlend(); }
    dirty = true;
    paintOnce(); sync(); saveCfg();
    if (isAdmin()) { persistDeb(); }
  }
  var persistDeb = deb(function () { persist(); }, 600);

  /* ── export ── */
  function exportPng() {
    if (!IMG) { toast("err", "Aucune image à exporter"); return; }
    try {
      var cw = 1920, ch = 1080;
      var out = D.createElement("canvas"); out.width = cw; out.height = ch;
      var c = out.getContext("2d");
      c.fillStyle = "#07090F"; c.fillRect(0, 0, cw, ch);
      var sc = Math.max(cw / IMG.width, ch / IMG.height) * cl(P.zoom, 1, 1.8);
      var dw = IMG.width * sc, dh = IMG.height * sc;
      var dx = (cw - dw) * (cl(P.px, 0, 100) / 100), dy = (ch - dh) * (cl(P.py, 0, 100) / 100);
      try { c.filter = "blur(" + cl(P.blur, 0, 12) + "px) saturate(" + cl(P.sat, 0, 2) + ") brightness(" + cl(P.bright, 0.2, 1.6) + ") contrast(" + cl(P.contrast, 0.5, 2) + ")"; } catch (e) {}
      c.drawImage(IMG, dx, dy, dw, dh);
      c.filter = "none";
      c.globalAlpha = cl(P.tintA, 0, 0.9); c.fillStyle = P.tint; c.fillRect(0, 0, cw, ch); c.globalAlpha = 1;
      var g = c.createRadialGradient(cw / 2, ch * 0.45, ch * 0.28, cw / 2, ch * 0.45, cw * 0.8);
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0," + (cl(P.vig, 0, 1) * 0.92).toFixed(2) + ")");
      c.fillStyle = g; c.fillRect(0, 0, cw, ch);
      var a = D.createElement("a"); a.href = out.toDataURL("image/png"); a.download = "mecadata-ecm-fond.png";
      D.body.appendChild(a); a.click(); a.remove();
      toast("ok", "Fond exporté", "PNG 1920×1080 avec vos réglages.");
    } catch (e) { toast("err", "Export impossible", "Image protégée par le navigateur."); }
  }

  /* ── événements ── */
  function bindEvents() {
    D.addEventListener("input", function (ev) {
      var t = ev.target;
      if (!t || !t.dataset || !t.dataset.e) { return; }
      if (!isAdmin()) { return; }
      var k = t.dataset.e;
      if (!(k in P)) { return; }
      var v;
      if (t.type === "checkbox") { v = t.checked; }
      else if (t.type === "color") { v = t.value; }
      else if (t.tagName === "SELECT") { v = t.value; }
      else { v = N(t.value, 0); }
      set(k, v);
    });
    D.addEventListener("change", function (ev) {
      var t = ev.target;
      if (!t || !t.dataset || !t.dataset.e || t.tagName !== "SELECT") { return; }
      if (!isAdmin()) { return; }
      set(t.dataset.e, t.value);
    });
    D.addEventListener("click", function (ev) {
      var el = ev.target.closest ? ev.target.closest("[data-eact]") : null;
      if (!el) { return; }
      var a = el.dataset.eact;
      if (a === "import") { if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; } fileInp.click(); return; }
      if (a === "broadcast") { broadcast(false); return; }
      if (a === "export") { exportPng(); return; }
      if (a === "remove") {
        if (!isAdmin()) { toast("err", "Réservé à l'administrateur"); return; }
        idbDel(KEY).then(function () {
          probe(LOCAL, 0, function (f) {
            loadImage(f || FALLBACK, f ? "fichier local" : "illustration", function () {
              OWNER = "système"; persist(); broadcast(true);
              toast("info", "Image par défaut rétablie", "Fond diffusé aux tiers.");
            });
          });
        });
        return;
      }
      if (a === "reset") { Object.keys(DEF).forEach(function (k) { P[k] = DEF[k]; }); seed(); paintOnce(); sync(); saveCfg(); persist(); renderDock(); toast("info", "Réglages réinitialisés"); return; }
      if (a === "random") {
        var R = Math.random;
        P.zoom = 1 + R() * 0.5; P.px = 25 + R() * 50; P.py = 30 + R() * 45;
        P.sat = 0.7 + R() * 0.8; P.bright = 0.6 + R() * 0.6; P.contrast = 0.9 + R() * 0.6;
        P.vig = 0.2 + R() * 0.6; P.grain = R() * 0.35; P.tintA = R() * 0.5;
        P.kenSpeed = 0.15 + R() * 0.6; P.dustAmt = Math.round(20 + R() * 100); P.raysAmt = 0.2 + R() * 0.7;
        seed(); paintOnce(); sync(); saveCfg(); persist(); renderDock(); toast("info", "Variation appliquée"); return;
      }
      if (a === "preset") {
        var ps = PRESETS[el.dataset.n];
        if (ps) { Object.keys(ps).forEach(function (k) { P[k] = ps[k]; }); seed(); paintOnce(); sync(); saveCfg(); persist(); renderDock(); toast("ok", "Preset « " + el.dataset.n + " »"); }
        return;
      }
    });
    W.addEventListener("pointermove", function (ev) {
      if (!P.parallax) { return; }
      pxx = (ev.clientX / Math.max(1, W.innerWidth) - 0.5) * -2;
      pyy = (ev.clientY / Math.max(1, W.innerHeight) - 0.5) * -2;
      dirty = true;
    }, { passive: true });
    W.addEventListener("deviceorientation", function (ev) {
      if (!P.parallax || ev.gamma == null) { return; }
      pxx = cl(ev.gamma / 30, -1, 1); pyy = cl((ev.beta - 45) / 40, -1, 1); dirty = true;
    }, { passive: true });
    W.addEventListener("resize", deb(resize, 200));
    D.addEventListener("visibilitychange", function () { if (D.hidden) { stop(); } else { start(); } });
    if (W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches) { P.ken = false; P.dust = false; }
  }

  /* ── intégration au module Studio (région de contrôle permanente) ── */
  var pending = false;
  function injectStudio() {
    var host = $("#view .ctrl");
    if (!host) { return; }
    if (host.querySelector("#ecmStudio")) { return; }
    var box = D.createElement("div");
    box.className = "csec";
    box.id = "ecmStudio";
    box.innerHTML = "<label class='lb'>Canvas ECM · fond d'écran " + (isAdmin() ? "administrateur" : "diffusé") + "</label>" +
      (isAdmin() ? controlsHTML() : "<div class='enote'>Fond défini par l'administrateur et diffusé à votre session.</div>");
    host.appendChild(box);
    sync();
  }
  function watch() {
    if (!W.MutationObserver) { setInterval(function () { injectStudio(); renderDock(); }, 1500); return; }
    var v = $("#view");
    if (v) {
      var mo = new MutationObserver(function () {
        if (pending) { return; }
        pending = true;
        requestAnimationFrame(function () { pending = false; try { injectStudio(); } catch (e) {} });
      });
      mo.observe(v, { childList: true, subtree: true });
    }
    var g = $("#gate");
    if (g) {
      var mo2 = new MutationObserver(function () { setTimeout(onSession, 220); });
      mo2.observe(g, { attributes: true, attributeFilter: ["class"] });
    }
    injectStudio();
  }
  var lastMode = "";
  function onSession() {
    var mode = isAdmin() ? "admin" : isTier() ? "tier" : "none";
    if (mode === lastMode) { return; }
    lastMode = mode;
    hookApp();
    renderDock();
    if (dock) { dock.classList.remove("on"); }
    if (mode === "tier") { loadShared(true); }
    sync();
  }

  /* ── chargement : mémoire partagée puis révision publiée ── */
  function loadShared(preferPub) {
    var a = api();
    var pubP = (a && a.store) ? a.store.get("pub").catch(function () { return null; }) : Promise.resolve(null);
    Promise.all([idbGet(KEY), pubP]).then(function (r) {
      var local = r[0], pub = r[1];
      var pubWall = pub && pub.wall ? pub.wall : null;
      var chosen = null;
      if (preferPub && pubWall) { chosen = pubWall; }
      else if (local && pubWall) { chosen = (N(pubWall.ts, 0) > N(local.ts, 0)) ? pubWall : local; }
      else { chosen = local || pubWall; }
      if (chosen) {
        applyWall(chosen, true);
        if (chosen.img) { return; }
      }
      probe(LOCAL, 0, function (f) {
        loadImage(f || FALLBACK, f ? "fichier local" : "illustration", function () { sync(); });
      });
    });
  }

  /* ── démarrage ── */
  function boot() {
    build();
    resize();
    bindEvents();
    var c = lsCfg();
    if (c) { Object.keys(DEF).forEach(function (k) { if (c[k] !== undefined) { P[k] = c[k]; } }); }
    applyBlend();
    seed();
    loadImage(FALLBACK, "illustration", function () { sync(); });
    hookApp();
    loadShared(false);
    start();
    watch();
    lastMode = isAdmin() ? "admin" : isTier() ? "tier" : "none";
    renderDock();
    setInterval(onSession, 1200);
    W.MD_ECM = {
      state: function () { return P; },
      set: set,
      importImage: function () { if (isAdmin()) { fileInp.click(); } },
      broadcast: broadcast,
      exportPng: exportPng,
      exportWall: exportWall,
      applyWall: applyWall,
      source: function () { return { kind: KIND, owner: OWNER, bytes: SRC.length }; },
      presets: PRESETS
    };
    W.MD_WALL = W.MD_ECM;
  }
  if (D.readyState === "loading") { D.addEventListener("DOMContentLoaded", boot); } else { boot(); }
})();
