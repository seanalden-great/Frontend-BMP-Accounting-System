// src/components/OfflineStatusBanner.tsx
// import { useEffect, useState, useCallback } from "react";
// import {
//   WifiOff,
//   RefreshCw,
//   AlertTriangle,
//   Clock,
//   Trash2,
//   X,
//   RotateCcw,
//   ChevronRight,
//   Lock,
// } from "lucide-react";
// import {
//   type SyncQueueSnapshot,
//   OFFLINE_QUEUE_EVENT,
//   OFFLINE_AUTH_EVENT,
//   getSyncQueueSnapshot,
//   processSyncQueue,
//   retryFailedQueueItem,
//   removeQueueItem,
//   isBrowserOnline,
// } from "../lib/syncQueue";
// import { clearSyncQueue, type SyncQueueItem } from "../lib/offlineDb";

// const formatQueueTime = (ts: number) => {
//   const d = new Date(ts);
//   if (Number.isNaN(d.getTime())) return "-";
//   const pad = (n: number) => String(n).padStart(2, "0");
//   return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(
//     d.getMinutes()
//   )}`;
// };

// export default function OfflineStatusBanner() {
//   const [snapshot, setSnapshot] = useState<SyncQueueSnapshot>({
//     isOnline: isBrowserOnline(),
//     isSyncing: false,
//     pendingCount: 0,
//     failedCount: 0,
//     items: [],
//     lastSyncedAt: null,
//   });
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [authRequired, setAuthRequired] = useState(false);
//   const [busyId, setBusyId] = useState<string | null>(null);

//   const loadSnapshot = useCallback(async () => {
//     try {
//       const next = await getSyncQueueSnapshot();
//       setSnapshot(next);
//     } catch {
//       // Abaikan jika IndexedDB tidak tersedia
//     }
//   }, []);

//   useEffect(() => {
//     void loadSnapshot();

//     const handleQueueUpdate = (ev: Event) => {
//       const custom = ev as CustomEvent<SyncQueueSnapshot>;
//       if (custom.detail) {
//         setSnapshot(custom.detail);
//       } else {
//         void loadSnapshot();
//       }
//     };

//     const handleAuthRequired = () => {
//       setAuthRequired(true);
//     };

//     const handleOnline = () => {
//       setSnapshot((prev) => ({ ...prev, isOnline: true }));
//     };

//     const handleOffline = () => {
//       setSnapshot((prev) => ({ ...prev, isOnline: false }));
//     };

//     window.addEventListener(OFFLINE_QUEUE_EVENT, handleQueueUpdate);
//     window.addEventListener(OFFLINE_AUTH_EVENT, handleAuthRequired);
//     window.addEventListener("online", handleOnline);
//     window.addEventListener("offline", handleOffline);

//     return () => {
//       window.removeEventListener(OFFLINE_QUEUE_EVENT, handleQueueUpdate);
//       window.removeEventListener(OFFLINE_AUTH_EVENT, handleAuthRequired);
//       window.removeEventListener("online", handleOnline);
//       window.removeEventListener("offline", handleOffline);
//     };
//   }, [loadSnapshot]);

//   const totalQueued = snapshot.pendingCount + snapshot.failedCount;
//   const shouldRender = !snapshot.isOnline || totalQueued > 0 || authRequired;

//   if (!shouldRender) {
//     return null;
//   }

//   const handleSyncNow = async () => {
//     setAuthRequired(false);
//     await processSyncQueue();
//   };

//   const handleRetryItem = async (item: SyncQueueItem) => {
//     setBusyId(item.id);
//     try {
//       setAuthRequired(false);
//       await retryFailedQueueItem(item.id);
//     } finally {
//       setBusyId(null);
//     }
//   };

//   const handleDeleteItem = async (item: SyncQueueItem) => {
//     const ok = window.confirm(
//       `Hapus antrean "${item.label}"? Data lokal yang belum terkirim ini akan dibuang permanen.`
//     );
//     if (!ok) return;

//     setBusyId(item.id);
//     try {
//       await removeQueueItem(item.id);
//     } finally {
//       setBusyId(null);
//     }
//   };

