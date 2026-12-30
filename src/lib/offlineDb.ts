// src/lib/offlineDb.ts

// const DB_NAME = "bmp_offline_db";
// const DB_VERSION = 1;

// export const STORE_API_CACHE = "api_cache";
// export const STORE_SYNC_QUEUE = "sync_queue";

// export type SerializedFormField = {
//   key: string;
//   value: string | Blob;
//   filename?: string;
// };

// export type ApiCacheRecord = {
//   key: string;
//   url: string;
//   data: unknown;
//   cachedAt: number;
// };

// export type SyncQueueStatus = "pending" | "syncing" | "failed";

// export type SyncQueueItem = {
//   id: string;
//   idempotencyKey: string;
//   method: "POST" | "PUT" | "PATCH" | "DELETE";
//   url: string;
//   params?: Record<string, unknown>;
//   bodyType: "json" | "form-data" | "empty";
//   body?: unknown;
//   formFields?: SerializedFormField[];
//   label: string;
//   status: SyncQueueStatus;
//   retryCount: number;
//   lastError?: string | null;
//   createdAt: number;
//   updatedAt: number;
// };

// let dbPromise: Promise<IDBDatabase> | null = null;

// export function isIndexedDbAvailable(): boolean {
//   return typeof window !== "undefined" && "indexedDB" in window;
// }

// export function openOfflineDb(): Promise<IDBDatabase> {
//   if (!isIndexedDbAvailable()) {
//     return Promise.reject(new Error("IndexedDB tidak tersedia di browser ini."));
//   }

//   if (dbPromise) return dbPromise;

//   dbPromise = new Promise((resolve, reject) => {
//     const request = window.indexedDB.open(DB_NAME, DB_VERSION);

//     request.onupgradeneeded = () => {
//       const db = request.result;

//       if (!db.objectStoreNames.contains(STORE_API_CACHE)) {
//         const cacheStore = db.createObjectStore(STORE_API_CACHE, {
//           keyPath: "key",
//         });
//         cacheStore.createIndex("cachedAt", "cachedAt", { unique: false });
//       }

//       if (!db.objectStoreNames.contains(STORE_SYNC_QUEUE)) {
//         const queueStore = db.createObjectStore(STORE_SYNC_QUEUE, {
//           keyPath: "id",
//         });
//         queueStore.createIndex("createdAt", "createdAt", { unique: false });
//         queueStore.createIndex("status", "status", { unique: false });
//       }
//     };

//     request.onsuccess = () => {
//       const db = request.result;
//       db.onversionchange = () => {
//         db.close();
//         dbPromise = null;
//       };
//       resolve(db);
//     };

//     request.onerror = () => {
//       dbPromise = null;
//       reject(request.error ?? new Error("Gagal membuka IndexedDB."));
//     };
//   });

//   return dbPromise;
// }

// function runTx<T>(
//   storeName: string,
//   mode: IDBTransactionMode,
//   executor: (store: IDBObjectStore) => IDBRequest<T>
// ): Promise<T> {
//   return openOfflineDb().then(
//     (db) =>
//       new Promise<T>((resolve, reject) => {
//         const tx = db.transaction(storeName, mode);
//         const store = tx.objectStore(storeName);
//         const req = executor(store);

//         req.onsuccess = () => resolve(req.result);
//         req.onerror = () => reject(req.error);
//         tx.onabort = () => reject(tx.error ?? new Error("Transaksi IndexedDB dibatalkan."));
//       })
//   );
// }

// // ==================== API CACHE (GET) ====================

// export async function saveApiCache(
//   key: string,
//   url: string,
//   data: unknown
// ): Promise<void> {
//   if (!isIndexedDbAvailable()) return;
//   const record: ApiCacheRecord = {
//     key,
//     url,
//     data,
//     cachedAt: Date.now(),
//   };
//   await runTx(STORE_API_CACHE, "readwrite", (store) => store.put(record));
// }

// export async function getApiCache(key: string): Promise<ApiCacheRecord | null> {
//   if (!isIndexedDbAvailable()) return null;
//   const result = await runTx<ApiCacheRecord | undefined>(
//     STORE_API_CACHE,
//     "readonly",
//     (store) => store.get(key)
//   );
//   return result ?? null;
// }

// export async function clearApiCache(): Promise<void> {
//   if (!isIndexedDbAvailable()) return;
//   await runTx(STORE_API_CACHE, "readwrite", (store) => store.clear());
// }

// // ==================== SYNC QUEUE (MUTATIONS) ====================

// export async function putQueueItem(item: SyncQueueItem): Promise<void> {
//   if (!isIndexedDbAvailable()) {
//     throw new Error("Penyimpanan lokal (IndexedDB) tidak didukung browser.");
//   }
//   await runTx(STORE_SYNC_QUEUE, "readwrite", (store) => store.put(item));
// }

