// // src/pages/ApprovalsPage.tsx
// import { useEffect, useState, useCallback } from "react";
// import {
//   CheckSquare,
//   XCircle,
//   CheckCircle,
//   Inbox,
//   ShoppingBag,
//   ShoppingCart,
//   AlertCircle,
//   X,
// } from "lucide-react";

// type PendingDocument = {
//   id: number;
//   key: string;
//   type: "sale" | "purchase";
//   doc_type: string;
//   date: string;
//   reference_no: string;
//   person: string;
//   amount: number;
//   approve_url: string;
//   reject_url: string;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDateId = (dateStr: string) => {
//   const d = new Date(dateStr);
//   if (Number.isNaN(d.getTime())) return dateStr;
//   return d.toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// export default function ApprovalsPage() {
//   const [docs, setDocs] = useState<PendingDocument[]>([]);
//   const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [processing, setProcessing] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     message: string;
//   } | null>(null);

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchApprovals = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/approvals`, {
//         headers: authHeaders(),
//       });
//       if (!res.ok) throw new Error("Gagal memuat antrean persetujuan.");
//       const json = await res.json();
//       setDocs(json.data || []);
//       setSelectedKeys([]);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : "Terjadi kesalahan.",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchApprovals();
//   }, [fetchApprovals]);

//   // --- LOGIKA CHECKBOX ---
//   const isAllChecked = docs.length > 0 && selectedKeys.length === docs.length;

//   const toggleAll = (checked: boolean) => {
//     setSelectedKeys(checked ? docs.map((d) => d.key) : []);
//   };

//   const toggleOne = (key: string) => {
//     setSelectedKeys((prev) =>
//       prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
//     );
//   };

//   // --- AKSI TUNGGAL ---
//   const processSingle = async (
//     action: "approve" | "reject",
//     doc: PendingDocument
//   ) => {
//     const isApprove = action === "approve";
//     const confirmed = window.confirm(
//       isApprove
//         ? `Anda yakin ingin menyetujui dokumen ${doc.reference_no || `#${doc.id}`}?`
//         : `Anda yakin ingin menolak dokumen ${doc.reference_no || `#${doc.id}`}?`
//     );
//     if (!confirmed) return;

//     setProcessing(true);
//     setFeedback(null);
//     try {
//       const url = isApprove ? doc.approve_url : doc.reject_url;
//       const res = await fetch(`${API_BASE}${url}`, {
//         method: "POST",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || json.message || "Gagal memproses dokumen.");
//       }
//       setFeedback({
//         type: "success",
//         message: json.message || "Dokumen berhasil diproses.",
//       });
//       await fetchApprovals();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : "Tidak dapat terhubung ke server.",
//       });
//     } finally {
//       setProcessing(false);
//     }
//   };

//   // --- AKSI MASSAL (BULK) ---
//   const processBulk = async (action: "approve" | "reject") => {
//     if (selectedKeys.length === 0) {
//       setFeedback({
//         type: "error",
//         message: "Silakan centang minimal satu dokumen terlebih dahulu!",
//       });
//       return;
//     }

//     const isApprove = action === "approve";
//     const confirmed = window.confirm(
//       isApprove
//         ? `Anda akan menyetujui ${selectedKeys.length} dokumen sekaligus. Lanjutkan?`
//         : `Anda akan menolak ${selectedKeys.length} dokumen sekaligus. Lanjutkan?`
//     );
//     if (!confirmed) return;

//     setProcessing(true);
//     setFeedback(null);

//     const targets = docs.filter((d) => selectedKeys.includes(d.key));
//     let successCount = 0;
//     let failCount = 0;

//     for (const doc of targets) {
//       const url = isApprove ? doc.approve_url : doc.reject_url;
//       try {
//         const res = await fetch(`${API_BASE}${url}`, {
//           method: "POST",
//           headers: authHeaders(),
//         });
//         if (res.ok) successCount++;
//         else failCount++;
//       } catch {
//         failCount++;
//       }
//     }

//     setFeedback({
//       type: failCount > 0 ? "error" : "success",
//       message: `${successCount} dokumen berhasil diproses, ${failCount} gagal.`,
//     });
//     await fetchApprovals();
//     setProcessing(false);
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* FEEDBACK BANNER */}
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border font-medium shadow-sm flex items-center justify-between ${
//             feedback.type === "success"
//               ? "bg-green-100 border-green-400 text-green-800"
//               : "bg-red-100 border-red-400 text-red-800"
//           }`}
//         >
//           <div className="flex items-center gap-2 text-sm">
//             {feedback.type === "success" ? (
//               <CheckCircle className="w-5 h-5 shrink-0" />
//             ) : (
//               <AlertCircle className="w-5 h-5 shrink-0" />
//             )}
//             <span>{feedback.message}</span>
//           </div>
//           <button
//             type="button"
//             onClick={() => setFeedback(null)}
//             className="p-1 hover:opacity-70"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <CheckSquare className="text-emerald-600 w-8 h-8" /> Pusat Persetujuan
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Verifikasi dan otorisasi seluruh dokumen transaksional perusahaan di satu tempat.
//           </p>
//         </div>

