/**
 * Service worker untuk PWA.
 * - Mendukung push notifications (isi body/icon sesuai kebutuhan).
 * - Untuk offline caching, pertimbangkan Serwist/Workbox.
 */
self.addEventListener("push", function (event) {
  if (event.data) {
    try {
      const data = event.data.json();
      const options = {
        body: data.body ?? "",
        icon: data.icon ?? "/icon",
        badge: data.badge ?? "/icon",
        vibrate: [100, 50, 100],
        data: { url: data.url ?? "/", ...data.data },
      };
      event.waitUntil(self.registration.showNotification(data.title ?? "Notifikasi", options));
    } catch {
      event.waitUntil(
        self.registration.showNotification("Notifikasi", { body: event.data?.text() ?? "" })
      );
    }
  }
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const url = event.notification.data?.url ?? "/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (clientList) {
      for (const client of clientList) {
        if (client.url.includes(self.registration.scope) && "focus" in client) {
          client.navigate(url);
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(url);
    })
  );
});
