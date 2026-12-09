// Test double for the Umami tracker: records data-umami-event clicks in window.__umamiEvents.
window.__umamiEvents = [];
document.addEventListener(
  "click",
  (event) => {
    const element = event.target.closest("[data-umami-event]");
    if (!element) return;
    const data = {};
    for (const { name, value } of element.attributes) {
      if (name.startsWith("data-umami-event-")) data[name.slice("data-umami-event-".length)] = value;
    }
    window.__umamiEvents.push({ name: element.getAttribute("data-umami-event"), data });
    if (element.href && new URL(element.href).origin !== location.origin) event.preventDefault();
  },
  true,
);
