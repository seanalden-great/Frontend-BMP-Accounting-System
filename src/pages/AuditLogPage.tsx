// // src/pages/AuditLogPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   Shield,
//   Lock,
//   RotateCcw,
//   Eye,
//   X,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type LogUser = {
//   id: number;
//   name?: string | null;
//   full_name?: string | null;
//   role?: string | null;
// };

// type AuditLogRow = {
//   id: number;
//   user_id?: number | null;
//   action: string;
//   module?: string | null;
//   table_name?: string | null;
//   description: string;
//   ip_address?: string | null;
//   old_data?: unknown;
//   new_data?: unknown;
//   created_at?: string | null;
//   user?: LogUser | null;
// };

// type PaginationMeta = {
//   current_page: number;
//   last_page: number;
//   per_page: number;
//   total: number;
//   from: number | null;
//   to: number | null;
// };

// type FilterParams = {
//   search: string;
//   action: string;
//   table_name: string;
//   date: string;
// };

// const formatDateTime = (iso?: string | null) => {
//   if (!iso) return "-";
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return iso;
//   const pad = (n: number) => String(n).padStart(2, "0");
//   return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(
//     d.getHours()
//   )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
// };

// const getActionBadgeClass = (action: string) => {
//   const upper = (action || "").toUpperCase();
//   if (upper.includes("APPROVE")) {
//     return "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800";
//   }
//   if (upper.includes("HAPUS") || upper.includes("DELETE")) {
//     return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800";
//   }
//   if (upper.includes("UBAH") || upper.includes("EDIT")) {
//     return "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800";
//   }
//   return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800";
// };

// const formatJsonBox = (val: unknown, emptyLabel: string) => {
//   if (val === null || val === undefined || val === "") return emptyLabel;
//   if (typeof val === "string") {
//     try {
//       return JSON.stringify(JSON.parse(val), null, 2);
//     } catch {
//       return val;
//     }
//   }
//   try {
//     return JSON.stringify(val, null, 2);
//   } catch {
//     return String(val);
//   }
// };

// export default function AuditLogPage() {
//   const [logs, setLogs] = useState<AuditLogRow[]>([]);
//   const [tables, setTables] = useState<string[]>([]);
//   const [actions, setActions] = useState<string[]>([]);
//   const [pagination, setPagination] = useState<PaginationMeta>({
//     current_page: 1,
//     last_page: 1,
//     per_page: 20,
//     total: 0,
//     from: null,
//     to: null,
//   });

//   // Draft input filter vs active filter
//   const [searchInput, setSearchInput] = useState("");
//   const [actionInput, setActionInput] = useState("");
//   const [tableInput, setTableInput] = useState("");
//   const [dateInput, setDateInput] = useState("");

//   const [appliedFilters, setAppliedFilters] = useState<FilterParams>({
//     search: "",
//     action: "",
//     table_name: "",
//     date: "",
//   });
//   const [page, setPage] = useState(1);

//   const [loading, setLoading] = useState(true);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [diffTarget, setDiffTarget] = useState<AuditLogRow | null>(null);

//   const fetchLogs = useCallback(
//     async (targetPage: number, filters: FilterParams) => {
//       setLoading(true);
//       setErrorMsg("");
//       try {
//         const params: Record<string, string | number> = { page: targetPage };
//         if (filters.search.trim()) params.search = filters.search.trim();
//         if (filters.action) params.action = filters.action;
//         if (filters.table_name) params.table_name = filters.table_name;
//         if (filters.date) params.date = filters.date;

//         const res = await api.get("/audit-logs", { params });
//         const d = res.data?.data;
//         setLogs(d?.logs ?? []);
//         if (d?.pagination) setPagination(d.pagination);
//         setTables(d?.tables ?? []);
//         setActions(d?.actions ?? []);
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat data Activity Log."));
//         setLogs([]);
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchLogs(page, appliedFilters);
//   }, [page, appliedFilters, fetchLogs]);

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setPage(1);
//     setAppliedFilters({
//       search: searchInput,
//       action: actionInput,
//       table_name: tableInput,
//       date: dateInput,
//     });
//   };

//   const handleReset = () => {
//     setSearchInput("");
//     setActionInput("");
//     setTableInput("");
//     setDateInput("");
//     setPage(1);
//     setAppliedFilters({ search: "", action: "", table_name: "", date: "" });
//   };

//   const hasActiveFilter = Boolean(
//     appliedFilters.search ||
//       appliedFilters.action ||
//       appliedFilters.table_name ||
//       appliedFilters.date
//   );

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative">
//       {/* ERROR BANNER */}
//       {errorMsg && (
//         <div className="bg-red-100 border border-red-400 text-red-800 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center">
//           <span>{errorMsg}</span>
//           <button type="button" onClick={() => setErrorMsg("")}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Shield className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//             Activity Log (Audit Trail)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Rekam jejak seluruh aktivitas pengguna secara permanen (Read-Only,
//             tidak dapat diubah atau dihapus)
//           </p>
//         </div>

//         <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600">
//           <Lock className="w-3.5 h-3.5" /> Log Permanen (Terkunci)
//         </span>
//       </div>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
//         >
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Cari User / Keterangan / IP
//             </label>
//             <input
//               type="text"
//               value={searchInput}
//               onChange={(e) => setSearchInput(e.target.value)}
//               placeholder="Ketik kata kunci..."
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Aksi
//             </label>
//             <select
//               value={actionInput}
//               onChange={(e) => setActionInput(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Aksi</option>
//               {actions.map((act) => (
//                 <option key={act} value={act}>
//                   {act}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Tabel / Modul
//             </label>
//             <select
//               value={tableInput}
//               onChange={(e) => setTableInput(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Tabel</option>
//               {tables.map((tbl) => (
//                 <option key={tbl} value={tbl}>
//                   {tbl}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Tanggal
//             </label>
//             <input
//               type="date"
//               value={dateInput}
//               onChange={(e) => setDateInput(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//             />
//           </div>

//           <div className="flex gap-2">
//             <button
//               type="submit"
//               className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg text-sm font-bold shadow-sm transition-colors"
//             >
//               Filter
//             </button>
//             {hasActiveFilter && (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600"
//                 title="Reset Filter"
//               >
//                 <RotateCcw className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* TABEL ACTIVITY LOG */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold w-40">Waktu</th>
//                 <th className="p-4 font-semibold w-44">User</th>
//                 <th className="p-4 font-semibold text-center w-28">Aksi</th>
//                 <th className="p-4 font-semibold w-36">Tabel / Modul</th>
//                 <th className="p-4 font-semibold">Keterangan Aktivitas</th>
//                 <th className="p-4 font-semibold text-center w-32">
//                   IP Address
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">
//                   Data Lama/Baru
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 8 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : logs.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada data Activity Log yang tercatat.
//                   </td>
//                 </tr>
//               ) : (
//                 logs.map((log) => {
//                   const userName = log.user
//                     ? log.user.full_name || log.user.name || `User #${log.user_id}`
//                     : `System / User #${log.user_id ?? "-"}`;
//                   const hasDiff =
//                     log.old_data !== null &&
//                     log.old_data !== undefined &&
//                     log.old_data !== ""
//                       ? true
//                       : log.new_data !== null &&
//                         log.new_data !== undefined &&
//                         log.new_data !== "";

