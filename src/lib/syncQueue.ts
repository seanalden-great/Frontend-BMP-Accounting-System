// src/lib/syncQueue.ts
import {
  type SyncQueueItem,
  putQueueItem,
  getAllQueueItems,
  getQueueItemById,
  deleteQueueItem,
  generateClientUuid,
  serializeFormData,
  deserializeFormData,
} from "./offlineDb";

export type SyncQueueSnapshot = {
  isOnline: boolean;
  isSyncing: boolean;
  pendingCount: number;
  failedCount: number;
  items: SyncQueueItem[];
  lastSyncedAt: number | null;
};

export type SyncRequestPayload = {
  method: SyncQueueItem["method"];
  url: string;
  params?: Record<string, unknown>;
  data?: unknown;
  idempotencyKey: string;
};

type SyncExecutor = (payload: SyncRequestPayload) => Promise<void>;

let registeredExecutor: SyncExecutor | null = null;
let syncingInProgress = false;
let initializedListeners = false;
let lastSyncedAt: number | null = null;

export const OFFLINE_QUEUE_EVENT = "offline-queue-updated";
export const OFFLINE_AUTH_EVENT = "offline-sync-auth-required";

export function registerSyncExecutor(executor: SyncExecutor): void {
  registeredExecutor = executor;
}

export function isBrowserOnline(): boolean {
  if (typeof navigator === "undefined") return true;
  return navigator.onLine;
}

function buildReadableLabel(method: string, url: string): string {
  const cleanUrl = url.replace(/^\/+/, "");
  if (cleanUrl.startsWith("sales") && cleanUrl.includes("invoice")) {
    return "Pembayaran Faktur Penjualan";
  }
  if (cleanUrl.startsWith("sales")) return "Dokumen Penjualan";
  if (cleanUrl.startsWith("purchases") && cleanUrl.includes("bill")) {
    return "Pembayaran Tagihan Pembelian";
  }
  if (cleanUrl.startsWith("purchases")) return "Dokumen Pembelian";
  if (cleanUrl.startsWith("expenses/reimbursement")) {
    return "Pengajuan Reimbursement KBD";
  }
  if (cleanUrl.startsWith("expenses")) return "Catatan Biaya (KBD)";
  if (cleanUrl.startsWith("journals")) return "Jurnal Umum / Memorial";
  if (cleanUrl.startsWith("inventory/adjust")) return "Stock Opname";
  if (cleanUrl.startsWith("inventory/stock-in")) return "Barang Masuk";
  if (cleanUrl.startsWith("inventory/stock-out")) return "Barang Keluar";
  if (cleanUrl.startsWith("inventory/transfer")) return "Mutasi Antar Gudang";
  if (cleanUrl.startsWith("fixed-assets")) return "Aset Tetap";
  return `${method} /${cleanUrl}`;
}

export async function getSyncQueueSnapshot(): Promise<SyncQueueSnapshot> {
  const items = await getAllQueueItems();
  return {
    isOnline: isBrowserOnline(),
    isSyncing: syncingInProgress,
    pendingCount: items.filter(
      (it) => it.status === "pending" || it.status === "syncing"
    ).length,
    failedCount: items.filter((it) => it.status === "failed").length,
    items,
    lastSyncedAt,
  };
}

export async function emitQueueSnapshot(): Promise<SyncQueueSnapshot> {
  const snapshot = await getSyncQueueSnapshot();
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<SyncQueueSnapshot>(OFFLINE_QUEUE_EVENT, {
        detail: snapshot,
      })
    );
  }
  return snapshot;
}

export async function enqueueOfflineMutation(input: {
  method: SyncQueueItem["method"];
  url: string;
  params?: Record<string, unknown>;
  data?: unknown;
  idempotencyKey?: string;
  label?: string;
}): Promise<SyncQueueItem> {
  const now = Date.now();
  const id = generateClientUuid();
  const idempotencyKey = input.idempotencyKey || id;

  let bodyType: SyncQueueItem["bodyType"] = "empty";
  let body: unknown = undefined;
  let formFields: SyncQueueItem["formFields"] = undefined;

  if (typeof FormData !== "undefined" && input.data instanceof FormData) {
    bodyType = "form-data";
    formFields = serializeFormData(input.data);
  } else if (input.data !== undefined && input.data !== null) {
    bodyType = "json";
    if (typeof input.data === "string") {
      try {
        body = JSON.parse(input.data);
      } catch {
        body = input.data;
      }
    } else {
      body = input.data;
    }
  }

  const item: SyncQueueItem = {
    id,
    idempotencyKey,
    method: input.method,
    url: input.url,
    params: input.params,
    bodyType,
    body,
    formFields,
    label: input.label || buildReadableLabel(input.method, input.url),
    status: "pending",
    retryCount: 0,
    lastError: null,
    createdAt: now,
    updatedAt: now,
  };

  await putQueueItem(item);
  await emitQueueSnapshot();
  return item;
}

function isNetworkFailure(error: unknown): boolean {
  const err = error as { response?: unknown; code?: string; message?: string };
  if (!isBrowserOnline()) return true;
  if (!err?.response) return true;
  return err?.code === "ERR_NETWORK" || err?.code === "ECONNABORTED";
}

