var CACHE="rae-game-v14";
var ASSETS=["/game/","/game/index.html","/game/manifest.json","/game/icon-192.png","/game/icon-512.png","/art/watch-snow.jpg","/art/hero-trio-pip.jpg","/art/pip-oak.jpg","/art/listen-cozy.jpg","/art/moose.jpg","/art/ace.jpg","/art/pip.jpg","/art/rae.jpg","/game/char-rae.png","/game/char-ace.png","/game/char-moose.png","/game/char-pip.png","/game/char-seth.png","/game/char-josh.png","/game/char-teether.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}))});