//                   return (
//                     <tr
//                       key={log.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
//                         {formatDateTime(log.created_at)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         {userName}
//                         {log.user?.role && (
//                           <div className="text-[10px] font-medium text-slate-400">
//                             {log.user.role}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${getActionBadgeClass(
//                             log.action
//                           )}`}
//                         >
//                           {log.action}
//                         </span>
//                       </td>
//                       <td className="p-4 text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400">
//                         {log.table_name || log.module || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                         {log.description}
//                       </td>
//                       <td className="p-4 text-center text-xs font-mono text-slate-500 dark:text-slate-400">
//                         {log.ip_address || "-"}
//                       </td>
//                       <td className="p-4 text-center">
//                         {hasDiff ? (
//                           <button
//                             type="button"
//                             onClick={() => setDiffTarget(log)}
//                             className="bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400 px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 transition-colors"
//                           >
//                             <Eye className="w-3.5 h-3.5" /> Detail
//                           </button>
//                         ) : (
//                           <span className="text-xs text-slate-400">-</span>
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION */}
//         {pagination.last_page > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{pagination.from ?? 0}</b>–
//               <b>{pagination.to ?? 0}</b> dari <b>{pagination.total}</b> log
//             </span>
//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 disabled={pagination.current_page <= 1}
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 <ChevronLeft className="w-4 h-4" /> Prev
//               </button>
//               <span className="px-3 py-1.5 font-bold">
//                 {pagination.current_page} / {pagination.last_page}
//               </span>
//               <button
//                 type="button"
//                 disabled={pagination.current_page >= pagination.last_page}
//                 onClick={() =>
//                   setPage((p) => Math.min(pagination.last_page, p + 1))
//                 }
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 Next <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* MODAL PERBANDINGAN DATA LAMA VS DATA BARU */}
//       {diffTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDiffTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[85vh] border-t-4 border-indigo-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                   Perbandingan Data Lama vs Data Baru
//                 </h3>
//                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
//                   {diffTarget.description}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setDiffTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <p className="text-xs font-bold uppercase text-rose-600 dark:text-rose-400 mb-2">
//                   Data Lama (Before)
//                 </p>
//                 <pre className="p-3 bg-rose-50/50 dark:bg-slate-900 border border-rose-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap">
//                   {formatJsonBox(diffTarget.old_data, "(Tidak ada data lama)")}
//                 </pre>
//               </div>
//               <div>
//                 <p className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 mb-2">
//                   Data Baru (After)
//                 </p>
//                 <pre className="p-3 bg-emerald-50/50 dark:bg-slate-900 border border-emerald-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap">
//                   {formatJsonBox(diffTarget.new_data, "(Tidak ada data baru)")}
//                 </pre>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/AuditLogPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   Shield,
//   Lock,
//   RotateCcw,
//   RefreshCw,
//   Eye,
//   X,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type LogUser = {
//   id: number;
//   name?: string | null;
//   full_name?: string | null;
//   role?: string | null;
// };

// type AuditLogRow = {
//   id: number;
//   user_id?: number | null;
//   action: string;
//   module?: string | null;
//   table_name?: string | null;
//   description: string;
//   ip_address?: string | null;
//   old_data?: unknown;
//   new_data?: unknown;
//   created_at?: string | null;
//   user?: LogUser | null;
// };

// type PaginationMeta = {
//   current_page: number;
//   last_page: number;
//   per_page: number;
//   total: number;
//   from: number | null;
//   to: number | null;
// };

// type FilterParams = {
//   search: string;
//   action: string;
//   table_name: string;
//   date: string;
// };

// type AuditLogCache = {
//   logs: AuditLogRow[];
//   pagination: PaginationMeta;
//   tables: string[];
//   actions: string[];
// };

// const CACHE_PREFIX = "bmp_audit_logs_v1_";
// const EMPTY_FILTERS: FilterParams = {
//   search: "",
//   action: "",
//   table_name: "",
//   date: "",
// };
// const DEFAULT_PAGINATION: PaginationMeta = {
//   current_page: 1,
//   last_page: 1,
//   per_page: 20,
//   total: 0,
//   from: null,
//   to: null,
// };

// const buildCacheKey = (page: number, f: FilterParams) =>
//   `${CACHE_PREFIX}p${page}_${f.action || "all"}_${f.table_name || "all"}_${f.date || "all"}_${f.search.trim().toLowerCase() || "all"}`;

// const formatDateTime = (iso?: string | null) => {
//   if (!iso) return "-";
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return iso;
//   const pad = (n: number) => String(n).padStart(2, "0");
//   return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(
//     d.getHours()
//   )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
// };

// const getActionBadgeClass = (action: string) => {
//   const upper = (action || "").toUpperCase();
//   if (upper.includes("APPROVE")) {
//     return "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800";
//   }
//   if (upper.includes("HAPUS") || upper.includes("DELETE")) {
//     return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800";
//   }
//   if (upper.includes("UBAH") || upper.includes("EDIT")) {
//     return "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800";
//   }
//   return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800";
// };

// const formatJsonBox = (val: unknown, emptyLabel: string) => {
//   if (val === null || val === undefined || val === "") return emptyLabel;
//   if (typeof val === "string") {
//     try {
//       return JSON.stringify(JSON.parse(val), null, 2);
//     } catch {
//       return val;
//     }
//   }
//   try {
//     return JSON.stringify(val, null, 2);
//   } catch {
//     return String(val);
//   }
// };

// export default function AuditLogPage() {
//   const initialCacheRef = useRef<AuditLogCache | null>(
//     readSwrCache<AuditLogCache>(buildCacheKey(1, EMPTY_FILTERS))
//   );

//   const [logs, setLogs] = useState<AuditLogRow[]>(
//     () => initialCacheRef.current?.logs ?? []
//   );
//   const [tables, setTables] = useState<string[]>(
//     () => initialCacheRef.current?.tables ?? []
//   );
//   const [actions, setActions] = useState<string[]>(
//     () => initialCacheRef.current?.actions ?? []
//   );
//   const [pagination, setPagination] = useState<PaginationMeta>(
//     () => initialCacheRef.current?.pagination ?? DEFAULT_PAGINATION
//   );

//   // Draft input filter vs active filter
//   const [searchInput, setSearchInput] = useState("");
//   const [actionInput, setActionInput] = useState("");
//   const [tableInput, setTableInput] = useState("");
//   const [dateInput, setDateInput] = useState("");

//   const [appliedFilters, setAppliedFilters] =
//     useState<FilterParams>(EMPTY_FILTERS);
//   const [page, setPage] = useState(1);

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [refreshing, setRefreshing] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [diffTarget, setDiffTarget] = useState<AuditLogRow | null>(null);

//   const fetchLogs = useCallback(
//     async (targetPage: number, filters: FilterParams, forceRefresh = false) => {
//       const key = buildCacheKey(targetPage, filters);
//       const cached = !forceRefresh ? readSwrCache<AuditLogCache>(key) : null;

