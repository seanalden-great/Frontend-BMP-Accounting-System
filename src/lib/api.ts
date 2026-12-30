// // src/lib/api.ts
// import axios from "axios";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || "https://backend-berlianmandiriperkasa.vercel.app/api/api/web",
//   headers: {
//     Accept: "application/json",
//     "Content-Type": "application/json",
//   },
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // Helper untuk membaca pesan error validasi bawaan Laravel (422) maupun error umum
// export function extractApiError(error: unknown, fallback: string): string {
//   const err = error as {
//     response?: {
//       data?: {
//         message?: string;
//         error?: string;
//         errors?: Record<string, string[]>;
//       };
//     };
//   };

//   const validationErrors = err?.response?.data?.errors;
//   if (validationErrors) {
//     const firstKey = Object.keys(validationErrors)[0];
//     if (firstKey && validationErrors[firstKey]?.[0]) {
//       return validationErrors[firstKey][0];
//     }
//   }

//   return err?.response?.data?.message || err?.response?.data?.error || fallback;
// }

// export default api;

// src/lib/api.ts
// import axios, {
//   AxiosHeaders,
//   type AxiosRequestConfig,
//   type AxiosResponse,
//   type InternalAxiosRequestConfig,
// } from "axios";
// import {
//   getApiCache,
//   saveApiCache,
//   generateClientUuid,
// } from "./offlineDb";
// import {
//   enqueueOfflineMutation,
//   initOfflineSync,
//   isBrowserOnline,
//   registerSyncExecutor,
// } from "./syncQueue";

// declare module "axios" {
//   export interface AxiosRequestConfig {
//     /** Lewati pembacaan & penyimpanan cache IndexedDB untuk request GET ini */
//     _skipOfflineCache?: boolean;
//     /** Lewati antrean offline untuk request tulis ini */
//     _skipOfflineQueue?: boolean;
//     /** Paksa masukkan ke antrean offline meski endpoint biasanya online-only */
//     _forceOfflineQueue?: boolean;
//     /** Label ramah pengguna yang muncul di daftar antrean sinkronisasi */
//     _offlineLabel?: string;
//     /** Penanda internal agar replay dari syncQueue tidak masuk antrean dua kali */
//     _isSyncReplay?: boolean;
//     /** Idempotency key untuk mencegah data dobel saat retry */
//     _idempotencyKey?: string;
//   }
// }

// const api = axios.create({
//   baseURL:
//     import.meta.env.VITE_API_URL ||
//     "https://backend-berlianmandiriperkasa.vercel.app/api/api/web",
//   headers: {
//     Accept: "application/json",
//     "Content-Type": "application/json",
//   },
// });

// /**
//  * Endpoint yang WAJIB online demi keamanan autentikasi & keakuratan saldo/stok FIFO lintas user.
//  * Endpoint tulis di luar daftar ini (buat SO/PO, biaya KBD, reimbursement, jurnal manual,
//  * stock opname, barang masuk/keluar, dll.) akan otomatis masuk antrean lokal IndexedDB saat offline.
//  */
// const ONLINE_ONLY_WRITE_PATTERNS: RegExp[] = [
//   /\/login\b/i,
//   /\/logout\b/i,
//   /\/register\b/i,
//   /\/password/i,
//   /\/approve\b/i,
//   /\/reject\b/i,
//   /\/return\b/i,
//   /\/sales\/deliveries\b/i,
//   /\/purchases\/\d+\/receive\b/i,
//   /\/journals\/reconciliation\/save\b/i,
//   /\/fixed-assets\/depreciate/i,
//   /\/accounts\/[^/]+\/toggle-report-exclude\b/i,
// ];

// /**
//  * Endpoint GET yang tidak cocok disimpan di cache JSON (misal file export/download).
//  */
// const SKIP_CACHE_GET_PATTERNS: RegExp[] = [
//   /\/export/i,
//   /\/efaktur/i,
// ];

// function isOnlineOnlyWrite(url: string): boolean {
//   return ONLINE_ONLY_WRITE_PATTERNS.some((pattern) => pattern.test(url));
// }

// function shouldCacheGetRequest(config: AxiosRequestConfig): boolean {
//   if (config._skipOfflineCache) return false;
//   if (config.responseType && config.responseType !== "json") return false;
//   const url = config.url || "";
//   return !SKIP_CACHE_GET_PATTERNS.some((pattern) => pattern.test(url));
// }