//         {docs.length > 0 && (
//           <div className="flex items-center gap-3 w-full sm:w-auto">
//             <button
//               type="button"
//               disabled={processing}
//               onClick={() => processBulk("reject")}
//               className="w-full sm:w-auto bg-red-50 hover:bg-red-100 disabled:opacity-60 text-red-600 border border-red-200 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//             >
//               <XCircle className="w-4 h-4" /> Tolak Terpilih
//             </button>
//             <button
//               type="button"
//               disabled={processing}
//               onClick={() => processBulk("approve")}
//               className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <CheckCircle className="w-4 h-4" /> Setujui Terpilih (Approve All)
//             </button>
//           </div>
//         )}
//       </div>

//       {/* MAIN TABLE */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
//           <h3 className="font-bold text-slate-700 flex items-center gap-2">
//             <Inbox className="w-4 h-4 text-slate-500" /> Dokumen Menunggu Antrean ({docs.length})
//           </h3>
//           {selectedKeys.length > 0 && (
//             <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
//               {selectedKeys.length} terpilih
//             </span>
//           )}
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={docs.length === 0 || processing}
//                     className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
//                   />
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tanggal</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tipe Dokumen</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pihak Terkait</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   Nilai Transaksi
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   Aksi Kilat
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat dokumen menunggu persetujuan...
//                   </td>
//                 </tr>
//               ) : docs.length > 0 ? (
//                 docs.map((doc) => {
//                   const isSale = doc.type === "sale";
//                   const checked = selectedKeys.includes(doc.key);

//                   return (
//                     <tr
//                       key={doc.key}
//                       className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
//                         checked ? "bg-emerald-50/40" : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={checked}
//                           onChange={() => toggleOne(doc.key)}
//                           disabled={processing}
//                           className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-600">
//                         {formatDateId(doc.date)}
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span
//                           className={`px-2.5 py-1 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 ${
//                             isSale
//                               ? "bg-indigo-100 text-indigo-700 border-indigo-200"
//                               : "bg-orange-100 text-orange-700 border-orange-200"
//                           }`}
//                         >
//                           {isSale ? (
//                             <ShoppingBag className="w-3 h-3" />
//                           ) : (
//                             <ShoppingCart className="w-3 h-3" />
//                           )}
//                           {doc.doc_type}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 font-mono">
//                         {doc.reference_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-700">
//                         {doc.person}
//                       </td>
//                       <td className="p-4 text-sm font-black text-slate-800 text-right">
//                         {formatRp(doc.amount)}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <button
//                             type="button"
//                             disabled={processing}
//                             onClick={() => processSingle("approve", doc)}
//                             title="Setujui"
//                             className="text-emerald-600 hover:bg-emerald-50 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-emerald-200 shadow-sm"
//                           >
//                             <CheckCircle className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             disabled={processing}
//                             onClick={() => processSingle("reject", doc)}
//                             title="Tolak"
//                             className="text-red-500 hover:bg-red-50 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-red-200 shadow-sm"
//                           >
//                             <XCircle className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan={7} className="p-12 text-center text-slate-500">
//                     <div className="flex flex-col items-center justify-center">
//                       <CheckCircle className="w-12 h-12 text-emerald-400 mb-3 opacity-60" />
//                       <p className="font-medium text-lg text-slate-700">
//                         Meja kerja bersih!
//                       </p>
//                       <p className="text-sm mt-1">
//                         Tidak ada dokumen yang memerlukan persetujuan Anda saat ini.
//                       </p>
//                     </div>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// // src/pages/ApprovalsPage.tsx
// import { useEffect, useState, useCallback } from "react";
// import {
//   CheckSquare,
//   XCircle,
//   CheckCircle,
//   Inbox,
//   ShoppingBag,
//   ShoppingCart,
//   AlertCircle,
//   X,
// } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type PendingDocument = {
//   id: number;
//   key: string;
//   type: "sale" | "purchase";
//   doc_type: string;
//   date: string;
//   reference_no: string;
//   person: string;
//   amount: number;
//   approve_url: string;
//   reject_url: string;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function ApprovalsPage() {
//   const { locale, t } = useLanguage();