//       if (cached) {
//         setLogs(cached.logs);
//         setPagination(cached.pagination);
//         setTables(cached.tables);
//         setActions(cached.actions);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       } else {
//         setRefreshing(true);
//       }

//       setErrorMsg("");
//       try {
//         const params: Record<string, string | number> = { page: targetPage };
//         if (filters.search.trim()) params.search = filters.search.trim();
//         if (filters.action) params.action = filters.action;
//         if (filters.table_name) params.table_name = filters.table_name;
//         if (filters.date) params.date = filters.date;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/audit-logs", { params });
//         const d = res.data?.data;
//         const fresh: AuditLogCache = {
//           logs: d?.logs ?? [],
//           pagination: d?.pagination ?? DEFAULT_PAGINATION,
//           tables: d?.tables ?? [],
//           actions: d?.actions ?? [],
//         };

//         setLogs(fresh.logs);
//         setPagination(fresh.pagination);
//         setTables(fresh.tables);
//         setActions(fresh.actions);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat data Activity Log."));
//         if (!cached) setLogs([]);
//       } finally {
//         setLoading(false);
//         setRefreshing(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchLogs(page, appliedFilters, false);
//   }, [page, appliedFilters, fetchLogs]);

//   // Otomatis segarkan log saat ada transaksi baru di modul lain
//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchLogs(page, appliedFilters, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [page, appliedFilters, fetchLogs]);

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setPage(1);
//     setAppliedFilters({
//       search: searchInput,
//       action: actionInput,
//       table_name: tableInput,
//       date: dateInput,
//     });
//   };

//   const handleReset = () => {
//     setSearchInput("");
//     setActionInput("");
//     setTableInput("");
//     setDateInput("");
//     setPage(1);
//     setAppliedFilters(EMPTY_FILTERS);
//   };

//   const handleManualRefresh = () => {
//     clearSwrCacheByPrefix(CACHE_PREFIX);
//     fetchLogs(page, appliedFilters, true);
//   };

//   const hasActiveFilter = Boolean(
//     appliedFilters.search ||
//       appliedFilters.action ||
//       appliedFilters.table_name ||
//       appliedFilters.date
//   );

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* ERROR BANNER */}
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center transition-colors">
//           <span>{errorMsg}</span>
//           <button
//             type="button"
//             onClick={() => setErrorMsg("")}
//             className="p-1 hover:opacity-70"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Shield className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//             Activity Log (Audit Trail)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Rekam jejak seluruh aktivitas pengguna secara permanen (Read-Only,
//             tidak dapat diubah atau dihapus)
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             disabled={refreshing}
//             onClick={handleManualRefresh}
//             className="bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors disabled:opacity-60"
//             title="Muat ulang aktivitas terbaru"
//           >
//             <RefreshCw
//               className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
//             />{" "}
//             Segarkan
//           </button>
//           <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600">
//             <Lock className="w-3.5 h-3.5" /> Log Permanen (Terkunci)
//           </span>
//         </div>
//       </div>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
//         >
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Cari User / Keterangan / IP
//             </label>
//             <input
//               type="text"
//               value={searchInput}
//               onChange={(e) => setSearchInput(e.target.value)}
//               placeholder="Ketik kata kunci..."
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Aksi
//             </label>
//             <select
//               value={actionInput}
//               onChange={(e) => setActionInput(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Aksi</option>
//               {actions.map((act) => (
//                 <option key={act} value={act}>
//                   {act}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Tabel / Modul
//             </label>
//             <select
//               value={tableInput}
//               onChange={(e) => setTableInput(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Tabel</option>
//               {tables.map((tbl) => (
//                 <option key={tbl} value={tbl}>
//                   {tbl}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Tanggal
//             </label>
//             <input
//               type="date"
//               value={dateInput}
//               onChange={(e) => setDateInput(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//             />
//           </div>

//           <div className="flex gap-2">
//             <button
//               type="submit"
//               className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg text-sm font-bold shadow-sm transition-colors"
//             >
//               Filter
//             </button>
//             {hasActiveFilter && (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
//                 title="Reset Filter"
//               >
//                 <RotateCcw className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* TABEL ACTIVITY LOG */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold w-40">Waktu</th>
//                 <th className="p-4 font-semibold w-44">User</th>
//                 <th className="p-4 font-semibold text-center w-28">Aksi</th>
//                 <th className="p-4 font-semibold w-36">Tabel / Modul</th>
//                 <th className="p-4 font-semibold">Keterangan Aktivitas</th>
//                 <th className="p-4 font-semibold text-center w-32">
//                   IP Address
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">
//                   Data Lama/Baru
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 8 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : logs.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada data Activity Log yang tercatat.
//                   </td>
//                 </tr>
//               ) : (
//                 logs.map((log) => {
//                   const userName = log.user
//                     ? log.user.full_name ||
//                       log.user.name ||
//                       `User #${log.user_id}`
//                     : `System / User #${log.user_id ?? "-"}`;
//                   const hasDiff =
//                     log.old_data !== null &&
//                     log.old_data !== undefined &&
//                     log.old_data !== ""
//                       ? true
//                       : log.new_data !== null &&
//                         log.new_data !== undefined &&
//                         log.new_data !== "";

