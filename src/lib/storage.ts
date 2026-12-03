const NS = "akh_";
export const STORAGE_VERSION = "1.0.0";

export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = window.localStorage.getItem(NS + key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown): void {
    try {
      window.localStorage.setItem(NS + key, JSON.stringify(value));
    } catch {
      // Ignore private browsing or quota errors
    }
  },
  remove(key: string): void {
    try {
      window.localStorage.removeItem(NS + key);
    } catch {
      // Ignore
    }
  },
  clearAll(): void {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const k = window.localStorage.key(i);
        if (k && k.startsWith(NS)) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach((k) => window.localStorage.removeItem(k));
    } catch {
      // Ignore
    }
  },
};

export const sessionStore = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = window.sessionStorage.getItem(NS + key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown): void {
    try {
      window.sessionStorage.setItem(NS + key, JSON.stringify(value));
    } catch {
      // Ignore
    }
  },
  remove(key: string): void {
    try {
      window.sessionStorage.removeItem(NS + key);
    } catch {
      // Ignore
    }
  },
};
