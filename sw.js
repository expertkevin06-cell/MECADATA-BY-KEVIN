/* MECADATA-BY-KEVIN — service worker v6 : réseau d'abord pour le code,
   cache long pour le fond d'écran, purge des versions antérieures. */
"use strict";
var VERSION = "mbk-v6";
var CORE = ["./", "./index.html", "./manifest.webmanifest", "./js/data.js", "./js/app.js", "./js/pwa.js", "./js/wall.js", "./icons/icon.svg"];
var OPTIONAL = ["./assets/wallpaper.jpg", "./assets/wallpaper.png", "./assets/wallpaper.webp"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(VERSION).then(function (c) {
      return Promise.all(CORE.map(function (u) { return c.add(new Request(u, { cache: "reload" })).catch(function () {}); }))
        .then(function () {
          return Promise.all(OPTIONAL.map(function (u) { return c.add(new Request(u, { cache: "reload" })).catch(function () {}); }));
        });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== VERSION) { return caches.delete(k); } }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") { return; }
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) { return; }

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(function (r) {
        var copy = r.clone();
        caches.open(VERSION).then(function (c) { c.put("./index.html", copy); });
        return r;
      }).catch(function () {
        return caches.match("./index.html").then(function (r) { return r || new Response("Hors ligne", { status: 503 }); });
      })
    );
    return;
  }

  var isCode = /\.js(\?|$)/.test(url.pathname) || /\.html?(\?|$)/.test(url.pathname) || url.pathname.indexOf("/js/") > -1;
  if (isCode) {
    e.respondWith(
      fetch(req).then(function (r) {
        if (r && r.status === 200 && r.type === "basic") {
          var copy = r.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return r;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || new Response("", { status: 503 }); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) { return hit; }
      return fetch(req).then(function (r) {
        if (r && r.status === 200 && r.type === "basic") {
          var copy = r.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return r;
      }).catch(function () { return new Response("", { status: 404 }); });
    })
  );
});

self.addEventListener("message", function (e) { if (e.data === "skipWaiting") { self.skipWaiting(); } });