// export async function getAllQueueItems(): Promise<SyncQueueItem[]> {
//   if (!isIndexedDbAvailable()) return [];
//   const rows = await runTx<SyncQueueItem[]>(
//     STORE_SYNC_QUEUE,
//     "readonly",
//     (store) => store.getAll()
//   );
//   return (rows ?? []).sort((a, b) => a.createdAt - b.createdAt);
// }

// export async function getQueueItemById(id: string): Promise<SyncQueueItem | null> {
//   if (!isIndexedDbAvailable()) return null;
//   const item = await runTx<SyncQueueItem | undefined>(
//     STORE_SYNC_QUEUE,
//     "readonly",
//     (store) => store.get(id)
//   );
//   return item ?? null;
// }

// export async function deleteQueueItem(id: string): Promise<void> {
//   if (!isIndexedDbAvailable()) return;
//   await runTx(STORE_SYNC_QUEUE, "readwrite", (store) => store.delete(id));
// }

// export async function clearSyncQueue(): Promise<void> {
//   if (!isIndexedDbAvailable()) return;
//   await runTx(STORE_SYNC_QUEUE, "readwrite", (store) => store.clear());
// }

// // ==================== HELPER SERIALISASI FORMDATA & UUID ====================

// export function generateClientUuid(): string {
//   if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
//     return crypto.randomUUID();
//   }
//   return `off_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
// }

// // export function serializeFormData(fd: FormData): SerializedFormField[] {
// //   const fields: SerializedFormField[] = [];
// //   fd.forEach((val, key) => {
// //     if (val instanceof File) {
// //       fields.push({ key, value: val, filename: val.name });
// //     } else if (val instanceof Blob) {
// //       fields.push({ key, value: val, filename: "upload.bin" });
// //     } else {
// //       fields.push({ key, value: String(val) });
// //     }
// //   });
// //   return fields;
// // }

// // export function deserializeFormData(fields: SerializedFormField[]): FormData {
// //   const fd = new FormData();
// //   for (const field of fields) {
// //     if (field.value instanceof Blob) {
// //       fd.append(field.key, field.value, field.filename || "upload.bin");
// //     } else {
// //       fd.append(field.key, field.value);
// //     }
// //   }
// //   return fd;
// // }

// export function serializeFormData(fd: FormData): SerializedFormField[] {
//   const fields: SerializedFormField[] = [];
//   fd.forEach((val, key) => {
//     if (typeof val === "string") {
//       fields.push({ key, value: val });
//     } else {
//       fields.push({
//         key,
//         value: val,
//         filename: val.name || "upload.bin",
//       });
//     }
//   });
//   return fields;
// }

// export function deserializeFormData(fields: SerializedFormField[]): FormData {
//   const fd = new FormData();
//   for (const field of fields) {
//     if (typeof field.value === "string") {
//       fd.append(field.key, field.value);
//     } else {
//       fd.append(field.key, field.value, field.filename || "upload.bin");
//     }
//   }
//   return fd;
// }

// src/lib/offlineDb.ts

const DB_NAME = "bmp_offline_db";
const DB_VERSION = 1;

export const STORE_API_CACHE = "api_cache";
export const STORE_SYNC_QUEUE = "sync_queue";

export type SerializedFormField = {
  key: string;
  value: string | Blob;
  filename?: string;
};

export type ApiCacheRecord = {
  key: string;
  url: string;
  data: unknown;
  cachedAt: number;
};

export type ApiCacheSummary = {
  count: number;
  latestCachedAt: number | null;
};

export type SyncQueueStatus = "pending" | "syncing" | "failed";

export type SyncQueueItem = {
  id: string;
  idempotencyKey: string;
  method: "POST" | "PUT" | "PATCH" | "DELETE";
  url: string;
  params?: Record<string, unknown>;
  bodyType: "json" | "form-data" | "empty";
  body?: unknown;
  formFields?: SerializedFormField[];
  label: string;
  status: SyncQueueStatus;
  retryCount: number;
  lastError?: string | null;
  createdAt: number;
  updatedAt: number;
};

let dbPromise: Promise<IDBDatabase> | null = null;

export function isIndexedDbAvailable(): boolean {
  return typeof window !== "undefined" && "indexedDB" in window;
}

export function openOfflineDb(): Promise<IDBDatabase> {
  if (!isIndexedDbAvailable()) {
    return Promise.reject(new Error("IndexedDB tidak tersedia di browser ini."));
  }

  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_API_CACHE)) {
        const cacheStore = db.createObjectStore(STORE_API_CACHE, {
          keyPath: "key",
        });
        cacheStore.createIndex("cachedAt", "cachedAt", { unique: false });
      }

      if (!db.objectStoreNames.contains(STORE_SYNC_QUEUE)) {
        const queueStore = db.createObjectStore(STORE_SYNC_QUEUE, {
          keyPath: "id",
        });
        queueStore.createIndex("createdAt", "createdAt", { unique: false });
        queueStore.createIndex("status", "status", { unique: false });
      }
    };

    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      resolve(db);
    };

    request.onerror = () => {
      dbPromise = null;
      reject(request.error ?? new Error("Gagal membuka IndexedDB."));
    };
  });

  return dbPromise;
}

