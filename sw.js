/* ============================================
   HisaabAI Service Worker
   Push notification support + basic offline cache
   ============================================ */

const CACHE_NAME = 'hisaabai-v2';
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/css/style.css',
    '/css/onboarding.css',
    '/js/config.js',
    '/js/i18n.js',
    '/js/icons.js',
    '/js/store.js',
    '/js/ai-engine.js',
    '/js/ai-insights.js',
    '/js/alerts.js',
    '/js/cash-drawer.js',
    '/js/voice-entry.js',
    '/js/dashboard.js',
    '/js/history.js',
    '/js/khata.js',
    '/js/transactions.js',
    '/js/customers.js',
    '/js/reports.js',
    '/js/onboarding.js',
    '/js/app.js',
    '/manifest.json'
];

// Install — cache static assets
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
    );
    self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        )
    );
    self.clients.claim();
});

// Fetch — serve from cache, fallback to network
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request).catch(() => {
                // Offline fallback for navigation
                if (event.request.mode === 'navigate') {
                    return caches.match('/index.html');
                }
            });
        })
    );
});

// Listen for notification messages from main thread
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
        self.registration.showNotification(event.data.title, {
            body: event.data.body,
            icon: '/icons/icon-192.png',
            badge: '/icons/icon-192.png',
            vibrate: [100, 50, 100]
        });
    }
});

// Handle notification click
self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        self.clients.matchAll({ type: 'window' }).then(clients => {
            if (clients.length > 0) {
                clients[0].focus();
            } else {
                self.clients.openWindow('/');
            }
        })
    );
});
