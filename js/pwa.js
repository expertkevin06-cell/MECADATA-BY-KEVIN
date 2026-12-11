/* MECADATA-BY-KEVIN — couche PWA : icônes, installation, service worker, état réseau. */
"use strict";
(function () {
  var D = document, W = window;
  var BOLT = [[0.615, 0.055], [0.270, 0.545], [0.470, 0.545], [0.385, 0.945], [0.745, 0.415], [0.535, 0.415], [0.690, 0.055]];
  var SIZES = [["favicon-16", 16, false], ["favicon-32", 32, false], ["apple", 180, true], ["icon-192", 192, false], ["icon-512", 512, false], ["mask-192", 192, true], ["mask-512", 512, true]];
  var isWeb = /^https?:$/.test(location.protocol);
  var GEN = {}, deferred = null, installed = false, reg = null;

  function idle(f, ms) { if (W.requestIdleCallback) { requestIdleCallback(function () { f(); }, { timeout: ms || 2500 }); } else { setTimeout(f, ms || 500); } }
  function draw(c, s, mask) {
    c.clearRect(0, 0, s, s); c.save();
    if (!mask) {
      var r = s * 0.22;
      c.beginPath();
      c.moveTo(r, 0); c.lineTo(s - r, 0); c.quadraticCurveTo(s, 0, s, r);
      c.lineTo(s, s - r); c.quadraticCurveTo(s, s, s - r, s);
      c.lineTo(r, s); c.quadraticCurveTo(0, s, 0, s - r);
      c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0);
      c.closePath(); c.clip();
    }
    var bg = c.createRadialGradient(s * 0.42, s * 0.34, 0, s * 0.42, s * 0.34, s * 0.95);
    bg.addColorStop(0, "#131C2B"); bg.addColorStop(1, "#07090F");
    c.fillStyle = bg; c.fillRect(0, 0, s, s);
    c.strokeStyle = "rgba(34,211,238,.26)"; c.lineWidth = Math.max(1, s * 0.008);
    c.beginPath(); c.arc(s * 0.5, s * 0.5, s * 0.44, 0, Math.PI * 2); c.stroke();
    var k = mask ? 0.66 : 0.86;
    var pts = BOLT.map(function (p) { return [(0.5 + (p[0] - 0.5) * k) * s, (0.5 + (p[1] - 0.5) * k) * s]; });
    function path() { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) { c.lineTo(pts[i][0], pts[i][1]); } c.closePath(); }
    c.save(); c.shadowColor = "rgba(255,176,32,.85)"; c.shadowBlur = s * 0.09; path(); c.fillStyle = "#FFB020"; c.fill(); c.restore();
    var g = c.createLinearGradient(0, s * 0.06, 0, s * 0.94);
    g.addColorStop(0, "#FFE9A8"); g.addColorStop(0.45, "#FFD84D"); g.addColorStop(1, "#FFB020");
    path(); c.fillStyle = g; c.fill();
    c.strokeStyle = "rgba(255,233,168,.5)"; c.lineWidth = Math.max(1, s * 0.008); path(); c.stroke();
    c.restore();
  }
  function make(s, mask) {
    try { var cv = D.createElement("canvas"); cv.width = cv.height = s; var cx = cv.getContext("2d"); if (!cx) { return null; } draw(cx, s, mask); return cv.toDataURL("image/png"); }
    catch (e) { return null; }
  }
  function link(rel, href, ex) { var l = D.createElement("link"); l.rel = rel; l.href = href; if (ex) { Object.keys(ex).forEach(function (k) { l.setAttribute(k, ex[k]); }); } D.head.appendChild(l); }
  function meta(n, v) { var m = D.querySelector("meta[name='" + n + "']"); if (!m) { m = D.createElement("meta"); m.name = n; D.head.appendChild(m); } m.content = v; }
  function probe(src, ko) { var im = new Image(); im.onerror = ko; im.src = src + "?p=" + Date.now(); }
  function icons() {
    SIZES.forEach(function (f) { var u = make(f[1], f[2]); if (u) { GEN[f[0]] = u; } });
    meta("theme-color", "#07090F");
    meta("application-name", "MECADATA-BY-KEVIN");
    meta("apple-mobile-web-app-title", "MECADATA-BY-KEVIN");
    probe("icons/icon.svg", function () { if (GEN["favicon-32"]) { link("icon", GEN["favicon-32"], { type: "image/png", sizes: "32x32" }); } });
    probe("icons/icon.svg", function () { if (GEN["apple"]) { link("apple-touch-icon", GEN["apple"], { sizes: "180x180" }); } });
    if (GEN["icon-192"] && GEN["icon-512"]) {
      var mf = {
        id: "/mecadata-by-kevin", name: "MECADATA-BY-KEVIN", short_name: "MECADATA", lang: "fr-FR",
        start_url: "./index.html", scope: "./", display: "standalone", orientation: "any",
        background_color: "#07090F", theme_color: "#07090F",
        description: "Base technique automobile : motorisations réelles, pannes, rappels, TSB et plans d'entretien jusqu'à 200 000 km.",
        icons: [
          { src: GEN["icon-192"], sizes: "192x192", type: "image/png", purpose: "any" },
          { src: GEN["icon-512"], sizes: "512x512", type: "image/png", purpose: "any" },
          { src: GEN["mask-512"], sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      };
      try { link("manifest", URL.createObjectURL(new Blob([JSON.stringify(mf)], { type: "application/manifest+json" }))); } catch (e) {}
    }
    var boot = D.querySelector("#boot svg");
    if (boot && GEN["icon-192"]) {
      var img = D.createElement("img");
      img.src = GEN["icon-192"]; img.alt = ""; img.width = 62; img.height = 62;
      img.style.borderRadius = "16px"; img.style.boxShadow = "0 0 36px rgba(255,176,32,.45)";
      if (boot.parentNode) { boot.parentNode.replaceChild(img, boot); }
    }
  }
  function status() {
    var el = D.getElementById("stPwa");
    if (!el) { return; }
    var off = navigator.onLine === false;
    el.style.color = off ? "#FB7185" : "#34D399";
    el.textContent = off ? "HORS LIGNE" : installed ? "INSTALLÉE" : deferred ? "INSTALLABLE" : !isWeb ? "APK / LOCAL" : reg ? "PWA ACTIVE" : "NAVIGATEUR";
  }
  function btnState() { var b = D.getElementById("installb"); if (!b) { return; } b.hidden = !deferred || installed; b.classList.toggle("on", !!deferred && !installed); }
  function installBtn() {
    var b = D.getElementById("installb");
    if (!b) { return; }
    b.addEventListener("click", function () {
      if (!deferred) { return; }
      try {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; btnState(); status(); }).catch(function () { deferred = null; btnState(); status(); });
      } catch (e) { deferred = null; btnState(); status(); }
    });
  }
  function notify(reg2) {
    var box = D.getElementById("ts");
    if (!box || D.getElementById("pwaUp")) { return; }
    var el = D.createElement("div");
    el.className = "to info"; el.id = "pwaUp";
    el.innerHTML = "<svg class='ic'><use href='#i-reset'/></svg><div style='flex:1;min-width:0'><b>Mise à jour disponible</b><p>Une nouvelle version est en cache.</p></div><button class='btn xs pri' id='pwaGo' type='button'>ACTIVER</button>";
    box.appendChild(el);
    var go = D.getElementById("pwaGo");
    if (go) { go.addEventListener("click", function () { try { if (reg2.waiting) { reg2.waiting.postMessage("skipWaiting"); } } catch (e) {} setTimeout(function () { location.reload(); }, 220); }); }
  }
  function sw() {
    if (!isWeb || !("serviceWorker" in navigator)) { status(); return; }
    navigator.serviceWorker.register("sw.js", { scope: "./" }).then(function (r) {
      reg = r; status();
      if (r.waiting) { notify(r); }
      r.addEventListener("updatefound", function () {
        var nw = r.installing;
        if (!nw) { return; }
        nw.addEventListener("statechange", function () { if (nw.state === "installed" && navigator.serviceWorker.controller) { notify(r); } });
      });
    }).catch(function () { reg = null; status(); });
    navigator.serviceWorker.addEventListener("controllerchange", function () { status(); });
  }
  function standalone() {
    try {
      installed = (W.matchMedia && W.matchMedia("(display-mode: standalone)").matches) || W.navigator.standalone === true;
      if (W.matchMedia) {
        var mq = W.matchMedia("(display-mode: standalone)");
        if (mq.addEventListener) { mq.addEventListener("change", function (e) { installed = e.matches; btnState(); status(); }); }
      }
    } catch (e) {}
  }
  W.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; btnState(); status(); });
  W.addEventListener("appinstalled", function () { deferred = null; installed = true; btnState(); status(); });
  W.addEventListener("online", status);
  W.addEventListener("offline", status);
  W.MD_PWA = { icons: GEN, status: status, isWeb: isWeb };
  function boot() {
    standalone(); installBtn(); status();
    idle(icons, 1800);
    idle(sw, 2200);
    setTimeout(status, 2400);
  }
  if (D.readyState === "loading") { D.addEventListener("DOMContentLoaded", boot); } else { boot(); }
  W.__S.pwa = true;
})();
