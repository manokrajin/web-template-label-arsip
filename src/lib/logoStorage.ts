const DB_NAME = 'bulog-label-db';
const DB_VERSION = 1;
const STORE_NAME = 'logos';
const LOGO_KEY = 'active-logo';

const ACCEPTED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/svg+xml',
]);

const ACCEPTED_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.svg'];

let memoryFallbackBlob: Blob | null = null;

export function isValidLogoFile(file: File): boolean {
  if (ACCEPTED_MIME_TYPES.has(file.type)) {
    return true;
  }
  const lowerName = file.name.toLowerCase();
  return ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
}

function openLogoDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB is not available'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

export async function saveLogoFile(file: File): Promise<string> {
  if (!isValidLogoFile(file)) {
    throw new Error('Format logo harus PNG, JPG, atau SVG.');
  }

  memoryFallbackBlob = file;

  try {
    const db = await openLogoDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(file, LOGO_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to save logo'));
    });
    db.close();
  } catch {
    // Fallback to in-memory blob if IndexedDB is blocked or unavailable
  }

  return URL.createObjectURL(file);
}

export async function loadLogoUrl(): Promise<string | null> {
  try {
    const db = await openLogoDatabase();
    const blob = await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(LOGO_KEY);
      req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
      req.onerror = () => reject(req.error ?? new Error('Failed to load logo'));
    });
    db.close();

    if (blob) {
      memoryFallbackBlob = blob;
      return URL.createObjectURL(blob);
    }
  } catch {
    // Fallback to in-memory blob
  }

  return memoryFallbackBlob ? URL.createObjectURL(memoryFallbackBlob) : null;
}

export async function clearLogoFile(): Promise<void> {
  memoryFallbackBlob = null;

  try {
    const db = await openLogoDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(LOGO_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to clear logo'));
    });
    db.close();
  } catch {
    // Ignore IndexedDB errors when clearing
  }
}