//                   return (
//                     <tr
//                       key={log.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
//                         {formatDateTime(log.created_at)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         {userName}
//                         {log.user?.role && (
//                           <div className="text-[10px] font-medium text-slate-400">
//                             {log.user.role}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${getActionBadgeClass(
//                             log.action
//                           )}`}
//                         >
//                           {log.action}
//                         </span>
//                       </td>
//                       <td className="p-4 text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400">
//                         {log.table_name || log.module || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                         {log.description}
//                       </td>
//                       <td className="p-4 text-center text-xs font-mono text-slate-500 dark:text-slate-400">
//                         {log.ip_address || "-"}
//                       </td>
//                       <td className="p-4 text-center">
//                         {hasDiff ? (
//                           <button
//                             type="button"
//                             onClick={() => setDiffTarget(log)}
//                             className="bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400 px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 transition-colors"
//                           >
//                             <Eye className="w-3.5 h-3.5" /> Detail
//                           </button>
//                         ) : (
//                           <span className="text-xs text-slate-400">-</span>
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION */}
//         {pagination.last_page > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{pagination.from ?? 0}</b>–
//               <b>{pagination.to ?? 0}</b> dari <b>{pagination.total}</b> log
//             </span>
//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 disabled={pagination.current_page <= 1}
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 <ChevronLeft className="w-4 h-4" /> Prev
//               </button>
//               <span className="px-3 py-1.5 font-bold">
//                 {pagination.current_page} / {pagination.last_page}
//               </span>
//               <button
//                 type="button"
//                 disabled={pagination.current_page >= pagination.last_page}
//                 onClick={() =>
//                   setPage((p) => Math.min(pagination.last_page, p + 1))
//                 }
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 Next <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* MODAL PERBANDINGAN DATA LAMA VS DATA BARU */}
//       {diffTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDiffTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[85vh] border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                   Perbandingan Data Lama vs Data Baru
//                 </h3>
//                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
//                   {diffTarget.description}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setDiffTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <p className="text-xs font-bold uppercase text-rose-600 dark:text-rose-400 mb-2">
//                   Data Lama (Before)
//                 </p>
//                 <pre className="p-3 bg-rose-50/50 dark:bg-slate-900 border border-rose-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap">
//                   {formatJsonBox(diffTarget.old_data, "(Tidak ada data lama)")}
//                 </pre>
//               </div>
//               <div>
//                 <p className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 mb-2">
//                   Data Baru (After)
//                 </p>
//                 <pre className="p-3 bg-emerald-50/50 dark:bg-slate-900 border border-emerald-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap">
//                   {formatJsonBox(diffTarget.new_data, "(Tidak ada data baru)")}
//                 </pre>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/AuditLogPage.tsx
// import { useEffect, useState, useCallback, useMemo, useRef } from "react";
// import {
//   Shield,
//   Lock,
//   RotateCcw,
//   RefreshCw,
//   Eye,
//   X,
//   Search,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";
// import {
//   useTableColumnControls,
//   TextColumnHeader,
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type LogUser = {
//   id: number;
//   name?: string | null;
//   full_name?: string | null;
//   role?: string | null;
// };

// type AuditLogRow = {
//   id: number;
//   user_id?: number | null;
//   action: string;
//   module?: string | null;
//   table_name?: string | null;
//   description: string;
//   ip_address?: string | null;
//   old_data?: unknown;
//   new_data?: unknown;
//   created_at?: string | null;
//   user?: LogUser | null;
// };

// type AuditLogCache = {
//   logs: AuditLogRow[];
//   tables: string[];
//   actions: string[];
// };

// type AuditTextCol =
//   | "user"
//   | "action"
//   | "table_name"
//   | "description"
//   | "ip_address";
// type AuditSortCol = AuditTextCol | "created_at";

// const AUDIT_TEXT_COLS: readonly AuditTextCol[] = [
//   "user",
//   "action",
//   "table_name",
//   "description",
//   "ip_address",
// ];

// const AUDIT_COL_LABELS: Record<AuditSortCol, string> = {
//   created_at: "Waktu",
//   user: "User",
//   action: "Aksi",
//   table_name: "Tabel / Modul",
//   description: "Keterangan Aktivitas",
//   ip_address: "IP Address",
// };

// const CACHE_PREFIX = "bmp_audit_logs_v2_";
// const buildCacheKey = (date: string) => `${CACHE_PREFIX}${date || "latest"}`;
// const PER_PAGE = 20;

// const formatDateTime = (iso?: string | null) => {
//   if (!iso) return "-";
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return iso;
//   const pad = (n: number) => String(n).padStart(2, "0");
//   return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(
//     d.getHours()
//   )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
// };

// const getLogUserName = (log: AuditLogRow) =>
//   log.user
//     ? log.user.full_name || log.user.name || `User #${log.user_id}`
//     : `System / User #${log.user_id ?? "-"}`;

// const getActionBadgeClass = (action: string) => {
//   const upper = (action || "").toUpperCase();
//   if (upper.includes("APPROVE")) {
//     return "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800";
//   }
//   if (upper.includes("HAPUS") || upper.includes("DELETE")) {
//     return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800";
//   }
//   if (upper.includes("UBAH") || upper.includes("EDIT")) {
//     return "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800";
//   }
//   return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800";
// };

// const formatJsonBox = (val: unknown, emptyLabel: string) => {
//   if (val === null || val === undefined || val === "") return emptyLabel;
//   if (typeof val === "string") {
//     try {
//       return JSON.stringify(JSON.parse(val), null, 2);
//     } catch {
//       return val;
//     }
//   }
//   try {
//     return JSON.stringify(val, null, 2);
//   } catch {
//     return String(val);
//   }
// };

// export default function AuditLogPage() {
//   const initialCacheRef = useRef<AuditLogCache | null>(
//     readSwrCache<AuditLogCache>(buildCacheKey(""))
//   );

//   const [logs, setLogs] = useState<AuditLogRow[]>(
//     () => initialCacheRef.current?.logs ?? []
//   );
//   const [tables, setTables] = useState<string[]>(
//     () => initialCacheRef.current?.tables ?? []
//   );
//   const [actions, setActions] = useState<string[]>(
//     () => initialCacheRef.current?.actions ?? []
//   );

//   // Filter Real-Time 0ms (search, action, table) + Filter Tanggal (SWR per tanggal)
//   const [search, setSearch] = useState("");
//   const [actionFilter, setActionFilter] = useState("");
//   const [tableFilter, setTableFilter] = useState("");
//   const [dateFilter, setDateFilter] = useState("");
//   const [page, setPage] = useState(1);

//   const {
//     columnFilters,
//     sortConfig,
//     setSortConfig,
//     openFilterCol,
//     setOpenFilterCol,
//     toggleSort,
//     setExplicitSort,
//     openPopover,
//     updateColumnFilter,
//     resetColumnFilter,
//     resetAllColumnControls,
//     hasActiveColumnFilters,
//   } = useTableColumnControls<AuditTextCol, AuditSortCol>(AUDIT_TEXT_COLS);

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [refreshing, setRefreshing] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [diffTarget, setDiffTarget] = useState<AuditLogRow | null>(null);

//   const fetchLogs = useCallback(
//     async (targetDate: string, forceRefresh = false) => {
//       const key = buildCacheKey(targetDate);
//       const cached = !forceRefresh ? readSwrCache<AuditLogCache>(key) : null;

//       if (cached) {
//         setLogs(cached.logs);
//         setTables(cached.tables);
//         setActions(cached.actions);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       } else {
//         setRefreshing(true);
//       }

//       setErrorMsg("");
//       try {
//         const firstParams: Record<string, string | number> = { page: 1 };
//         if (targetDate) firstParams.date = targetDate;
//         if (forceRefresh) firstParams.refresh = 1;

//         const firstRes = await api.get("/audit-logs", { params: firstParams });
//         const d = firstRes.data?.data;

//         let allLogs: AuditLogRow[] = d?.logs ?? [];
//         const nextTables: string[] = d?.tables ?? [];
//         const nextActions: string[] = d?.actions ?? [];
//         const lastPage = Number(d?.pagination?.last_page ?? 1);

//         // Tampilkan halaman 1 segera
//         setLogs(allLogs);
//         setTables(nextTables);
//         setActions(nextActions);
//         setLoading(false);

//         // Gabungkan halaman berikutnya secara paralel di background (maks 15 hal / 300 log terbaru; maks 25 hal jika per tanggal)
//         if (lastPage > 1) {
//           const maxPages = targetDate ? 25 : 15;
//           const cappedLast = Math.min(lastPage, maxPages);
//           const pageNumbers = Array.from(
//             { length: cappedLast - 1 },
//             (_, i) => i + 2
//           );
//           const restResponses = await Promise.all(
//             pageNumbers.map((p) => {
//               const pParams: Record<string, string | number> = { page: p };
//               if (targetDate) pParams.date = targetDate;
//               if (forceRefresh) pParams.refresh = 1;
//               return api.get("/audit-logs", { params: pParams });
//             })
//           );

//           const seen = new Set(allLogs.map((l) => l.id));
//           const merged = [...allLogs];
//           for (const r of restResponses) {
//             const rows: AuditLogRow[] = r.data?.data?.logs ?? [];
//             for (const row of rows) {
//               if (!seen.has(row.id)) {
//                 seen.add(row.id);
//                 merged.push(row);
//               }
//             }
//           }
//           allLogs = merged;
//           setLogs(allLogs);
//         }

//         writeSwrCache<AuditLogCache>(key, {
//           logs: allLogs,
//           tables: nextTables,
//           actions: nextActions,
//         });
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat data Activity Log."));
//         if (!cached) setLogs([]);
//       } finally {
//         setLoading(false);
//         setRefreshing(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchLogs(dateFilter, false);
//   }, [dateFilter, fetchLogs]);

//   // Otomatis segarkan log saat ada transaksi baru di modul lain
//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchLogs(dateFilter, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [dateFilter, fetchLogs]);

//   // Reset halaman ke 1 saat filter/search/sortir berubah
//   useEffect(() => {
//     setPage(1);
//   }, [search, actionFilter, tableFilter, dateFilter, columnFilters, sortConfig]);

//   const extractTextCol = useCallback(
//     (log: AuditLogRow, col: AuditTextCol): string => {
//       switch (col) {
//         case "user":
//           return getLogUserName(log);
//         case "action":
//           return log.action || "";
//         case "table_name":
//           return log.table_name || log.module || "";
//         case "description":
//           return log.description || "";
//         case "ip_address":
//           return log.ip_address || "";
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(logs, AUDIT_TEXT_COLS, extractTextCol),
//     [logs, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedLogs = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = logs.filter((log) => {
//       const userName = getLogUserName(log);
//       const tblName = log.table_name || log.module || "";

//       if (actionFilter && log.action !== actionFilter) return false;
//       if (tableFilter && tblName !== tableFilter) return false;

//       if (q !== "") {
//         const haystack = [
//           formatDateTime(log.created_at),
//           userName,
//           log.user?.role || "",
//           log.action || "",
//           tblName,
//           log.description || "",
//           log.ip_address || "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(userName, columnFilters.user)) return false;
//       if (!matchesTextColumnFilter(log.action, columnFilters.action))
//         return false;
//       if (!matchesTextColumnFilter(tblName, columnFilters.table_name))
//         return false;
//       if (!matchesTextColumnFilter(log.description, columnFilters.description))
//         return false;
//       if (!matchesTextColumnFilter(log.ip_address, columnFilters.ip_address))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       const cmp =
//         key === "created_at"
//           ? compareDateStrings(a.created_at, b.created_at)
//           : compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     logs,
//     search,
//     actionFilter,
//     tableFilter,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//   ]);

//   // Client-side pagination 0ms
//   const totalFiltered = displayedLogs.length;
//   const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
//   const safePage = Math.min(page, lastPage);
//   const startIdx = (safePage - 1) * PER_PAGE;
//   const paginatedLogs = displayedLogs.slice(startIdx, startIdx + PER_PAGE);
//   const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
//   const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" ||
//     actionFilter !== "" ||
//     tableFilter !== "" ||
//     dateFilter !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const handleReset = () => {
//     setSearch("");
//     setActionFilter("");
//     setTableFilter("");
//     setDateFilter("");
//     resetAllColumnControls();
//     setPage(1);
//   };

//   const handleManualRefresh = () => {
//     clearSwrCacheByPrefix(CACHE_PREFIX);
//     fetchLogs(dateFilter, true);
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* ERROR BANNER */}
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center transition-colors">
//           <span>{errorMsg}</span>
//           <button
//             type="button"
//             onClick={() => setErrorMsg("")}
//             className="p-1 hover:opacity-70"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Shield className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//             Activity Log (Audit Trail)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Rekam jejak seluruh aktivitas pengguna secara permanen (Read-Only,
//             tidak dapat diubah atau dihapus)
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             disabled={refreshing}
//             onClick={handleManualRefresh}
//             className="bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors disabled:opacity-60"
//             title="Muat ulang aktivitas terbaru"
//           >
//             <RefreshCw
//               className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
//             />{" "}
//             Segarkan
//           </button>
//           <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600">
//             <Lock className="w-3.5 h-3.5" /> Log Permanen (Terkunci)
//           </span>
//         </div>
//       </div>

