/* MECADATA-BY-KEVIN — PWA : icônes, installation, service worker, fond photo. */
"use strict";
(function () {
  var D = document, W = window;
  var BOLT = [[0.615, 0.055], [0.270, 0.545], [0.470, 0.545], [0.385, 0.945], [0.745, 0.415], [0.535, 0.415], [0.690, 0.055]];
  var isWeb = /^https?:$/.test(location.protocol);
  var GEN = {}, deferred = null, installed = false, reg = null;

  function idle(f, ms) { if (W.requestIdleCallback) { requestIdleCallback(function () { f(); }, { timeout: ms || 2000 }); } else { setTimeout(f, ms || 400); } }

  function loadWall() {
    if (D.getElementById("mbkwall")) { return; }
    var s = D.createElement("script");
    s.id = "mbkwall";
    s.src = "js/wall.js?v=6";
    s.async = false;
    s.onerror = function () { try { W.__ERR.push({ m: "Chargement impossible : js/wall.js", s: "wall.js", l: 0, c: 0 }); } catch (e) {} };
    D.body.appendChild(s);
  }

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
    c.strokeStyle = "rgba(27,79,216,.45)"; c.lineWidth = Math.max(1, s * 0.012);
    c.beginPath(); c.arc(s * 0.5, s * 0.5, s * 0.44, 0, Math.PI * 2); c.stroke();
    var k = mask ? 0.66 : 0.86;
    var pts = BOLT.map(function (p) { return [(0.5 + (p[0] - 0.5) * k) * s, (0.5 + (p[1] - 0.5) * k) * s]; });
    function path() { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) { c.lineTo(pts[i][0], pts[i][1]); } c.closePath(); }
    c.save(); c.shadowColor = "rgba(225,29,46,.8)"; c.shadowBlur = s * 0.09; path(); c.fillStyle = "#E11D2E"; c.fill(); c.restore();
    var g = c.createLinearGradient(0, s * 0.06, s, s * 0.94);
    g.addColorStop(0, "#1B4FD8"); g.addColorStop(0.48, "#F2F5F8"); g.addColorStop(1, "#E11D2E");
    path(); c.fillStyle = g; c.fill();
    c.restore();
  }
  function make(s, mask) { try { var cv = D.createElement("canvas"); cv.width = cv.height = s; var cx = cv.getContext("2d"); if (!cx) { return null; } draw(cx, s, mask); return cv.toDataURL("image/png"); } catch (e) { return null; } }
  function link(rel, href, ex) { var l = D.createElement("link"); l.rel = rel; l.href = href; if (ex) { Object.keys(ex).forEach(function (k) { l.setAttribute(k, ex[k]); }); } D.head.appendChild(l); }

  function icons() {
    GEN["192"] = make(192, false); GEN["512"] = make(512, false); GEN["mask"] = make(512, true); GEN["apple"] = make(180, true);
    if (GEN["apple"]) { link("apple-touch-icon", GEN["apple"], { sizes: "180x180" }); }
    if (GEN["192"] && GEN["512"]) {
      var mf = { id: "/mecadata-by-kevin", name: "MECADATA-BY-KEVIN", short_name: "MECADATA", lang: "fr-FR", start_url: "./index.html", scope: "./", display: "standalone", background_color: "#07090F", theme_color: "#07090F", icons: [{ src: GEN["192"], sizes: "192x192", type: "image/png", purpose: "any" }, { src: GEN["512"], sizes: "512x512", type: "image/png", purpose: "any" }, { src: GEN["mask"], sizes: "512x512", type: "image/png", purpose: "maskable" }] };
      try { link("manifest", URL.createObjectURL(new Blob([JSON.stringify(mf)], { type: "application/manifest+json" }))); } catch (e) {}
    }
    var boot = D.querySelector("#boot svg");
    if (boot && GEN["192"]) { var img = D.createElement("img"); img.src = GEN["192"]; img.alt = ""; img.width = 62; img.height = 62; img.style.borderRadius = "16px"; if (boot.parentNode) { boot.parentNode.replaceChild(img, boot); } }
  }

  function status() {
    var el = D.getElementById("stPwa"); if (!el) { return; }
    var off = navigator.onLine === false;
    el.style.color = off ? "#FB7185" : "#34D399";
    el.textContent = off ? "HORS LIGNE" : installed ? "INSTALLÉE" : deferred ? "INSTALLABLE" : !isWeb ? "APK / LOCAL" : reg ? "PWA ACTIVE" : "NAVIGATEUR";
  }
  function btnState() { var b = D.getElementById("installb"); if (!b) { return; } b.hidden = !deferred || installed; b.classList.toggle("on", !!deferred && !installed); }
  function installBtn() {
    var b = D.getElementById("installb"); if (!b) { return; }
    b.addEventListener("click", function () {
      if (!deferred) { return; }
      try { deferred.prompt(); deferred.userChoice.then(function () { deferred = null; btnState(); status(); }).catch(function () { deferred = null; btnState(); status(); }); }
      catch (e) { deferred = null; btnState(); status(); }
    });
  }
  function sw() {
    if (!isWeb || !("serviceWorker" in navigator)) { status(); return; }
    navigator.serviceWorker.register("sw.js", { scope: "./" }).then(function (r) { reg = r; status(); }).catch(function () { reg = null; status(); });
  }
  function standalone() { try { installed = (W.matchMedia && W.matchMedia("(display-mode: standalone)").matches) || W.navigator.standalone === true; } catch (e) {} }

  W.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; btnState(); status(); });
  W.addEventListener("appinstalled", function () { deferred = null; installed = true; btnState(); status(); });
  W.addEventListener("online", status);
  W.addEventListener("offline", status);

  function boot() {
    standalone(); installBtn(); status();
    loadWall();
    idle(icons, 1500);
    idle(sw, 2000);
    setTimeout(status, 2200);
  }
  if (D.readyState === "loading") { D.addEventListener("DOMContentLoaded", boot); } else { boot(); }
  W.__S = W.__S || {};
  W.__S.pwa = true;
})();