//   const handleClearAll = async () => {
//     const ok = window.confirm(
//       `Kosongkan seluruh ${snapshot.items.length} antrean lokal? Data yang belum tersinkron tidak akan dikirim ke server.`
//     );
//     if (!ok) return;

//     await clearSyncQueue();
//     setAuthRequired(false);
//     await loadSnapshot();
//   };

//   const bannerToneClass = !snapshot.isOnline
//     ? "bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200"
//     : authRequired || snapshot.failedCount > 0
//     ? "bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200"
//     : "bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-200";

//   return (
//     <>
//       <div
//         className={`w-full border-b px-4 py-2.5 text-xs sm:text-sm transition-colors ${bannerToneClass}`}
//       >
//         <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
//           <div className="flex items-center gap-2.5 min-w-0">
//             {!snapshot.isOnline ? (
//               <WifiOff className="w-4 h-4 shrink-0" />
//             ) : authRequired ? (
//               <Lock className="w-4 h-4 shrink-0" />
//             ) : snapshot.failedCount > 0 ? (
//               <AlertTriangle className="w-4 h-4 shrink-0" />
//             ) : snapshot.isSyncing ? (
//               <RefreshCw className="w-4 h-4 shrink-0 animate-spin" />
//             ) : (
//               <Clock className="w-4 h-4 shrink-0" />
//             )}

//             <div className="truncate font-semibold">
//               {!snapshot.isOnline ? (
//                 <span>
//                   Mode Offline — Menampilkan data tersimpan di perangkat.
//                   {totalQueued > 0
//                     ? ` ${totalQueued} transaksi menunggu koneksi.`
//                     : ""}
//                 </span>
//               ) : authRequired ? (
//                 <span>
//                   Sesi login berakhir saat sinkronisasi. Silakan login ulang agar{" "}
//                   {totalQueued} data lokal dapat dikirim ke server.
//                 </span>
//               ) : snapshot.isSyncing ? (
//                 <span>
//                   Menyinkronkan {snapshot.pendingCount} data lokal ke server...
//                 </span>
//               ) : snapshot.failedCount > 0 ? (
//                 <span>
//                   {snapshot.failedCount} antrean gagal sinkron
//                   {snapshot.pendingCount > 0
//                     ? `, ${snapshot.pendingCount} menunggu.`
//                     : ". Periksa detail antrean."}
//                 </span>
//               ) : (
//                 <span>
//                   Koneksi kembali aktif — {snapshot.pendingCount} data lokal siap
//                   disinkronkan.
//                 </span>
//               )}
//             </div>
//           </div>

//           <div className="flex items-center gap-2 shrink-0">
//             {snapshot.isOnline && snapshot.pendingCount > 0 && (
//               <button
//                 type="button"
//                 disabled={snapshot.isSyncing}
//                 onClick={handleSyncNow}
//                 className="px-3 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs inline-flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50 transition-opacity"
//               >
//                 <RefreshCw
//                   className={`w-3.5 h-3.5 ${
//                     snapshot.isSyncing ? "animate-spin" : ""
//                   }`}
//                 />
//                 Sinkronkan Sekarang
//               </button>
//             )}

//             {totalQueued > 0 && (
//               <button
//                 type="button"
//                 onClick={() => setDrawerOpen(true)}
//                 className="px-3 py-1 rounded-lg border border-current/30 bg-white/70 dark:bg-slate-900/50 font-bold text-xs inline-flex items-center gap-1 hover:bg-white dark:hover:bg-slate-900 transition-colors"
//               >
//                 Antrean ({totalQueued})
//                 <ChevronRight className="w-3.5 h-3.5" />
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* MODAL / LACI DETAIL ANTREAN SINKRONISASI */}
//       {drawerOpen && (
//         <div
//           className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
//           onClick={() => setDrawerOpen(false)}
//         >
//           <div
//             className="w-full max-w-lg bg-white dark:bg-slate-800 h-full shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-700"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/50">
//               <div>
//                 <h3 className="text-base font-bold text-slate-800 dark:text-white">
//                   Antrean Sinkronisasi Lokal
//                 </h3>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   {snapshot.isOnline ? "Status: Online" : "Status: Offline"} •{" "}
//                   {snapshot.pendingCount} menunggu, {snapshot.failedCount} gagal
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setDrawerOpen(false)}
//                 className="p-1.5 rounded-full text-slate-500 hover:text-red-500 hover:bg-slate-200/70 dark:hover:bg-slate-700"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <div className="p-4 overflow-y-auto flex-1 space-y-3">
//               {snapshot.items.length === 0 ? (
//                 <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
//                   Semua data lokal sudah tersinkron ke server.
//                 </div>
//               ) : (
//                 snapshot.items.map((item) => {
//                   const isFailed = item.status === "failed";
//                   const isSyncingItem = item.status === "syncing";
//                   const isBusy = busyId === item.id || snapshot.isSyncing;

