self.addEventListener("push", (event) => {
  let data = { title: "The List", body: "New spot added!" };
  if (event.data) {
    try {
      data = event.data.json();
    } catch {
      data.body = event.data.text();
    }
  }

  event.waitUntil(
    self.registration.showNotification(data.title || "The List", {
      body: data.body || "New spot added!",
      tag: "the-list-new-spot",
      renotify: true,
      data: { url: "./" }
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      if (list.length > 0) return list[0].focus();
      return clients.openWindow("./");
    })
  );
});