// function buildGetCacheKey(config: AxiosRequestConfig): string {
//   const url = (config.url || "").split("?")[0];
//   const mergedParams: Record<string, string> = {};

//   // Parse query string yang menempel di URL
//   const queryIndex = (config.url || "").indexOf("?");
//   if (queryIndex !== -1) {
//     const sp = new URLSearchParams((config.url || "").slice(queryIndex + 1));
//     sp.forEach((v, k) => {
//       if (k !== "refresh") mergedParams[k] = v;
//     });
//   }

//   // Gabungkan dengan config.params (abaikan param 'refresh' agar cache tetap ditemukan saat offline)
//   if (config.params && typeof config.params === "object") {
//     for (const [k, v] of Object.entries(
//       config.params as Record<string, unknown>
//     )) {
//       if (k === "refresh" || v === undefined || v === null || v === "") continue;
//       mergedParams[k] = String(v);
//     }
//   }

//   const sortedKeys = Object.keys(mergedParams).sort();
//   const normalizedQuery = sortedKeys
//     .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(mergedParams[k])}`)
//     .join("&");

//   return normalizedQuery ? `${url}?${normalizedQuery}` : url;
// }

// function isNetworkOrOfflineError(error: unknown): boolean {
//   const err = error as { response?: unknown; code?: string; message?: string };
//   if (!isBrowserOnline()) return true;
//   if (!err?.response) return true;
//   return err?.code === "ERR_NETWORK" || err?.code === "ECONNABORTED";
// }

// function setHeader(
//   config: InternalAxiosRequestConfig,
//   key: string,
//   value: string
// ): void {
//   if (config.headers instanceof AxiosHeaders) {
//     config.headers.set(key, value);
//   } else {
//     (config.headers as Record<string, string>)[key] = value;
//   }
// }

// function deleteHeader(config: InternalAxiosRequestConfig, key: string): void {
//   if (config.headers instanceof AxiosHeaders) {
//     config.headers.delete(key);
//   } else {
//     delete (config.headers as Record<string, unknown>)[key];
//   }
// }

// // ==================== REQUEST INTERCEPTOR ====================

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     setHeader(config, "Authorization", `Bearer ${token}`);
//   }

//   // Jika mengirim FormData (upload bukti bayar / foto opname), biarkan browser mengatur boundary multipart
//   if (typeof FormData !== "undefined" && config.data instanceof FormData) {
//     deleteHeader(config, "Content-Type");
//   }

//   // Pasang X-Idempotency-Key pada setiap request tulis agar backend aman dari duplikasi saat retry
//   const method = (config.method || "GET").toUpperCase();
//   if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
//     const idemKey = config._idempotencyKey || generateClientUuid();
//     config._idempotencyKey = idemKey;
//     setHeader(config, "X-Idempotency-Key", idemKey);
//   }

//   return config;
// });

// // ==================== RESPONSE INTERCEPTOR (OFFLINE-FIRST) ====================

// api.interceptors.response.use(
//   async (response: AxiosResponse) => {
//     const method = (response.config.method || "GET").toUpperCase();

//     // Simpan otomatis respons GET sukses ke IndexedDB untuk mode offline
//     if (method === "GET" && shouldCacheGetRequest(response.config)) {
//       const cacheKey = buildGetCacheKey(response.config);
//       void saveApiCache(cacheKey, response.config.url || "", response.data).catch(
//         () => {
//           // Abaikan error kuota storage agar tidak mengganggu alur utama
//         }
//       );
//     }

//     return response;
//   },
//   async (error) => {
//     const config = error?.config as InternalAxiosRequestConfig | undefined;
//     if (!config || !isNetworkOrOfflineError(error)) {
//       return Promise.reject(error);
//     }

//     const method = (config.method || "GET").toUpperCase();
//     const url = config.url || "";

//     // 1. FALLBACK READ OFFLINE: Ambil snapshot terakhir dari IndexedDB
//     if (method === "GET") {
//       if (shouldCacheGetRequest(config)) {
//         const cacheKey = buildGetCacheKey(config);
//         const cached = await getApiCache(cacheKey).catch(() => null);
//         if (cached) {
//           return {
//             data: cached.data,
//             status: 200,
//             statusText: "OK (Offline Cache)",
//             headers: {
//               "x-offline-cache": "1",
//               "x-offline-cached-at": String(cached.cachedAt),
//             },
//             config,
//           } as AxiosResponse;
//         }
//       }