//                   return (
//                     <div
//                       key={item.id}
//                       className={`p-3.5 rounded-xl border text-sm space-y-2 ${
//                         isFailed
//                           ? "bg-rose-50/60 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800"
//                           : "bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-700"
//                       }`}
//                     >
//                       <div className="flex items-start justify-between gap-2">
//                         <div className="min-w-0">
//                           <div className="font-bold text-slate-800 dark:text-white truncate">
//                             {item.label}
//                           </div>
//                           <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
//                             {item.method} {item.url} •{" "}
//                             {formatQueueTime(item.createdAt)}
//                           </div>
//                         </div>
//                         <span
//                           className={`px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
//                             isFailed
//                               ? "bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300"
//                               : isSyncingItem
//                               ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
//                               : "bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300"
//                           }`}
//                         >
//                           {isFailed
//                             ? "Gagal"
//                             : isSyncingItem
//                             ? "Mengirim..."
//                             : "Menunggu"}
//                         </span>
//                       </div>

//                       {item.lastError && (
//                         <div className="text-xs text-rose-700 dark:text-rose-300 bg-white/80 dark:bg-slate-900/70 border border-rose-200 dark:border-rose-900 rounded-lg p-2">
//                           {item.lastError}
//                         </div>
//                       )}

//                       <div className="flex items-center justify-end gap-2 pt-1">
//                         {isFailed && (
//                           <button
//                             type="button"
//                             disabled={!snapshot.isOnline || isBusy}
//                             onClick={() => handleRetryItem(item)}
//                             className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 inline-flex items-center gap-1"
//                           >
//                             <RotateCcw className="w-3.5 h-3.5" /> Coba Lagi
//                           </button>
//                         )}
//                         <button
//                           type="button"
//                           disabled={isBusy}
//                           onClick={() => handleDeleteItem(item)}
//                           className="px-2.5 py-1 rounded-lg text-xs font-bold border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 disabled:opacity-40 inline-flex items-center gap-1"
//                         >
//                           <Trash2 className="w-3.5 h-3.5" /> Hapus
//                         </button>
//                       </div>
//                     </div>
//                   );
//                 })
//               )}
//             </div>

//             {snapshot.items.length > 0 && (
//               <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between gap-2">
//                 <button
//                   type="button"
//                   disabled={snapshot.isSyncing}
//                   onClick={handleClearAll}
//                   className="px-3 py-2 rounded-lg text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-50"
//                 >
//                   Hapus Semua
//                 </button>
//                 <button
//                   type="button"
//                   disabled={!snapshot.isOnline || snapshot.isSyncing}
//                   onClick={handleSyncNow}
//                   className="px-4 py-2 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 inline-flex items-center gap-1.5"
//                 >
//                   <RefreshCw
//                     className={`w-3.5 h-3.5 ${
//                       snapshot.isSyncing ? "animate-spin" : ""
//                     }`}
//                   />
//                   Sinkronkan Semua
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// src/components/OfflineStatusBanner.tsx
import { useEffect, useState, useCallback } from "react";
import {
  WifiOff,
  RefreshCw,
  AlertTriangle,
  Clock,
  Trash2,
  X,
  RotateCcw,
  ChevronRight,
  Lock,
  Download,
  CheckCircle2,
  Database,
} from "lucide-react";
import {
  type SyncQueueSnapshot,
  OFFLINE_QUEUE_EVENT,
  OFFLINE_AUTH_EVENT,
  getSyncQueueSnapshot,
  processSyncQueue,
  retryFailedQueueItem,
  removeQueueItem,
  isBrowserOnline,
} from "../lib/syncQueue";
import {
  clearSyncQueue,
  getApiCacheSummary,
  type ApiCacheSummary,
  type SyncQueueItem,
} from "../lib/offlineDb";
import {
  OFFLINE_PREWARM_EVENT,
  getLastPrewarmTimestamp,
  prewarmOfflineData,
  type PrewarmProgress,
} from "../lib/api";