//   const [docs, setDocs] = useState<PendingDocument[]>([]);
//   const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [processing, setProcessing] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     message: string;
//   } | null>(null);

//   const formatDate = (dateStr: string) => {
//     const d = new Date(dateStr);
//     if (Number.isNaN(d.getTime())) return dateStr;
//     return d.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchApprovals = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/approvals`, {
//         headers: authHeaders(),
//       });
//       if (!res.ok) throw new Error(t("approvals.errLoad"));
//       const json = await res.json();
//       setDocs(json.data || []);
//       setSelectedKeys([]);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : t("approvals.errGeneral"),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [t]);

//   useEffect(() => {
//     fetchApprovals();
//   }, [fetchApprovals]);

//   // --- LOGIKA CHECKBOX ---
//   const isAllChecked = docs.length > 0 && selectedKeys.length === docs.length;

//   const toggleAll = (checked: boolean) => {
//     setSelectedKeys(checked ? docs.map((d) => d.key) : []);
//   };

//   const toggleOne = (key: string) => {
//     setSelectedKeys((prev) =>
//       prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
//     );
//   };

//   // --- AKSI TUNGGAL ---
//   const processSingle = async (
//     action: "approve" | "reject",
//     doc: PendingDocument
//   ) => {
//     const isApprove = action === "approve";
//     const refLabel = doc.reference_no || `#${doc.id}`;
//     const confirmed = window.confirm(
//       isApprove
//         ? t("approvals.confirmApproveSingle", { ref: refLabel })
//         : t("approvals.confirmRejectSingle", { ref: refLabel })
//     );
//     if (!confirmed) return;

//     setProcessing(true);
//     setFeedback(null);
//     try {
//       const url = isApprove ? doc.approve_url : doc.reject_url;
//       const res = await fetch(`${API_BASE}${url}`, {
//         method: "POST",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || json.message || t("approvals.errProcess"));
//       }
//       setFeedback({
//         type: "success",
//         message: json.message || t("approvals.successProcess"),
//       });
//       await fetchApprovals();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : t("approvals.errNetwork"),
//       });
//     } finally {
//       setProcessing(false);
//     }
//   };

//   // --- AKSI MASSAL (BULK) ---
//   const processBulk = async (action: "approve" | "reject") => {
//     if (selectedKeys.length === 0) {
//       setFeedback({
//         type: "error",
//         message: t("approvals.selectAtLeastOne"),
//       });
//       return;
//     }

//     const isApprove = action === "approve";
//     const confirmed = window.confirm(
//       isApprove
//         ? t("approvals.confirmApproveBulk", { count: selectedKeys.length })
//         : t("approvals.confirmRejectBulk", { count: selectedKeys.length })
//     );
//     if (!confirmed) return;

//     setProcessing(true);
//     setFeedback(null);

//     const targets = docs.filter((d) => selectedKeys.includes(d.key));
//     let successCount = 0;
//     let failCount = 0;

//     for (const doc of targets) {
//       const url = isApprove ? doc.approve_url : doc.reject_url;
//       try {
//         const res = await fetch(`${API_BASE}${url}`, {
//           method: "POST",
//           headers: authHeaders(),
//         });
//         if (res.ok) successCount++;
//         else failCount++;
//       } catch {
//         failCount++;
//       }
//     }

