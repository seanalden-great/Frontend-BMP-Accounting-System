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
// import api, { extractApiError } from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";

// type ApprovalItem = {
//   product_sku: string;
//   product_name: string;
//   quantity: number;
//   unit: string;
//   price: number;
//   discount: number;
//   sub_total: number;
// };

// type PendingDocument = {
//   id: number;
//   key: string;
//   module: "sale" | "purchase";
//   doc_type: string;
//   date: string;
//   due_date?: string | null;
//   reference_no: string;
//   person: string;
//   amount: number;
//   status?: string;
//   notes?: string;
//   approve_endpoint: string;
//   reject_endpoint: string;
//   items?: ApprovalItem[];
// };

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

//   const fetchApprovals = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/approvals");
//       const rawList =
//         res.data?.data?.pendingDocuments ??
//         (Array.isArray(res.data?.data) ? res.data.data : []);

//       const normalized: PendingDocument[] = rawList.map(
//         (item: Record<string, unknown>) => {
//           const mod = (item.module || item.type || "sale") as
//             | "sale"
//             | "purchase";
//           const id = Number(item.id);
//           return {
//             id,
//             key: `${mod}-${id}`,
//             module: mod,
//             doc_type: String(item.doc_type ?? ""),
//             date: String(item.date ?? ""),
//             due_date: (item.due_date as string | null) ?? null,
//             reference_no: String(item.reference_no ?? ""),
//             person: String(item.person ?? "-"),
//             amount: Number(item.amount ?? 0),
//             status: item.status ? String(item.status) : undefined,
//             notes: item.notes ? String(item.notes) : undefined,
//             approve_endpoint: String(
//               item.approve_endpoint ||
//                 item.approve_url ||
//                 `/approvals/${mod}/${id}/approve`
//             ),
//             reject_endpoint: String(
//               item.reject_endpoint ||
//                 item.reject_url ||
//                 `/approvals/${mod}/${id}/reject`
//             ),
//             items: Array.isArray(item.items)
//               ? (item.items as ApprovalItem[])
//               : [],
//           };
//         }
//       );

