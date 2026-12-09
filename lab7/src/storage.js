export function readStorage(key, fallback) {
    try {
        const stored = localStorage.getItem(key);
        return stored === null ? fallback : JSON.parse(stored);
    }
    catch {
        return fallback;
    }
}
export function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    }
    catch {
        // State is still available for the current page session.
    }
}
