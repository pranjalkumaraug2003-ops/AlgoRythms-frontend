// Safe localStorage helpers.
//
// Reading JSON straight out of localStorage with JSON.parse throws if the
// stored value is ever corrupt or truncated. When that parse runs inside a
// component's render / useState initializer, the throw white-screens the whole
// page. These helpers parse defensively and self-heal by dropping bad values.

export function getStoredJSON(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch {
    // Corrupt value — remove it so we don't keep crashing on the same data.
    try { localStorage.removeItem(key); } catch { /* ignore */ }
    return fallback;
  }
}

// The signed-in user object stored under "currentUser" (or null).
export function getStoredUser() {
  return getStoredJSON("currentUser", null);
}
