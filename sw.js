// moonflute.github.io 는 모든 프로젝트 사이트가 같은 origin → 캐시 이름·정리 로직은 반드시 이 앱 전용이어야 함
const CACHE_PREFIX = 'antibiotics-v2-';
const CACHE_NAME = CACHE_PREFIX + 'v3';

const urlsToCache = [
    './',
    './index.html',
    './manifest.json',
    './css/style.css',
    './js/data.js',
    './js/app.js',
    './icons/icon.svg',
    'https://d3js.org/d3.v7.min.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            // 다른 GitHub Pages 프로젝트 캐시는 건드리지 않음 (접두사 일치·이전 버전만 삭제)
            return Promise.all(
                cacheNames
                    .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            );
        })
    );
    self.clients.claim();
});