function runTx<T>(
  storeName: string,
  mode: IDBTransactionMode,
  executor: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return openOfflineDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const req = executor(store);

        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
        tx.onabort = () =>
          reject(tx.error ?? new Error("Transaksi IndexedDB dibatalkan."));
      })
  );
}

// ==================== API CACHE (GET) ====================

export async function saveApiCache(
  key: string,
  url: string,
  data: unknown
): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  const record: ApiCacheRecord = {
    key,
    url,
    data,
    cachedAt: Date.now(),
  };
  await runTx(STORE_API_CACHE, "readwrite", (store) => store.put(record));
}

export async function getApiCache(key: string): Promise<ApiCacheRecord | null> {
  if (!isIndexedDbAvailable()) return null;
  const result = await runTx<ApiCacheRecord | undefined>(
    STORE_API_CACHE,
    "readonly",
    (store) => store.get(key)
  );
  return result ?? null;
}

/**
 * Fallback lookup berdasarkan base path (misal "/sales") ketika exact cache key
 * tidak ditemukan karena perbedaan query param tanggal/halaman/filter saat offline.
 */
export async function getLatestApiCacheByUrl(
  basePath: string
): Promise<ApiCacheRecord | null> {
  if (!isIndexedDbAvailable()) return null;
  const rows = await runTx<ApiCacheRecord[]>(
    STORE_API_CACHE,
    "readonly",
    (store) => store.getAll()
  );

  const normalizedTarget = `/${basePath.split("?")[0].replace(/^\/+/, "")}`;

  const matched = (rows ?? [])
    .filter((r) => {
      const storedBase = `/${(r.url || r.key || "")
        .split("?")[0]
        .replace(/^\/+/, "")}`;
      return storedBase === normalizedTarget;
    })
    .sort((a, b) => b.cachedAt - a.cachedAt);

  return matched[0] ?? null;
}

export async function getApiCacheSummary(): Promise<ApiCacheSummary> {
  if (!isIndexedDbAvailable()) {
    return { count: 0, latestCachedAt: null };
  }
  const rows = await runTx<ApiCacheRecord[]>(
    STORE_API_CACHE,
    "readonly",
    (store) => store.getAll()
  );
  const list = rows ?? [];
  if (list.length === 0) {
    return { count: 0, latestCachedAt: null };
  }
  const latestCachedAt = list.reduce(
    (max, item) => (item.cachedAt > max ? item.cachedAt : max),
    0
  );
  return {
    count: list.length,
    latestCachedAt: latestCachedAt > 0 ? latestCachedAt : null,
  };
}

export async function clearApiCache(): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  await runTx(STORE_API_CACHE, "readwrite", (store) => store.clear());
}

// ==================== SYNC QUEUE (MUTATIONS) ====================

export async function putQueueItem(item: SyncQueueItem): Promise<void> {
  if (!isIndexedDbAvailable()) {
    throw new Error("Penyimpanan lokal (IndexedDB) tidak didukung browser.");
  }
  await runTx(STORE_SYNC_QUEUE, "readwrite", (store) => store.put(item));
}

export async function getAllQueueItems(): Promise<SyncQueueItem[]> {
  if (!isIndexedDbAvailable()) return [];
  const rows = await runTx<SyncQueueItem[]>(
    STORE_SYNC_QUEUE,
    "readonly",
    (store) => store.getAll()
  );
  return (rows ?? []).sort((a, b) => a.createdAt - b.createdAt);
}

export async function getQueueItemById(
  id: string
): Promise<SyncQueueItem | null> {
  if (!isIndexedDbAvailable()) return null;
  const item = await runTx<SyncQueueItem | undefined>(
    STORE_SYNC_QUEUE,
    "readonly",
    (store) => store.get(id)
  );
  return item ?? null;
}

export async function deleteQueueItem(id: string): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  await runTx(STORE_SYNC_QUEUE, "readwrite", (store) => store.delete(id));
}

export async function clearSyncQueue(): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  await runTx(STORE_SYNC_QUEUE, "readwrite", (store) => store.clear());
}

// ==================== HELPER SERIALISASI FORMDATA & UUID ====================

export function generateClientUuid(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `off_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
}

export function serializeFormData(fd: FormData): SerializedFormField[] {
  const fields: SerializedFormField[] = [];
  fd.forEach((val, key) => {
    if (typeof val === "string") {
      fields.push({ key, value: val });
    } else {
      fields.push({
        key,
        value: val,
        filename: val.name || "upload.bin",
      });
    }
  });
  return fields;
}

export function deserializeFormData(fields: SerializedFormField[]): FormData {
  const fd = new FormData();
  for (const field of fields) {
    if (typeof field.value === "string") {
      fd.append(field.key, field.value);
    } else {
      fd.append(field.key, field.value, field.filename || "upload.bin");
    }
  }
  return fd;
}