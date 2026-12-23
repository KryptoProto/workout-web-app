// Shows reminders and opens the right tab when one is tapped. Pages are never cached here.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let m = {};
  try { m = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(m.title || "Workout", { body: m.body || "", icon: "apple-touch-icon.png", tag: m.title || "workout", data: { tab: m.tab || "today" } }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const tab = e.notification.data.tab;
  e.waitUntil((async () => {
    const [open] = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (open) { open.postMessage({ tab }); return open.focus(); }
    return self.clients.openWindow("/#" + tab);
  })());
});