const formatShortTime = (ts?: number | null) => {
  if (!ts) return "Belum pernah";
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return "-";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(
    d.getMinutes()
  )}`;
};

export default function OfflineStatusBanner() {
  const [snapshot, setSnapshot] = useState<SyncQueueSnapshot>({
    isOnline: isBrowserOnline(),
    isSyncing: false,
    pendingCount: 0,
    failedCount: 0,
    items: [],
    lastSyncedAt: null,
  });
  const [cacheSummary, setCacheSummary] = useState<ApiCacheSummary>({
    count: 0,
    latestCachedAt: getLastPrewarmTimestamp(),
  });
  const [prewarm, setPrewarm] = useState<PrewarmProgress>({
    total: 0,
    completed: 0,
    succeeded: 0,
    failed: 0,
    isRunning: false,
    finishedAt: getLastPrewarmTimestamp(),
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [justWarmed, setJustWarmed] = useState(false);

  const loadSnapshot = useCallback(async () => {
    try {
      const [next, summary] = await Promise.all([
        getSyncQueueSnapshot(),
        getApiCacheSummary(),
      ]);
      setSnapshot(next);
      setCacheSummary(summary);
    } catch {
      // Abaikan jika IndexedDB tidak tersedia
    }
  }, []);

  useEffect(() => {
    void loadSnapshot();

    const handleQueueUpdate = (ev: Event) => {
      const custom = ev as CustomEvent<SyncQueueSnapshot>;
      if (custom.detail) {
        setSnapshot(custom.detail);
      } else {
        void loadSnapshot();
      }
    };

    const handlePrewarmUpdate = (ev: Event) => {
      const custom = ev as CustomEvent<PrewarmProgress>;
      if (custom.detail) {
        setPrewarm(custom.detail);
        if (!custom.detail.isRunning && custom.detail.succeeded > 0) {
          void getApiCacheSummary().then(setCacheSummary).catch(() => {});
        }
      }
    };

    const handleAuthRequired = () => {
      setAuthRequired(true);
    };

    const handleOnline = () => {
      setSnapshot((prev) => ({ ...prev, isOnline: true }));
    };

    const handleOffline = () => {
      setSnapshot((prev) => ({ ...prev, isOnline: false }));
    };

    window.addEventListener(OFFLINE_QUEUE_EVENT, handleQueueUpdate);
    window.addEventListener(OFFLINE_PREWARM_EVENT, handlePrewarmUpdate);
    window.addEventListener(OFFLINE_AUTH_EVENT, handleAuthRequired);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener(OFFLINE_QUEUE_EVENT, handleQueueUpdate);
      window.removeEventListener(OFFLINE_PREWARM_EVENT, handlePrewarmUpdate);
      window.removeEventListener(OFFLINE_AUTH_EVENT, handleAuthRequired);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [loadSnapshot]);

  const isLoggedIn =
    typeof window !== "undefined" && Boolean(localStorage.getItem("token"));
  const totalQueued = snapshot.pendingCount + snapshot.failedCount;
  const showTopBanner = !snapshot.isOnline || totalQueued > 0 || authRequired;

  const handlePrepareOffline = async () => {
    if (!snapshot.isOnline || prewarm.isRunning) return;
    setJustWarmed(false);
    const result = await prewarmOfflineData();
    const summary = await getApiCacheSummary().catch(() => cacheSummary);
    setCacheSummary(summary);
    if (result.succeeded > 0) {
      setJustWarmed(true);
      setTimeout(() => setJustWarmed(false), 4000);
    }
  };

  const handleSyncNow = async () => {
    setAuthRequired(false);
    await processSyncQueue();
  };

  const handleRetryItem = async (item: SyncQueueItem) => {
    setBusyId(item.id);
    try {
      setAuthRequired(false);
      await retryFailedQueueItem(item.id);
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteItem = async (item: SyncQueueItem) => {
    const ok = window.confirm(
      `Hapus antrean "${item.label}"? Data lokal yang belum terkirim ini akan dibuang permanen.`
    );
    if (!ok) return;

    setBusyId(item.id);
    try {
      await removeQueueItem(item.id);
    } finally {
      setBusyId(null);
    }
  };

  const handleClearAll = async () => {
    const ok = window.confirm(
      `Kosongkan seluruh ${snapshot.items.length} antrean lokal? Data yang belum tersinkron tidak akan dikirim ke server.`
    );
    if (!ok) return;

    await clearSyncQueue();
    setAuthRequired(false);
    await loadSnapshot();
  };

  const bannerToneClass = !snapshot.isOnline
    ? "bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200"
    : authRequired || snapshot.failedCount > 0
    ? "bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200"
    : "bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-200";

  const lastWarmedTs = prewarm.finishedAt || cacheSummary.latestCachedAt;

  return (
    <>
      {/* TOP BANNER: Muncul saat Offline, ada antrean sync, atau sesi habis */}
      {showTopBanner && (
        <div
          className={`w-full border-b px-4 py-2.5 text-xs sm:text-sm transition-colors ${bannerToneClass}`}
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {!snapshot.isOnline ? (
                <WifiOff className="w-4 h-4 shrink-0" />
              ) : authRequired ? (
                <Lock className="w-4 h-4 shrink-0" />
              ) : snapshot.failedCount > 0 ? (
                <AlertTriangle className="w-4 h-4 shrink-0" />
              ) : snapshot.isSyncing ? (
                <RefreshCw className="w-4 h-4 shrink-0 animate-spin" />
              ) : (
                <Clock className="w-4 h-4 shrink-0" />
              )}

              <div className="truncate font-semibold">
                {!snapshot.isOnline ? (
                  <span>
                    Mode Offline — Menampilkan data tersimpan di perangkat (
                    {cacheSummary.count} halaman/endpoint tersimpan).
                    {totalQueued > 0
                      ? ` ${totalQueued} transaksi menunggu koneksi.`
                      : ""}
                  </span>
                ) : authRequired ? (
                  <span>
                    Sesi login berakhir saat sinkronisasi. Silakan login ulang
                    agar {totalQueued} data lokal dapat dikirim ke server.
                  </span>
                ) : snapshot.isSyncing ? (
                  <span>
                    Menyinkronkan {snapshot.pendingCount} data lokal ke
                    server...
                  </span>
                ) : snapshot.failedCount > 0 ? (
                  <span>
                    {snapshot.failedCount} antrean gagal sinkron
                    {snapshot.pendingCount > 0
                      ? `, ${snapshot.pendingCount} menunggu.`
                      : ". Periksa detail antrean."}
                  </span>
                ) : (
                  <span>
                    Koneksi kembali aktif — {snapshot.pendingCount} data lokal
                    siap disinkronkan.
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {snapshot.isOnline && snapshot.pendingCount > 0 && (
                <button
                  type="button"
                  disabled={snapshot.isSyncing}
                  onClick={handleSyncNow}
                  className="px-3 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs inline-flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50 transition-opacity"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${
                      snapshot.isSyncing ? "animate-spin" : ""
                    }`}
                  />
                  Sinkronkan Sekarang
                </button>
              )}

              {totalQueued > 0 && (
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="px-3 py-1 rounded-lg border border-current/30 bg-white/70 dark:bg-slate-900/50 font-bold text-xs inline-flex items-center gap-1 hover:bg-white dark:hover:bg-slate-900 transition-colors"
                >
                  Antrean ({totalQueued})
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TOMBOL FLOATING "SIAPKAN MODE OFFLINE" (Hanya saat Online & sudah Login) */}
      {isLoggedIn && snapshot.isOnline && (
        <div className="fixed bottom-4 right-4 z-40">
          <button
            type="button"
            disabled={prewarm.isRunning}
            onClick={handlePrepareOffline}
            title={`Simpan data semua halaman ke perangkat untuk mode offline.\nTersimpan: ${cacheSummary.count} data • Terakhir: ${formatShortTime(
              lastWarmedTs
            )}`}
            className={`px-3.5 py-2 rounded-full shadow-lg border text-xs font-bold inline-flex items-center gap-2 transition-all ${
              justWarmed
                ? "bg-emerald-600 text-white border-emerald-500"
                : prewarm.isRunning
                ? "bg-indigo-600 text-white border-indigo-500 cursor-wait"
                : "bg-white/95 dark:bg-slate-800/95 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 backdrop-blur-sm"
            }`}
          >
            {prewarm.isRunning ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>
                  Menyiapkan Offline ({prewarm.completed}/{prewarm.total})...
                </span>
              </>
            ) : justWarmed ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Data Offline Siap ({cacheSummary.count} tersimpan)</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Siapkan Mode Offline</span>
                {cacheSummary.count > 0 && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-[10px] text-slate-500 dark:text-slate-300">
                    <Database className="w-2.5 h-2.5" />
                    {cacheSummary.count}
                  </span>
                )}
              </>
            )}
          </button>
        </div>
      )}

      {/* MODAL / LACI DETAIL ANTREAN SINKRONISASI */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-800 h-full shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/50">
              <div>
                <h3 className="text-base font-bold text-slate-800 dark:text-white">
                  Antrean Sinkronisasi Lokal
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {snapshot.isOnline ? "Status: Online" : "Status: Offline"} •{" "}
                  {snapshot.pendingCount} menunggu, {snapshot.failedCount} gagal
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded-full text-slate-500 hover:text-red-500 hover:bg-slate-200/70 dark:hover:bg-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 space-y-3">
              {snapshot.items.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                  Semua data lokal sudah tersinkron ke server.
                </div>
              ) : (
                snapshot.items.map((item) => {
                  const isFailed = item.status === "failed";
                  const isSyncingItem = item.status === "syncing";
                  const isBusy = busyId === item.id || snapshot.isSyncing;

                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-xl border text-sm space-y-2 ${
                        isFailed
                          ? "bg-rose-50/60 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800"
                          : "bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-bold text-slate-800 dark:text-white truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                            {item.method} {item.url} •{" "}
                            {formatShortTime(item.createdAt)}
                          </div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
                            isFailed
                              ? "bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300"
                              : isSyncingItem
                              ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
                              : "bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300"
                          }`}
                        >
                          {isFailed
                            ? "Gagal"
                            : isSyncingItem
                            ? "Mengirim..."
                            : "Menunggu"}
                        </span>
                      </div>

                      {item.lastError && (
                        <div className="text-xs text-rose-700 dark:text-rose-300 bg-white/80 dark:bg-slate-900/70 border border-rose-200 dark:border-rose-900 rounded-lg p-2">
                          {item.lastError}
                        </div>
                      )}

                      <div className="flex items-center justify-end gap-2 pt-1">
                        {isFailed && (
                          <button
                            type="button"
                            disabled={!snapshot.isOnline || isBusy}
                            onClick={() => handleRetryItem(item)}
                            className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 inline-flex items-center gap-1"
                          >
                            <RotateCcw className="w-3.5 h-3.5" /> Coba Lagi
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDeleteItem(item)}
                          className="px-2.5 py-1 rounded-lg text-xs font-bold border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 disabled:opacity-40 inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Hapus
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {snapshot.items.length > 0 && (
              <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={snapshot.isSyncing}
                  onClick={handleClearAll}
                  className="px-3 py-2 rounded-lg text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-50"
                >
                  Hapus Semua
                </button>
                <button
                  type="button"
                  disabled={!snapshot.isOnline || snapshot.isSyncing}
                  onClick={handleSyncNow}
                  className="px-4 py-2 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 inline-flex items-center gap-1.5"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${
                      snapshot.isSyncing ? "animate-spin" : ""
                    }`}
                  />
                  Sinkronkan Semua
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}