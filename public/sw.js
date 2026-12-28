// Aucune mise en cache : aucune donnée privée n'est conservée sur l'appareil.
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => new Response('<meta charset="utf-8"><body style="background:#000;color:#fff;font:18px system-ui;padding:40px">Pas de connexion Internet. Reconnectez-vous puis réessayez.', { headers: { 'Content-Type': 'text/html' } })))
})