function extractShortError(error: unknown): string {
  const err = error as {
    response?: {
      status?: number;
      data?: { message?: string; error?: string; errors?: Record<string, string[]> };
    };
    message?: string;
  };
  const validation = err?.response?.data?.errors;
  if (validation) {
    const firstKey = Object.keys(validation)[0];
    if (firstKey && validation[firstKey]?.[0]) {
      return validation[firstKey][0];
    }
  }
  return (
    err?.response?.data?.message ||
    err?.response?.data?.error ||
    err?.message ||
    "Gagal menyinkronkan data ke server."
  );
}

/**
 * Proses antrean offline satu per satu (FIFO) ketika koneksi kembali tersedia.
 */
export async function processSyncQueue(): Promise<{
  synced: number;
  failed: number;
  remaining: number;
}> {
  if (syncingInProgress || !isBrowserOnline() || !registeredExecutor) {
    const items = await getAllQueueItems();
    return {
      synced: 0,
      failed: items.filter((i) => i.status === "failed").length,
      remaining: items.filter((i) => i.status !== "failed").length,
    };
  }

  const allItems = await getAllQueueItems();
  const pendingItems = allItems.filter(
    (it) => it.status === "pending" || it.status === "syncing"
  );

  if (pendingItems.length === 0) {
    return {
      synced: 0,
      failed: allItems.filter((i) => i.status === "failed").length,
      remaining: 0,
    };
  }

  syncingInProgress = true;
  await emitQueueSnapshot();

  let synced = 0;
  let failed = 0;

  try {
    for (const item of pendingItems) {
      if (!isBrowserOnline()) {
        break;
      }

      const syncingItem: SyncQueueItem = {
        ...item,
        status: "syncing",
        updatedAt: Date.now(),
      };
      await putQueueItem(syncingItem);

      const payloadData =
        item.bodyType === "form-data" && item.formFields
          ? deserializeFormData(item.formFields)
          : item.bodyType === "json"
          ? item.body
          : undefined;

      try {
        await registeredExecutor({
          method: item.method,
          url: item.url,
          params: item.params,
          data: payloadData,
          idempotencyKey: item.idempotencyKey,
        });

        await deleteQueueItem(item.id);
        synced++;
        lastSyncedAt = Date.now();
      } catch (err) {
        const status = (err as { response?: { status?: number } })?.response
          ?.status;

        // Koneksi putus di tengah jalan: kembalikan ke pending dan hentikan loop
        if (isNetworkFailure(err)) {
          await putQueueItem({
            ...item,
            status: "pending",
            updatedAt: Date.now(),
          });
          break;
        }

        // Token login habis: jangan buang data user, tunda sampai login ulang
        if (status === 401) {
          await putQueueItem({
            ...item,
            status: "pending",
            lastError: "Sesi login berakhir. Silakan login ulang untuk menyinkronkan.",
            updatedAt: Date.now(),
          });
          if (typeof window !== "undefined") {
            window.dispatchEvent(new CustomEvent(OFFLINE_AUTH_EVENT));
          }
          break;
        }

        // Error 5xx server sementara: tetap pending (maksimal 5x retry)
        if (status && status >= 500 && item.retryCount < 5) {
          await putQueueItem({
            ...item,
            status: "pending",
            retryCount: item.retryCount + 1,
            lastError: extractShortError(err),
            updatedAt: Date.now(),
          });
          continue;
        }

        // Error validasi/bisnis (403, 404, 409, 422): tandai failed agar tidak memblokir antrean lain
        await putQueueItem({
          ...item,
          status: "failed",
          retryCount: item.retryCount + 1,
          lastError: extractShortError(err),
          updatedAt: Date.now(),
        });
        failed++;
      }
    }
  } finally {
    syncingInProgress = false;
    await emitQueueSnapshot();

    // Beri tahu semua halaman (Sales, Purchase, Expense, CoA, Report, dll.) agar refresh data dari server
    if (synced > 0 && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("finance-updated"));
    }
  }

  const afterItems = await getAllQueueItems();
  return {
    synced,
    failed,
    remaining: afterItems.filter((i) => i.status !== "failed").length,
  };
}

export async function retryFailedQueueItem(id: string): Promise<void> {
  const item = await getQueueItemById(id);
  if (!item) return;

  await putQueueItem({
    ...item,
    status: "pending",
    lastError: null,
    updatedAt: Date.now(),
  });
  await emitQueueSnapshot();

  if (isBrowserOnline()) {
    await processSyncQueue();
  }
}

export async function removeQueueItem(id: string): Promise<void> {
  await deleteQueueItem(id);
  await emitQueueSnapshot();
}

export function initOfflineSync(): void {
  if (initializedListeners || typeof window === "undefined") return;
  initializedListeners = true;

  const handleOnline = () => {
    void emitQueueSnapshot();
    void processSyncQueue();
  };

  const handleOffline = () => {
    void emitQueueSnapshot();
  };

  const handleVisibility = () => {
    if (document.visibilityState === "visible" && isBrowserOnline()) {
      void processSyncQueue();
    }
  };

  window.addEventListener("online", handleOnline);
  window.addEventListener("offline", handleOffline);
  document.addEventListener("visibilitychange", handleVisibility);

  // Sinkronkan sisa antrean jika aplikasi baru dibuka dan koneksi sedang online
  if (isBrowserOnline()) {
    setTimeout(() => {
      void processSyncQueue();
    }, 1500);
  }
}