//       return Promise.reject({
//         ...error,
//         isOfflineError: true,
//         offlineMessage:
//           "Koneksi internet terputus dan data halaman ini belum pernah tersimpan di perangkat.",
//       });
//     }

//     // 2. REQUEST REPLAY DARI SYNC QUEUE: Biarkan syncQueue yang menangani retry
//     if (config._isSyncReplay || config._skipOfflineQueue) {
//       return Promise.reject(error);
//     }

//     // 3. GUARD ENDPOINT WAJIB ONLINE
//     if (isOnlineOnlyWrite(url) && !config._forceOfflineQueue) {
//       return Promise.reject({
//         ...error,
//         isOfflineError: true,
//         offlineMessage:
//           "Aksi ini membutuhkan koneksi internet aktif agar stok gudang, approval, dan nomor dokumen tidak bentrok antar pengguna.",
//       });
//     }

//     // 4. ANTREAN TULIS OFFLINE (POST / PUT / PATCH / DELETE)
//     if (
//       method === "POST" ||
//       method === "PUT" ||
//       method === "PATCH" ||
//       method === "DELETE"
//     ) {
//       try {
//         const queued = await enqueueOfflineMutation({
//           method,
//           url,
//           params:
//             config.params && typeof config.params === "object"
//               ? (config.params as Record<string, unknown>)
//               : undefined,
//           data: config.data,
//           idempotencyKey: config._idempotencyKey,
//           label: config._offlineLabel,
//         });

//         // Kembalikan respons sintetis 202 agar form/SweetAlert di halaman tidak crash
//         return {
//           data: {
//             status: "success",
//             offline_queued: true,
//             queue_id: queued.id,
//             message: `Mode Offline: "${queued.label}" tersimpan di perangkat dan akan otomatis terkirim ke server saat internet kembali.`,
//             data: null,
//           },
//           status: 202,
//           statusText: "Accepted (Offline Queued)",
//           headers: {
//             "x-offline-queued": "1",
//             "x-offline-queue-id": queued.id,
//           },
//           config,
//         } as AxiosResponse;
//       } catch {
//         return Promise.reject({
//           ...error,
//           isOfflineError: true,
//           offlineMessage:
//             "Koneksi internet terputus dan penyimpanan lokal perangkat gagal diakses.",
//         });
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// // Daftarkan eksekutor replay untuk syncQueue & aktifkan listener online/offline otomatis
// registerSyncExecutor(async (payload) => {
//   await api.request({
//     method: payload.method,
//     url: payload.url,
//     params: payload.params,
//     data: payload.data,
//     _isSyncReplay: true,
//     _skipOfflineQueue: true,
//     _idempotencyKey: payload.idempotencyKey,
//   });
// });

// initOfflineSync();

// // Helper untuk membaca pesan error validasi bawaan Laravel (422), offline guard, maupun error umum
// export function extractApiError(error: unknown, fallback: string): string {
//   const err = error as {
//     isOfflineError?: boolean;
//     offlineMessage?: string;
//     response?: {
//       data?: {
//         message?: string;
//         error?: string;
//         errors?: Record<string, string[]>;
//       };
//     };
//   };

//   if (err?.isOfflineError && err?.offlineMessage) {
//     return err.offlineMessage;
//   }

//   const validationErrors = err?.response?.data?.errors;
//   if (validationErrors) {
//     const firstKey = Object.keys(validationErrors)[0];
//     if (firstKey && validationErrors[firstKey]?.[0]) {
//       return validationErrors[firstKey][0];
//     }
//   }

//   return err?.response?.data?.message || err?.response?.data?.error || fallback;
// }

// export default api;

