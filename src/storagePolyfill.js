// Polyfills the `window.storage` key/value API the app expects
// (get/set/delete backed by localStorage) so it can run as a normal
// browser app instead of its original hosting platform.
const ns = (key, shared) => (shared ? `shared:${key}` : `local:${key}`);

if (!window.storage) {
  window.storage = {
    async get(key, shared) {
      const raw = localStorage.getItem(ns(key, shared));
      return raw == null ? null : { value: raw };
    },
    async set(key, value, shared) {
      localStorage.setItem(ns(key, shared), value);
      return true;
    },
    async delete(key, shared) {
      localStorage.removeItem(ns(key, shared));
      return true;
    },
  };
}