//       setDocs(normalized);
//       setSelectedKeys([]);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: extractApiError(err, t("approvals.errLoad")),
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
//       const endpoint = isApprove ? doc.approve_endpoint : doc.reject_endpoint;
//       const res = await api.post(endpoint);
//       setFeedback({
//         type: "success",
//         message: res.data?.message || t("approvals.successProcess"),
//       });
//       await fetchApprovals();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: extractApiError(err, t("approvals.errProcess")),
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
//       const endpoint = isApprove ? doc.approve_endpoint : doc.reject_endpoint;
//       try {
//         await api.post(endpoint);
//         successCount++;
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
//     window.dispatchEvent(new CustomEvent("finance-updated"));
//     setProcessing(false);
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* FEEDBACK BANNER */}
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border font-medium shadow-sm flex items-center justify-between transition-colors ${
//             feedback.type === "success"
//               ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
//               : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <CheckSquare className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />{" "}
//             {t("approvals.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("approvals.subtitle")}
//           </p>
//         </div>

//         {loading ? (
//           <div className="flex items-center gap-3 w-full sm:w-auto animate-pulse">
//             <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-full sm:w-36" />
//             <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-full sm:w-40" />
//           </div>
//         ) : (
//           docs.length > 0 && (
//             <div className="flex items-center gap-3 w-full sm:w-auto">
//               <button
//                 type="button"
//                 disabled={processing}
//                 onClick={() => processBulk("reject")}
//                 className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 disabled:opacity-60 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/50 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//               >
//                 <XCircle className="w-4 h-4" /> {t("approvals.rejectSelected")}
//               </button>
//               <button
//                 type="button"
//                 disabled={processing}
//                 onClick={() => processBulk("approve")}
//                 className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//               >
//                 <CheckCircle className="w-4 h-4" />{" "}
//                 {t("approvals.approveSelected")}
//               </button>
//             </div>
//           )
//         )}
//       </div>

//       {/* MAIN TABLE */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center transition-colors">
//           <h3 className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//             <Inbox className="w-4 h-4 text-slate-500 dark:text-slate-400" />{" "}
//             {t("approvals.pendingQueue")}{" "}
//             {loading ? (
//               <span className="inline-block h-4 w-8 bg-slate-200 dark:bg-slate-700 rounded animate-pulse align-middle" />
//             ) : (
//               `(${docs.length})`
//             )}
//           </h3>
//           {selectedKeys.length > 0 && (
//             <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/50 px-2.5 py-1 rounded-full">
//               {t("approvals.selectedCount", { count: selectedKeys.length })}
//             </span>
//           )}
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-white dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={loading || docs.length === 0 || processing}
//                     className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-600 focus:ring-emerald-500 cursor-pointer disabled:opacity-50"
//                   />
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   {t("approvals.colDate")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   {t("approvals.colDocType")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   {t("approvals.colRefNo")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   {t("approvals.colParty")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-right">
//                   {t("approvals.colAmount")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-center w-28">
//                   {t("approvals.colQuickAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4 text-center">
//                       <div className="w-5 h-5 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="flex items-center justify-center gap-2">
//                         <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//                         <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : docs.length > 0 ? (
//                 docs.map((doc) => {
//                   const isSale = doc.module === "sale";
//                   const checked = selectedKeys.includes(doc.key);

//                   return (
//                     <tr
//                       key={doc.key}
//                       className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
//                         checked
//                           ? "bg-emerald-50/40 dark:bg-emerald-900/20"
//                           : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={checked}
//                           onChange={() => toggleOne(doc.key)}
//                           disabled={processing}
//                           className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-600 dark:text-slate-400">
//                         {formatDate(doc.date)}
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span
//                           className={`px-2.5 py-1 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 ${
//                             isSale
//                               ? "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800/40"
//                               : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/40"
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
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white font-mono">
//                         {doc.reference_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                         {doc.person}
//                       </td>
//                       <td className="p-4 text-sm font-black text-slate-800 dark:text-white text-right">
//                         {formatRp(doc.amount)}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <button
//                             type="button"
//                             disabled={processing}
//                             onClick={() => processSingle("approve", doc)}
//                             title={t("approvals.approve")}
//                             className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-emerald-200 dark:hover:border-emerald-800 shadow-sm"
//                           >
//                             <CheckCircle className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             disabled={processing}
//                             onClick={() => processSingle("reject", doc)}
//                             title={t("approvals.reject")}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-800 shadow-sm"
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
//                   <td
//                     colSpan={7}
//                     className="p-12 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     <div className="flex flex-col items-center justify-center">
//                       <CheckCircle className="w-12 h-12 text-emerald-400 dark:text-emerald-500 mb-3 opacity-60" />
//                       <p className="font-medium text-lg text-slate-700 dark:text-slate-200">
//                         {t("approvals.emptyTitle")}
//                       </p>
//                       <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
//                         {t("approvals.emptyDesc")}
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
// import { useEffect, useState, useCallback, useRef } from "react";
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
// import api, { extractApiError } from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";

// type ApprovalItem = {
//   product_sku: string;
//   product_name: string;
//   quantity: number;
//   unit: string;
//   price: number;
//   discount: number;
//   sub_total: number;
// };

// type PendingDocument = {
//   id: number;
//   key: string;
//   module: "sale" | "purchase";
//   doc_type: string;
//   date: string;
//   due_date?: string | null;
//   reference_no: string;
//   person: string;
//   amount: number;
//   status?: string;
//   notes?: string;
//   approve_endpoint: string;
//   reject_endpoint: string;
//   items?: ApprovalItem[];
// };

// const CACHE_KEY = "bmp_approvals_cache_v1";
// const CACHE_TTL_MS = 5 * 60 * 1000; // 5 menit (tetap revalidate di background)

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// function readCachedApprovals(): PendingDocument[] | null {
//   try {
//     const raw = sessionStorage.getItem(CACHE_KEY);
//     if (!raw) return null;
//     const parsed = JSON.parse(raw) as { ts: number; data: PendingDocument[] };
//     if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
//     return Array.isArray(parsed.data) ? parsed.data : null;
//   } catch {
//     return null;
//   }
// }

// function writeCachedApprovals(data: PendingDocument[]) {
//   try {
//     sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
//   } catch {
//     // Abaikan jika sessionStorage penuh
//   }
// }

// export default function ApprovalsPage() {
//   const { locale, t } = useLanguage();

//   const initialCacheRef = useRef<PendingDocument[] | null>(
//     readCachedApprovals()
//   );

//   const [docs, setDocs] = useState<PendingDocument[]>(
//     () => initialCacheRef.current ?? []
//   );
//   const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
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

//   const fetchApprovals = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/approvals", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const rawList =
//           res.data?.data?.pendingDocuments ??
//           (Array.isArray(res.data?.data) ? res.data.data : []);

//         const normalized: PendingDocument[] = rawList.map(
//           (item: Record<string, unknown>) => {
//             const mod = (item.module || item.type || "sale") as
//               | "sale"
//               | "purchase";
//             const id = Number(item.id);
//             return {
//               id,
//               key: `${mod}-${id}`,
//               module: mod,
//               doc_type: String(item.doc_type ?? ""),
//               date: String(item.date ?? ""),
//               due_date: (item.due_date as string | null) ?? null,
//               reference_no: String(item.reference_no ?? ""),
//               person: String(item.person ?? "-"),
//               amount: Number(item.amount ?? 0),
//               status: item.status ? String(item.status) : undefined,
//               notes: item.notes ? String(item.notes) : undefined,
//               approve_endpoint: String(
//                 item.approve_endpoint ||
//                   item.approve_url ||
//                   `/approvals/${mod}/${id}/approve`
//               ),
//               reject_endpoint: String(
//                 item.reject_endpoint ||
//                   item.reject_url ||
//                   `/approvals/${mod}/${id}/reject`
//               ),
//               items: Array.isArray(item.items)
//                 ? (item.items as ApprovalItem[])
//                 : [],
//             };
//           }
//         );

//         setDocs(normalized);
//         writeCachedApprovals(normalized);
//         setSelectedKeys((prev) =>
//           prev.filter((k) => normalized.some((d) => d.key === k))
//         );
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           message: extractApiError(err, t("approvals.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchApprovals(false);

//     const handleUpdated = () => fetchApprovals(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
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

//   // --- AKSI TUNGGAL (Optimistic UI) ---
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

//     const prevDocs = docs;
//     const optimisticDocs = docs.filter((d) => d.key !== doc.key);

//     setProcessing(true);
//     setFeedback(null);
//     setDocs(optimisticDocs);
//     setSelectedKeys((prev) => prev.filter((k) => k !== doc.key));
//     writeCachedApprovals(optimisticDocs);

//     try {
//       const endpoint = isApprove ? doc.approve_endpoint : doc.reject_endpoint;
//       const res = await api.post(endpoint);
//       setFeedback({
//         type: "success",
//         message: res.data?.message || t("approvals.successProcess"),
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       // Rollback jika gagal di server
//       setDocs(prevDocs);
//       writeCachedApprovals(prevDocs);
//       setFeedback({
//         type: "error",
//         message: extractApiError(err, t("approvals.errProcess")),
//       });
//     } finally {
//       setProcessing(false);
//     }
//   };

//   // --- AKSI MASSAL (Paralel + Optimistic Update) ---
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

//     const results = await Promise.allSettled(
//       targets.map((doc) => {
//         const endpoint = isApprove ? doc.approve_endpoint : doc.reject_endpoint;
//         return api.post(endpoint).then(() => doc.key);
//       })
//     );

//     const succeededKeys = new Set<string>();
//     let failCount = 0;

//     for (const r of results) {
//       if (r.status === "fulfilled") {
//         succeededKeys.add(r.value);
//       } else {
//         failCount++;
//       }
//     }

//     const remainingDocs = docs.filter((d) => !succeededKeys.has(d.key));
//     setDocs(remainingDocs);
//     setSelectedKeys([]);
//     writeCachedApprovals(remainingDocs);

//     setFeedback({
//       type: failCount > 0 ? "error" : "success",
//       message: t("approvals.bulkResult", {
//         success: succeededKeys.size,
//         fail: failCount,
//       }),
//     });

//     window.dispatchEvent(new CustomEvent("finance-updated"));
//     setProcessing(false);
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* FEEDBACK BANNER */}
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border font-medium shadow-sm flex items-center justify-between transition-colors ${
//             feedback.type === "success"
//               ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
//               : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <CheckSquare className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />{" "}
//             {t("approvals.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("approvals.subtitle")}
//           </p>
//         </div>

//         {loading ? (
//           <div className="flex items-center gap-3 w-full sm:w-auto animate-pulse">
//             <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-full sm:w-36" />
//             <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-full sm:w-40" />
//           </div>
//         ) : (
//           docs.length > 0 && (
//             <div className="flex items-center gap-3 w-full sm:w-auto">
//               <button
//                 type="button"
//                 disabled={processing}
//                 onClick={() => processBulk("reject")}
//                 className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 disabled:opacity-60 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/50 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//               >
//                 <XCircle className="w-4 h-4" /> {t("approvals.rejectSelected")}
//               </button>
//               <button
//                 type="button"
//                 disabled={processing}
//                 onClick={() => processBulk("approve")}
//                 className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//               >
//                 <CheckCircle className="w-4 h-4" />{" "}
//                 {t("approvals.approveSelected")}
//               </button>
//             </div>
//           )
//         )}
//       </div>

//       {/* MAIN TABLE */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center transition-colors">
//           <h3 className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//             <Inbox className="w-4 h-4 text-slate-500 dark:text-slate-400" />{" "}
//             {t("approvals.pendingQueue")}{" "}
//             {loading ? (
//               <span className="inline-block h-4 w-8 bg-slate-200 dark:bg-slate-700 rounded animate-pulse align-middle" />
//             ) : (
//               `(${docs.length})`
//             )}
//           </h3>
//           {selectedKeys.length > 0 && (
//             <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/50 px-2.5 py-1 rounded-full">
//               {t("approvals.selectedCount", { count: selectedKeys.length })}
//             </span>
//           )}
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-white dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={loading || docs.length === 0 || processing}
//                     className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-600 focus:ring-emerald-500 cursor-pointer disabled:opacity-50"
//                   />
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   {t("approvals.colDate")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   {t("approvals.colDocType")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   {t("approvals.colRefNo")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   {t("approvals.colParty")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-right">
//                   {t("approvals.colAmount")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-center w-28">
//                   {t("approvals.colQuickAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4 text-center">
//                       <div className="w-5 h-5 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="flex items-center justify-center gap-2">
//                         <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//                         <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : docs.length > 0 ? (
//                 docs.map((doc) => {
//                   const isSale = doc.module === "sale";
//                   const checked = selectedKeys.includes(doc.key);

//                   return (
//                     <tr
//                       key={doc.key}
//                       className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
//                         checked
//                           ? "bg-emerald-50/40 dark:bg-emerald-900/20"
//                           : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={checked}
//                           onChange={() => toggleOne(doc.key)}
//                           disabled={processing}
//                           className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-600 dark:text-slate-400">
//                         {formatDate(doc.date)}
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span
//                           className={`px-2.5 py-1 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 ${
//                             isSale
//                               ? "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800/40"
//                               : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/40"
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
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white font-mono">
//                         {doc.reference_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                         {doc.person}
//                       </td>
//                       <td className="p-4 text-sm font-black text-slate-800 dark:text-white text-right">
//                         {formatRp(doc.amount)}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <button
//                             type="button"
//                             disabled={processing}
//                             onClick={() => processSingle("approve", doc)}
//                             title={t("approvals.approve")}
//                             className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-emerald-200 dark:hover:border-emerald-800 shadow-sm"
//                           >
//                             <CheckCircle className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             disabled={processing}
//                             onClick={() => processSingle("reject", doc)}
//                             title={t("approvals.reject")}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-800 shadow-sm"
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
//                   <td
//                     colSpan={7}
//                     className="p-12 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     <div className="flex flex-col items-center justify-center">
//                       <CheckCircle className="w-12 h-12 text-emerald-400 dark:text-emerald-500 mb-3 opacity-60" />
//                       <p className="font-medium text-lg text-slate-700 dark:text-slate-200">
//                         {t("approvals.emptyTitle")}
//                       </p>
//                       <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
//                         {t("approvals.emptyDesc")}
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

// src/pages/ApprovalsPage.tsx
import { useEffect, useState, useCallback, useRef } from "react";
import {
  CheckSquare,
  XCircle,
  CheckCircle,
  Inbox,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  swalSuccess,
  swalError,
  swalInfo,
  swalConfirm,
} from "../lib/swal";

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

const CACHE_KEY = "bmp_approvals_cache_v1";
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 menit (tetap revalidate di background)

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

function readCachedApprovals(): PendingDocument[] | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { ts: number; data: PendingDocument[] };
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return Array.isArray(parsed.data) ? parsed.data : null;
  } catch {
    return null;
  }
}

function writeCachedApprovals(data: PendingDocument[]) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Abaikan jika sessionStorage penuh
  }
}

export default function ApprovalsPage() {
  const { locale, t } = useLanguage();
  const isEn = locale === "en";

  const initialCacheRef = useRef<PendingDocument[] | null>(
    readCachedApprovals()
  );
  const inFlightFetchRef = useRef<Promise<void> | null>(null);

  const [docs, setDocs] = useState<PendingDocument[]>(
    () => initialCacheRef.current ?? []
  );
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [processing, setProcessing] = useState(false);
  const [bulkProgress, setBulkProgress] = useState<{
    current: number;
    total: number;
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

  const fetchApprovals = useCallback(
    async (forceRefresh = false) => {
      if (!forceRefresh && inFlightFetchRef.current) {
        return inFlightFetchRef.current;
      }

      const task = (async () => {
        try {
          const res = await api.get("/approvals", {
            params: forceRefresh ? { refresh: 1 } : undefined,
          });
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
          writeCachedApprovals(normalized);
          setSelectedKeys((prev) =>
            prev.filter((k) => normalized.some((d) => d.key === k))
          );
        } catch (err) {
          void swalError(extractApiError(err, t("approvals.errLoad")), {
            isEn,
          });
        } finally {
          setLoading(false);
        }
      })();

      inFlightFetchRef.current = task;

      return task.finally(() => {
        if (inFlightFetchRef.current === task) {
          inFlightFetchRef.current = null;
        }
      });
    },
    [t, isEn]
  );

  useEffect(() => {
    void fetchApprovals(false);

    const handleUpdated = () => {
      void fetchApprovals(true);
    };
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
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

  // --- AKSI TUNGGAL (Optimistic UI + SweetAlert2) ---
  const processSingle = async (
    action: "approve" | "reject",
    doc: PendingDocument
  ) => {
    const isApprove = action === "approve";
    const refLabel = doc.reference_no || `#${doc.id}`;
    const confirmed = await swalConfirm({
      icon: isApprove ? "question" : "warning",
      variant: isApprove ? "success" : "danger",
      title: isApprove
        ? isEn
          ? "Approve Document?"
          : "Setujui Dokumen?"
        : isEn
        ? "Reject Document?"
        : "Tolak Dokumen?",
      text: isApprove
        ? t("approvals.confirmApproveSingle", { ref: refLabel })
        : t("approvals.confirmRejectSingle", { ref: refLabel }),
      isEn,
    });
    if (!confirmed) return;

    const prevDocs = docs;
    const optimisticDocs = docs.filter((d) => d.key !== doc.key);

    setProcessing(true);
    setDocs(optimisticDocs);
    setSelectedKeys((prev) => prev.filter((k) => k !== doc.key));
    writeCachedApprovals(optimisticDocs);

    try {
      const endpoint = isApprove ? doc.approve_endpoint : doc.reject_endpoint;
      const res = await api.post(endpoint);
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(res.data?.message || t("approvals.successProcess"), {
        isEn,
      });
    } catch (err) {
      // Rollback jika gagal di server
      setDocs(prevDocs);
      writeCachedApprovals(prevDocs);
      void swalError(extractApiError(err, t("approvals.errProcess")), { isEn });
    } finally {
      setProcessing(false);
    }
  };

  // --- AKSI MASSAL (Berurutan 1 per 1 agar aman dari limit max_user_connections) ---
  const processBulk = async (action: "approve" | "reject") => {
    if (selectedKeys.length === 0) {
      void swalInfo(t("approvals.selectAtLeastOne"), {
        icon: "warning",
        isEn,
      });
      return;
    }

    const isApprove = action === "approve";
    const confirmed = await swalConfirm({
      icon: isApprove ? "question" : "warning",
      variant: isApprove ? "success" : "danger",
      title: isApprove
        ? isEn
          ? "Approve Selected Documents?"
          : "Setujui Dokumen Terpilih?"
        : isEn
        ? "Reject Selected Documents?"
        : "Tolak Dokumen Terpilih?",
      text: isApprove
        ? t("approvals.confirmApproveBulk", { count: selectedKeys.length })
        : t("approvals.confirmRejectBulk", { count: selectedKeys.length }),
      isEn,
    });
    if (!confirmed) return;

    setProcessing(true);

    const targets = docs.filter((d) => selectedKeys.includes(d.key));
    const succeededKeys = new Set<string>();
    let failCount = 0;

    setBulkProgress({ current: 0, total: targets.length });

    try {
      for (let i = 0; i < targets.length; i++) {
        const doc = targets[i];
        setBulkProgress({ current: i + 1, total: targets.length });
        try {
          const endpoint = isApprove
            ? doc.approve_endpoint
            : doc.reject_endpoint;
          await api.post(endpoint);
          succeededKeys.add(doc.key);
        } catch {
          failCount++;
        }
      }

      const remainingDocs = docs.filter((d) => !succeededKeys.has(d.key));
      setDocs(remainingDocs);
      setSelectedKeys([]);
      writeCachedApprovals(remainingDocs);

      window.dispatchEvent(new CustomEvent("finance-updated"));

      const summaryMsg = t("approvals.bulkResult", {
        success: succeededKeys.size,
        fail: failCount,
      });

      if (failCount > 0) {
        void swalError(summaryMsg, { isEn });
      } else {
        void swalSuccess(summaryMsg, { isEn });
      }
    } finally {
      setBulkProgress(null);
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
            <CheckSquare className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />{" "}
            {t("approvals.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
            {t("approvals.subtitle")}
          </p>
        </div>

        {loading ? (
          <div className="flex items-center gap-3 w-full sm:w-auto animate-pulse">
            <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-full sm:w-36" />
            <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-full sm:w-40" />
          </div>
        ) : (
          docs.length > 0 && (
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                disabled={processing}
                onClick={() => processBulk("reject")}
                className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 disabled:opacity-60 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/50 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <XCircle className="w-4 h-4" />{" "}
                {bulkProgress
                  ? `${bulkProgress.current}/${bulkProgress.total}`
                  : t("approvals.rejectSelected")}
              </button>
              <button
                type="button"
                disabled={processing}
                onClick={() => processBulk("approve")}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />{" "}
                {bulkProgress
                  ? `${isEn ? "Processing" : "Memproses"} ${
                      bulkProgress.current
                    }/${bulkProgress.total}...`
                  : t("approvals.approveSelected")}
              </button>
            </div>
          )
        )}
      </div>

      {/* MAIN TABLE */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center transition-colors">
          <h3 className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
            <Inbox className="w-4 h-4 text-slate-500 dark:text-slate-400" />{" "}
            {t("approvals.pendingQueue")}{" "}
            {loading ? (
              <span className="inline-block h-4 w-8 bg-slate-200 dark:bg-slate-700 rounded animate-pulse align-middle" />
            ) : (
              `(${docs.length})`
            )}
          </h3>
          {selectedKeys.length > 0 && (
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/50 px-2.5 py-1 rounded-full">
              {t("approvals.selectedCount", { count: selectedKeys.length })}
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[950px]">
            <thead className="bg-white dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 transition-colors">
              <tr>
                <th className="p-4 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={isAllChecked}
                    onChange={(e) => toggleAll(e.target.checked)}
                    disabled={loading || docs.length === 0 || processing}
                    className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-600 focus:ring-emerald-500 cursor-pointer disabled:opacity-50"
                  />
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {t("approvals.colDate")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {t("approvals.colDocType")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {t("approvals.colRefNo")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {t("approvals.colParty")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-right">
                  {t("approvals.colAmount")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-center w-28">
                  {t("approvals.colQuickAction")}
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr
                    key={i}
                    className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
                  >
                    <td className="p-4 text-center">
                      <div className="w-5 h-5 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-36" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-lg" />
                        <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-lg" />
                      </div>
                    </td>
                  </tr>
                ))
              ) : docs.length > 0 ? (
                docs.map((doc) => {
                  const isSale = doc.module === "sale";
                  const checked = selectedKeys.includes(doc.key);

                  return (
                    <tr
                      key={doc.key}
                      className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
                        checked
                          ? "bg-emerald-50/40 dark:bg-emerald-900/20"
                          : ""
                      }`}
                    >
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleOne(doc.key)}
                          disabled={processing}
                          className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                      </td>
                      <td className="p-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                        {formatDate(doc.date)}
                      </td>
                      <td className="p-4 text-sm">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 ${
                            isSale
                              ? "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800/40"
                              : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/40"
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
                      <td className="p-4 text-sm font-bold text-slate-800 dark:text-white font-mono">
                        {doc.reference_no || "-"}
                      </td>
                      <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                        {doc.person}
                      </td>
                      <td className="p-4 text-sm font-black text-slate-800 dark:text-white text-right">
                        {formatRp(doc.amount)}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            disabled={processing}
                            onClick={() => processSingle("approve", doc)}
                            title={t("approvals.approve")}
                            className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-emerald-200 dark:hover:border-emerald-800 shadow-sm"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={processing}
                            onClick={() => processSingle("reject", doc)}
                            title={t("approvals.reject")}
                            className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-50 p-2 rounded-lg transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-800 shadow-sm"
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
                  <td
                    colSpan={7}
                    className="p-12 text-center text-slate-500 dark:text-slate-400"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <CheckCircle className="w-12 h-12 text-emerald-400 dark:text-emerald-500 mb-3 opacity-60" />
                      <p className="font-medium text-lg text-slate-700 dark:text-slate-200">
                        {t("approvals.emptyTitle")}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        {t("approvals.emptyDesc")}
                      </p>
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