//       {/* FILTER BAR REAL-TIME 0ms */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
//           <div className="lg:col-span-2">
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Cari User / Keterangan / IP (Real-time)
//             </label>
//             <div className="relative">
//               <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Ketik nama user, keterangan, tabel, atau IP..."
//                 className="w-full pl-9 pr-8 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
//               />
//               {search && (
//                 <button
//                   type="button"
//                   onClick={() => setSearch("")}
//                   className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Aksi
//             </label>
//             <select
//               value={actionFilter}
//               onChange={(e) => setActionFilter(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Aksi</option>
//               {actions.map((act) => (
//                 <option key={act} value={act}>
//                   {act}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Tabel / Modul
//             </label>
//             <select
//               value={tableFilter}
//               onChange={(e) => setTableFilter(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Tabel</option>
//               {tables.map((tbl) => (
//                 <option key={tbl} value={tbl}>
//                   {tbl}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="flex items-end gap-2">
//             <div className="flex-1">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Tanggal
//               </label>
//               <input
//                 type="date"
//                 value={dateFilter}
//                 onChange={(e) => setDateFilter(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//               />
//             </div>

//             {hasAnyFilterOrSort && (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors border border-slate-300 dark:border-slate-600 shrink-0"
//                 title="Reset Semua Filter"
//               >
//                 <RotateCcw className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
//             <span>
//               Menampilkan{" "}
//               <b className="text-slate-800 dark:text-white">{totalFiltered}</b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">{logs.length}</b>{" "}
//               log termuat
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {AUDIT_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
//                     >
//                       {AUDIT_COL_LABELS[col]}:
//                       {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                       {f.firstLetter && f.text.trim() && " +"}
//                       {f.text.trim() && ` "${f.text.trim()}"`}
//                       <button
//                         type="button"
//                         onClick={() => resetColumnFilter(col)}
//                         className="hover:text-red-500"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   );
//                 })}
//                 {sortConfig && (
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
//                     Urut: {AUDIT_COL_LABELS[sortConfig.key]} (
//                     {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                     <button
//                       type="button"
//                       onClick={() => setSortConfig(null)}
//                       className="hover:text-red-500"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* TABEL ACTIVITY LOG */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-44">
//                   <NumericColumnHeader
//                     label="Waktu"
//                     colKey="created_at"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-44">
//                   <TextColumnHeader
//                     label="User"
//                     colKey="user"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.user}
//                     isOpen={openFilterCol?.key === "user"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-32">
//                   <TextColumnHeader
//                     label="Aksi"
//                     colKey="action"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.action}
//                     isOpen={openFilterCol?.key === "action"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 w-40">
//                   <TextColumnHeader
//                     label="Tabel / Modul"
//                     colKey="table_name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.table_name}
//                     isOpen={openFilterCol?.key === "table_name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Keterangan Aktivitas"
//                     colKey="description"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.description}
//                     isOpen={openFilterCol?.key === "description"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-36">
//                   <TextColumnHeader
//                     label="IP Address"
//                     colKey="ip_address"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.ip_address}
//                     isOpen={openFilterCol?.key === "ip_address"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">
//                   Data Lama/Baru
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 8 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : paginatedLogs.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada Activity Log yang cocok dengan pencarian atau filter."
//                       : "Belum ada data Activity Log yang tercatat."}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedLogs.map((log) => {
//                   const userName = getLogUserName(log);
//                   const hasDiff =
//                     log.old_data !== null &&
//                     log.old_data !== undefined &&
//                     log.old_data !== ""
//                       ? true
//                       : log.new_data !== null &&
//                         log.new_data !== undefined &&
//                         log.new_data !== "";

//                   return (
//                     <tr
//                       key={log.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
//                         {formatDateTime(log.created_at)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         {userName}
//                         {log.user?.role && (
//                           <div className="text-[10px] font-medium text-slate-400">
//                             {log.user.role}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${getActionBadgeClass(
//                             log.action
//                           )}`}
//                         >
//                           {log.action}
//                         </span>
//                       </td>
//                       <td className="p-4 text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400">
//                         {log.table_name || log.module || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                         {log.description}
//                       </td>
//                       <td className="p-4 text-center text-xs font-mono text-slate-500 dark:text-slate-400">
//                         {log.ip_address || "-"}
//                       </td>
//                       <td className="p-4 text-center">
//                         {hasDiff ? (
//                           <button
//                             type="button"
//                             onClick={() => setDiffTarget(log)}
//                             className="bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400 px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 transition-colors"
//                           >
//                             <Eye className="w-3.5 h-3.5" /> Detail
//                           </button>
//                         ) : (
//                           <span className="text-xs text-slate-400">-</span>
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION (0ms CLIENT-SIDE) */}
//         {lastPage > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{fromItem}</b>–<b>{toItem}</b> dari{" "}
//               <b>{totalFiltered}</b> log
//             </span>
//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 disabled={safePage <= 1}
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 <ChevronLeft className="w-4 h-4" /> Prev
//               </button>
//               <span className="px-3 py-1.5 font-bold">
//                 {safePage} / {lastPage}
//               </span>
//               <button
//                 type="button"
//                 disabled={safePage >= lastPage}
//                 onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 Next <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={AUDIT_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL PERBANDINGAN DATA LAMA VS DATA BARU */}
//       {diffTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDiffTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[85vh] border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                   Perbandingan Data Lama vs Data Baru
//                 </h3>
//                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
//                   {diffTarget.description}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setDiffTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <p className="text-xs font-bold uppercase text-rose-600 dark:text-rose-400 mb-2">
//                   Data Lama (Before)
//                 </p>
//                 <pre className="p-3 bg-rose-50/50 dark:bg-slate-900 border border-rose-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap">
//                   {formatJsonBox(diffTarget.old_data, "(Tidak ada data lama)")}
//                 </pre>
//               </div>
//               <div>
//                 <p className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 mb-2">
//                   Data Baru (After)
//                 </p>
//                 <pre className="p-3 bg-emerald-50/50 dark:bg-slate-900 border border-emerald-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap">
//                   {formatJsonBox(diffTarget.new_data, "(Tidak ada data baru)")}
//                 </pre>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/AuditLogPage.tsx
import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import {
  Shield,
  Lock,
  RotateCcw,
  RefreshCw,
  Eye,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  readSwrCache,
  writeSwrCache,
  clearSwrCacheByPrefix,
} from "../lib/swrCache";
import {
  useTableColumnControls,
  TextColumnHeader,
  NumericColumnHeader,
  ColumnFilterPopover,
  matchesTextColumnFilter,
  collectFirstLetters,
  compareStringsId,
  compareDateStrings,
} from "../components/TableColumnTools";

