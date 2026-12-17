type StorageEntry = {
  value: string | null;
  pending: boolean;
};

function createBrowserStorage(kind: "localStorage" | "sessionStorage") {
  const memory = new Map<string, StorageEntry>();

  function write(key: string, value: string | null) {
    try {
      const storage = window[kind];
      if (value === null) {
        storage.removeItem(key);
      } else {
        storage.setItem(key, value);
      }
      memory.set(key, { value, pending: false });
    } catch {
      memory.set(key, { value, pending: true });
    }
  }

  return {
    getItem(key: string): string | null {
      const cached = memory.get(key);
      // A failed write or deletion is newer than the value in browser storage.
      if (cached?.pending) {
        return cached.value;
      }

      try {
        const value = window[kind].getItem(key);
        memory.set(key, { value, pending: false });
        return value;
      } catch {
        return cached?.value ?? null;
      }
    },
    setItem(key: string, value: string) {
      write(key, value);
    },
    removeItem(key: string) {
      write(key, null);
    },
  };
}

export const safeLocalStorage = createBrowserStorage("localStorage");
export const safeSessionStorage = createBrowserStorage("sessionStorage");
