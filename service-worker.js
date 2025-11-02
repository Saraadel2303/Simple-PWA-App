const cacheName = "employee-PWA-v3";
const cachesFiles = [
    "/",
    "/home.html",
    "/task2.js",
    "/manifest.json",
    "/icon/iti-logo-16.png",
    "/icon/iti-logo-48.png",
    "/icon/iti-logo-64.png",
    "/icon/iti-logo-72.png",
    "/icon/iti-logo-96.png"
];

self.addEventListener("install", (event) => {
    console.log("installed");
    self.skipWaiting();
    event.waitUntil(
        caches.open(cacheName).then(cache => {
            return cache.addAll(cachesFiles);
        })
    );
});

self.addEventListener("activate", (event) => {
    console.log("activated");
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys.filter(key => key !== cacheName).map(key => caches.delete(key))
            );
        })
    );
});

self.addEventListener("fetch", (event) => {
    console.log("request send to:", event.request.url);
    event.respondWith(
        caches.match(event.request.url).then(res => res || fetch(event.request.url))
    );
});
