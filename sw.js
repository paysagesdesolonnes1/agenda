// Service worker de l'agenda Paysages des Olonnes : il reçoit les rappels, même appli fermée.
// Il ne met rien en cache : l'agenda se charge toujours dans sa dernière version.
self.addEventListener('install', function() { self.skipWaiting(); });
self.addEventListener('activate', function(e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function(e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { titre: 'Rappel', texte: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.titre || 'Rappel', {
    body: d.texte || '', tag: d.tag || undefined, renotify: true,
    icon: 'icon-192.png', badge: 'icon-192.png', data: { url: './' }
  }));
});
self.addEventListener('notificationclick', function(e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(liste) {
    for (var i = 0; i < liste.length; i++) { if ('focus' in liste[i]) return liste[i].focus(); }
    return self.clients.openWindow('./');
  }));
});