type LogUser = {
  id: number;
  name?: string | null;
  full_name?: string | null;
  role?: string | null;
};

type AuditLogRow = {
  id: number;
  user_id?: number | null;
  action: string;
  module?: string | null;
  table_name?: string | null;
  description: string;
  ip_address?: string | null;
  old_data?: unknown;
  new_data?: unknown;
  created_at?: string | null;
  user?: LogUser | null;
};

type AuditLogCache = {
  logs: AuditLogRow[];
  tables: string[];
  actions: string[];
};

type AuditTextCol =
  | "user"
  | "action"
  | "table_name"
  | "description"
  | "ip_address";
type AuditSortCol = AuditTextCol | "created_at";

const AUDIT_TEXT_COLS: readonly AuditTextCol[] = [
  "user",
  "action",
  "table_name",
  "description",
  "ip_address",
];

const CACHE_PREFIX = "bmp_audit_logs_v2_";
const buildCacheKey = (date: string) => `${CACHE_PREFIX}${date || "latest"}`;
const PER_PAGE = 20;

const formatDateTime = (iso?: string | null) => {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
};

const getLogUserName = (log: AuditLogRow) =>
  log.user
    ? log.user.full_name || log.user.name || `User #${log.user_id}`
    : `System / User #${log.user_id ?? "-"}`;

const getActionBadgeClass = (action: string) => {
  const upper = (action || "").toUpperCase();
  if (upper.includes("APPROVE")) {
    return "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800";
  }
  if (upper.includes("HAPUS") || upper.includes("DELETE")) {
    return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800";
  }
  if (upper.includes("UBAH") || upper.includes("EDIT")) {
    return "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800";
  }
  return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800";
};

const formatJsonBox = (val: unknown, emptyLabel: string) => {
  if (val === null || val === undefined || val === "") return emptyLabel;
  if (typeof val === "string") {
    try {
      return JSON.stringify(JSON.parse(val), null, 2);
    } catch {
      return val;
    }
  }
  try {
    return JSON.stringify(val, null, 2);
  } catch {
    return String(val);
  }
};