//     setFeedback({
//       type: failCount > 0 ? "error" : "success",
//       message: t("approvals.bulkResult", {
//         success: successCount,
//         fail: failCount,
//       }),
//     });
//     await fetchApprovals();
//     setProcessing(false);
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* FEEDBACK BANNER */}
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border font-medium shadow-sm flex items-center justify-between ${
//             feedback.type === "success"
//               ? "bg-green-100 border-green-400 text-green-800"
//               : "bg-red-100 border-red-400 text-red-800"
//           }`}
//         >
//           <div className="flex items-center gap-2 text-sm">
//             {feedback.type === "success" ? (
//               <CheckCircle className="w-5 h-5 shrink-0" />
//             ) : (
//               <AlertCircle className="w-5 h-5 shrink-0" />
//             )}
//             <span>{feedback.message}</span>
//           </div>
//           <button
//             type="button"
//             onClick={() => setFeedback(null)}
//             className="p-1 hover:opacity-70"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <CheckSquare className="text-emerald-600 w-8 h-8" />{" "}
//             {t("approvals.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("approvals.subtitle")}</p>
//         </div>

//         {docs.length > 0 && (
//           <div className="flex items-center gap-3 w-full sm:w-auto">
//             <button
//               type="button"
//               disabled={processing}
//               onClick={() => processBulk("reject")}
//               className="w-full sm:w-auto bg-red-50 hover:bg-red-100 disabled:opacity-60 text-red-600 border border-red-200 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//             >
//               <XCircle className="w-4 h-4" /> {t("approvals.rejectSelected")}
//             </button>
//             <button
//               type="button"
//               disabled={processing}
//               onClick={() => processBulk("approve")}
//               className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <CheckCircle className="w-4 h-4" />{" "}
//               {t("approvals.approveSelected")}
//             </button>
//           </div>
//         )}
//       </div>

//       {/* MAIN TABLE */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
//           <h3 className="font-bold text-slate-700 flex items-center gap-2">
//             <Inbox className="w-4 h-4 text-slate-500" />{" "}
//             {t("approvals.pendingQueue")} ({docs.length})
//           </h3>
//           {selectedKeys.length > 0 && (
//             <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
//               {t("approvals.selectedCount", { count: selectedKeys.length })}
//             </span>
//           )}
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={docs.length === 0 || processing}
//                     className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
//                   />
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("approvals.colDate")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("approvals.colDocType")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("approvals.colRefNo")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("approvals.colParty")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   {t("approvals.colAmount")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   {t("approvals.colQuickAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 animate-pulse"
//                   >
//                     {t("approvals.loading")}
//                   </td>
//                 </tr>
//               ) : docs.length > 0 ? (
//                 docs.map((doc) => {
//                   const isSale = doc.type === "sale";
//                   const checked = selectedKeys.includes(doc.key);

//                   return (
//                     <tr
//                       key={doc.key}
//                       className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
//                         checked ? "bg-emerald-50/40" : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={checked}
//                           onChange={() => toggleOne(doc.key)}
//                           disabled={processing}
//                           className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-600">
//                         {formatDate(doc.date)}
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span
//                           className={`px-2.5 py-1 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 ${
//                             isSale
//                               ? "bg-indigo-100 text-indigo-700 border-indigo-200"
//                               : "bg-orange-100 text-orange-700 border-orange-200"
//                           }`}
//                         >
//                           {isSale ? (
//                             <ShoppingBag className="w-3 h-3" />
//                           ) : (
//                             <ShoppingCart className="w-3 h-3" />
//                           )}
//                           {isSale
//                             ? t("approvals.docTypeSO")
//                             : t("approvals.docTypePO")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 font-mono">
//                         {doc.reference_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-700">
//                         {doc.person}
//                       </td>
//                       <td className="p-4 text-sm font-black text-slate-800 text-right">
//                         {formatRp(doc.amount)}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <button
//                             type="button"
//                             disabled={processing}
//                             onClick={() => processSingle("approve", doc)}
//                             title={t("approvals.approve")}
//                             className="text-emerald-600 hover:bg-emerald-50 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-emerald-200 shadow-sm"
//                           >
//                             <CheckCircle className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             disabled={processing}
//                             onClick={() => processSingle("reject", doc)}
//                             title={t("approvals.reject")}
//                             className="text-red-500 hover:bg-red-50 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-red-200 shadow-sm"
//                           >
//                             <XCircle className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan={7} className="p-12 text-center text-slate-500">
//                     <div className="flex flex-col items-center justify-center">
//                       <CheckCircle className="w-12 h-12 text-emerald-400 mb-3 opacity-60" />
//                       <p className="font-medium text-lg text-slate-700">
//                         {t("approvals.emptyTitle")}
//                       </p>
//                       <p className="text-sm mt-1">{t("approvals.emptyDesc")}</p>
//                     </div>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/pages/ApprovalsPage.tsx
import { useEffect, useState, useCallback } from "react";
import {
  CheckSquare,
  XCircle,
  CheckCircle,
  Inbox,
  ShoppingBag,
  ShoppingCart,
  AlertCircle,
  X,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useLanguage } from "../../contexts/LanguageContext";

type ApprovalItem = {
  product_sku: string;
  product_name: string;
  quantity: number;
  unit: string;
  price: number;
  discount: number;
  sub_total: number;
};

type PendingDocument = {
  id: number;
  key: string;
  module: "sale" | "purchase";
  doc_type: string;
  date: string;
  due_date?: string | null;
  reference_no: string;
  person: string;
  amount: number;
  status?: string;
  notes?: string;
  approve_endpoint: string;
  reject_endpoint: string;
  items?: ApprovalItem[];
};

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

export default function ApprovalsPage() {
  const { locale, t } = useLanguage();

  const [docs, setDocs] = useState<PendingDocument[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const fetchApprovals = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/approvals");
      const rawList =
        res.data?.data?.pendingDocuments ??
        (Array.isArray(res.data?.data) ? res.data.data : []);

      const normalized: PendingDocument[] = rawList.map(
        (item: Record<string, unknown>) => {
          const mod = (item.module || item.type || "sale") as
            | "sale"
            | "purchase";
          const id = Number(item.id);
          return {
            id,
            key: `${mod}-${id}`,
            module: mod,
            doc_type: String(item.doc_type ?? ""),
            date: String(item.date ?? ""),
            due_date: (item.due_date as string | null) ?? null,
            reference_no: String(item.reference_no ?? ""),
            person: String(item.person ?? "-"),
            amount: Number(item.amount ?? 0),
            status: item.status ? String(item.status) : undefined,
            notes: item.notes ? String(item.notes) : undefined,
            approve_endpoint: String(
              item.approve_endpoint ||
                item.approve_url ||
                `/approvals/${mod}/${id}/approve`
            ),
            reject_endpoint: String(
              item.reject_endpoint ||
                item.reject_url ||
                `/approvals/${mod}/${id}/reject`
            ),
            items: Array.isArray(item.items)
              ? (item.items as ApprovalItem[])
              : [],
          };
        }
      );

      setDocs(normalized);
      setSelectedKeys([]);
    } catch (err) {
      setFeedback({
        type: "error",
        message: extractApiError(err, t("approvals.errLoad")),
      });
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    fetchApprovals();
  }, [fetchApprovals]);

  // --- LOGIKA CHECKBOX ---
  const isAllChecked = docs.length > 0 && selectedKeys.length === docs.length;

  const toggleAll = (checked: boolean) => {
    setSelectedKeys(checked ? docs.map((d) => d.key) : []);
  };

  const toggleOne = (key: string) => {
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  // --- AKSI TUNGGAL ---
  const processSingle = async (
    action: "approve" | "reject",
    doc: PendingDocument
  ) => {
    const isApprove = action === "approve";
    const refLabel = doc.reference_no || `#${doc.id}`;
    const confirmed = window.confirm(
      isApprove
        ? t("approvals.confirmApproveSingle", { ref: refLabel })
        : t("approvals.confirmRejectSingle", { ref: refLabel })
    );
    if (!confirmed) return;

    setProcessing(true);
    setFeedback(null);
    try {
      const endpoint = isApprove ? doc.approve_endpoint : doc.reject_endpoint;
      const res = await api.post(endpoint);
      setFeedback({
        type: "success",
        message: res.data?.message || t("approvals.successProcess"),
      });
      await fetchApprovals();
    } catch (err) {
      setFeedback({
        type: "error",
        message: extractApiError(err, t("approvals.errProcess")),
      });
    } finally {
      setProcessing(false);
    }
  };

  // --- AKSI MASSAL (BULK) ---
  const processBulk = async (action: "approve" | "reject") => {
    if (selectedKeys.length === 0) {
      setFeedback({
        type: "error",
        message: t("approvals.selectAtLeastOne"),
      });
      return;
    }

    const isApprove = action === "approve";
    const confirmed = window.confirm(
      isApprove
        ? t("approvals.confirmApproveBulk", { count: selectedKeys.length })
        : t("approvals.confirmRejectBulk", { count: selectedKeys.length })
    );
    if (!confirmed) return;

    setProcessing(true);
    setFeedback(null);

    const targets = docs.filter((d) => selectedKeys.includes(d.key));
    let successCount = 0;
    let failCount = 0;

    for (const doc of targets) {
      const endpoint = isApprove ? doc.approve_endpoint : doc.reject_endpoint;
      try {
        await api.post(endpoint);
        successCount++;
      } catch {
        failCount++;
      }
    }

    setFeedback({
      type: failCount > 0 ? "error" : "success",
      message: t("approvals.bulkResult", {
        success: successCount,
        fail: failCount,
      }),
    });
    await fetchApprovals();
    setProcessing(false);
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800">
      {/* FEEDBACK BANNER */}
      {feedback && (
        <div
          className={`px-4 py-3 rounded-lg border font-medium shadow-sm flex items-center justify-between ${
            feedback.type === "success"
              ? "bg-green-100 border-green-400 text-green-800"
              : "bg-red-100 border-red-400 text-red-800"
          }`}
        >
          <div className="flex items-center gap-2 text-sm">
            {feedback.type === "success" ? (
              <CheckCircle className="w-5 h-5 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="p-1 hover:opacity-70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <CheckSquare className="text-emerald-600 w-8 h-8" />{" "}
            {t("approvals.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("approvals.subtitle")}</p>
        </div>

        {docs.length > 0 && (
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              disabled={processing}
              onClick={() => processBulk("reject")}
              className="w-full sm:w-auto bg-red-50 hover:bg-red-100 disabled:opacity-60 text-red-600 border border-red-200 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <XCircle className="w-4 h-4" /> {t("approvals.rejectSelected")}
            </button>
            <button
              type="button"
              disabled={processing}
              onClick={() => processBulk("approve")}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />{" "}
              {t("approvals.approveSelected")}
            </button>
          </div>
        )}
      </div>

      {/* MAIN TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <Inbox className="w-4 h-4 text-slate-500" />{" "}
            {t("approvals.pendingQueue")} ({docs.length})
          </h3>
          {selectedKeys.length > 0 && (
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
              {t("approvals.selectedCount", { count: selectedKeys.length })}
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[950px]">
            <thead className="bg-white border-b border-slate-200">
              <tr>
                <th className="p-4 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={isAllChecked}
                    onChange={(e) => toggleAll(e.target.checked)}
                    disabled={docs.length === 0 || processing}
                    className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">
                  {t("approvals.colDate")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">
                  {t("approvals.colDocType")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">
                  {t("approvals.colRefNo")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">
                  {t("approvals.colParty")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-right">
                  {t("approvals.colAmount")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
                  {t("approvals.colQuickAction")}
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-10 text-center text-slate-500 animate-pulse"
                  >
                    {t("approvals.loading")}
                  </td>
                </tr>
              ) : docs.length > 0 ? (
                docs.map((doc) => {
                  const isSale = doc.module === "sale";
                  const checked = selectedKeys.includes(doc.key);

                  return (
                    <tr
                      key={doc.key}
                      className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                        checked ? "bg-emerald-50/40" : ""
                      }`}
                    >
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleOne(doc.key)}
                          disabled={processing}
                          className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                      </td>
                      <td className="p-4 text-sm font-medium text-slate-600">
                        {formatDate(doc.date)}
                      </td>
                      <td className="p-4 text-sm">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 ${
                            isSale
                              ? "bg-indigo-100 text-indigo-700 border-indigo-200"
                              : "bg-orange-100 text-orange-700 border-orange-200"
                          }`}
                        >
                          {isSale ? (
                            <ShoppingBag className="w-3 h-3" />
                          ) : (
                            <ShoppingCart className="w-3 h-3" />
                          )}
                          {isSale
                            ? t("approvals.docTypeSO")
                            : t("approvals.docTypePO")}
                        </span>
                      </td>
                      <td className="p-4 text-sm font-bold text-slate-800 font-mono">
                        {doc.reference_no || "-"}
                      </td>
                      <td className="p-4 text-sm font-medium text-slate-700">
                        {doc.person}
                      </td>
                      <td className="p-4 text-sm font-black text-slate-800 text-right">
                        {formatRp(doc.amount)}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            disabled={processing}
                            onClick={() => processSingle("approve", doc)}
                            title={t("approvals.approve")}
                            className="text-emerald-600 hover:bg-emerald-50 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-emerald-200 shadow-sm"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={processing}
                            onClick={() => processSingle("reject", doc)}
                            title={t("approvals.reject")}
                            className="text-red-500 hover:bg-red-50 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-red-200 shadow-sm"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <CheckCircle className="w-12 h-12 text-emerald-400 mb-3 opacity-60" />
                      <p className="font-medium text-lg text-slate-700">
                        {t("approvals.emptyTitle")}
                      </p>
                      <p className="text-sm mt-1">{t("approvals.emptyDesc")}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}