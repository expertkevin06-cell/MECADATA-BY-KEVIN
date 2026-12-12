/* MECADATA-BY-KEVIN — fond d'écran photo « Rallye Montagne ».
   Chaîne de chargement robuste : image importée (IndexedDB) → assets/wallpaper.jpg
   → assets/wallpaper.png → illustration vectorielle de secours.
   Réglages live persistants, parallaxe, Ken Burns, poussière, rayons, vignette,
   grain, teinte, export PNG, import depuis l'appareil, presets. */
"use strict";
(function () {
  var W = window, D = document;
  var CFGK = "mbk_wall_cfg", IDBNAME = "mbk_wall", IDBSTORE = "img";
  var LOCAL = ["assets/wallpaper.jpg", "assets/wallpaper.png", "assets/wallpaper.webp", "icons/wallpaper.jpg"];

  function N(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, N(v, a))); }
  function S(v, d) { var s = String(v == null ? "" : v).trim(); return s || (d == null ? "" : d); }
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function now() { return (W.performance && performance.now) ? performance.now() : Date.now(); }
  function deb(f, t) { var h; return function () { var a = arguments, s = this; clearTimeout(h); h = setTimeout(function () { f.apply(s, a); }, t); }; }

  /* ── illustration de secours (scène rallye vectorielle) ── */
  var FALLBACK = (function () {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080">' +
      '<defs>' +
      '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3A52"/><stop offset=".45" stop-color="#5B7288"/><stop offset="1" stop-color="#C9D6DE"/></linearGradient>' +
      '<linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7C93A8"/><stop offset="1" stop-color="#3E5468"/></linearGradient>' +
      '<linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A6E80"/><stop offset="1" stop-color="#243342"/></linearGradient>' +
      '<linearGradient id="rock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6E6455"/><stop offset="1" stop-color="#2B2721"/></linearGradient>' +
      '<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A4E55"/><stop offset="1" stop-color="#1A1D22"/></linearGradient>' +
      '<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DA" stop-opacity=".55"/><stop offset="1" stop-color="#FFF6DA" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1B4FD8"/><stop offset=".42" stop-color="#F2F5F8"/><stop offset=".62" stop-color="#E11D2E"/><stop offset="1" stop-color="#B0121F"/></linearGradient>' +
      '<radialGradient id="dust" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#D9CDB8" stop-opacity=".75"/><stop offset="1" stop-color="#D9CDB8" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<rect width="1920" height="1080" fill="url(#sky)"/>' +
      '<g opacity=".5"><polygon points="620,0 900,0 760,620 560,620" fill="url(#ray)"/><polygon points="820,0 980,0 940,600 800,600" fill="url(#ray)"/><polygon points="480,0 600,0 470,560 360,560" fill="url(#ray)"/></g>' +
      '<path d="M0 470 L180 330 L300 420 L470 250 L640 400 L780 300 L900 460 L1040 380 L1180 500 L1180 700 L0 700Z" fill="url(#m1)" opacity=".85"/>' +
      '<path d="M0 560 L200 440 L360 530 L520 400 L700 540 L860 470 L1020 580 L1180 520 L1180 760 L0 760Z" fill="url(#m2)"/>' +
      '<path d="M1180 0 L1500 120 L1660 60 L1920 200 L1920 760 L1180 700Z" fill="url(#rock)"/>' +
      '<path d="M1180 240 L1420 320 L1600 260 L1920 380 L1920 470 L1180 420Z" fill="#000" opacity=".18"/>' +
      '<path d="M0 760 L1180 700 L1920 760 L1920 1080 L0 1080Z" fill="url(#road)"/>' +
      '<path d="M0 900 L700 830 L1300 850 L1920 940" stroke="#EDEFF2" stroke-width="10" fill="none" opacity=".55"/>' +
      '<path d="M0 792 L1180 736 L1920 792" stroke="#C9CED6" stroke-width="6" fill="none" opacity=".35"/>' +
      '<g stroke="#9AA3AD" stroke-width="9" fill="none" opacity=".9"><path d="M0 742 L520 706 L900 700"/><path d="M60 742 L60 792"/><path d="M240 730 L240 782"/><path d="M420 718 L420 770"/><path d="M600 710 L600 762"/><path d="M780 704 L780 756"/></g>' +
      '<ellipse cx="1330" cy="880" rx="330" ry="120" fill="url(#dust)"/>' +
      '<ellipse cx="1520" cy="820" rx="240" ry="90" fill="url(#dust)" opacity=".7"/>' +
      '<g transform="translate(560 520) scale(1.05)">' +
      '<ellipse cx="420" cy="392" rx="360" ry="42" fill="#000" opacity=".45"/>' +
      '<path d="M60 330 L120 250 L300 206 L520 196 L700 226 L790 286 L800 344 L720 372 L180 372 Z" fill="url(#body)"/>' +
      '<path d="M250 214 L360 150 L560 146 L640 214 Z" fill="#0E1620" opacity=".92"/>' +
      '<path d="M270 210 L370 162 L540 158 L610 210 Z" fill="#7FA8C8" opacity=".35"/>' +
      '<rect x="330" y="120" width="230" height="26" rx="10" fill="#D81324"/>' +
      '<g fill="#12161C"><ellipse cx="360" cy="116" rx="17" ry="13"/><ellipse cx="404" cy="112" rx="17" ry="13"/><ellipse cx="448" cy="110" rx="17" ry="13"/><ellipse cx="492" cy="112" rx="17" ry="13"/><ellipse cx="536" cy="116" rx="17" ry="13"/></g>' +
      '<path d="M700 196 L830 176 L840 206 L716 232 Z" fill="#14181F"/>' +
      '<path d="M770 200 L800 150 L818 152 L790 206 Z" fill="#14181F"/>' +
      '<path d="M60 330 L20 352 L120 372 L180 372 Z" fill="#14181F"/>' +
      '<path d="M180 300 L300 286 L300 320 L180 330 Z" fill="#F2F5F8" opacity=".9"/>' +
      '<path d="M330 262 L560 254 L560 292 L330 300 Z" fill="#E11D2E" opacity=".85"/>' +
      '<g fill="#F7FAFC"><circle cx="210" cy="360" r="66"/><circle cx="690" cy="356" r="66"/></g>' +
      '<g fill="#1B2028"><circle cx="210" cy="360" r="34"/><circle cx="690" cy="356" r="34"/></g>' +
      '<path d="M120 288 L210 276 L214 300 L124 312 Z" fill="#FFF3C4" opacity=".9"/>' +
      '</g>' +
      '<rect width="1920" height="1080" fill="url(#sky)" opacity=".05"/>' +
      '</svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  })();

  /* ── état ── */
  var DEF = {
    on: true, opacity: 1, zoom: 1.08, px: 50, py: 54, blur: 0, sat: 1.06, bright: 0.94,
    contrast: 1.08, vig: 0.5, grain: 0.16, tint: "#0A1424", tintA: 0.26,
    parallax: true, parAmt: 16, dust: true, dustAmt: 62, rays: true, raysAmt: 0.5,
    ken: true, kenSpeed: 0.35, blend: "screen", fxOpacity: 0.6
  };
  var P = {};
  Object.keys(DEF).forEach(function (k) { P[k] = DEF[k]; });
  try {
    var saved = JSON.parse(localStorage.getItem(CFGK) || "null");
    if (saved && typeof saved === "object") { Object.keys(DEF).forEach(function (k) { if (saved[k] !== undefined) { P[k] = saved[k]; } }); }
  } catch (e) {}
  var saveCfg = deb(function () { try { localStorage.setItem(CFGK, JSON.stringify(P)); } catch (e) {} }, 300);

  var PRESETS = {
    "Montagne": { opacity: 1, zoom: 1.08, px: 50, py: 54, blur: 0, sat: 1.06, bright: 0.94, contrast: 1.08, vig: 0.5, grain: 0.16, tint: "#0A1424", tintA: 0.26, dust: true, dustAmt: 62, rays: true, raysAmt: 0.5, ken: true, kenSpeed: 0.35, blend: "screen", fxOpacity: 0.6 },
    "Atelier sombre": { opacity: 0.42, zoom: 1.16, px: 56, py: 60, blur: 3, sat: 0.7, bright: 0.55, contrast: 1.15, vig: 0.78, grain: 0.26, tint: "#05080F", tintA: 0.55, dust: true, dustAmt: 34, rays: false, raysAmt: 0.2, ken: true, kenSpeed: 0.18, blend: "screen", fxOpacity: 0.85 },
    "Vitrine": { opacity: 1, zoom: 1.02, px: 50, py: 50, blur: 0, sat: 1.18, bright: 1.06, contrast: 1.04, vig: 0.26, grain: 0.08, tint: "#101A2C", tintA: 0.1, dust: false, dustAmt: 20, rays: true, raysAmt: 0.7, ken: false, kenSpeed: 0.2, blend: "normal", fxOpacity: 0.35 },
    "Nuit rallye": { opacity: 0.8, zoom: 1.2, px: 44, py: 62, blur: 1.5, sat: 0.85, bright: 0.5, contrast: 1.3, vig: 0.85, grain: 0.3, tint: "#04060C", tintA: 0.62, dust: true, dustAmt: 80, rays: true, raysAmt: 0.32, ken: true, kenSpeed: 0.5, blend: "screen", fxOpacity: 0.9 },
    "Cinéma": { opacity: 0.95, zoom: 1.12, px: 52, py: 48, blur: 0.6, sat: 0.92, bright: 0.86, contrast: 1.22, vig: 0.66, grain: 0.22, tint: "#12203A", tintA: 0.34, dust: true, dustAmt: 48, rays: true, raysAmt: 0.62, ken: true, kenSpeed: 0.28, blend: "soft-light", fxOpacity: 0.7 }
  };

  /* ── stockage image ── */
  var IDB = { db: null, ready: false, failed: false };
  function open() {
    return new Promise(function (res) {
      if (IDB.ready || IDB.failed) { res(IDB.ready); return; }
      if (!W.indexedDB) { IDB.failed = true; res(false); return; }
      var rq;
      try { rq = indexedDB.open(IDBNAME, 1); } catch (e) { IDB.failed = true; res(false); return; }
      rq.onupgradeneeded = function () { var d = rq.result; if (!d.objectStoreNames.contains(IDBSTORE)) { d.createObjectStore(IDBSTORE); } };
      rq.onsuccess = function () { IDB.db = rq.result; IDB.ready = true; res(true); };
      rq.onerror = function () { IDB.failed = true; res(false); };
      rq.onblocked = function () { IDB.failed = true; res(false); };
      setTimeout(function () { if (!IDB.ready && !IDB.failed) { IDB.failed = true; res(false); } }, 3000);
    });
  }
  function getImg() { return open().then(function (ok) { if (!ok) { return null; } return new Promise(function (res) { try { var rq = IDB.db.transaction(IDBSTORE, "readonly").objectStore(IDBSTORE).get("img"); rq.onsuccess = function () { res(rq.result || null); }; rq.onerror = function () { res(null); }; } catch (e) { res(null); } }); }); }
  function setImg(v) { return open().then(function (ok) { if (!ok) { return false; } return new Promise(function (res) { try { var tx = IDB.db.transaction(IDBSTORE, "readwrite"); tx.objectStore(IDBSTORE).put(v, "img"); tx.oncomplete = function () { res(true); }; tx.onerror = function () { res(false); }; } catch (e) { res(false); } }); }); }
  function delImg() { return open().then(function (ok) { if (!ok) { return false; } return new Promise(function (res) { try { var tx = IDB.db.transaction(IDBSTORE, "readwrite"); tx.objectStore(IDBSTORE).delete("img"); tx.oncomplete = function () { res(true); }; tx.onerror = function () { res(false); }; } catch (e) { res(false); } }); }); }

  /* ── toast local ── */
  function toast(type, title, msg) {
    var box = $("#ts"); if (!box) { return; }
    var el = D.createElement("div");
    el.className = "to " + type;
    el.innerHTML = "<svg class='ic'><use href='#i-" + (type === "ok" ? "check" : type === "err" ? "alert" : "info") + "'/></svg><div style='flex:1;min-width:0'><b>" + title + "</b>" + (msg ? "<p>" + msg + "</p>" : "") + "</div><span class='pg' style='animation-duration:4.4s'></span>";
    box.appendChild(el);
    setTimeout(function () { el.classList.add("out"); setTimeout(function () { if (el.parentNode) { el.parentNode.removeChild(el); } }, 260); }, 4400);
  }

  /* ── DOM ── */
  var root, img, tintEl, vigEl, fx, grainEl, ctx, dock, fileInp;
  var SRC = "", SRCKIND = "illustration";
  function build() {
    if ($("#wall")) { return; }
    var st = D.createElement("style");
    st.id = "wallcss";
    st.textContent =
      "#wall{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:#07090F}" +
      "#wallImg{position:absolute;inset:-6%;width:112%;height:112%;object-fit:cover;will-change:transform,filter;transform-origin:50% 50%}" +
      "#wallTint,#wallVig,#wallGrain{position:absolute;inset:0;pointer-events:none}" +
      "#wallFx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}" +
      "body.wallon #wall{z-index:1}" +
      "body.wallon #bg{z-index:2;mix-blend-mode:screen}" +
      "body.wallon #grain{z-index:3}" +
      "body.wallon #shell{z-index:4}" +
      "body.walloff #wall{display:none}" +
      "#walldock{position:fixed;top:calc(var(--top,56px) + 12px);right:12px;z-index:95;width:min(330px,calc(100vw - 24px));max-height:calc(100vh - var(--top,56px) - 90px);overflow:auto;padding:14px;display:none;flex-direction:column;gap:11px;background:rgba(11,17,26,.985);border:1px solid var(--ln2,rgba(255,176,32,.46));border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.7)}" +
      "#walldock.on{display:flex}" +
      "#walldock h4{display:flex;align-items:center;gap:8px;font:700 12.5px var(--fd,system-ui);color:var(--go,#FFD84D);margin-bottom:2px}" +
      "#walldock h4 .sp{margin-left:auto;font:400 8.5px var(--fm,monospace);color:var(--t3,#6B7C92);border:1px solid var(--ln,rgba(255,176,32,.16));border-radius:10px;padding:2px 7px;background:none}" +
      "#walldock::-webkit-scrollbar{width:9px}" +
      "#walldock::-webkit-scrollbar-track{background:#0B1119;border-radius:9px}" +
      "#walldock::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#1B4FD8,#E11D2E);border:2px solid #0B1119;border-radius:9px}" +
      ".wsec{border-top:1px solid var(--ln,rgba(255,176,32,.16));padding-top:10px;display:flex;flex-direction:column;gap:7px}" +
      ".wsec:first-of-type{border-top:0;padding-top:0}" +
      ".wrow{display:flex;align-items:center;justify-content:space-between;gap:9px;font-size:11.5px;color:var(--t2,#A8B6C8)}" +
      ".wval{font:600 10px var(--fm,monospace);color:var(--go,#FFD84D);min-width:48px;text-align:right}" +
      ".wbtns{display:flex;flex-wrap:wrap;gap:6px}" +
      ".wps{display:flex;flex-wrap:wrap;gap:6px}" +
      ".wps button{font:500 9px var(--fm,monospace);padding:4px 9px;border-radius:13px;border:1px solid rgba(27,79,216,.5);color:#9DB8FF;background:rgba(27,79,216,.12);cursor:pointer}" +
      ".wps button:hover{background:rgba(27,79,216,.26)}" +
      ".wnote{font:400 9.5px var(--fm,monospace);color:var(--t3,#6B7C92);line-height:1.5}" +
      "@media(max-width:880px){#walldock{top:auto;bottom:70px;right:8px;left:8px;width:auto;max-height:56vh}}";
    D.head.appendChild(st);

    root = D.createElement("div");
    root.id = "wall";
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = "<img id='wallImg' alt=''><div id='wallTint'></div><canvas id='wallFx'></canvas><div id='wallVig'></div><div id='wallGrain'></div>";
    D.body.insertBefore(root, D.body.firstChild);
    img = $("#wallImg"); tintEl = $("#wallTint"); vigEl = $("#wallVig"); grainEl = $("#wallGrain"); fx = $("#wallFx");
    ctx = fx.getContext("2d");

    grainEl.style.backgroundImage = "url(\"data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3"/></filter><rect width="140" height="140" filter="url(#n)" opacity="0.55"/></svg>') + "\")";
    grainEl.style.backgroundSize = "140px 140px";
    grainEl.style.mixBlendMode = "overlay";

    fileInp = D.createElement("input");
    fileInp.type = "file";
    fileInp.accept = "image/*";
    fileInp.style.display = "none";
    fileInp.id = "wallFile";
    D.body.appendChild(fileInp);
    fileInp.addEventListener("change", function () {
      var f = fileInp.files && fileInp.files[0];
      if (!f) { return; }
      var rd = new FileReader();
      rd.onload = function () {
        var data = String(rd.result || "");
        setImg(data).then(function (ok) {
          apply(data, "importée");
          toast("ok", "Fond importé", ok ? "Image enregistrée dans la mémoire de l'application." : "Image appliquée (stockage indisponible).");
        });
      };
      rd.readAsText ? rd.readAsDataURL(f) : rd.readAsDataURL(f);
      fileInp.value = "";
    });

    dock = D.createElement("aside");
    dock.id = "walldock";
    dock.setAttribute("aria-label", "Réglages du fond d'écran");
    D.body.appendChild(dock);
    dock.innerHTML = "<h4><svg class='ic'><use href='#i-photo'/></svg>FOND D'ÉCRAN<span class='sp' id='wallSrcTag'>—</span></h4>" + panelHTML();

    var defs = D.querySelector("svg[aria-hidden='true'] defs");
    if (defs && !D.getElementById("i-photo")) {
      var sym = D.createElementNS("http://www.w3.org/2000/svg", "symbol");
      sym.setAttribute("id", "i-photo");
      sym.setAttribute("viewBox", "0 0 24 24");
      sym.innerHTML = "<rect x='3' y='5' width='18' height='14' rx='2'/><circle cx='8.5' cy='10' r='1.6'/><path d='m4 17 5-5 4 4 3-2 4 4'/>";
      defs.appendChild(sym);
    }
    var top = $("#top"), ref = $("#sndb");
    if (top && !$("#wallb")) {
      var b = D.createElement("button");
      b.id = "wallb"; b.className = "tb"; b.type = "button";
      b.title = "Fond d'écran photo"; b.setAttribute("aria-label", "Réglages du fond d'écran");
      b.innerHTML = "<svg class='ic'><use href='#i-photo'/></svg>";
      b.addEventListener("click", function () { dock.classList.toggle("on"); b.classList.toggle("on", dock.classList.contains("on")); sync(); });
      if (ref && ref.parentNode === top) { top.insertBefore(b, ref); } else { top.appendChild(b); }
    }
  }

  /* ── panneau de contrôle ── */
  function slider(k, label, min, max, step, unit) {
    return "<div><div class='wrow'><span>" + label + "</span><span class='wval' data-wv='" + k + "'>—</span></div>" +
      "<input type='range' data-w='" + k + "' min='" + min + "' max='" + max + "' step='" + step + "' value='" + P[k] + "' data-unit='" + (unit || "") + "'></div>";
  }
  function toggle(k, label) {
    return "<div class='wrow'><span>" + label + "</span><label class='sw'><input type='checkbox' data-w='" + k + "'" + (P[k] ? " checked" : "") + "><i></i></label></div>";
  }
  function panelHTML() {
    var h = "";
    h += "<div class='wsec'>" + toggle("on", "Fond photo actif") +
      "<div class='wbtns'><button class='btn xs pri' data-wact='import' type='button'>Importer l'image</button><button class='btn xs ghost' data-wact='export' type='button'>Exporter PNG</button><button class='btn xs ghost' data-wact='remove' type='button'>Image par défaut</button></div>" +
      "<div class='wnote'>Déposez <b>assets/wallpaper.jpg</b> à côté d'index.html, ou importez la photo directement : elle est mémorisée dans l'application.</div></div>";
    h += "<div class='wsec'><div class='wps'>" + Object.keys(PRESETS).map(function (n) { return "<button data-wact='preset' data-n='" + n + "' type='button'>" + n + "</button>"; }).join("") + "</div></div>";
    h += "<div class='wsec'>" + slider("opacity", "Opacité", 0, 1, 0.02, "%") + slider("zoom", "Zoom", 1, 1.8, 0.01, "×") +
      slider("px", "Position X", 0, 100, 1, "%") + slider("py", "Position Y", 0, 100, 1, "%") + "</div>";
    h += "<div class='wsec'>" + slider("blur", "Flou", 0, 12, 0.5, "px") + slider("sat", "Saturation", 0, 2, 0.02, "×") +
      slider("bright", "Luminosité", 0.2, 1.6, 0.02, "×") + slider("contrast", "Contraste", 0.5, 2, 0.02, "×") + "</div>";
    h += "<div class='wsec'>" + slider("vig", "Vignette", 0, 1, 0.02, "%") + slider("grain", "Grain", 0, 0.6, 0.02, "%") +
      slider("tintA", "Voile coloré", 0, 0.9, 0.02, "%") +
      "<div class='wrow'><span>Couleur du voile</span><input type='color' data-w='tint' value='" + P.tint + "' style='width:64px;height:26px'></div></div>";
    h += "<div class='wsec'>" + toggle("ken", "Movimiento Ken Burns") + slider("kenSpeed", "Vitesse du mouvement", 0, 1, 0.02, "×") +
      toggle("parallax", "Parallaxe au pointeur") + slider("parAmt", "Amplitude parallaxe", 0, 40, 1, "px") + "</div>";
    h += "<div class='wsec'>" + toggle("dust", "Poussière de gravier") + slider("dustAmt", "Densité poussière", 0, 140, 2, "") +
      toggle("rays", "Rayons de soleil") + slider("raysAmt", "Intensité rayons", 0, 1, 0.02, "%") + "</div>";
    h += "<div class='wsec'><div class='wrow'><span>Fusion avec l'animation</span><select class='sel' data-w='blend' style='width:auto'><option value='screen'>Lumière (screen)</option><option value='soft-light'>Douce (soft-light)</option><option value='normal'>Normale</option></select></div>" +
      slider("fxOpacity", "Force de l'animation", 0, 1, 0.02, "%") +
      "<div class='wbtns'><button class='btn xs ghost' data-wact='random' type='button'>Aléatoire</button><button class='btn xs ghost' data-wact='reset' type='button'>Réinitialiser</button></div></div>";
    return h;
  }

  /* ── application visuelle ── */
  var pxx = 0, pyy = 0, t0 = now();
  function apply(src, kind) {
    if (src) { SRC = src; SRCKIND = kind || SRCKIND; img.src = src; }
    paint();
    sync();
  }
  function paint() {
    D.body.classList.toggle("wallon", !!P.on);
    D.body.classList.toggle("walloff", !P.on);
    root.style.opacity = String(cl(P.opacity, 0, 1));
    img.style.objectPosition = cl(P.px, 0, 100) + "% " + cl(P.py, 0, 100) + "%";
    img.style.filter = "blur(" + cl(P.blur, 0, 12) + "px) saturate(" + cl(P.sat, 0, 2) + ") brightness(" + cl(P.bright, 0.2, 1.6) + ") contrast(" + cl(P.contrast, 0.5, 2) + ")";
    tintEl.style.background = P.tint;
    tintEl.style.opacity = String(cl(P.tintA, 0, 0.9));
    vigEl.style.background = "radial-gradient(120% 90% at 50% 45%, rgba(0,0,0,0) 38%, rgba(0,0,0," + cl(P.vig, 0, 1) * 0.9 + ") 100%)";
    grainEl.style.opacity = String(cl(P.grain, 0, 0.6));
    var bg = $("#bg");
    if (bg) { bg.style.mixBlendMode = P.on ? P.blend : "normal"; bg.style.opacity = P.on ? String(cl(P.fxOpacity, 0, 1)) : "1"; }
    var tag = $("#wallSrcTag");
    if (tag) { tag.textContent = SRCKIND; }
    transform();
  }
  function transform() {
    var t = (now() - t0) / 1000;
    var k = P.ken ? cl(P.kenSpeed, 0, 1) : 0;
    var s = cl(P.zoom, 1, 1.8) + (k ? Math.sin(t * 0.12 * (0.4 + k)) * 0.02 * (0.5 + k) : 0);
    var dx = (P.parallax ? pxx * cl(P.parAmt, 0, 40) : 0) + (k ? Math.sin(t * 0.09 * (0.4 + k)) * 8 * k : 0);
    var dy = (P.parallax ? pyy * cl(P.parAmt, 0, 40) : 0) + (k ? Math.cos(t * 0.07 * (0.4 + k)) * 6 * k : 0);
    img.style.transform = "translate3d(" + dx.toFixed(2) + "px," + dy.toFixed(2) + "px,0) scale(" + s.toFixed(4) + ")";
  }
  function fmt(k) {
    var v = P[k];
    if (k === "opacity" || k === "vig" || k === "grain" || k === "tintA" || k === "raysAmt" || k === "fxOpacity") { return Math.round(N(v, 0) * 100) + " %"; }
    if (k === "zoom" || k === "sat" || k === "bright" || k === "contrast" || k === "kenSpeed") { return N(v, 0).toFixed(2) + " ×"; }
    if (k === "blur") { return N(v, 0).toFixed(1) + " px"; }
    if (k === "px" || k === "py") { return Math.round(N(v, 0)) + " %"; }
    if (k === "parAmt") { return Math.round(N(v, 0)) + " px"; }
    return String(Math.round(N(v, 0)));
  }
  function sync() {
    $$("[data-w]").forEach(function (el) {
      var k = el.dataset.w;
      if (!(k in P)) { return; }
      if (el.type === "checkbox") { el.checked = !!P[k]; }
      else if (el !== D.activeElement) { el.value = P[k]; }
    });
    $$("[data-wv]").forEach(function (el) { var k = el.dataset.wv; if (k in P) { el.textContent = fmt(k); } });
    var b = $("#wallb");
    if (b) { b.classList.toggle("on", !!P.on); }
  }

  /* ── couche FX : poussière + rayons ── */
  var parts = [], raf = 0, lastF = 0, running = false, Wd = 0, Hd = 0;
  function resizeFx() {
    var d = Math.min(W.devicePixelRatio || 1, 1.3);
    Wd = W.innerWidth; Hd = W.innerHeight;
    fx.width = Math.round(Wd * d); fx.height = Math.round(Hd * d);
    if (ctx) { ctx.setTransform(d, 0, 0, d, 0, 0); }
    seed();
  }
  function seed() {
    var n = Math.round(cl(P.dustAmt, 0, 140));
    parts = [];
    for (var i = 0; i < n; i++) {
      parts.push({ x: Math.random() * Wd, y: Hd * (0.55 + Math.random() * 0.45), r: 0.6 + Math.random() * 2.6, vx: -(0.25 + Math.random() * 1.5), vy: -(0.05 + Math.random() * 0.35), a: 0.06 + Math.random() * 0.3, ph: Math.random() * 6.28 });
    }
  }
  function drawFx(t) {
    if (!ctx) { return; }
    ctx.clearRect(0, 0, Wd, Hd);
    if (!P.on) { return; }
    if (P.rays && N(P.raysAmt, 0) > 0.01) {
      var amt = cl(P.raysAmt, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var r = 0; r < 4; r++) {
        var ox = Wd * (0.30 + r * 0.075) + Math.sin(t * 0.07 + r) * 16;
        var g = ctx.createLinearGradient(ox, 0, ox + Wd * 0.10, Hd * 0.78);
        g.addColorStop(0, "rgba(255,246,218," + (0.16 * amt).toFixed(3) + ")");
        g.addColorStop(1, "rgba(255,246,218,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(ox - 26, 0); ctx.lineTo(ox + 42, 0);
        ctx.lineTo(ox + Wd * 0.14, Hd * 0.8); ctx.lineTo(ox + Wd * 0.03, Hd * 0.8);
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
  }
  function loop() {
    if (!running) { return; }
    raf = requestAnimationFrame(loop);
    var t = now();
    if (t - lastF < 33) { return; }
    lastF = t;
    transform();
    drawFx((t - t0) / 1000);
  }
  function start() { if (running) { return; } running = true; lastF = 0; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  /* ── export ── */
  function exportPng() {
    if (!SRC) { toast("err", "Aucune image à exporter"); return; }
    var im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = function () {
      try {
        var cw = 1920, ch = 1080;
        var cv = D.createElement("canvas"); cv.width = cw; cv.height = ch;
        var c = cv.getContext("2d");
        var sc = Math.max(cw / im.width, ch / im.height) * cl(P.zoom, 1, 1.8);
        var dw = im.width * sc, dh = im.height * sc;
        var dx = (cw - dw) * (cl(P.px, 0, 100) / 100), dy = (ch - dh) * (cl(P.py, 0, 100) / 100);
        c.filter = "blur(" + cl(P.blur, 0, 12) + "px) saturate(" + cl(P.sat, 0, 2) + ") brightness(" + cl(P.bright, 0.2, 1.6) + ") contrast(" + cl(P.contrast, 0.5, 2) + ")";
        c.drawImage(im, dx, dy, dw, dh);
        c.filter = "none";
        c.globalAlpha = cl(P.tintA, 0, 0.9); c.fillStyle = P.tint; c.fillRect(0, 0, cw, ch); c.globalAlpha = 1;
        var g = c.createRadialGradient(cw / 2, ch * 0.45, ch * 0.25, cw / 2, ch * 0.45, ch * 0.95);
        g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0," + (cl(P.vig, 0, 1) * 0.9).toFixed(2) + ")");
        c.fillStyle = g; c.fillRect(0, 0, cw, ch);
        var url = cv.toDataURL("image/png");
        var a = D.createElement("a"); a.href = url; a.download = "mecadata-fond-rallye.png";
        D.body.appendChild(a); a.click(); a.remove();
        toast("ok", "Fond exporté", "PNG 1920×1080 avec vos réglages.");
      } catch (e) { toast("err", "Export impossible", "Image protégée par le navigateur."); }
    };
    im.onerror = function () { toast("err", "Export impossible", "Image illisible."); };
    im.src = SRC;
  }

  /* ── chargement de la source ── */
  function probe(list, i, done) {
    if (i >= list.length) { done(null); return; }
    var im = new Image();
    im.onload = function () { done(list[i]); };
    im.onerror = function () { probe(list, i + 1, done); };
    im.src = list[i];
  }
  function loadSource() {
    getImg().then(function (data) {
      if (data) { apply(data, "importée"); return; }
      probe(LOCAL, 0, function (found) {
        if (found) { apply(found, "fichier local"); }
        else { apply(FALLBACK, "illustration"); }
      });
    });
  }

  /* ── interactions ── */
  function set(k, v) {
    P[k] = v;
    if (k === "dustAmt") { seed(); }
    paint(); sync(); saveCfg();
  }
  function bindEvents() {
    D.addEventListener("input", function (ev) {
      var t = ev.target;
      if (!t || !t.dataset || !t.dataset.w) { return; }
      var k = t.dataset.w;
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
      if (!t || !t.dataset || !t.dataset.w) { return; }
      var k = t.dataset.w;
      if (!(k in P)) { return; }
      if (t.tagName === "SELECT") { set(k, t.value); }
    });
    D.addEventListener("click", function (ev) {
      var el = ev.target.closest ? ev.target.closest("[data-wact]") : null;
      if (!el) { return; }
      var a = el.dataset.wact;
      if (a === "import") { fileInp.click(); return; }
      if (a === "export") { exportPng(); return; }
      if (a === "remove") { delImg().then(function () { probe(LOCAL, 0, function (f) { apply(f || FALLBACK, f ? "fichier local" : "illustration"); toast("info", "Image par défaut rétablie"); }); }); return; }
      if (a === "reset") { Object.keys(DEF).forEach(function (k) { P[k] = DEF[k]; }); seed(); paint(); sync(); saveCfg(); toast("info", "Réglages réinitialisés"); return; }
      if (a === "random") {
        var R = Math.random;
        P.zoom = 1 + R() * 0.5; P.px = 25 + R() * 50; P.py = 30 + R() * 45;
        P.sat = 0.7 + R() * 0.8; P.bright = 0.6 + R() * 0.6; P.contrast = 0.9 + R() * 0.6;
        P.vig = 0.2 + R() * 0.6; P.grain = R() * 0.35; P.tintA = R() * 0.5;
        P.kenSpeed = 0.15 + R() * 0.6; P.dustAmt = Math.round(20 + R() * 100);
        P.raysAmt = 0.2 + R() * 0.7;
        seed(); paint(); sync(); saveCfg(); toast("info", "Variation appliquée"); return;
      }
      if (a === "preset") {
        var ps = PRESETS[el.dataset.n];
        if (ps) { Object.keys(ps).forEach(function (k) { P[k] = ps[k]; }); seed(); paint(); sync(); saveCfg(); toast("ok", "Preset « " + el.dataset.n + " »"); }
        return;
      }
    });
    W.addEventListener("pointermove", function (ev) {
      if (!P.parallax) { return; }
      pxx = (ev.clientX / Math.max(1, W.innerWidth) - 0.5) * -2;
      pyy = (ev.clientY / Math.max(1, W.innerHeight) - 0.5) * -2;
    }, { passive: true });
    W.addEventListener("deviceorientation", function (ev) {
      if (!P.parallax || ev.gamma == null) { return; }
      pxx = cl(ev.gamma / 30, -1, 1); pyy = cl((ev.beta - 45) / 40, -1, 1);
    }, { passive: true });
    W.addEventListener("resize", deb(function () { resizeFx(); }, 200));
    D.addEventListener("visibilitychange", function () { if (D.hidden) { stop(); } else { start(); } });
    if (W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches) { P.ken = false; P.dust = false; }
  }

  /* ── intégration au module Studio ── */
  var pending = false;
  function injectStudio() {
    var host = $("#view .ctrl");
    if (!host) { return; }
    if (host.querySelector("#wallStudio")) { return; }
    var box = D.createElement("div");
    box.className = "csec";
    box.id = "wallStudio";
    box.innerHTML = "<label class='lb'>Fond d'écran photo · rallye</label>" + panelHTML();
    host.appendChild(box);
    sync();
  }
  function watch() {
    if (!W.MutationObserver) { setInterval(injectStudio, 1200); return; }
    var v = $("#view");
    if (!v) { setTimeout(watch, 600); return; }
    var mo = new MutationObserver(function () {
      if (pending) { return; }
      pending = true;
      requestAnimationFrame(function () { pending = false; try { injectStudio(); } catch (e) {} });
    });
    mo.observe(v, { childList: true, subtree: true });
    injectStudio();
  }

  /* ── démarrage ── */
  function boot() {
    build();
    resizeFx();
    bindEvents();
    paint();
    sync();
    loadSource();
    start();
    watch();
    W.MD_WALL = {
      state: function () { return P; },
      set: set,
      apply: apply,
      importImage: function () { fileInp.click(); },
      exportPng: exportPng,
      presets: PRESETS,
      source: function () { return { kind: SRCKIND, length: SRC.length }; }
    };
  }
  if (D.readyState === "loading") { D.addEventListener("DOMContentLoaded", boot); } else { boot(); }
})();