export default function AuditLogPage() {
  const { t } = useLanguage();

  const colLabels = useMemo<Record<AuditSortCol, string>>(
    () => ({
      created_at: t("auditLog.colTime"),
      user: t("auditLog.colUser"),
      action: t("auditLog.colAction"),
      table_name: t("auditLog.colTable"),
      description: t("auditLog.colDesc"),
      ip_address: t("auditLog.colIp"),
    }),
    [t]
  );

  const initialCacheRef = useRef<AuditLogCache | null>(
    readSwrCache<AuditLogCache>(buildCacheKey(""))
  );

  const [logs, setLogs] = useState<AuditLogRow[]>(
    () => initialCacheRef.current?.logs ?? []
  );
  const [tables, setTables] = useState<string[]>(
    () => initialCacheRef.current?.tables ?? []
  );
  const [actions, setActions] = useState<string[]>(
    () => initialCacheRef.current?.actions ?? []
  );

  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("");
  const [tableFilter, setTableFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [page, setPage] = useState(1);

  const {
    columnFilters,
    sortConfig,
    setSortConfig,
    openFilterCol,
    setOpenFilterCol,
    toggleSort,
    setExplicitSort,
    openPopover,
    updateColumnFilter,
    resetColumnFilter,
    resetAllColumnControls,
    hasActiveColumnFilters,
  } = useTableColumnControls<AuditTextCol, AuditSortCol>(AUDIT_TEXT_COLS);

  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [diffTarget, setDiffTarget] = useState<AuditLogRow | null>(null);

  const fetchLogs = useCallback(
    async (targetDate: string, forceRefresh = false) => {
      const key = buildCacheKey(targetDate);
      const cached = !forceRefresh ? readSwrCache<AuditLogCache>(key) : null;

      if (cached) {
        setLogs(cached.logs);
        setTables(cached.tables);
        setActions(cached.actions);
        setLoading(false);
      } else if (!forceRefresh) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      // setErrorMsg("");
      // try {
      //   const firstParams: Record<string, string | number> = { page: 1 };
      //   if (targetDate) firstParams.date = targetDate;
      //   if (forceRefresh) firstParams.refresh = 1;

      //   const firstRes = await api.get("/audit-logs", { params: firstParams });
      //   const d = firstRes.data?.data;

      //   let allLogs: AuditLogRow[] = d?.logs ?? [];
      //   const nextTables: string[] = d?.tables ?? [];
      //   const nextActions: string[] = d?.actions ?? [];
      //   const lastPage = Number(d?.pagination?.last_page ?? 1);

      //   setLogs(allLogs);
      //   setTables(nextTables);
      //   setActions(nextActions);
      //   setLoading(false);

      //   if (lastPage > 1) {
      //     const maxPages = targetDate ? 25 : 15;
      //     const cappedLast = Math.min(lastPage, maxPages);
      //     const pageNumbers = Array.from(
      //       { length: cappedLast - 1 },
      //       (_, i) => i + 2
      //     );
      //     const restResponses = await Promise.all(
      //       pageNumbers.map((p) => {
      //         const pParams: Record<string, string | number> = { page: p };
      //         if (targetDate) pParams.date = targetDate;
      //         if (forceRefresh) pParams.refresh = 1;
      //         return api.get("/audit-logs", { params: pParams });
      //       })
      //     );

      //     const seen = new Set(allLogs.map((l) => l.id));
      //     const merged = [...allLogs];
      //     for (const r of restResponses) {
      //       const rows: AuditLogRow[] = r.data?.data?.logs ?? [];
      //       for (const row of rows) {
      //         if (!seen.has(row.id)) {
      //           seen.add(row.id);
      //           merged.push(row);
      //         }
      //       }
      //     }
      //     allLogs = merged;
      //     setLogs(allLogs);
      //   }

      //   writeSwrCache<AuditLogCache>(key, {
      //     logs: allLogs,
      //     tables: nextTables,
      //     actions: nextActions,
      //   });
      // } catch (err) {
      //   setErrorMsg(extractApiError(err, t("auditLog.errLoad")));
      //   if (!cached) setLogs([]);
      // } finally {
      //   setLoading(false);
      //   setRefreshing(false);
      // }

      setErrorMsg("");
      try {
        const params: Record<string, string | number> = {
          page: 1,
          per_page: targetDate ? 500 : 300,
        };
        if (targetDate) params.date = targetDate;
        if (forceRefresh) params.refresh = 1;

        const res = await api.get("/audit-logs", { params });
        const d = res.data?.data;

        const allLogs: AuditLogRow[] = d?.logs ?? [];
        const nextTables: string[] = d?.tables ?? [];
        const nextActions: string[] = d?.actions ?? [];

        setLogs(allLogs);
        setTables(nextTables);
        setActions(nextActions);

        writeSwrCache<AuditLogCache>(key, {
          logs: allLogs,
          tables: nextTables,
          actions: nextActions,
        });
      } catch (err) {
        setErrorMsg(extractApiError(err, t("auditLog.errLoad")));
        if (!cached) setLogs([]);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchLogs(dateFilter, false);
  }, [dateFilter, fetchLogs]);

  useEffect(() => {
    const handleUpdated = () => {
      clearSwrCacheByPrefix(CACHE_PREFIX);
      fetchLogs(dateFilter, true);
    };
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [dateFilter, fetchLogs]);

  useEffect(() => {
    setPage(1);
  }, [search, actionFilter, tableFilter, dateFilter, columnFilters, sortConfig]);

  const extractTextCol = useCallback(
    (log: AuditLogRow, col: AuditTextCol): string => {
      switch (col) {
        case "user":
          return getLogUserName(log);
        case "action":
          return log.action || "";
        case "table_name":
          return log.table_name || log.module || "";
        case "description":
          return log.description || "";
        case "ip_address":
          return log.ip_address || "";
      }
    },
    []
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(logs, AUDIT_TEXT_COLS, extractTextCol),
    [logs, extractTextCol]
  );

  const displayedLogs = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = logs.filter((log) => {
      const userName = getLogUserName(log);
      const tblName = log.table_name || log.module || "";

      if (actionFilter && log.action !== actionFilter) return false;
      if (tableFilter && tblName !== tableFilter) return false;

      if (q !== "") {
        const haystack = [
          formatDateTime(log.created_at),
          userName,
          log.user?.role || "",
          log.action || "",
          tblName,
          log.description || "",
          log.ip_address || "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(userName, columnFilters.user)) return false;
      if (!matchesTextColumnFilter(log.action, columnFilters.action))
        return false;
      if (!matchesTextColumnFilter(tblName, columnFilters.table_name))
        return false;
      if (!matchesTextColumnFilter(log.description, columnFilters.description))
        return false;
      if (!matchesTextColumnFilter(log.ip_address, columnFilters.ip_address))
        return false;

      return true;
    });

    if (!sortConfig) return filtered;
    const { key, direction } = sortConfig;

    return [...filtered].sort((a, b) => {
      const cmp =
        key === "created_at"
          ? compareDateStrings(a.created_at, b.created_at)
          : compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    logs,
    search,
    actionFilter,
    tableFilter,
    columnFilters,
    sortConfig,
    extractTextCol,
  ]);

  const totalFiltered = displayedLogs.length;
  const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
  const safePage = Math.min(page, lastPage);
  const startIdx = (safePage - 1) * PER_PAGE;
  const paginatedLogs = displayedLogs.slice(startIdx, startIdx + PER_PAGE);
  const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
  const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

  const hasAnyFilterOrSort =
    search.trim() !== "" ||
    actionFilter !== "" ||
    tableFilter !== "" ||
    dateFilter !== "" ||
    hasActiveColumnFilters ||
    sortConfig !== null;

  const handleReset = () => {
    setSearch("");
    setActionFilter("");
    setTableFilter("");
    setDateFilter("");
    resetAllColumnControls();
    setPage(1);
  };

  const handleManualRefresh = () => {
    clearSwrCacheByPrefix(CACHE_PREFIX);
    fetchLogs(dateFilter, true);
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
      {/* ERROR BANNER */}
      {errorMsg && (
        <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center transition-colors">
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg("")}
            className="p-1 hover:opacity-70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <Shield className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
            {t("auditLog.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("auditLog.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={refreshing}
            onClick={handleManualRefresh}
            className="bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors disabled:opacity-60"
            title={t("auditLog.refreshTitle")}
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
            />{" "}
            {t("auditLog.refreshBtn")}
          </button>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600">
            <Lock className="w-3.5 h-3.5" /> {t("auditLog.lockedBadge")}
          </span>
        </div>
      </div>

      {/* FILTER BAR REAL-TIME 0ms */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div className="lg:col-span-2">
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              {t("auditLog.searchLabel")}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("auditLog.searchPlaceholder")}
                className="w-full pl-9 pr-8 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              {t("auditLog.actionLabel")}
            </label>
            <select
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm"
            >
              <option value="">{t("auditLog.allActions")}</option>
              {actions.map((act) => (
                <option key={act} value={act}>
                  {act}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              {t("auditLog.tableLabel")}
            </label>
            <select
              value={tableFilter}
              onChange={(e) => setTableFilter(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm"
            >
              <option value="">{t("auditLog.allTables")}</option>
              {tables.map((tbl) => (
                <option key={tbl} value={tbl}>
                  {tbl}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-2">
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                {t("auditLog.dateLabel")}
              </label>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm dark:[color-scheme:dark]"
              />
            </div>

            {hasAnyFilterOrSort && (
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors border border-slate-300 dark:border-slate-600 shrink-0"
                title={t("auditLog.resetAllTitle")}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {!loading && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
            <span>
              {t("auditLog.showingCount", {
                shown: totalFiltered,
                total: logs.length,
              })}
            </span>

            {hasAnyFilterOrSort && (
              <div className="flex flex-wrap items-center gap-1.5">
                {AUDIT_TEXT_COLS.map((col) => {
                  const f = columnFilters[col];
                  if (!f.text.trim() && !f.firstLetter) return null;
                  return (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
                    >
                      {colLabels[col]}:
                      {f.firstLetter &&
                        ` ${t("auditLog.startsWith")} "${f.firstLetter}"`}
                      {f.firstLetter && f.text.trim() && " +"}
                      {f.text.trim() && ` "${f.text.trim()}"`}
                      <button
                        type="button"
                        onClick={() => resetColumnFilter(col)}
                        className="hover:text-red-500"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })}
                {sortConfig && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
                    {t("auditLog.sortPrefix")} {colLabels[sortConfig.key]} (
                    {sortConfig.direction === "asc" ? "Asc" : "Desc"})
                    <button
                      type="button"
                      onClick={() => setSortConfig(null)}
                      className="hover:text-red-500"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* TABEL ACTIVITY LOG */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 w-44">
                  <NumericColumnHeader
                    label={colLabels.created_at}
                    colKey="created_at"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="left"
                  />
                </th>
                <th className="p-4 w-44">
                  <TextColumnHeader
                    label={colLabels.user}
                    colKey="user"
                    sortConfig={sortConfig}
                    filter={columnFilters.user}
                    isOpen={openFilterCol?.key === "user"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 text-center w-32">
                  <TextColumnHeader
                    label={colLabels.action}
                    colKey="action"
                    sortConfig={sortConfig}
                    filter={columnFilters.action}
                    isOpen={openFilterCol?.key === "action"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                    align="center"
                  />
                </th>
                <th className="p-4 w-40">
                  <TextColumnHeader
                    label={colLabels.table_name}
                    colKey="table_name"
                    sortConfig={sortConfig}
                    filter={columnFilters.table_name}
                    isOpen={openFilterCol?.key === "table_name"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.description}
                    colKey="description"
                    sortConfig={sortConfig}
                    filter={columnFilters.description}
                    isOpen={openFilterCol?.key === "description"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 text-center w-36">
                  <TextColumnHeader
                    label={colLabels.ip_address}
                    colKey="ip_address"
                    sortConfig={sortConfig}
                    filter={columnFilters.ip_address}
                    isOpen={openFilterCol?.key === "ip_address"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                    align="center"
                  />
                </th>
                <th className="p-4 font-semibold text-center w-28">
                  {t("auditLog.colDiff")}
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <tr
                    key={i}
                    className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
                  >
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 mb-1" />
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-64" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg w-16 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : paginatedLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-10 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyFilterOrSort
                      ? t("auditLog.emptyFiltered")
                      : t("auditLog.empty")}
                  </td>
                </tr>
              ) : (
                paginatedLogs.map((log) => {
                  const userName = getLogUserName(log);
                  const hasDiff =
                    log.old_data !== null &&
                      log.old_data !== undefined &&
                      log.old_data !== ""
                      ? true
                      : log.new_data !== null &&
                      log.new_data !== undefined &&
                      log.new_data !== "";

                  return (
                    <tr
                      key={log.id}
                      className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <td className="p-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {formatDateTime(log.created_at)}
                      </td>
                      <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                        {userName}
                        {log.user?.role && (
                          <div className="text-[10px] font-medium text-slate-400">
                            {log.user.role}
                          </div>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${getActionBadgeClass(
                            log.action
                          )}`}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td className="p-4 text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                        {log.table_name || log.module || "-"}
                      </td>
                      <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
                        {log.description}
                      </td>
                      <td className="p-4 text-center text-xs font-mono text-slate-500 dark:text-slate-400">
                        {log.ip_address || "-"}
                      </td>
                      <td className="p-4 text-center">
                        {hasDiff ? (
                          <button
                            type="button"
                            onClick={() => setDiffTarget(log)}
                            className="bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400 px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />{" "}
                            {t("auditLog.detailBtn")}
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">-</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION (0ms CLIENT-SIDE) */}
        {lastPage > 1 && (
          <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
            <span className="text-slate-500 dark:text-slate-400">
              {t("auditLog.paginationInfo", {
                from: fromItem,
                to: toItem,
                total: totalFiltered,
              })}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> {t("auditLog.prev")}
              </button>
              <span className="px-3 py-1.5 font-bold">
                {safePage} / {lastPage}
              </span>
              <button
                type="button"
                disabled={safePage >= lastPage}
                onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
              >
                {t("auditLog.next")} <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* POPOVER FILTER KOLOM */}
      <ColumnFilterPopover
        openFilterCol={openFilterCol}
        columnLabels={colLabels}
        columnFilters={columnFilters}
        availableLetters={availableLetters}
        sortConfig={sortConfig}
        onClose={() => setOpenFilterCol(null)}
        onExplicitSort={setExplicitSort}
        onUpdateFilter={updateColumnFilter}
        onResetColumn={resetColumnFilter}
      />

      {/* MODAL PERBANDINGAN DATA LAMA VS DATA BARU */}
      {diffTarget && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setDiffTarget(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[85vh] border-t-4 border-indigo-600 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                  {t("auditLog.diffModalTitle")}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {diffTarget.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDiffTarget(null)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-bold uppercase text-rose-600 dark:text-rose-400 mb-2">
                  {t("auditLog.oldDataLabel")}
                </p>
                <pre className="p-3 bg-rose-50/50 dark:bg-slate-900 border border-rose-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap">
                  {formatJsonBox(diffTarget.old_data, t("auditLog.noOldData"))}
                </pre>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 mb-2">
                  {t("auditLog.newDataLabel")}
                </p>
                <pre className="p-3 bg-emerald-50/50 dark:bg-slate-900 border border-emerald-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap">
                  {formatJsonBox(diffTarget.new_data, t("auditLog.noNewData"))}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}