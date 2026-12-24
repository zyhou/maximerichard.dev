/**
 * The previous Gatsby site installed a service worker that keeps serving its old pages from the cache.
 * Browsers that still have it fetch this file as an update: it empties the caches, removes itself and
 * reloads the open pages. Keep it for as long as former visitors may come back.
 */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
    const removeItself = async () => {
        for (const key of await caches.keys()) await caches.delete(key);
        await self.registration.unregister();
        for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
    };

    event.waitUntil(removeItself());
});