// src/lib/api.ts
import axios, {
  AxiosHeaders,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import {
  getApiCache,
  getLatestApiCacheByUrl,
  saveApiCache,
  generateClientUuid,
} from "./offlineDb";
import {
  enqueueOfflineMutation,
  initOfflineSync,
  isBrowserOnline,
  registerSyncExecutor,
} from "./syncQueue";

declare module "axios" {
  export interface AxiosRequestConfig {
    /** Lewati pembacaan & penyimpanan cache IndexedDB untuk request GET ini */
    _skipOfflineCache?: boolean;
    /** Lewati antrean offline untuk request tulis ini */
    _skipOfflineQueue?: boolean;
    /** Paksa masukkan ke antrean offline meski endpoint biasanya online-only */
    _forceOfflineQueue?: boolean;
    /** Label ramah pengguna yang muncul di daftar antrean sinkronisasi */
    _offlineLabel?: string;
    /** Penanda internal agar replay dari syncQueue tidak masuk antrean dua kali */
    _isSyncReplay?: boolean;
    /** Idempotency key untuk mencegah data dobel saat retry */
    _idempotencyKey?: string;
  }
}

export type PrewarmProgress = {
  total: number;
  completed: number;
  succeeded: number;
  failed: number;
  isRunning: boolean;
  finishedAt: number | null;
};

export const OFFLINE_PREWARM_EVENT = "offline-prewarm-progress";
const LAST_PREWARM_STORAGE_KEY = "bmp_offline_last_prewarm_at";

const DEFAULT_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "https://backend-berlianmandiriperkasa.vercel.app/api/api/web";

const api = axios.create({
  baseURL: DEFAULT_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

/**
 * Endpoint yang WAJIB online demi keamanan autentikasi & keakuratan saldo/stok FIFO lintas user.
 */
const ONLINE_ONLY_WRITE_PATTERNS: RegExp[] = [
  /\/login\b/i,
  /\/logout\b/i,
  /\/register\b/i,
  /\/password/i,
  /\/approve\b/i,
  /\/reject\b/i,
  /\/return\b/i,
  /\/sales\/deliveries\b/i,
  /\/purchases\/\d+\/receive\b/i,
  /\/journals\/reconciliation\/save\b/i,
  /\/fixed-assets\/depreciate/i,
  /\/accounts\/[^/]+\/toggle-report-exclude\b/i,
  /\/payroll\/process\b/i,
  /\/workspace\/boards\/\d+\/(presence|leave)\b/i,
];

/**
 * Endpoint GET yang tidak cocok disimpan di cache JSON (misal file export/download).
 */
const SKIP_CACHE_GET_PATTERNS: RegExp[] = [/\/export/i, /\/efaktur/i];

/**
 * Daftar endpoint utama yang diunduh oleh prewarmOfflineData() agar semua halaman
 * langsung siap dibuka saat Wi-Fi / internet terputus.
 */
const PREWARM_ENDPOINTS: Array<{
  url: string;
  params?: Record<string, string | number>;
}> = [
  { url: "/auth/me" },
  { url: "/dashboard" },
  { url: "/global-notifications" },
  { url: "/approvals" },
  // Penjualan
  { url: "/sales" },
  { url: "/sales/overview" },
  { url: "/sales/deliveries" },
  { url: "/sales/invoices" },
  { url: "/sales/aging" },
  // Pembelian
  { url: "/purchases" },
  { url: "/purchases/overview" },
  { url: "/purchases/deliveries" },
  { url: "/purchases/bills" },
  { url: "/purchases/aging" },
  // Biaya, Produk, Kontak, Gudang
  { url: "/expenses" },
  { url: "/products" },
  { url: "/categories" },
  { url: "/warehouses" },
  { url: "/contacts" },
  // Inventori
  { url: "/inventory" },
  { url: "/inventory/dashboard" },
  { url: "/inventory/stock-in" },
  { url: "/inventory/stock-out" },
  { url: "/inventory/report" },
  // Aset Tetap, CoA, Jurnal, Payroll
  { url: "/fixed-assets" },
  { url: "/accounts" },
  { url: "/journals" },
  { url: "/journals/memorial" },
  { url: "/journals/ledger" },
  { url: "/journals/reconciliation" },
  { url: "/payroll" },
  // Laporan Keuangan (3 tab utama)
  { url: "/reports", params: { type: "profit-loss", period: "all" } },
  { url: "/reports", params: { type: "balance-sheet", period: "all" } },
  { url: "/reports", params: { type: "cash-flow", period: "all" } },
  // Audit Log, Pengaturan, Pengguna, Profil, FAQ, Workspace
  { url: "/audit-logs", params: { page: 1, per_page: 300 } },
  { url: "/settings" },
  { url: "/settings/roles" },
  { url: "/settings/users" },
  { url: "/profile" },
  { url: "/faqs" },
  { url: "/workspace/boards" },
];

function isOnlineOnlyWrite(url: string): boolean {
  return ONLINE_ONLY_WRITE_PATTERNS.some((pattern) => pattern.test(url));
}

function shouldCacheGetRequest(config: AxiosRequestConfig): boolean {
  if (config._skipOfflineCache) return false;
  if (config.responseType && config.responseType !== "json") return false;
  const url = config.url || "";
  return !SKIP_CACHE_GET_PATTERNS.some((pattern) => pattern.test(url));
}

/**
 * Normalisasi URL menjadi base path konsisten (selalu diawali "/" tanpa query string & tanpa baseURL).
 * Contoh: "sales?page=1" -> "/sales", "https://.../api/web/sales" -> "/sales"
 */
function normalizeBasePath(rawUrl?: string): string {
  let clean = (rawUrl || "").trim();
  const baseNormalized = DEFAULT_BASE_URL.replace(/\/+$/, "");

  if (clean.startsWith(baseNormalized)) {
    clean = clean.slice(baseNormalized.length);
  } else if (/^https?:\/\//i.test(clean)) {
    try {
      clean = new URL(clean).pathname;
    } catch {
      // Abaikan jika URL tidak valid
    }
  }

  const pathOnly = clean.split("?")[0].replace(/^\/+/, "");
  return `/${pathOnly}`;
}

function buildGetCacheKey(config: AxiosRequestConfig): string {
  const basePath = normalizeBasePath(config.url);
  const mergedParams: Record<string, string> = {};

  // Parse query string yang menempel di URL
  const rawUrl = config.url || "";
  const queryIndex = rawUrl.indexOf("?");
  if (queryIndex !== -1) {
    const sp = new URLSearchParams(rawUrl.slice(queryIndex + 1));
    sp.forEach((v, k) => {
      if (k !== "refresh" && v !== "") mergedParams[k] = v;
    });
  }

  // Gabungkan dengan config.params (abaikan param 'refresh' agar cache tetap ditemukan saat offline)
  if (config.params && typeof config.params === "object") {
    for (const [k, v] of Object.entries(
      config.params as Record<string, unknown>
    )) {
      if (k === "refresh" || v === undefined || v === null || v === "") continue;
      mergedParams[k] = String(v);
    }
  }

  const sortedKeys = Object.keys(mergedParams).sort();
  const normalizedQuery = sortedKeys
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(mergedParams[k])}`)
    .join("&");

  return normalizedQuery ? `${basePath}?${normalizedQuery}` : basePath;
}

function isNetworkOrOfflineError(error: unknown): boolean {
  const err = error as { response?: unknown; code?: string; message?: string };
  if (!isBrowserOnline()) return true;
  if (!err?.response) return true;
  return err?.code === "ERR_NETWORK" || err?.code === "ECONNABORTED";
}

function setHeader(
  config: InternalAxiosRequestConfig,
  key: string,
  value: string
): void {
  if (config.headers instanceof AxiosHeaders) {
    config.headers.set(key, value);
  } else {
    (config.headers as Record<string, string>)[key] = value;
  }
}

function deleteHeader(config: InternalAxiosRequestConfig, key: string): void {
  if (config.headers instanceof AxiosHeaders) {
    config.headers.delete(key);
  } else {
    delete (config.headers as Record<string, unknown>)[key];
  }
}

// ==================== REQUEST INTERCEPTOR ====================

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    setHeader(config, "Authorization", `Bearer ${token}`);
  }

  // Jika mengirim FormData (upload bukti bayar / foto opname), biarkan browser mengatur boundary multipart
  if (typeof FormData !== "undefined" && config.data instanceof FormData) {
    deleteHeader(config, "Content-Type");
  }

  // Pasang X-Idempotency-Key pada setiap request tulis agar backend aman dari duplikasi saat retry
  const method = (config.method || "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
    const idemKey = config._idempotencyKey || generateClientUuid();
    config._idempotencyKey = idemKey;
    setHeader(config, "X-Idempotency-Key", idemKey);
  }

  return config;
});

// ==================== RESPONSE INTERCEPTOR (OFFLINE-FIRST) ====================

api.interceptors.response.use(
  async (response: AxiosResponse) => {
    const method = (response.config.method || "GET").toUpperCase();

    // Simpan otomatis respons GET sukses ke IndexedDB untuk mode offline
    if (method === "GET" && shouldCacheGetRequest(response.config)) {
      const cacheKey = buildGetCacheKey(response.config);
      const basePath = normalizeBasePath(response.config.url);
      void saveApiCache(cacheKey, basePath, response.data).catch(() => {
        // Abaikan error kuota storage agar tidak mengganggu alur utama
      });
    }

    return response;
  },
  async (error) => {
    const config = error?.config as InternalAxiosRequestConfig | undefined;
    if (!config || !isNetworkOrOfflineError(error)) {
      return Promise.reject(error);
    }

    const method = (config.method || "GET").toUpperCase();
    const url = config.url || "";

    // 1. FALLBACK READ OFFLINE: Exact match key -> fallback snapshot terbaru berdasarkan basePath
    if (method === "GET") {
      if (shouldCacheGetRequest(config)) {
        const cacheKey = buildGetCacheKey(config);
        const basePath = normalizeBasePath(url);

        const exactCached = await getApiCache(cacheKey).catch(() => null);
        const cached =
          exactCached ??
          (await getLatestApiCacheByUrl(basePath).catch(() => null));

        if (cached) {
          return {
            data: cached.data,
            status: 200,
            statusText: "OK (Offline Cache)",
            headers: {
              "x-offline-cache": "1",
              "x-offline-cache-fallback": exactCached ? "0" : "1",
              "x-offline-cached-at": String(cached.cachedAt),
            },
            config,
          } as AxiosResponse;
        }
      }

      return Promise.reject({
        ...error,
        isOfflineError: true,
        offlineMessage:
          "Koneksi internet terputus dan data halaman ini belum pernah tersimpan di perangkat. Klik 'Siapkan Mode Offline' saat internet aktif.",
      });
    }

    // 2. REQUEST REPLAY DARI SYNC QUEUE: Biarkan syncQueue yang menangani retry
    if (config._isSyncReplay || config._skipOfflineQueue) {
      return Promise.reject(error);
    }

    // 3. GUARD ENDPOINT WAJIB ONLINE
    if (isOnlineOnlyWrite(url) && !config._forceOfflineQueue) {
      return Promise.reject({
        ...error,
        isOfflineError: true,
        offlineMessage:
          "Aksi ini membutuhkan koneksi internet aktif agar stok gudang, approval, dan nomor dokumen tidak bentrok antar pengguna.",
      });
    }

    // 4. ANTREAN TULIS OFFLINE (POST / PUT / PATCH / DELETE)
    if (
      method === "POST" ||
      method === "PUT" ||
      method === "PATCH" ||
      method === "DELETE"
    ) {
      try {
        const queued = await enqueueOfflineMutation({
          method,
          url,
          params:
            config.params && typeof config.params === "object"
              ? (config.params as Record<string, unknown>)
              : undefined,
          data: config.data,
          idempotencyKey: config._idempotencyKey,
          label: config._offlineLabel,
        });

        // Kembalikan respons sintetis 202 agar form/SweetAlert di halaman tidak crash
        return {
          data: {
            status: "success",
            offline_queued: true,
            queue_id: queued.id,
            message: `Mode Offline: "${queued.label}" tersimpan di perangkat dan akan otomatis terkirim ke server saat internet kembali.`,
            data: null,
          },
          status: 202,
          statusText: "Accepted (Offline Queued)",
          headers: {
            "x-offline-queued": "1",
            "x-offline-queue-id": queued.id,
          },
          config,
        } as AxiosResponse;
      } catch {
        return Promise.reject({
          ...error,
          isOfflineError: true,
          offlineMessage:
            "Koneksi internet terputus dan penyimpanan lokal perangkat gagal diakses.",
        });
      }
    }

    return Promise.reject(error);
  }
);

// ==================== PRE-WARM OFFLINE DATA ====================

let activePrewarmPromise: Promise<PrewarmProgress> | null = null;

export function getLastPrewarmTimestamp(): number | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(LAST_PREWARM_STORAGE_KEY);
  const parsed = raw ? Number(raw) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function emitPrewarmProgress(progress: PrewarmProgress): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<PrewarmProgress>(OFFLINE_PREWARM_EVENT, {
        detail: progress,
      })
    );
  }
}

/**
 * Mengunduh snapshot GET dari seluruh modul utama ke IndexedDB secara bertahap (4 paralel)
 * agar halaman seperti Penjualan, Pembelian, Daftar Pengguna, dll. siap dibuka saat offline.
 * Endpoint yang ditolak role (403) akan dilewati secara aman tanpa menghentikan proses.
 */
export async function prewarmOfflineData(
  onProgress?: (progress: PrewarmProgress) => void
): Promise<PrewarmProgress> {
  if (activePrewarmPromise) {
    return activePrewarmPromise;
  }

  const total = PREWARM_ENDPOINTS.length;
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  if (!isBrowserOnline() || !token) {
    const skipped: PrewarmProgress = {
      total,
      completed: 0,
      succeeded: 0,
      failed: 0,
      isRunning: false,
      finishedAt: getLastPrewarmTimestamp(),
    };
    onProgress?.(skipped);
    return skipped;
  }

  const run = async (): Promise<PrewarmProgress> => {
    let completed = 0;
    let succeeded = 0;
    let failed = 0;

    const notify = (isRunning: boolean, finishedAt: number | null = null) => {
      const state: PrewarmProgress = {
        total,
        completed,
        succeeded,
        failed,
        isRunning,
        finishedAt,
      };
      onProgress?.(state);
      emitPrewarmProgress(state);
      return state;
    };

    notify(true, null);

    // Jalankan dalam batch 4 request paralel agar ramah terhadap Vercel serverless & MySQL
    const BATCH_SIZE = 4;
    for (let i = 0; i < PREWARM_ENDPOINTS.length; i += BATCH_SIZE) {
      if (!isBrowserOnline()) break;

      const batch = PREWARM_ENDPOINTS.slice(i, i + BATCH_SIZE);
      await Promise.allSettled(
        batch.map(async (ep) => {
          try {
            await api.get(ep.url, { params: ep.params });
            succeeded++;
          } catch {
            // 403 (tidak punya akses role) atau error parsial dilewati agar endpoint lain tetap terunduh
            failed++;
          } finally {
            completed++;
            notify(true, null);
          }
        })
      );
    }

    const finishedAt = Date.now();
    if (succeeded > 0 && typeof window !== "undefined") {
      localStorage.setItem(LAST_PREWARM_STORAGE_KEY, String(finishedAt));
    }

    return notify(false, finishedAt);
  };

  activePrewarmPromise = run().finally(() => {
    activePrewarmPromise = null;
  });

  return activePrewarmPromise;
}

// Daftarkan eksekutor replay untuk syncQueue & aktifkan listener online/offline otomatis
registerSyncExecutor(async (payload) => {
  await api.request({
    method: payload.method,
    url: payload.url,
    params: payload.params,
    data: payload.data,
    _isSyncReplay: true,
    _skipOfflineQueue: true,
    _idempotencyKey: payload.idempotencyKey,
  });
});

initOfflineSync();

// Auto pre-warm ringan di latar belakang jika sudah login dan data offline belum pernah disiapkan / > 30 menit
if (typeof window !== "undefined") {
  setTimeout(() => {
    const token = localStorage.getItem("token");
    const last = getLastPrewarmTimestamp();
    const isStale = !last || Date.now() - last > 30 * 60 * 1000;
    if (token && isBrowserOnline() && isStale) {
      void prewarmOfflineData();
    }
  }, 4000);
}

// Helper untuk membaca pesan error validasi bawaan Laravel (422), offline guard, maupun error umum
export function extractApiError(error: unknown, fallback: string): string {
  const err = error as {
    isOfflineError?: boolean;
    offlineMessage?: string;
    response?: {
      data?: {
        message?: string;
        error?: string;
        errors?: Record<string, string[]>;
      };
    };
  };

  if (err?.isOfflineError && err?.offlineMessage) {
    return err.offlineMessage;
  }

  const validationErrors = err?.response?.data?.errors;
  if (validationErrors) {
    const firstKey = Object.keys(validationErrors)[0];
    if (firstKey && validationErrors[firstKey]?.[0]) {
      return validationErrors[firstKey][0];
    }
  }

  return err?.response?.data?.message || err?.response?.data?.error || fallback;
}

export default api;