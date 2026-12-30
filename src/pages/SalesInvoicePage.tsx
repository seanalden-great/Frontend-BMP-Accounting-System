// // src/pages/SalesInvoicePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { FileText, PlusCircle, DollarSign, Eye, CheckCircle, X } from "lucide-react";

// type Sale = {
//   id: number;
//   reference_no: string;
//   status: string;
//   total: number;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items?: { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product?: { name: string } }[];
// };
// type Bank = { id: string; code?: string; nama: string; name?: string };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesInvoicePage() {
//   const [unpaid, setUnpaid] = useState<Sale[]>([]);
//   const [paid, setPaid] = useState<Sale[]>([]);
//   const [banks, setBanks] = useState<Bank[]>([]);
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState(true);

//   const [showPayModal, setShowPayModal] = useState(false);
//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [detailSale, setDetailSale] = useState<Sale | null>(null);

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const [uRes, pRes, bRes] = await Promise.all([
//         fetch(`${API_BASE}/sales?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/sales?status=Tagihan`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/banks`, { headers: authHeaders() }),
//       ]);
//       setUnpaid((await uRes.json()).data || []);
//       setPaid((await pRes.json()).data || []);
//       setBanks((await bRes.json()).data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const openPayModal = (soId?: number) => {
//     setSelectedSoId(soId ? String(soId) : "");
//     setPaymentAccount("");
//     setShowPayModal(true);
//   };

//   const handleSubmitPayment = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId || !paymentAccount) return;
//     if (!window.confirm("Catat pelunasan dan jurnal penerimaan bank?")) return;

//     const res = await fetch(`${API_BASE}/sales/${selectedSoId}/invoice`, {
//       method: "PUT",
//       headers: authHeaders(),
//       body: JSON.stringify({ payment_account: paymentAccount }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses pembayaran");
//     alert(json.message);
//     setShowPayModal(false);
//     await fetchData();
//   };

//   const visibleUnpaid = filter === "all" || filter === "unpaid" ? unpaid : [];
//   const visiblePaid = filter === "all" || filter === "paid" ? paid : [];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-rose-600 w-7 h-7" /> Invoice &amp; Penerimaan Dana
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola pelunasan piutang pelanggan dan pembukuan jurnal bank
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
//         >
//           <PlusCircle className="w-4 h-4" /> Terima Pembayaran
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         {(
//           [
//             { key: "all", label: "Semua", count: unpaid.length + paid.length },
//             { key: "unpaid", label: "Belum Dibayar", count: unpaid.length },
//             { key: "paid", label: "Lunas", count: paid.length },
//           ] as const
//         ).map((tab) => (
//           <button
//             key={tab.key}
//             type="button"
//             onClick={() => setFilter(tab.key)}
//             className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//               filter === tab.key
//                 ? "bg-rose-600 text-white shadow-sm"
//                 : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//             }`}
//           >
//             {tab.label}
//             <span className="px-2 py-0.5 text-xs rounded-full bg-black/10">{tab.count}</span>
//           </button>
//         ))}
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[800px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pelanggan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Bank Penerima</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Tagihan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data tagihan...
//                   </td>
//                 </tr>
//               ) : visibleUnpaid.length === 0 && visiblePaid.length === 0 ? (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500">
//                     Tidak ada data tagihan untuk filter ini.
//                   </td>
//                 </tr>
//               ) : (
//                 <>
//                   {visibleUnpaid.map((so) => (
//                     <tr key={`u-${so.id}`} className="border-b bg-amber-50/40 hover:bg-amber-50">
//                       <td className="p-4 font-bold text-sm">{so.reference_no || `SO #${so.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-rose-700">{so.contact?.name || "-"}</td>
//                       <td className="p-4 text-sm italic text-slate-400">Menunggu Pembayaran</td>
//                       <td className="p-4 font-black text-sm text-amber-700 text-right">{formatRp(so.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
//                           Belum Dibayar
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => openPayModal(so.id)}
//                             className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" /> Bayar
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailSale(so)}
//                             className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                   {visiblePaid.map((inv) => (
//                     <tr key={`p-${inv.id}`} className="border-b hover:bg-slate-50">
//                       <td className="p-4 font-bold text-sm">{inv.reference_no || `SO #${inv.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-rose-700">{inv.contact?.name || "-"}</td>
//                       <td className="p-4 font-bold text-sm text-slate-600">
//                         {inv.payment_account?.name || "Tidak Tercatat"}
//                       </td>
//                       <td className="p-4 font-black text-sm text-right">{formatRp(inv.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-bold">
//                           Lunas
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(inv)}
//                           className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Terima Pembayaran Invoice Penjualan</h3>
//               <button type="button" onClick={() => setShowPayModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSubmitPayment} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-2">
//                   Pilih Pengiriman Barang (Piutang Menunggak)
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => setSelectedSoId(e.target.value)}
//                   className="w-full border border-rose-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">-- Pilih Dokumen Pengiriman Barang --</option>
//                   {unpaid.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name} - {formatRp(so.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-2">
//                   Simpan Dana ke Rekening (Kas/Bank)
//                 </label>
//                 <select
//                   required
//                   value={paymentAccount}
//                   onChange={(e) => setPaymentAccount(e.target.value)}
//                   className="w-full border border-slate-300 bg-slate-50 rounded-lg p-3 font-bold text-slate-800"
//                 >
//                   <option value="">-- Pilih Rekening Penerima --</option>
//                   {banks.map((b) => (
//                     <option key={b.code || b.id} value={b.code || b.id}>
//                       [{b.code || b.id}] {b.name || b.nama}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <CheckCircle className="w-4 h-4" /> Terima Pembayaran &amp; Jurnal
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL */}
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl w-full max-w-3xl overflow-hidden border-t-4 border-rose-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Rincian Tagihan: {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailSale(null)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">Produk</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">Qty</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">Harga Jual</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">Subtotal</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {(detailSale.items || []).map((it) => (
//                     <tr key={it.id} className="border-b">
//                       <td className="p-3 text-sm font-medium">{it.product?.name || it.product_sku}</td>
//                       <td className="p-3 text-sm text-center font-bold">{it.quantity}</td>
//                       <td className="p-3 text-sm text-right">{formatRp(it.price)}</td>
//                       <td className="p-3 text-sm text-right font-bold">{formatRp(it.sub_total)}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SalesInvoicePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { FileText, PlusCircle, DollarSign, Eye, CheckCircle, X } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type Sale = {
//   id: number;
//   reference_no: string;
//   status: string;
//   total: number;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items?: {
//     id: number;
//     product_sku: string;
//     quantity: number;
//     price: number;
//     sub_total: number;
//     product?: { name: string };
//   }[];
// };
// type Bank = { id: string; code?: string; nama: string; name?: string };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesInvoicePage() {
//   const { t } = useLanguage();
//   const [unpaid, setUnpaid] = useState<Sale[]>([]);
//   const [paid, setPaid] = useState<Sale[]>([]);
//   const [banks, setBanks] = useState<Bank[]>([]);
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState(true);

//   const [showPayModal, setShowPayModal] = useState(false);
//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [detailSale, setDetailSale] = useState<Sale | null>(null);

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const [uRes, pRes, bRes] = await Promise.all([
//         fetch(`${API_BASE}/sales?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/sales?status=Tagihan`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/banks`, { headers: authHeaders() }),
//       ]);
//       setUnpaid((await uRes.json()).data || []);
//       setPaid((await pRes.json()).data || []);
//       setBanks((await bRes.json()).data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const openPayModal = (soId?: number) => {
//     setSelectedSoId(soId ? String(soId) : "");
//     setPaymentAccount("");
//     setShowPayModal(true);
//   };

//   const handleSubmitPayment = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId || !paymentAccount) return;
//     if (!window.confirm(t("salesInvoice.confirmPayment"))) return;

//     const res = await fetch(`${API_BASE}/sales/${selectedSoId}/invoice`, {
//       method: "PUT",
//       headers: authHeaders(),
//       body: JSON.stringify({ payment_account: paymentAccount }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || t("salesInvoice.errPayment"));
//     alert(json.message);
//     setShowPayModal(false);
//     await fetchData();
//   };

//   const visibleUnpaid = filter === "all" || filter === "unpaid" ? unpaid : [];
//   const visiblePaid = filter === "all" || filter === "paid" ? paid : [];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-rose-600 w-7 h-7" /> {t("salesInvoice.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("salesInvoice.subtitle")}</p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
//         >
//           <PlusCircle className="w-4 h-4" /> {t("salesInvoice.receiveBtn")}
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         {(
//           [
//             { key: "all", label: t("salesInvoice.filterAll"), count: unpaid.length + paid.length },
//             { key: "unpaid", label: t("salesInvoice.filterUnpaid"), count: unpaid.length },
//             { key: "paid", label: t("salesInvoice.filterPaid"), count: paid.length },
//           ] as const
//         ).map((tab) => (
//           <button
//             key={tab.key}
//             type="button"
//             onClick={() => setFilter(tab.key)}
//             className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//               filter === tab.key
//                 ? "bg-rose-600 text-white shadow-sm"
//                 : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//             }`}
//           >
//             {tab.label}
//             <span className="px-2 py-0.5 text-xs rounded-full bg-black/10">{tab.count}</span>
//           </button>
//         ))}
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[800px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesInvoice.colRefNo")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesInvoice.colCustomer")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesInvoice.colBank")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">{t("salesInvoice.colTotalBill")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("salesInvoice.colStatus")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("salesInvoice.colAction")}</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500 animate-pulse">
//                     {t("salesInvoice.loading")}
//                   </td>
//                 </tr>
//               ) : visibleUnpaid.length === 0 && visiblePaid.length === 0 ? (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500">
//                     {t("salesInvoice.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 <>
//                   {visibleUnpaid.map((so) => (
//                     <tr key={`u-${so.id}`} className="border-b bg-amber-50/40 hover:bg-amber-50">
//                       <td className="p-4 font-bold text-sm">{so.reference_no || `SO #${so.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-rose-700">{so.contact?.name || "-"}</td>
//                       <td className="p-4 text-sm italic text-slate-400">{t("salesInvoice.waitingPayment")}</td>
//                       <td className="p-4 font-black text-sm text-amber-700 text-right">{formatRp(so.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
//                           {t("salesInvoice.statusUnpaid")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => openPayModal(so.id)}
//                             className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" /> {t("salesInvoice.payBtn")}
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailSale(so)}
//                             className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                   {visiblePaid.map((inv) => (
//                     <tr key={`p-${inv.id}`} className="border-b hover:bg-slate-50">
//                       <td className="p-4 font-bold text-sm">{inv.reference_no || `SO #${inv.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-rose-700">{inv.contact?.name || "-"}</td>
//                       <td className="p-4 font-bold text-sm text-slate-600">
//                         {inv.payment_account?.name || t("salesInvoice.notRecorded")}
//                       </td>
//                       <td className="p-4 font-black text-sm text-right">{formatRp(inv.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-bold">
//                           {t("salesInvoice.statusPaid")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(inv)}
//                           className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">{t("salesInvoice.modalPayTitle")}</h3>
//               <button
//                 type="button"
//                 onClick={() => setShowPayModal(false)}
//                 className="text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSubmitPayment} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-2">
//                   {t("salesInvoice.selectDeliveryLabel")}
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => setSelectedSoId(e.target.value)}
//                   className="w-full border border-rose-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">{t("salesInvoice.selectDeliveryPlaceholder")}</option>
//                   {unpaid.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name} - {formatRp(so.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-2">
//                   {t("salesInvoice.selectBankLabel")}
//                 </label>
//                 <select
//                   required
//                   value={paymentAccount}
//                   onChange={(e) => setPaymentAccount(e.target.value)}
//                   className="w-full border border-slate-300 bg-slate-50 rounded-lg p-3 font-bold text-slate-800"
//                 >
//                   <option value="">{t("salesInvoice.selectBankPlaceholder")}</option>
//                   {banks.map((b) => (
//                     <option key={b.code || b.id} value={b.code || b.id}>
//                       [{b.code || b.id}] {b.name || b.nama}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg"
//                 >
//                   {t("salesInvoice.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <CheckCircle className="w-4 h-4" /> {t("salesInvoice.submitPayBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL */}
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl w-full max-w-3xl overflow-hidden border-t-4 border-rose-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {t("salesInvoice.modalDetailTitle")} {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">{t("salesInvoice.colProduct")}</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">{t("salesInvoice.colQty")}</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">{t("salesInvoice.colSellPrice")}</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">{t("salesInvoice.colSubtotal")}</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {(detailSale.items || []).map((it) => (
//                     <tr key={it.id} className="border-b">
//                       <td className="p-3 text-sm font-medium">{it.product?.name || it.product_sku}</td>
//                       <td className="p-3 text-sm text-center font-bold">{it.quantity}</td>
//                       <td className="p-3 text-sm text-right">{formatRp(it.price)}</td>
//                       <td className="p-3 text-sm text-right font-bold">{formatRp(it.sub_total)}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/sales/SalesInvoicePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { FileText, PlusCircle, DollarSign, Eye, X, CheckCircle } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type BankAccount = { code: string; name: string };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SalePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
// };
// type SaleDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: SaleItem[];
//   payments?: SalePayment[];
// };

// const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) => (s ? new Date(s).toLocaleDateString("id-ID") : "-");
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function SalesInvoicePage() {
//   const [readyDeliveries, setReadyDeliveries] = useState<SaleDoc[]>([]);
//   const [invoices, setInvoices] = useState<SaleDoc[]>([]);
//   const [banks, setBanks] = useState<BankAccount[]>([]);
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

//   // Modals
//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Form Payment
//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentType, setPaymentType] = useState<"DP" | "Cicilan" | "Pelunasan">("Pelunasan");
//   const [amount, setAmount] = useState<number>(0);
//   const [remainingHint, setRemainingHint] = useState<number>(0);
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(todayStr());
//   const [paymentNotes, setPaymentNotes] = useState("");

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/sales/invoices");
//       const d = res.data?.data;
//       setReadyDeliveries(d?.readyDeliveries ?? []);
//       setInvoices(d?.invoices ?? []);
//       setBanks(d?.banks ?? []);
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memuat data invoice.") });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectSo = (idStr: string) => {
//     setSelectedSoId(idStr);
//     const found = readyDeliveries.find((s) => String(s.id) === idStr);
//     if (found) {
//       const rem = Math.max(0, Number(found.total) - Number(found.paid_amount ?? 0));
//       setRemainingHint(rem);
//       setAmount(Math.round(rem));
//     } else {
//       setRemainingHint(0);
//       setAmount(0);
//     }
//   };

//   const openPayModal = (soId?: number) => {
//     if (soId) handleSelectSo(String(soId));
//     else {
//       setSelectedSoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;
//     if (!window.confirm(`Catat ${paymentType} sebesar ${formatRp(amount)}?`)) return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/sales/${selectedSoId}/invoice`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({ type: "success", msg: res.data?.message || "Pembayaran berhasil dicatat." });
//       setShowPayModal(false);
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memproses pembayaran.") });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderProducts = (items: SaleItem[], bgClass: string) => {
//     if (items.length === 1) {
//       const first = items[0];
//       return (
//         <div>
//           <div className="font-semibold text-slate-800 truncate">{first.product?.name || first.product_sku}</div>
//           <span className="text-[11px] text-slate-500">
//             {first.quantity.toLocaleString("id-ID")} {first.product?.unit || "Unit"}
//           </span>
//         </div>
//       );
//     }
//     if (items.length > 1) {
//       return (
//         <ul className="space-y-1">
//           {items.map((item, i) => (
//             <li key={i} className={`flex justify-between gap-2 px-2 py-1 rounded border border-slate-200/70 ${bgClass}`}>
//               <span className="truncate">• {item.product?.name || item.product_sku}</span>
//               <span className="text-[10px] font-bold text-rose-600 shrink-0">
//                 {item.quantity.toLocaleString("id-ID")} {item.product?.unit || ""}
//               </span>
//             </li>
//           ))}
//         </ul>
//       );
//     }
//     return <span className="text-slate-400">-</span>;
//   };

//   const showUnpaid = filter === "all" || filter === "unpaid";
//   const showPaid = filter === "all" || filter === "paid";
//   const visibleCount = (showUnpaid ? readyDeliveries.length : 0) + (showPaid ? invoices.length : 0);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center ${
//             feedback.type === "success" ? "bg-green-100 border-green-400 text-green-800" : "bg-red-100 border-red-400 text-red-800"
//           }`}
//         >
//           <span>{feedback.msg}</span>
//           <button onClick={() => setFeedback(null)}><X className="w-4 h-4" /></button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold flex items-center gap-3">
//             <FileText className="text-rose-600 w-7 h-7" /> Invoice & Penerimaan Dana
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola DP, cicilan multi-bank, dan pelunasan piutang pelanggan</p>
//         </div>
//         <button
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm"
//         >
//           <PlusCircle className="w-4 h-4" /> Terima Pembayaran / DP
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 ${
//             filter === "all" ? "bg-rose-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//           }`}
//         >
//           Semua <span className="px-2 py-0.5 text-xs rounded-full bg-black/10">{readyDeliveries.length + invoices.length}</span>
//         </button>
//         <button
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 ${
//             filter === "unpaid" ? "bg-rose-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//           }`}
//         >
//           Belum Lunas / DP <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 text-amber-700">{readyDeliveries.length}</span>
//         </button>
//         <button
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 ${
//             filter === "paid" ? "bg-rose-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//           }`}
//         >
//           Lunas <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 text-green-700">{invoices.length}</span>
//         </button>
//       </div>

//       {/* TABEL */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 border-b text-sm text-slate-600">
//               <tr>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Pelanggan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Tgl Lunas / Tempo</th>
//                 <th className="p-4 font-semibold text-right">Total Tagihan</th>
//                 <th className="p-4 font-semibold text-right">Sudah Dibayar</th>
//                 <th className="p-4 font-semibold text-right">Sisa Tagihan</th>
//                 <th className="p-4 font-semibold text-center">Status</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr><td colSpan={9} className="p-10 text-center text-slate-500">Memuat data...</td></tr>
//               ) : visibleCount === 0 ? (
//                 <tr><td colSpan={9} className="p-10 text-center text-slate-500">Tidak ada data invoice untuk filter ini.</td></tr>
//               ) : (
//                 <>
//                   {showUnpaid && readyDeliveries.map((so) => {
//                     const paid = Number(so.paid_amount ?? 0);
//                     const rem = Math.max(0, Number(so.total) - paid);
//                     return (
//                       <tr key={`u-${so.id}`} className="border-b bg-amber-50/40 hover:bg-amber-50">
//                         <td className="p-4 font-bold text-sm">{so.reference_no || `SO #${so.id}`}</td>
//                         <td className="p-4 font-bold text-sm text-rose-700">{so.contact?.name || "-"}</td>
//                         <td className="p-4 text-xs max-w-[230px]">{renderProducts(so.items, "bg-white/70")}</td>
//                         <td className="p-4 text-sm italic text-slate-400">{so.due_date ? `Tempo: ${formatDate(so.due_date)}` : "-"}</td>
//                         <td className="p-4 font-bold text-sm text-right">{formatRp(so.total)}</td>
//                         <td className="p-4 font-bold text-sm text-emerald-600 text-right">{formatRp(paid)}</td>
//                         <td className="p-4 font-black text-sm text-amber-700 text-right">{formatRp(rem)}</td>
//                         <td className="p-4 text-center">
//                           <span className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${
//                             paid > 0 ? "bg-blue-100 text-blue-700 border-blue-200" : "bg-amber-100 text-amber-700 border-amber-200"
//                           }`}>
//                             {paid > 0 ? "Dibayar Sebagian" : "Belum Dibayar"}
//                           </span>
//                         </td>
//                         <td className="p-4 text-center">
//                           <div className="flex items-center justify-center gap-1.5">
//                             <button
//                               onClick={() => openPayModal(so.id)}
//                               className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
//                             >
//                               <DollarSign className="w-3.5 h-3.5" /> {paid > 0 ? "Cicil / Lunasi" : "Bayar / DP"}
//                             </button>
//                             <button onClick={() => setDetailDoc(so)} className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg">
//                               <Eye className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}

//                   {showPaid && invoices.map((inv) => (
//                     <tr key={`p-${inv.id}`} className="border-b hover:bg-slate-50">
//                       <td className="p-4 font-bold text-sm">{inv.reference_no || `SO #${inv.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-rose-700">{inv.contact?.name || "-"}</td>
//                       <td className="p-4 text-xs max-w-[230px]">{renderProducts(inv.items, "bg-slate-50")}</td>
//                       <td className="p-4 text-sm font-medium text-slate-700">{formatDate(inv.due_date)}</td>
//                       <td className="p-4 font-bold text-sm text-right">{formatRp(inv.total)}</td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 text-right">{formatRp(inv.total)}</td>
//                       <td className="p-4 font-bold text-sm text-slate-400 text-right">Rp 0</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-bold">Lunas</span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button onClick={() => setDetailDoc(inv)} className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg">
//                           <Eye className="w-4 h-4" />
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL DETAIL & RIWAYAT MULTI-BANK */}
//       {detailDoc && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm" onClick={() => setDetailDoc(null)}>
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-rose-600" onClick={(e) => e.stopPropagation()}>
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Rincian Tagihan: {detailDoc.reference_no || `#${detailDoc.id}`}</h3>
//               <button onClick={() => setDetailDoc(null)} className="text-slate-400 hover:text-red-500"><X className="w-5 h-5" /></button>
//             </div>
//             <div className="p-6 overflow-y-auto space-y-6">
//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Rincian Barang</h4>
//                 <table className="w-full text-left border border-slate-200 text-sm">
//                   <thead className="bg-slate-100">
//                     <tr>
//                       <th className="p-3">Produk</th>
//                       <th className="p-3 text-center">Qty</th>
//                       <th className="p-3 text-right">Harga Jual</th>
//                       <th className="p-3 text-right">Diskon</th>
//                       <th className="p-3 text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailDoc.items.map((item, i) => (
//                       <tr key={i} className="border-t">
//                         <td className="p-3 font-medium">{item.product?.name || item.product_sku}</td>
//                         <td className="p-3 text-center font-bold">{item.quantity.toLocaleString("id-ID")}</td>
//                         <td className="p-3 text-right">{formatRp(item.price)}</td>
//                         <td className="p-3 text-right text-rose-600">{(item.discount ?? 0) > 0 ? `-${formatRp(item.discount!)}` : "-"}</td>
//                         <td className="p-3 text-right font-bold">{formatRp(item.sub_total)}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 border-t">
//                     <tr>
//                       <th colSpan={4} className="p-3 text-right uppercase text-slate-600">Grand Total</th>
//                       <th className="p-3 text-right font-black text-rose-700 text-lg">{formatRp(detailDoc.total)}</th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Riwayat Penerimaan Dana (Multi-Bank)</h4>
//                 <table className="w-full text-left border border-slate-200 text-sm">
//                   <thead className="bg-slate-100 text-xs">
//                     <tr>
//                       <th className="p-3">Tanggal</th>
//                       <th className="p-3">Tipe</th>
//                       <th className="p-3">Rekening Bank</th>
//                       <th className="p-3">No. Ref</th>
//                       <th className="p-3 text-right">Nominal Masuk</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailDoc.payments && detailDoc.payments.length > 0 ? (
//                       detailDoc.payments.map((pay) => (
//                         <tr key={pay.id} className="border-t">
//                           <td className="p-3">{formatDate(pay.date)}</td>
//                           <td className="p-3"><span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700">{pay.payment_type}</span></td>
//                           <td className="p-3 font-semibold">{pay.payment_account?.name || pay.payment_account_code}</td>
//                           <td className="p-3 font-mono text-xs text-slate-500">{pay.reference_no || "-"}</td>
//                           <td className="p-3 text-right font-bold text-emerald-600">{formatRp(pay.amount)}</td>
//                         </tr>
//                       ))
//                     ) : (
//                       <tr><td colSpan={5} className="p-4 text-center text-xs text-slate-400">Belum ada riwayat pembayaran multi-bank.</td></tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 shadow-2xl">
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Terima Pembayaran / DP Penjualan</h3>
//               <button onClick={() => setShowPayModal(false)} className="text-slate-400 hover:text-red-500"><X className="w-5 h-5" /></button>
//             </div>
//             <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold mb-1">Pilih Dokumen Tagihan</label>
//                 <select required value={selectedSoId} onChange={(e) => handleSelectSo(e.target.value)} className="w-full border border-rose-200 rounded-lg p-3 font-semibold">
//                   <option value="" disabled>-- Pilih Dokumen Pengiriman --</option>
//                   {readyDeliveries.map((so) => {
//                     const rem = Math.max(0, Number(so.total) - Number(so.paid_amount ?? 0));
//                     return (
//                       <option key={so.id} value={so.id}>
//                         [{so.reference_no || `SO #${so.id}`}] {so.contact?.name} - Sisa: {formatRp(rem)}
//                       </option>
//                     );
//                   })}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold mb-1">Tipe Pembayaran</label>
//                   <select value={paymentType} onChange={(e) => setPaymentType(e.target.value as "DP" | "Cicilan" | "Pelunasan")} className="w-full border rounded-lg p-3 font-bold">
//                     <option value="DP">DP / Uang Muka</option>
//                     <option value="Cicilan">Cicilan / Termin</option>
//                     <option value="Pelunasan">Pelunasan</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold mb-1">Nominal Diterima (Rp)</label>
//                   <input type="number" required min={1} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full border rounded-lg p-3 font-black text-right" />
//                   <p className="text-[11px] text-slate-500 mt-1 text-right">Sisa tagihan: {formatRp(remainingHint)}</p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold mb-1">Simpan Dana ke Rekening</label>
//                   <select required value={paymentAccount} onChange={(e) => setPaymentAccount(e.target.value)} className="w-full border rounded-lg p-3 font-bold bg-slate-50">
//                     <option value="" disabled>-- Pilih Rekening Penerima --</option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>[{b.code}] {b.name}</option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold mb-1">Tanggal Pembayaran</label>
//                   <input type="date" required value={paymentDate} onChange={(e) => setPaymentDate(e.target.value)} className="w-full border rounded-lg p-3" />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold mb-1">Catatan (Opsional)</label>
//                 <input type="text" value={paymentNotes} onChange={(e) => setPaymentNotes(e.target.value)} placeholder="Cth: Transfer DP tahap 1 via BCA..." className="w-full border rounded-lg p-2.5 text-sm" />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button type="button" onClick={() => setShowPayModal(false)} className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Batal</button>
//                 <button type="submit" disabled={submitting} className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <CheckCircle className="w-4 h-4" /> Simpan Pembayaran & Jurnal
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/sales/SalesInvoicePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   FileText,
//   PlusCircle,
//   DollarSign,
//   Eye,
//   X,
//   CheckCircle,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type BankAccount = { code: string; name: string };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SalePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
// };
// type SaleDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: SaleItem[];
//   payments?: SalePayment[];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function SalesInvoicePage() {
//   const [readyDeliveries, setReadyDeliveries] = useState<SaleDoc[]>([]);
//   const [invoices, setInvoices] = useState<SaleDoc[]>([]);
//   const [banks, setBanks] = useState<BankAccount[]>([]);
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modals
//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Form Payment
//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentType, setPaymentType] = useState<
//     "DP" | "Cicilan" | "Pelunasan"
//   >("Pelunasan");
//   const [amount, setAmount] = useState<number>(0);
//   const [remainingHint, setRemainingHint] = useState<number>(0);
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(todayStr());
//   const [paymentNotes, setPaymentNotes] = useState("");

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/sales/invoices");
//       const d = res.data?.data;
//       setReadyDeliveries(d?.readyDeliveries ?? []);
//       setInvoices(d?.invoices ?? []);
//       setBanks(d?.banks ?? []);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data invoice."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectSo = (idStr: string) => {
//     setSelectedSoId(idStr);
//     const found = readyDeliveries.find((s) => String(s.id) === idStr);
//     if (found) {
//       const rem = Math.max(
//         0,
//         Number(found.total) - Number(found.paid_amount ?? 0)
//       );
//       setRemainingHint(rem);
//       setAmount(Math.round(rem));
//     } else {
//       setRemainingHint(0);
//       setAmount(0);
//     }
//   };

//   const openPayModal = (soId?: number) => {
//     if (soId) handleSelectSo(String(soId));
//     else {
//       setSelectedSoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;
//     if (!window.confirm(`Catat ${paymentType} sebesar ${formatRp(amount)}?`))
//       return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/sales/${selectedSoId}/invoice`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pembayaran berhasil dicatat.",
//       });
//       setShowPayModal(false);
//       await fetchData();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses pembayaran."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderProducts = (items: SaleItem[], bgClass: string) => {
//     if (items.length === 1) {
//       const first = items[0];
//       return (
//         <div>
//           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//             {first.product?.name || first.product_sku}
//           </div>
//           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//             {first.quantity.toLocaleString("id-ID")}{" "}
//             {first.product?.unit || "Unit"}
//           </span>
//         </div>
//       );
//     }
//     if (items.length > 1) {
//       return (
//         <ul className="space-y-1">
//           {items.map((item, i) => (
//             <li
//               key={i}
//               className={`flex justify-between gap-2 px-2 py-1 rounded border border-slate-200/70 dark:border-slate-600/50 ${bgClass}`}
//             >
//               <span className="truncate text-slate-700 dark:text-slate-200">
//                 • {item.product?.name || item.product_sku}
//               </span>
//               <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 shrink-0">
//                 {item.quantity.toLocaleString("id-ID")}{" "}
//                 {item.product?.unit || ""}
//               </span>
//             </li>
//           ))}
//         </ul>
//       );
//     }
//     return <span className="text-slate-400">-</span>;
//   };

//   const showUnpaid = filter === "all" || filter === "unpaid";
//   const showPaid = filter === "all" || filter === "paid";
//   const visibleCount =
//     (showUnpaid ? readyDeliveries.length : 0) +
//     (showPaid ? invoices.length : 0);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${
//             feedback.type === "success"
//               ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
//               : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
//           }`}
//         >
//           <span>{feedback.msg}</span>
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
//             <FileText className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
//             Invoice &amp; Penerimaan Dana
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Kelola DP, cicilan multi-bank, dan pelunasan piutang pelanggan
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> Terima Pembayaran / DP
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "all"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Semua{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + invoices.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "unpaid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Belum Lunas / DP{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
//             {loading ? "..." : readyDeliveries.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "paid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Lunas{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : invoices.length}
//           </span>
//         </button>
//       </div>

//       {/* TABEL */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Pelanggan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Tgl Lunas / Tempo</th>
//                 <th className="p-4 font-semibold text-right">Total Tagihan</th>
//                 <th className="p-4 font-semibold text-right">Sudah Dibayar</th>
//                 <th className="p-4 font-semibold text-right">Sisa Tagihan</th>
//                 <th className="p-4 font-semibold text-center">Status</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : visibleCount === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={9}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Tidak ada data invoice untuk filter ini.
//                   </td>
//                 </tr>
//               ) : (
//                 <>
//                   {showUnpaid &&
//                     readyDeliveries.map((so) => {
//                       const paid = Number(so.paid_amount ?? 0);
//                       const rem = Math.max(0, Number(so.total) - paid);
//                       return (
//                         <tr
//                           key={`u-${so.id}`}
//                           className="border-b border-slate-100 dark:border-slate-700 bg-amber-50/40 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
//                         >
//                           <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                             {so.reference_no || `SO #${so.id}`}
//                           </td>
//                           <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                             {so.contact?.name || "-"}
//                           </td>
//                           <td className="p-4 text-xs max-w-[230px]">
//                             {renderProducts(
//                               so.items,
//                               "bg-white/70 dark:bg-slate-700/50"
//                             )}
//                           </td>
//                           <td className="p-4 text-sm italic text-slate-400 dark:text-slate-500">
//                             {so.due_date
//                               ? `Tempo: ${formatDate(so.due_date)}`
//                               : "-"}
//                           </td>
//                           <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                             {formatRp(so.total)}
//                           </td>
//                           <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                             {formatRp(paid)}
//                           </td>
//                           <td className="p-4 font-black text-sm text-amber-700 dark:text-amber-400 text-right">
//                             {formatRp(rem)}
//                           </td>
//                           <td className="p-4 text-center">
//                             <span
//                               className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${
//                                 paid > 0
//                                   ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40"
//                                   : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40"
//                               }`}
//                             >
//                               {paid > 0 ? "Dibayar Sebagian" : "Belum Dibayar"}
//                             </span>
//                           </td>
//                           <td className="p-4 text-center">
//                             <div className="flex items-center justify-center gap-1.5">
//                               <button
//                                 type="button"
//                                 onClick={() => openPayModal(so.id)}
//                                 className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                               >
//                                 <DollarSign className="w-3.5 h-3.5" />{" "}
//                                 {paid > 0 ? "Cicil / Lunasi" : "Bayar / DP"}
//                               </button>
//                               <button
//                                 type="button"
//                                 onClick={() => setDetailDoc(so)}
//                                 className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                               >
//                                 <Eye className="w-4 h-4" />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       );
//                     })}

//                   {showPaid &&
//                     invoices.map((inv) => (
//                       <tr
//                         key={`p-${inv.id}`}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                           {inv.reference_no || `SO #${inv.id}`}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                           {inv.contact?.name || "-"}
//                         </td>
//                         <td className="p-4 text-xs max-w-[230px]">
//                           {renderProducts(
//                             inv.items,
//                             "bg-slate-50 dark:bg-slate-700/50"
//                           )}
//                         </td>
//                         <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                           {formatDate(inv.due_date)}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                           {formatRp(inv.total)}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                           {formatRp(inv.total)}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-slate-400 dark:text-slate-500 text-right">
//                           Rp 0
//                         </td>
//                         <td className="p-4 text-center">
//                           <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/40 rounded-full text-xs font-bold">
//                             Lunas
//                           </span>
//                         </td>
//                         <td className="p-4 text-center">
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(inv)}
//                             className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                 </>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL DETAIL & RIWAYAT MULTI-BANK */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Tagihan: {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailDoc(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 overflow-y-auto space-y-6">
//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   Rincian Barang
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3">Produk</th>
//                         <th className="p-3 text-center">Qty</th>
//                         <th className="p-3 text-right">Harga Jual</th>
//                         <th className="p-3 text-right">Diskon</th>
//                         <th className="p-3 text-right">Subtotal</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.items.map((item, i) => (
//                         <tr
//                           key={i}
//                           className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                         >
//                           <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                             {item.product?.name || item.product_sku}
//                           </td>
//                           <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                             {item.quantity.toLocaleString("id-ID")}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                             {formatRp(item.price)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                             {(item.discount ?? 0) > 0
//                               ? `-${formatRp(item.discount!)}`
//                               : "-"}
//                           </td>
//                           <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                             {formatRp(item.sub_total)}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                     <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                       <tr>
//                         <th
//                           colSpan={4}
//                           className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                         >
//                           Grand Total
//                         </th>
//                         <th className="p-3 text-right font-black text-rose-700 dark:text-rose-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   Riwayat Penerimaan Dana (Multi-Bank)
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">Tanggal</th>
//                         <th className="p-3">Tipe</th>
//                         <th className="p-3">Rekening Bank</th>
//                         <th className="p-3">No. Ref</th>
//                         <th className="p-3 text-right">Nominal Masuk</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.payments && detailDoc.payments.length > 0 ? (
//                         detailDoc.payments.map((pay) => (
//                           <tr
//                             key={pay.id}
//                             className="border-t border-slate-100 dark:border-slate-700"
//                           >
//                             <td className="p-3 text-slate-700 dark:text-slate-300">
//                               {formatDate(pay.date)}
//                             </td>
//                             <td className="p-3">
//                               <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
//                                 {pay.payment_type}
//                               </span>
//                             </td>
//                             <td className="p-3 font-semibold text-slate-800 dark:text-white">
//                               {pay.payment_account?.name ||
//                                 pay.payment_account_code}
//                             </td>
//                             <td className="p-3 font-mono text-xs text-slate-500 dark:text-slate-400">
//                               {pay.reference_no || "-"}
//                             </td>
//                             <td className="p-3 text-right font-bold text-emerald-600 dark:text-emerald-400">
//                               {formatRp(pay.amount)}
//                             </td>
//                           </tr>
//                         ))
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan={5}
//                             className="p-4 text-center text-xs text-slate-400 dark:text-slate-500"
//                           >
//                             Belum ada riwayat pembayaran multi-bank.
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Terima Pembayaran / DP Penjualan
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowPayModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Pilih Dokumen Tagihan
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => handleSelectSo(e.target.value)}
//                   className="w-full border border-rose-200 dark:border-rose-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Dokumen Pengiriman --
//                   </option>
//                   {readyDeliveries.map((so) => {
//                     const rem = Math.max(
//                       0,
//                       Number(so.total) - Number(so.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={so.id} value={so.id}>
//                         [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}{" "}
//                         - Sisa: {formatRp(rem)}
//                       </option>
//                     );
//                   })}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Tipe Pembayaran
//                   </label>
//                   <select
//                     value={paymentType}
//                     onChange={(e) =>
//                       setPaymentType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="DP">DP / Uang Muka</option>
//                     <option value="Cicilan">Cicilan / Termin</option>
//                     <option value="Pelunasan">Pelunasan</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Nominal Diterima (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     Sisa tagihan: {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Simpan Dana ke Rekening
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Rekening Penerima --
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal Pembayaran
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Catatan (Opsional)
//                 </label>
//                 <input
//                   type="text"
//                   value={paymentNotes}
//                   onChange={(e) => setPaymentNotes(e.target.value)}
//                   placeholder="Cth: Transfer DP tahap 1 via BCA..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Pembayaran & Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesInvoicePage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   FileText,
//   PlusCircle,
//   DollarSign,
//   Eye,
//   X,
//   CheckCircle,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type BankAccount = { code: string; name: string };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SalePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
// };
// type SaleDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: SaleItem[];
//   payments?: SalePayment[];
// };

// type InvoiceCache = {
//   readyDeliveries: SaleDoc[];
//   invoices: SaleDoc[];
//   banks: BankAccount[];
// };

// const CACHE_KEY = "bmp_sales_invoices_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function SalesInvoicePage() {
//   const initialCacheRef = useRef<InvoiceCache | null>(
//     readSwrCache<InvoiceCache>(CACHE_KEY)
//   );

//   const [readyDeliveries, setReadyDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.readyDeliveries ?? []
//   );
//   const [invoices, setInvoices] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.invoices ?? []
//   );
//   const [banks, setBanks] = useState<BankAccount[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modals
//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Form Payment
//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentType, setPaymentType] = useState<
//     "DP" | "Cicilan" | "Pelunasan"
//   >("Pelunasan");
//   const [amount, setAmount] = useState<number>(0);
//   const [remainingHint, setRemainingHint] = useState<number>(0);
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(todayStr());
//   const [paymentNotes, setPaymentNotes] = useState("");

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales/invoices", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: InvoiceCache = {
//         readyDeliveries: d?.readyDeliveries ?? [],
//         invoices: d?.invoices ?? [],
//         banks: d?.banks ?? [],
//       };
//       setReadyDeliveries(fresh.readyDeliveries);
//       setInvoices(fresh.invoices);
//       setBanks(fresh.banks);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data invoice."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData(false);
//     const handleUpdated = () => fetchData(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchData]);

//   const handleSelectSo = (idStr: string) => {
//     setSelectedSoId(idStr);
//     const found = readyDeliveries.find((s) => String(s.id) === idStr);
//     if (found) {
//       const rem = Math.max(
//         0,
//         Number(found.total) - Number(found.paid_amount ?? 0)
//       );
//       setRemainingHint(rem);
//       setAmount(Math.round(rem));
//     } else {
//       setRemainingHint(0);
//       setAmount(0);
//     }
//   };

//   const openPayModal = (soId?: number) => {
//     if (soId) handleSelectSo(String(soId));
//     else {
//       setSelectedSoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;
//     if (!window.confirm(`Catat ${paymentType} sebesar ${formatRp(amount)}?`))
//       return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/sales/${selectedSoId}/invoice`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pembayaran berhasil dicatat.",
//       });
//       setShowPayModal(false);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses pembayaran."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderProducts = (items: SaleItem[], bgClass: string) => {
//     if (items.length === 1) {
//       const first = items[0];
//       return (
//         <div>
//           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//             {first.product?.name || first.product_sku}
//           </div>
//           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//             {first.quantity.toLocaleString("id-ID")}{" "}
//             {first.product?.unit || "Unit"}
//           </span>
//         </div>
//       );
//     }
//     if (items.length > 1) {
//       return (
//         <ul className="space-y-1">
//           {items.map((item, i) => (
//             <li
//               key={i}
//               className={`flex justify-between gap-2 px-2 py-1 rounded border border-slate-200/70 dark:border-slate-600/50 ${bgClass}`}
//             >
//               <span className="truncate text-slate-700 dark:text-slate-200">
//                 • {item.product?.name || item.product_sku}
//               </span>
//               <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 shrink-0">
//                 {item.quantity.toLocaleString("id-ID")}{" "}
//                 {item.product?.unit || ""}
//               </span>
//             </li>
//           ))}
//         </ul>
//       );
//     }
//     return <span className="text-slate-400">-</span>;
//   };

//   const showUnpaid = filter === "all" || filter === "unpaid";
//   const showPaid = filter === "all" || filter === "paid";
//   const visibleCount =
//     (showUnpaid ? readyDeliveries.length : 0) +
//     (showPaid ? invoices.length : 0);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${
//             feedback.type === "success"
//               ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
//               : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
//           }`}
//         >
//           <span>{feedback.msg}</span>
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
//             <FileText className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
//             Invoice &amp; Penerimaan Dana
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Kelola DP, cicilan multi-bank, dan pelunasan piutang pelanggan
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> Terima Pembayaran / DP
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "all"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Semua{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + invoices.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "unpaid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Belum Lunas / DP{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
//             {loading ? "..." : readyDeliveries.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "paid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Lunas{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : invoices.length}
//           </span>
//         </button>
//       </div>

//       {/* TABEL */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Pelanggan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Tgl Lunas / Tempo</th>
//                 <th className="p-4 font-semibold text-right">Total Tagihan</th>
//                 <th className="p-4 font-semibold text-right">Sudah Dibayar</th>
//                 <th className="p-4 font-semibold text-right">Sisa Tagihan</th>
//                 <th className="p-4 font-semibold text-center">Status</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : visibleCount === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={9}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Tidak ada data invoice untuk filter ini.
//                   </td>
//                 </tr>
//               ) : (
//                 <>
//                   {showUnpaid &&
//                     readyDeliveries.map((so) => {
//                       const paid = Number(so.paid_amount ?? 0);
//                       const rem = Math.max(0, Number(so.total) - paid);
//                       return (
//                         <tr
//                           key={`u-${so.id}`}
//                           className="border-b border-slate-100 dark:border-slate-700 bg-amber-50/40 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
//                         >
//                           <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                             {so.reference_no || `SO #${so.id}`}
//                           </td>
//                           <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                             {so.contact?.name || "-"}
//                           </td>
//                           <td className="p-4 text-xs max-w-[230px]">
//                             {renderProducts(
//                               so.items,
//                               "bg-white/70 dark:bg-slate-700/50"
//                             )}
//                           </td>
//                           <td className="p-4 text-sm italic text-slate-400 dark:text-slate-500">
//                             {so.due_date
//                               ? `Tempo: ${formatDate(so.due_date)}`
//                               : "-"}
//                           </td>
//                           <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                             {formatRp(so.total)}
//                           </td>
//                           <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                             {formatRp(paid)}
//                           </td>
//                           <td className="p-4 font-black text-sm text-amber-700 dark:text-amber-400 text-right">
//                             {formatRp(rem)}
//                           </td>
//                           <td className="p-4 text-center">
//                             <span
//                               className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${
//                                 paid > 0
//                                   ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40"
//                                   : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40"
//                               }`}
//                             >
//                               {paid > 0 ? "Dibayar Sebagian" : "Belum Dibayar"}
//                             </span>
//                           </td>
//                           <td className="p-4 text-center">
//                             <div className="flex items-center justify-center gap-1.5">
//                               <button
//                                 type="button"
//                                 onClick={() => openPayModal(so.id)}
//                                 className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                               >
//                                 <DollarSign className="w-3.5 h-3.5" />{" "}
//                                 {paid > 0 ? "Cicil / Lunasi" : "Bayar / DP"}
//                               </button>
//                               <button
//                                 type="button"
//                                 onClick={() => setDetailDoc(so)}
//                                 className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                               >
//                                 <Eye className="w-4 h-4" />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       );
//                     })}

//                   {showPaid &&
//                     invoices.map((inv) => (
//                       <tr
//                         key={`p-${inv.id}`}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                           {inv.reference_no || `SO #${inv.id}`}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                           {inv.contact?.name || "-"}
//                         </td>
//                         <td className="p-4 text-xs max-w-[230px]">
//                           {renderProducts(
//                             inv.items,
//                             "bg-slate-50 dark:bg-slate-700/50"
//                           )}
//                         </td>
//                         <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                           {formatDate(inv.due_date)}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                           {formatRp(inv.total)}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                           {formatRp(inv.total)}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-slate-400 dark:text-slate-500 text-right">
//                           Rp 0
//                         </td>
//                         <td className="p-4 text-center">
//                           <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/40 rounded-full text-xs font-bold">
//                             Lunas
//                           </span>
//                         </td>
//                         <td className="p-4 text-center">
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(inv)}
//                             className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                 </>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL DETAIL & RIWAYAT MULTI-BANK */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Tagihan: {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailDoc(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 overflow-y-auto space-y-6">
//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   Rincian Barang
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3">Produk</th>
//                         <th className="p-3 text-center">Qty</th>
//                         <th className="p-3 text-right">Harga Jual</th>
//                         <th className="p-3 text-right">Diskon</th>
//                         <th className="p-3 text-right">Subtotal</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.items.map((item, i) => (
//                         <tr
//                           key={i}
//                           className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                         >
//                           <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                             {item.product?.name || item.product_sku}
//                           </td>
//                           <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                             {item.quantity.toLocaleString("id-ID")}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                             {formatRp(item.price)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                             {(item.discount ?? 0) > 0
//                               ? `-${formatRp(item.discount!)}`
//                               : "-"}
//                           </td>
//                           <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                             {formatRp(item.sub_total)}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                     <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                       <tr>
//                         <th
//                           colSpan={4}
//                           className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                         >
//                           Grand Total
//                         </th>
//                         <th className="p-3 text-right font-black text-rose-700 dark:text-rose-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   Riwayat Penerimaan Dana (Multi-Bank)
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">Tanggal</th>
//                         <th className="p-3">Tipe</th>
//                         <th className="p-3">Rekening Bank</th>
//                         <th className="p-3">No. Ref</th>
//                         <th className="p-3 text-right">Nominal Masuk</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.payments && detailDoc.payments.length > 0 ? (
//                         detailDoc.payments.map((pay) => (
//                           <tr
//                             key={pay.id}
//                             className="border-t border-slate-100 dark:border-slate-700"
//                           >
//                             <td className="p-3 text-slate-700 dark:text-slate-300">
//                               {formatDate(pay.date)}
//                             </td>
//                             <td className="p-3">
//                               <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
//                                 {pay.payment_type}
//                               </span>
//                             </td>
//                             <td className="p-3 font-semibold text-slate-800 dark:text-white">
//                               {pay.payment_account?.name ||
//                                 pay.payment_account_code}
//                             </td>
//                             <td className="p-3 font-mono text-xs text-slate-500 dark:text-slate-400">
//                               {pay.reference_no || "-"}
//                             </td>
//                             <td className="p-3 text-right font-bold text-emerald-600 dark:text-emerald-400">
//                               {formatRp(pay.amount)}
//                             </td>
//                           </tr>
//                         ))
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan={5}
//                             className="p-4 text-center text-xs text-slate-400 dark:text-slate-500"
//                           >
//                             Belum ada riwayat pembayaran multi-bank.
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Terima Pembayaran / DP Penjualan
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowPayModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Pilih Dokumen Tagihan
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => handleSelectSo(e.target.value)}
//                   className="w-full border border-rose-200 dark:border-rose-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Dokumen Pengiriman --
//                   </option>
//                   {readyDeliveries.map((so) => {
//                     const rem = Math.max(
//                       0,
//                       Number(so.total) - Number(so.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={so.id} value={so.id}>
//                         [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}{" "}
//                         - Sisa: {formatRp(rem)}
//                       </option>
//                     );
//                   })}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Tipe Pembayaran
//                   </label>
//                   <select
//                     value={paymentType}
//                     onChange={(e) =>
//                       setPaymentType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="DP">DP / Uang Muka</option>
//                     <option value="Cicilan">Cicilan / Termin</option>
//                     <option value="Pelunasan">Pelunasan</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Nominal Diterima (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     Sisa tagihan: {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Simpan Dana ke Rekening
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Rekening Penerima --
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal Pembayaran
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Catatan (Opsional)
//                 </label>
//                 <input
//                   type="text"
//                   value={paymentNotes}
//                   onChange={(e) => setPaymentNotes(e.target.value)}
//                   placeholder="Cth: Transfer DP tahap 1 via BCA..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Pembayaran & Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesInvoicePage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   PlusCircle,
//   DollarSign,
//   Eye,
//   X,
//   CheckCircle,
//   Search,
//   RotateCcw,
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

// type BankAccount = { code: string; name: string };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SalePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
// };
// type SaleDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: SaleItem[];
//   payments?: SalePayment[];
// };

// type UnifiedInvoiceRow = SaleDoc & {
//   isPaid: boolean;
//   paidCalc: number;
//   remainingCalc: number;
//   displayStatus: string;
// };

// type InvoiceCache = {
//   readyDeliveries: SaleDoc[];
//   invoices: SaleDoc[];
//   banks: BankAccount[];
// };

// type InvTextCol = "reference_no" | "customer" | "product" | "status";
// type InvSortCol =
//   | InvTextCol
//   | "due_date"
//   | "total"
//   | "paid_amount"
//   | "remaining_amount";

// const INV_TEXT_COLS: readonly InvTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "status",
// ];

// const INV_COL_LABELS: Record<InvSortCol, string> = {
//   reference_no: "No. Referensi",
//   customer: "Pelanggan",
//   product: "Produk",
//   due_date: "Tgl Lunas / Tempo",
//   total: "Total Tagihan",
//   paid_amount: "Sudah Dibayar",
//   remaining_amount: "Sisa Tagihan",
//   status: "Status",
// };

// const CACHE_KEY = "bmp_sales_invoices_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: SaleItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesInvoicePage() {
//   const initialCacheRef = useRef<InvoiceCache | null>(
//     readSwrCache<InvoiceCache>(CACHE_KEY)
//   );

//   const [readyDeliveries, setReadyDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.readyDeliveries ?? []
//   );
//   const [invoices, setInvoices] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.invoices ?? []
//   );
//   const [banks, setBanks] = useState<BankAccount[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Real-time 0ms Search & Per-Column Filter/Sort
//   const [search, setSearch] = useState("");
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
//   } = useTableColumnControls<InvTextCol, InvSortCol>(INV_TEXT_COLS);

//   // Modals
//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Form Payment
//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentType, setPaymentType] = useState<
//     "DP" | "Cicilan" | "Pelunasan"
//   >("Pelunasan");
//   const [amount, setAmount] = useState<number>(0);
//   const [remainingHint, setRemainingHint] = useState<number>(0);
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(todayStr());
//   const [paymentNotes, setPaymentNotes] = useState("");

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales/invoices", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: InvoiceCache = {
//         readyDeliveries: d?.readyDeliveries ?? [],
//         invoices: d?.invoices ?? [],
//         banks: d?.banks ?? [],
//       };
//       setReadyDeliveries(fresh.readyDeliveries);
//       setInvoices(fresh.invoices);
//       setBanks(fresh.banks);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data invoice."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData(false);
//     const handleUpdated = () => fetchData(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchData]);

//   // Gabungkan daftar sesuai tab filter aktif untuk pencarian & sortir 0ms
//   const unifiedRows = useMemo<UnifiedInvoiceRow[]>(() => {
//     const out: UnifiedInvoiceRow[] = [];

//     if (filter === "all" || filter === "unpaid") {
//       for (const so of readyDeliveries) {
//         const paid = Number(so.paid_amount ?? 0);
//         const rem = Math.max(0, Number(so.total) - paid);
//         out.push({
//           ...so,
//           isPaid: false,
//           paidCalc: paid,
//           remainingCalc: rem,
//           displayStatus: paid > 0 ? "Dibayar Sebagian" : "Belum Dibayar",
//         });
//       }
//     }

//     if (filter === "all" || filter === "paid") {
//       for (const inv of invoices) {
//         const totalNum = Number(inv.total);
//         out.push({
//           ...inv,
//           isPaid: true,
//           paidCalc: totalNum,
//           remainingCalc: 0,
//           displayStatus: "Lunas",
//         });
//       }
//     }

//     return out;
//   }, [filter, readyDeliveries, invoices]);

//   const extractTextCol = useCallback(
//     (row: UnifiedInvoiceRow, col: InvTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return row.reference_no || `SO #${row.id}`;
//         case "customer":
//           return row.contact?.name || "";
//         case "product":
//           return getFirstProductName(row.items);
//         case "status":
//           return row.displayStatus;
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(unifiedRows, INV_TEXT_COLS, extractTextCol),
//     [unifiedRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = unifiedRows.filter((row) => {
//       const refLabel = row.reference_no || `SO #${row.id}`;

//       if (q !== "") {
//         const haystack = [
//           refLabel,
//           row.contact?.name || "",
//           row.displayStatus,
//           formatDate(row.due_date),
//           getItemsSummary(row.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(refLabel, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(row.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(row.displayStatus, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(row.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(row.items), {
//             text: "",
//             firstLetter: prodFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "paid_amount") {
//         cmp = a.paidCalc - b.paidCalc;
//       } else if (key === "remaining_amount") {
//         cmp = a.remainingCalc - b.remainingCalc;
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [unifiedRows, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleSelectSo = (idStr: string) => {
//     setSelectedSoId(idStr);
//     const found = readyDeliveries.find((s) => String(s.id) === idStr);
//     if (found) {
//       const rem = Math.max(
//         0,
//         Number(found.total) - Number(found.paid_amount ?? 0)
//       );
//       setRemainingHint(rem);
//       setAmount(Math.round(rem));
//     } else {
//       setRemainingHint(0);
//       setAmount(0);
//     }
//   };

//   const openPayModal = (soId?: number) => {
//     if (soId) handleSelectSo(String(soId));
//     else {
//       setSelectedSoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;
//     if (!window.confirm(`Catat ${paymentType} sebesar ${formatRp(amount)}?`))
//       return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/sales/${selectedSoId}/invoice`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pembayaran berhasil dicatat.",
//       });
//       setShowPayModal(false);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses pembayaran."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderProducts = (items: SaleItem[], bgClass: string) => {
//     if (items.length === 1) {
//       const first = items[0];
//       return (
//         <div>
//           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//             {first.product?.name || first.product_sku}
//           </div>
//           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//             {first.quantity.toLocaleString("id-ID")}{" "}
//             {first.product?.unit || "Unit"}
//           </span>
//         </div>
//       );
//     }
//     if (items.length > 1) {
//       return (
//         <ul className="space-y-1">
//           {items.map((item, i) => (
//             <li
//               key={i}
//               className={`flex justify-between gap-2 px-2 py-1 rounded border border-slate-200/70 dark:border-slate-600/50 ${bgClass}`}
//             >
//               <span className="truncate text-slate-700 dark:text-slate-200">
//                 • {item.product?.name || item.product_sku}
//               </span>
//               <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 shrink-0">
//                 {item.quantity.toLocaleString("id-ID")}{" "}
//                 {item.product?.unit || ""}
//               </span>
//             </li>
//           ))}
//         </ul>
//       );
//     }
//     return <span className="text-slate-400">-</span>;
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${
//             feedback.type === "success"
//               ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
//               : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
//           }`}
//         >
//           <span>{feedback.msg}</span>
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
//             <FileText className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
//             Invoice &amp; Penerimaan Dana
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Kelola DP, cicilan multi-bank, dan pelunasan piutang pelanggan
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> Terima Pembayaran / DP
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "all"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Semua{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + invoices.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "unpaid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Belum Lunas / DP{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
//             {loading ? "..." : readyDeliveries.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "paid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Lunas{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : invoices.length}
//           </span>
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Cari no. referensi, pelanggan, produk, atau status pembayaran (real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-rose-500 font-medium text-sm"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           {hasAnyFilterOrSort && (
//             <button
//               type="button"
//               onClick={resetAllFilters}
//               className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//             >
//               <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//             </button>
//           )}
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               Menampilkan{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {displayedRows.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {unifiedRows.length}
//               </b>{" "}
//               tagihan
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {INV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold"
//                     >
//                       {INV_COL_LABELS[col]}:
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     Urut: {INV_COL_LABELS[sortConfig.key]} (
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

//       {/* TABEL */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="No. Referensi"
//                     colKey="reference_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reference_no}
//                     isOpen={openFilterCol?.key === "reference_no"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Pelanggan"
//                     colKey="customer"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.customer}
//                     isOpen={openFilterCol?.key === "customer"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Produk"
//                     colKey="product"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.product}
//                     isOpen={openFilterCol?.key === "product"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label="Tgl Lunas / Tempo"
//                     colKey="due_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Total Tagihan"
//                     colKey="total"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Sudah Dibayar"
//                     colKey="paid_amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Sisa Tagihan"
//                     colKey="remaining_amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label="Status"
//                     colKey="status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.status}
//                     isOpen={openFilterCol?.key === "status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedRows.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={9}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada data invoice yang cocok dengan pencarian atau filter."
//                       : "Tidak ada data invoice untuk filter ini."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedRows.map((row) =>
//                   !row.isPaid ? (
//                     <tr
//                       key={`u-${row.id}`}
//                       className="border-b border-slate-100 dark:border-slate-700 bg-amber-50/40 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
//                     >
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {row.reference_no || `SO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                         {row.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs max-w-[230px]">
//                         {renderProducts(
//                           row.items,
//                           "bg-white/70 dark:bg-slate-700/50"
//                         )}
//                       </td>
//                       <td className="p-4 text-sm italic text-slate-400 dark:text-slate-500">
//                         {row.due_date
//                           ? `Tempo: ${formatDate(row.due_date)}`
//                           : "-"}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                         {formatRp(row.total)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                         {formatRp(row.paidCalc)}
//                       </td>
//                       <td className="p-4 font-black text-sm text-amber-700 dark:text-amber-400 text-right">
//                         {formatRp(row.remainingCalc)}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${
//                             row.paidCalc > 0
//                               ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40"
//                               : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40"
//                           }`}
//                         >
//                           {row.displayStatus}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => openPayModal(row.id)}
//                             className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" />{" "}
//                             {row.paidCalc > 0 ? "Cicil / Lunasi" : "Bayar / DP"}
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(row)}
//                             className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ) : (
//                     <tr
//                       key={`p-${row.id}`}
//                       className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {row.reference_no || `SO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                         {row.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs max-w-[230px]">
//                         {renderProducts(
//                           row.items,
//                           "bg-slate-50 dark:bg-slate-700/50"
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                         {formatDate(row.due_date)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                         {formatRp(row.total)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                         {formatRp(row.paidCalc)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-400 dark:text-slate-500 text-right">
//                         Rp 0
//                       </td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/40 rounded-full text-xs font-bold">
//                           Lunas
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(row)}
//                           className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                       </td>
//                     </tr>
//                   )
//                 )
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={INV_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL DETAIL & RIWAYAT MULTI-BANK */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Tagihan: {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailDoc(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 overflow-y-auto space-y-6">
//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   Rincian Barang
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3">Produk</th>
//                         <th className="p-3 text-center">Qty</th>
//                         <th className="p-3 text-right">Harga Jual</th>
//                         <th className="p-3 text-right">Diskon</th>
//                         <th className="p-3 text-right">Subtotal</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.items.map((item, i) => (
//                         <tr
//                           key={i}
//                           className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                         >
//                           <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                             {item.product?.name || item.product_sku}
//                           </td>
//                           <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                             {item.quantity.toLocaleString("id-ID")}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                             {formatRp(item.price)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                             {(item.discount ?? 0) > 0
//                               ? `-${formatRp(item.discount!)}`
//                               : "-"}
//                           </td>
//                           <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                             {formatRp(item.sub_total)}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                     <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                       <tr>
//                         <th
//                           colSpan={4}
//                           className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                         >
//                           Grand Total
//                         </th>
//                         <th className="p-3 text-right font-black text-rose-700 dark:text-rose-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   Riwayat Penerimaan Dana (Multi-Bank)
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">Tanggal</th>
//                         <th className="p-3">Tipe</th>
//                         <th className="p-3">Rekening Bank</th>
//                         <th className="p-3">No. Ref</th>
//                         <th className="p-3 text-right">Nominal Masuk</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.payments && detailDoc.payments.length > 0 ? (
//                         detailDoc.payments.map((pay) => (
//                           <tr
//                             key={pay.id}
//                             className="border-t border-slate-100 dark:border-slate-700"
//                           >
//                             <td className="p-3 text-slate-700 dark:text-slate-300">
//                               {formatDate(pay.date)}
//                             </td>
//                             <td className="p-3">
//                               <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
//                                 {pay.payment_type}
//                               </span>
//                             </td>
//                             <td className="p-3 font-semibold text-slate-800 dark:text-white">
//                               {pay.payment_account?.name ||
//                                 pay.payment_account_code}
//                             </td>
//                             <td className="p-3 font-mono text-xs text-slate-500 dark:text-slate-400">
//                               {pay.reference_no || "-"}
//                             </td>
//                             <td className="p-3 text-right font-bold text-emerald-600 dark:text-emerald-400">
//                               {formatRp(pay.amount)}
//                             </td>
//                           </tr>
//                         ))
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan={5}
//                             className="p-4 text-center text-xs text-slate-400 dark:text-slate-500"
//                           >
//                             Belum ada riwayat pembayaran multi-bank.
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Terima Pembayaran / DP Penjualan
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowPayModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Pilih Dokumen Tagihan
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => handleSelectSo(e.target.value)}
//                   className="w-full border border-rose-200 dark:border-rose-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Dokumen Pengiriman --
//                   </option>
//                   {readyDeliveries.map((so) => {
//                     const rem = Math.max(
//                       0,
//                       Number(so.total) - Number(so.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={so.id} value={so.id}>
//                         [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}{" "}
//                         - Sisa: {formatRp(rem)}
//                       </option>
//                     );
//                   })}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Tipe Pembayaran
//                   </label>
//                   <select
//                     value={paymentType}
//                     onChange={(e) =>
//                       setPaymentType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="DP">DP / Uang Muka</option>
//                     <option value="Cicilan">Cicilan / Termin</option>
//                     <option value="Pelunasan">Pelunasan</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Nominal Diterima (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     Sisa tagihan: {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Simpan Dana ke Rekening
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Rekening Penerima --
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal Pembayaran
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Catatan (Opsional)
//                 </label>
//                 <input
//                   type="text"
//                   value={paymentNotes}
//                   onChange={(e) => setPaymentNotes(e.target.value)}
//                   placeholder="Cth: Transfer DP tahap 1 via BCA..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Pembayaran & Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesInvoicePage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   PlusCircle,
//   DollarSign,
//   Eye,
//   X,
//   CheckCircle,
//   Search,
//   RotateCcw,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";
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

// type BankAccount = { code: string; name: string };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SalePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
// };
// type SaleDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: SaleItem[];
//   payments?: SalePayment[];
// };

// type UnifiedInvoiceRow = SaleDoc & {
//   isPaid: boolean;
//   paidCalc: number;
//   remainingCalc: number;
//   displayStatus: string;
// };

// type InvoiceCache = {
//   readyDeliveries: SaleDoc[];
//   invoices: SaleDoc[];
//   banks: BankAccount[];
// };

// type InvTextCol = "reference_no" | "customer" | "product" | "status";
// type InvSortCol =
//   | InvTextCol
//   | "due_date"
//   | "total"
//   | "paid_amount"
//   | "remaining_amount";

// const INV_TEXT_COLS: readonly InvTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_invoices_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: SaleItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesInvoicePage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const colLabels = useMemo<Record<InvSortCol, string>>(
//     () => ({
//       reference_no: t("salesInvoice.colRefNo"),
//       customer: t("salesInvoice.colCustomer"),
//       product: t("salesInvoice.colProduct"),
//       due_date: t("salesInvoice.colPaidDueDate"),
//       total: t("salesInvoice.colTotalBill"),
//       paid_amount: t("salesInvoice.colPaidAmount"),
//       remaining_amount: t("salesInvoice.colRemaining"),
//       status: t("salesInvoice.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<InvoiceCache | null>(
//     readSwrCache<InvoiceCache>(CACHE_KEY)
//   );

//   const [readyDeliveries, setReadyDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.readyDeliveries ?? []
//   );
//   const [invoices, setInvoices] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.invoices ?? []
//   );
//   const [banks, setBanks] = useState<BankAccount[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Real-time 0ms Search & Per-Column Filter/Sort
//   const [search, setSearch] = useState("");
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
//   } = useTableColumnControls<InvTextCol, InvSortCol>(INV_TEXT_COLS);

//   // Modals
//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Form Payment
//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentType, setPaymentType] = useState<
//     "DP" | "Cicilan" | "Pelunasan"
//   >("Pelunasan");
//   const [amount, setAmount] = useState<number>(0);
//   const [remainingHint, setRemainingHint] = useState<number>(0);
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(todayStr());
//   const [paymentNotes, setPaymentNotes] = useState("");

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/sales/invoices", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: InvoiceCache = {
//           readyDeliveries: d?.readyDeliveries ?? [],
//           invoices: d?.invoices ?? [],
//           banks: d?.banks ?? [],
//         };
//         setReadyDeliveries(fresh.readyDeliveries);
//         setInvoices(fresh.invoices);
//         setBanks(fresh.banks);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesInvoice.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchData(false);
//     const handleUpdated = () => fetchData(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchData]);

//   // Gabungkan daftar sesuai tab filter aktif untuk pencarian & sortir 0ms
//   const unifiedRows = useMemo<UnifiedInvoiceRow[]>(() => {
//     const out: UnifiedInvoiceRow[] = [];

//     if (filter === "all" || filter === "unpaid") {
//       for (const so of readyDeliveries) {
//         const paid = Number(so.paid_amount ?? 0);
//         const rem = Math.max(0, Number(so.total) - paid);
//         out.push({
//           ...so,
//           isPaid: false,
//           paidCalc: paid,
//           remainingCalc: rem,
//           displayStatus:
//             paid > 0
//               ? t("salesInvoice.statusPartial")
//               : t("salesInvoice.statusUnpaid"),
//         });
//       }
//     }

//     if (filter === "all" || filter === "paid") {
//       for (const inv of invoices) {
//         const totalNum = Number(inv.total);
//         out.push({
//           ...inv,
//           isPaid: true,
//           paidCalc: totalNum,
//           remainingCalc: 0,
//           displayStatus: t("salesInvoice.statusPaid"),
//         });
//       }
//     }

//     return out;
//   }, [filter, readyDeliveries, invoices, t]);

//   const extractTextCol = useCallback(
//     (row: UnifiedInvoiceRow, col: InvTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return row.reference_no || `SO #${row.id}`;
//         case "customer":
//           return row.contact?.name || "";
//         case "product":
//           return getFirstProductName(row.items);
//         case "status":
//           return row.displayStatus;
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(unifiedRows, INV_TEXT_COLS, extractTextCol),
//     [unifiedRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = unifiedRows.filter((row) => {
//       const refLabel = row.reference_no || `SO #${row.id}`;

//       if (q !== "") {
//         const haystack = [
//           refLabel,
//           row.contact?.name || "",
//           row.displayStatus,
//           formatDate(row.due_date),
//           getItemsSummary(row.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(refLabel, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(row.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(row.displayStatus, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(row.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(row.items), {
//             text: "",
//             firstLetter: prodFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "paid_amount") {
//         cmp = a.paidCalc - b.paidCalc;
//       } else if (key === "remaining_amount") {
//         cmp = a.remainingCalc - b.remainingCalc;
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     unifiedRows,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleSelectSo = (idStr: string) => {
//     setSelectedSoId(idStr);
//     const found = readyDeliveries.find((s) => String(s.id) === idStr);
//     if (found) {
//       const rem = Math.max(
//         0,
//         Number(found.total) - Number(found.paid_amount ?? 0)
//       );
//       setRemainingHint(rem);
//       setAmount(Math.round(rem));
//     } else {
//       setRemainingHint(0);
//       setAmount(0);
//     }
//   };

//   const openPayModal = (soId?: number) => {
//     if (soId) handleSelectSo(String(soId));
//     else {
//       setSelectedSoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const getPaymentTypeLabel = (type: string) => {
//     if (type === "DP") return t("salesInvoice.payTypeDp");
//     if (type === "Cicilan") return t("salesInvoice.payTypeInstallment");
//     if (type === "Pelunasan") return t("salesInvoice.payTypeFull");
//     return type;
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;
//     if (
//       !window.confirm(
//         t("salesInvoice.confirmPayType", {
//           type: getPaymentTypeLabel(paymentType),
//           amount: formatRp(amount),
//         })
//       )
//     )
//       return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/sales/${selectedSoId}/invoice`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesInvoice.paySuccess"),
//       });
//       setShowPayModal(false);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesInvoice.errPayment")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderProducts = (items: SaleItem[], bgClass: string) => {
//     if (items.length === 1) {
//       const first = items[0];
//       return (
//         <div>
//           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//             {first.product?.name || first.product_sku}
//           </div>
//           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//             {first.quantity.toLocaleString("id-ID")}{" "}
//             {first.product?.unit || "Unit"}
//           </span>
//         </div>
//       );
//     }
//     if (items.length > 1) {
//       return (
//         <ul className="space-y-1">
//           {items.map((item, i) => (
//             <li
//               key={i}
//               className={`flex justify-between gap-2 px-2 py-1 rounded border border-slate-200/70 dark:border-slate-600/50 ${bgClass}`}
//             >
//               <span className="truncate text-slate-700 dark:text-slate-200">
//                 • {item.product?.name || item.product_sku}
//               </span>
//               <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 shrink-0">
//                 {item.quantity.toLocaleString("id-ID")}{" "}
//                 {item.product?.unit || ""}
//               </span>
//             </li>
//           ))}
//         </ul>
//       );
//     }
//     return <span className="text-slate-400">-</span>;
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${
//             feedback.type === "success"
//               ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
//               : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
//           }`}
//         >
//           <span>{feedback.msg}</span>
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
//             <FileText className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
//             {t("salesInvoice.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesInvoice.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> {t("salesInvoice.receiveDpBtn")}
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "all"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("salesInvoice.filterAll")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + invoices.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "unpaid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("salesInvoice.filterUnpaidDp")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
//             {loading ? "..." : readyDeliveries.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "paid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("salesInvoice.filterPaid")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : invoices.length}
//           </span>
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("salesInvoice.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-rose-500 font-medium text-sm"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           {hasAnyFilterOrSort && (
//             <button
//               type="button"
//               onClick={resetAllFilters}
//               className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//             >
//               <RotateCcw className="w-3.5 h-3.5" /> {t("table.resetFilter")}
//             </button>
//           )}
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               {t("table.showingOf", {
//                 shown: displayedRows.length,
//                 total: unifiedRows.length,
//               })}{" "}
//               {t("salesInvoice.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {INV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold"
//                     >
//                       {colLabels[col]}:
//                       {f.firstLetter &&
//                         ` ${t("table.startsWith")} "${f.firstLetter}"`}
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     {t("table.sortPrefix")} {colLabels[sortConfig.key]} (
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

//       {/* TABEL */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.reference_no}
//                     colKey="reference_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reference_no}
//                     isOpen={openFilterCol?.key === "reference_no"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.customer}
//                     colKey="customer"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.customer}
//                     isOpen={openFilterCol?.key === "customer"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.product}
//                     colKey="product"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.product}
//                     isOpen={openFilterCol?.key === "product"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.due_date}
//                     colKey="due_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.total}
//                     colKey="total"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.paid_amount}
//                     colKey="paid_amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.remaining_amount}
//                     colKey="remaining_amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label={colLabels.status}
//                     colKey="status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.status}
//                     isOpen={openFilterCol?.key === "status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold text-center">
//                   {t("salesInvoice.colAction")}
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
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedRows.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={9}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesInvoice.emptyFiltered")
//                       : t("salesInvoice.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedRows.map((row) =>
//                   !row.isPaid ? (
//                     <tr
//                       key={`u-${row.id}`}
//                       className="border-b border-slate-100 dark:border-slate-700 bg-amber-50/40 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
//                     >
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {row.reference_no || `SO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                         {row.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs max-w-[230px]">
//                         {renderProducts(
//                           row.items,
//                           "bg-white/70 dark:bg-slate-700/50"
//                         )}
//                       </td>
//                       <td className="p-4 text-sm italic text-slate-400 dark:text-slate-500">
//                         {row.due_date
//                           ? `${t("salesInvoice.duePrefix")} ${formatDate(
//                               row.due_date
//                             )}`
//                           : "-"}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                         {formatRp(row.total)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                         {formatRp(row.paidCalc)}
//                       </td>
//                       <td className="p-4 font-black text-sm text-amber-700 dark:text-amber-400 text-right">
//                         {formatRp(row.remainingCalc)}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${
//                             row.paidCalc > 0
//                               ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40"
//                               : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40"
//                           }`}
//                         >
//                           {row.displayStatus}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => openPayModal(row.id)}
//                             className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" />{" "}
//                             {row.paidCalc > 0
//                               ? t("salesInvoice.payPartialBtn")
//                               : t("salesInvoice.payDpBtn")}
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(row)}
//                             className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ) : (
//                     <tr
//                       key={`p-${row.id}`}
//                       className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {row.reference_no || `SO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                         {row.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs max-w-[230px]">
//                         {renderProducts(
//                           row.items,
//                           "bg-slate-50 dark:bg-slate-700/50"
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                         {formatDate(row.due_date)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                         {formatRp(row.total)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                         {formatRp(row.paidCalc)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-400 dark:text-slate-500 text-right">
//                         Rp 0
//                       </td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/40 rounded-full text-xs font-bold">
//                           {t("salesInvoice.statusPaid")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(row)}
//                           className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                       </td>
//                     </tr>
//                   )
//                 )
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={colLabels}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL DETAIL & RIWAYAT MULTI-BANK */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesInvoice.modalDetailTitle")}{" "}
//                 {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailDoc(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 overflow-y-auto space-y-6">
//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("salesInvoice.itemsSection")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3">{t("salesInvoice.colProduct")}</th>
//                         <th className="p-3 text-center">
//                           {t("salesInvoice.colQty")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colSellPrice")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesOrder.discountShort")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colSubtotal")}
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.items.map((item, i) => (
//                         <tr
//                           key={i}
//                           className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                         >
//                           <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                             {item.product?.name || item.product_sku}
//                           </td>
//                           <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                             {item.quantity.toLocaleString("id-ID")}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                             {formatRp(item.price)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                             {(item.discount ?? 0) > 0
//                               ? `-${formatRp(item.discount!)}`
//                               : "-"}
//                           </td>
//                           <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                             {formatRp(item.sub_total)}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                     <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                       <tr>
//                         <th
//                           colSpan={4}
//                           className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                         >
//                           Grand Total
//                         </th>
//                         <th className="p-3 text-right font-black text-rose-700 dark:text-rose-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("salesInvoice.paymentHistoryTitle")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">{t("salesOrder.colDate")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayType")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayBank")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayRef")}</th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colAmountIn")}
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.payments && detailDoc.payments.length > 0 ? (
//                         detailDoc.payments.map((pay) => (
//                           <tr
//                             key={pay.id}
//                             className="border-t border-slate-100 dark:border-slate-700"
//                           >
//                             <td className="p-3 text-slate-700 dark:text-slate-300">
//                               {formatDate(pay.date)}
//                             </td>
//                             <td className="p-3">
//                               <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
//                                 {getPaymentTypeLabel(pay.payment_type)}
//                               </span>
//                             </td>
//                             <td className="p-3 font-semibold text-slate-800 dark:text-white">
//                               {pay.payment_account?.name ||
//                                 pay.payment_account_code}
//                             </td>
//                             <td className="p-3 font-mono text-xs text-slate-500 dark:text-slate-400">
//                               {pay.reference_no || "-"}
//                             </td>
//                             <td className="p-3 text-right font-bold text-emerald-600 dark:text-emerald-400">
//                               {formatRp(pay.amount)}
//                             </td>
//                           </tr>
//                         ))
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan={5}
//                             className="p-4 text-center text-xs text-slate-400 dark:text-slate-500"
//                           >
//                             {t("salesInvoice.emptyPayments")}
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesInvoice.modalPayDpTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowPayModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.selectBillLabel")}
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => handleSelectSo(e.target.value)}
//                   className="w-full border border-rose-200 dark:border-rose-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesInvoice.selectDeliveryPlaceholder")}
//                   </option>
//                   {readyDeliveries.map((so) => {
//                     const rem = Math.max(
//                       0,
//                       Number(so.total) - Number(so.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={so.id} value={so.id}>
//                         [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}{" "}
//                         - {t("salesInvoice.remainingHint")} {formatRp(rem)}
//                       </option>
//                     );
//                   })}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payTypeLabel")}
//                   </label>
//                   <select
//                     value={paymentType}
//                     onChange={(e) =>
//                       setPaymentType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="DP">{t("salesInvoice.payTypeDp")}</option>
//                     <option value="Cicilan">
//                       {t("salesInvoice.payTypeInstallment")}
//                     </option>
//                     <option value="Pelunasan">
//                       {t("salesInvoice.payTypeFull")}
//                     </option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.amountReceivedLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     {t("salesInvoice.remainingHint")} {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.selectBankLabel")}
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="" disabled>
//                       {t("salesInvoice.selectBankPlaceholder")}
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.notesOptional")}
//                 </label>
//                 <input
//                   type="text"
//                   value={paymentNotes}
//                   onChange={(e) => setPaymentNotes(e.target.value)}
//                   placeholder={t("salesInvoice.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesInvoice.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("salesOrder.saving")
//                     : t("salesInvoice.savePayBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesInvoicePage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   PlusCircle,
//   DollarSign,
//   Eye,
//   X,
//   CheckCircle,
//   Search,
//   RotateCcw,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";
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

// type BankAccount = { code: string; name: string };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   delivered_qty?: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SalePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
// };
// type SaleDoc = {
//   id: number;
//   date?: string;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   payment_status?: string;
//   delivery_status?: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: SaleItem[];
//   payments?: SalePayment[];
// };

// type UnifiedInvoiceRow = SaleDoc & {
//   isPaid: boolean;
//   paidCalc: number;
//   remainingCalc: number;
//   displayStatus: string;
//   displayDeliveryStatus: string;
// };

// type InvoiceCache = {
//   readyDeliveries: SaleDoc[];
//   invoices: SaleDoc[];
//   banks: BankAccount[];
// };

// type InvTextCol =
//   | "reference_no"
//   | "customer"
//   | "product"
//   | "delivery_status"
//   | "status";
// type InvSortCol =
//   | InvTextCol
//   | "due_date"
//   | "total"
//   | "paid_amount"
//   | "remaining_amount";

// const INV_TEXT_COLS: readonly InvTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "delivery_status",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_invoices_v2";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: SaleItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesInvoicePage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getDeliveryBadgeText = useCallback(
//     (ds?: string) => {
//       if (ds === "Terkirim Penuh") return t("salesInvoice.statusFullDelivered");
//       if (ds === "Dikirim Sebagian")
//         return t("salesInvoice.statusPartialDelivered");
//       return t("salesInvoice.statusNotDelivered");
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<InvSortCol, string>>(
//     () => ({
//       reference_no: t("salesInvoice.colRefNo"),
//       customer: t("salesInvoice.colCustomer"),
//       product: t("salesInvoice.colProduct"),
//       due_date: t("salesInvoice.colPaidDueDate"),
//       total: t("salesInvoice.colTotalBill"),
//       paid_amount: t("salesInvoice.colPaidAmount"),
//       remaining_amount: t("salesInvoice.colRemaining"),
//       delivery_status: t("salesInvoice.colDeliveryStatus"),
//       status: t("salesInvoice.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<InvoiceCache | null>(
//     readSwrCache<InvoiceCache>(CACHE_KEY)
//   );

//   const [readyDeliveries, setReadyDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.readyDeliveries ?? []
//   );
//   const [invoices, setInvoices] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.invoices ?? []
//   );
//   const [banks, setBanks] = useState<BankAccount[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Real-time 0ms Search & Per-Column Filter/Sort
//   const [search, setSearch] = useState("");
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
//   } = useTableColumnControls<InvTextCol, InvSortCol>(INV_TEXT_COLS);

//   // Modals
//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Form Payment
//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentType, setPaymentType] = useState<
//     "DP" | "Cicilan" | "Pelunasan"
//   >("Pelunasan");
//   const [amount, setAmount] = useState<number>(0);
//   const [remainingHint, setRemainingHint] = useState<number>(0);
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(todayStr());
//   const [paymentNotes, setPaymentNotes] = useState("");

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/sales/invoices", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: InvoiceCache = {
//           readyDeliveries: d?.readyDeliveries ?? [],
//           invoices: d?.invoices ?? [],
//           banks: d?.banks ?? [],
//         };
//         setReadyDeliveries(fresh.readyDeliveries);
//         setInvoices(fresh.invoices);
//         setBanks(fresh.banks);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesInvoice.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchData(false);
//     const handleUpdated = () => fetchData(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchData]);

//   const unifiedRows = useMemo<UnifiedInvoiceRow[]>(() => {
//     const out: UnifiedInvoiceRow[] = [];

//     if (filter === "all" || filter === "unpaid") {
//       for (const so of readyDeliveries) {
//         const paid = Number(so.paid_amount ?? 0);
//         const rem = Math.max(0, Number(so.total) - paid);
//         out.push({
//           ...so,
//           isPaid: false,
//           paidCalc: paid,
//           remainingCalc: rem,
//           displayStatus:
//             paid > 0
//               ? t("salesInvoice.statusPartial")
//               : t("salesInvoice.statusUnpaid"),
//           displayDeliveryStatus: getDeliveryBadgeText(so.delivery_status),
//         });
//       }
//     }

//     if (filter === "all" || filter === "paid") {
//       for (const inv of invoices) {
//         const totalNum = Number(inv.total);
//         out.push({
//           ...inv,
//           isPaid: true,
//           paidCalc: totalNum,
//           remainingCalc: 0,
//           displayStatus: t("salesInvoice.statusPaid"),
//           displayDeliveryStatus: getDeliveryBadgeText(inv.delivery_status),
//         });
//       }
//     }

//     return out;
//   }, [filter, readyDeliveries, invoices, t, getDeliveryBadgeText]);

//   const extractTextCol = useCallback(
//     (row: UnifiedInvoiceRow, col: InvTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return row.reference_no || `SO #${row.id}`;
//         case "customer":
//           return row.contact?.name || "";
//         case "product":
//           return getFirstProductName(row.items);
//         case "delivery_status":
//           return row.displayDeliveryStatus;
//         case "status":
//           return row.displayStatus;
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(unifiedRows, INV_TEXT_COLS, extractTextCol),
//     [unifiedRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = unifiedRows.filter((row) => {
//       const refLabel = row.reference_no || `SO #${row.id}`;

//       if (q !== "") {
//         const haystack = [
//           refLabel,
//           row.contact?.name || "",
//           row.displayStatus,
//           row.displayDeliveryStatus,
//           formatDate(row.due_date),
//           getItemsSummary(row.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(refLabel, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(row.contact?.name, columnFilters.customer))
//         return false;
//       if (
//         !matchesTextColumnFilter(
//           row.displayDeliveryStatus,
//           columnFilters.delivery_status
//         )
//       )
//         return false;
//       if (!matchesTextColumnFilter(row.displayStatus, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(row.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(row.items), {
//             text: "",
//             firstLetter: prodFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "paid_amount") {
//         cmp = a.paidCalc - b.paidCalc;
//       } else if (key === "remaining_amount") {
//         cmp = a.remainingCalc - b.remainingCalc;
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     unifiedRows,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleSelectSo = (idStr: string) => {
//     setSelectedSoId(idStr);
//     const found = readyDeliveries.find((s) => String(s.id) === idStr);
//     if (found) {
//       const rem = Math.max(
//         0,
//         Number(found.total) - Number(found.paid_amount ?? 0)
//       );
//       setRemainingHint(rem);
//       setAmount(Math.round(rem));
//     } else {
//       setRemainingHint(0);
//       setAmount(0);
//     }
//   };

//   const openPayModal = (soId?: number) => {
//     if (soId) handleSelectSo(String(soId));
//     else {
//       setSelectedSoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const getPaymentTypeLabel = (type: string) => {
//     if (type === "DP") return t("salesInvoice.payTypeDp");
//     if (type === "Cicilan") return t("salesInvoice.payTypeInstallment");
//     if (type === "Pelunasan") return t("salesInvoice.payTypeFull");
//     return type;
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;
//     if (
//       !window.confirm(
//         t("salesInvoice.confirmPayType", {
//           type: getPaymentTypeLabel(paymentType),
//           amount: formatRp(amount),
//         })
//       )
//     )
//       return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/sales/${selectedSoId}/invoice`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesInvoice.paySuccess"),
//       });
//       setShowPayModal(false);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesInvoice.errPayment")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderDeliveryBadge = (ds?: string, label?: string) => {
//     if (ds === "Terkirim Penuh") {
//       return (
//         <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/40 whitespace-nowrap">
//           {label}
//         </span>
//       );
//     }
//     if (ds === "Dikirim Sebagian") {
//       return (
//         <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/40 whitespace-nowrap">
//           {label}
//         </span>
//       );
//     }
//     return (
//       <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 whitespace-nowrap">
//         {label}
//       </span>
//     );
//   };

//   const renderProducts = (items: SaleItem[], bgClass: string) => {
//     if (items.length === 1) {
//       const first = items[0];
//       return (
//         <div>
//           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//             {first.product?.name || first.product_sku}
//           </div>
//           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//             {first.quantity.toLocaleString("id-ID")}{" "}
//             {first.product?.unit || "Unit"}
//           </span>
//         </div>
//       );
//     }
//     if (items.length > 1) {
//       return (
//         <ul className="space-y-1">
//           {items.map((item, i) => (
//             <li
//               key={i}
//               className={`flex justify-between gap-2 px-2 py-1 rounded border border-slate-200/70 dark:border-slate-600/50 ${bgClass}`}
//             >
//               <span className="truncate text-slate-700 dark:text-slate-200">
//                 • {item.product?.name || item.product_sku}
//               </span>
//               <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 shrink-0">
//                 {item.quantity.toLocaleString("id-ID")}{" "}
//                 {item.product?.unit || ""}
//               </span>
//             </li>
//           ))}
//         </ul>
//       );
//     }
//     return <span className="text-slate-400">-</span>;
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${
//             feedback.type === "success"
//               ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
//               : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
//           }`}
//         >
//           <span>{feedback.msg}</span>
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
//             <FileText className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
//             {t("salesInvoice.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesInvoice.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> {t("salesInvoice.receiveDpBtn")}
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "all"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("salesInvoice.filterAll")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + invoices.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "unpaid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("salesInvoice.filterUnpaidDp")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
//             {loading ? "..." : readyDeliveries.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "paid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("salesInvoice.filterPaid")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : invoices.length}
//           </span>
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("salesInvoice.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-rose-500 font-medium text-sm"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           {hasAnyFilterOrSort && (
//             <button
//               type="button"
//               onClick={resetAllFilters}
//               className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//             >
//               <RotateCcw className="w-3.5 h-3.5" /> {t("table.resetFilter")}
//             </button>
//           )}
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               {t("table.showingOf", {
//                 shown: displayedRows.length,
//                 total: unifiedRows.length,
//               })}{" "}
//               {t("salesInvoice.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {INV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold"
//                     >
//                       {colLabels[col]}:
//                       {f.firstLetter &&
//                         ` ${t("table.startsWith")} "${f.firstLetter}"`}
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     {t("table.sortPrefix")} {colLabels[sortConfig.key]} (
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

//       {/* TABEL */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1060px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.reference_no}
//                     colKey="reference_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reference_no}
//                     isOpen={openFilterCol?.key === "reference_no"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.customer}
//                     colKey="customer"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.customer}
//                     isOpen={openFilterCol?.key === "customer"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.product}
//                     colKey="product"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.product}
//                     isOpen={openFilterCol?.key === "product"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.due_date}
//                     colKey="due_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.total}
//                     colKey="total"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.paid_amount}
//                     colKey="paid_amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.remaining_amount}
//                     colKey="remaining_amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label={colLabels.delivery_status}
//                     colKey="delivery_status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.delivery_status}
//                     isOpen={openFilterCol?.key === "delivery_status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label={colLabels.status}
//                     colKey="status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.status}
//                     isOpen={openFilterCol?.key === "status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold text-center">
//                   {t("salesInvoice.colAction")}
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
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedRows.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={10}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesInvoice.emptyFiltered")
//                       : t("salesInvoice.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedRows.map((row) =>
//                   !row.isPaid ? (
//                     <tr
//                       key={`u-${row.id}`}
//                       className="border-b border-slate-100 dark:border-slate-700 bg-amber-50/40 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
//                     >
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {row.reference_no || `SO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                         {row.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs max-w-[230px]">
//                         {renderProducts(
//                           row.items,
//                           "bg-white/70 dark:bg-slate-700/50"
//                         )}
//                       </td>
//                       <td className="p-4 text-sm italic text-slate-400 dark:text-slate-500">
//                         {row.due_date
//                           ? `${t("salesInvoice.duePrefix")} ${formatDate(
//                               row.due_date
//                             )}`
//                           : "-"}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                         {formatRp(row.total)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                         {formatRp(row.paidCalc)}
//                       </td>
//                       <td className="p-4 font-black text-sm text-amber-700 dark:text-amber-400 text-right">
//                         {formatRp(row.remainingCalc)}
//                       </td>
//                       <td className="p-4 text-center">
//                         {renderDeliveryBadge(
//                           row.delivery_status,
//                           row.displayDeliveryStatus
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${
//                             row.paidCalc > 0
//                               ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40"
//                               : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40"
//                           }`}
//                         >
//                           {row.displayStatus}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => openPayModal(row.id)}
//                             className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" />{" "}
//                             {row.paidCalc > 0
//                               ? t("salesInvoice.payPartialBtn")
//                               : t("salesInvoice.payDpBtn")}
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(row)}
//                             className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ) : (
//                     <tr
//                       key={`p-${row.id}`}
//                       className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {row.reference_no || `SO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                         {row.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs max-w-[230px]">
//                         {renderProducts(
//                           row.items,
//                           "bg-slate-50 dark:bg-slate-700/50"
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                         {formatDate(row.due_date)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                         {formatRp(row.total)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                         {formatRp(row.paidCalc)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-400 dark:text-slate-500 text-right">
//                         Rp 0
//                       </td>
//                       <td className="p-4 text-center">
//                         {renderDeliveryBadge(
//                           row.delivery_status,
//                           row.displayDeliveryStatus
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/40 rounded-full text-xs font-bold">
//                           {t("salesInvoice.statusPaid")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(row)}
//                           className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                       </td>
//                     </tr>
//                   )
//                 )
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={colLabels}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL DETAIL & RIWAYAT MULTI-BANK */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesInvoice.modalDetailTitle")}{" "}
//                 {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailDoc(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 overflow-y-auto space-y-6">
//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("salesInvoice.itemsSection")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3">{t("salesInvoice.colProduct")}</th>
//                         <th className="p-3 text-center">
//                           {t("salesInvoice.colQty")}
//                         </th>
//                         <th className="p-3 text-center">
//                           {t("salesDelivery.colDelivered")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colSellPrice")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesOrder.discountShort")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colSubtotal")}
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.items.map((item, i) => (
//                         <tr
//                           key={i}
//                           className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                         >
//                           <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                             {item.product?.name || item.product_sku}
//                           </td>
//                           <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                             {item.quantity.toLocaleString("id-ID")}
//                           </td>
//                           <td className="p-3 text-center font-bold text-purple-600 dark:text-purple-400">
//                             {(item.delivered_qty ?? 0).toLocaleString("id-ID")}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                             {formatRp(item.price)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                             {(item.discount ?? 0) > 0
//                               ? `-${formatRp(item.discount!)}`
//                               : "-"}
//                           </td>
//                           <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                             {formatRp(item.sub_total)}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                     <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                       <tr>
//                         <th
//                           colSpan={5}
//                           className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                         >
//                           Grand Total
//                         </th>
//                         <th className="p-3 text-right font-black text-rose-700 dark:text-rose-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("salesInvoice.paymentHistoryTitle")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">{t("salesOrder.colDate")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayType")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayBank")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayRef")}</th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colAmountIn")}
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.payments && detailDoc.payments.length > 0 ? (
//                         detailDoc.payments.map((pay) => (
//                           <tr
//                             key={pay.id}
//                             className="border-t border-slate-100 dark:border-slate-700"
//                           >
//                             <td className="p-3 text-slate-700 dark:text-slate-300">
//                               {formatDate(pay.date)}
//                             </td>
//                             <td className="p-3">
//                               <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
//                                 {getPaymentTypeLabel(pay.payment_type)}
//                               </span>
//                             </td>
//                             <td className="p-3 font-semibold text-slate-800 dark:text-white">
//                               {pay.payment_account?.name ||
//                                 pay.payment_account_code}
//                             </td>
//                             <td className="p-3 font-mono text-xs text-slate-500 dark:text-slate-400">
//                               {pay.reference_no || "-"}
//                             </td>
//                             <td className="p-3 text-right font-bold text-emerald-600 dark:text-emerald-400">
//                               {formatRp(pay.amount)}
//                             </td>
//                           </tr>
//                         ))
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan={5}
//                             className="p-4 text-center text-xs text-slate-400 dark:text-slate-500"
//                           >
//                             {t("salesInvoice.emptyPayments")}
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesInvoice.modalPayDpTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowPayModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.selectBillLabel")}
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => handleSelectSo(e.target.value)}
//                   className="w-full border border-rose-200 dark:border-rose-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesInvoice.selectDeliveryPlaceholder")}
//                   </option>
//                   {readyDeliveries.map((so) => {
//                     const rem = Math.max(
//                       0,
//                       Number(so.total) - Number(so.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={so.id} value={so.id}>
//                         [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}{" "}
//                         - {t("salesInvoice.remainingHint")} {formatRp(rem)}
//                       </option>
//                     );
//                   })}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payTypeLabel")}
//                   </label>
//                   <select
//                     value={paymentType}
//                     onChange={(e) =>
//                       setPaymentType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="DP">{t("salesInvoice.payTypeDp")}</option>
//                     <option value="Cicilan">
//                       {t("salesInvoice.payTypeInstallment")}
//                     </option>
//                     <option value="Pelunasan">
//                       {t("salesInvoice.payTypeFull")}
//                     </option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.amountReceivedLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     {t("salesInvoice.remainingHint")} {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.selectBankLabel")}
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="" disabled>
//                       {t("salesInvoice.selectBankPlaceholder")}
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.notesOptional")}
//                 </label>
//                 <input
//                   type="text"
//                   value={paymentNotes}
//                   onChange={(e) => setPaymentNotes(e.target.value)}
//                   placeholder={t("salesInvoice.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesInvoice.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("salesOrder.saving")
//                     : t("salesInvoice.savePayBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesInvoicePage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   PlusCircle,
//   DollarSign,
//   Eye,
//   Printer,
//   X,
//   CheckCircle,
//   Search,
//   RotateCcw,
//   Edit, 
//   Trash2, 
//   Save,
//   Calendar,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";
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

// import PaginationBar from "../components/PaginationBar";

// type BankAccount = { code: string; name: string };
// type CompanyInfo = {
//   name?: string | null;
//   address?: string | null;
//   phone?: string | null;
//   email?: string | null;
// };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   delivered_qty?: number;
//   price: number;
//   discount?: number;
//   tax_rate?: number;
//   tax_amount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SalePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   notes?: string | null;
//   payment_account?: { name: string };
// };
// type SaleDeliveryLink = {
//   id: number;
//   delivery?: {
//     id: number;
//     sj_number?: string | null;
//     delivery_date?: string | null;
//     status?: string | null;
//   } | null;
// };
// type SaleDoc = {
//   id: number;
//   date?: string;
//   reference_no?: string | null;
//   invoice_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   total_tax?: number;
//   total_discount?: number;
//   paid_amount?: number;
//   status: string;
//   payment_status?: string;
//   delivery_status?: string;
//   notes?: string | null;
//   // contact?: { name: string; phone?: string | null; address?: string | null };
//   contact?: {
//     name: string;
//     phone?: string | null;
//     address?: string | null;
//     tax_id_type?: "NIK" | "NPWP" | null;
//     tax_id_number?: string | null;
//   };
//   payment_account?: { name: string };
//   items: SaleItem[];
//   payments?: SalePayment[];
//   delivery_items?: SaleDeliveryLink[];
// };

// type UnifiedInvoiceRow = SaleDoc & {
//   isPaid: boolean;
//   paidCalc: number;
//   remainingCalc: number;
//   displayStatus: string;
//   displayDeliveryStatus: string;
// };

// type InvoiceCache = {
//   readyDeliveries: SaleDoc[];
//   invoices: SaleDoc[];
//   banks: BankAccount[];
//   company: CompanyInfo | null;
// };

// // type InvoicePrintLabels = {
// //   lang: string;
// //   title: string;
// //   billTo: string;
// //   invNo: string;
// //   invDate: string;
// //   dueDate: string;
// //   deliveryRef: string;
// //   colDesc: string;
// //   colQty: string;
// //   colPrice: string;
// //   colDisc: string;
// //   colTax: string;
// //   colAmount: string;
// //   terbilang: string;
// //   subtotalBruto: string;
// //   totalDisc: string;
// //   dpp: string;
// //   totalTax: string;
// //   grandTotal: string;
// //   paidAmount: string;
// //   remainingDue: string;
// //   paymentInfo: string;
// //   transferNote: string;
// //   receiverSig: string;
// //   senderSig: string;
// //   footerNote: string;
// //   statusPaid: string;
// //   statusPartial: string;
// //   statusUnpaid: string;
// //   colPayDate: string;
// //   colPayType: string;
// //   colPayBank: string;
// //   colPayRef: string;
// //   colAmountIn: string;
// // };

// // type InvoicePrintLabels = {
// //   lang: string;
// //   title: string;
// //   billTo: string;
// //   invNo: string;
// //   invDate: string;
// //   dueDate: string;
// //   deliveryRef: string;
// //   colDesc: string;
// //   colQty: string;
// //   colPrice: string;
// //   colDisc: string;
// //   colTax: string;
// //   colAmount: string;
// //   terbilang: string;
// //   subtotalBruto: string;
// //   totalDisc: string;
// //   dpp: string;
// //   totalTax: string;
// //   grandTotal: string;
// //   paidAmount: string;
// //   remainingDue: string;
// //   receiverSig: string;
// //   senderSig: string;
// //   footerNote: string;
// // };

// type InvoicePrintLabels = {
//   lang: string;
//   title: string;
//   billTo: string;
//   invNo: string;
//   invDate: string;
//   dueDate: string;
//   deliveryRef: string;
//   colDesc: string;
//   colQty: string;
//   colPrice: string;
//   colDisc: string;
//   colTax: string;
//   colAmount: string;
//   terbilang: string;
//   subtotalBruto: string;
//   totalDisc: string;
//   dpp: string;
//   totalTax: string;
//   grandTotal: string;
//   paidAmount: string;
//   remainingDue: string;
//   receiverSig: string;
//   senderSig: string;
// };

// type InvTextCol =
//   | "reference_no"
//   | "customer"
//   | "product"
//   | "delivery_status"
//   | "status";
// type InvSortCol =
//   | InvTextCol
//   | "due_date"
//   | "total"
//   | "paid_amount"
//   | "remaining_amount";

// const INV_TEXT_COLS: readonly InvTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "delivery_status",
//   "status",
// ];

// // const CACHE_KEY = "bmp_sales_invoices_v3";
// // const CACHE_KEY = "bmp_sales_invoices_v4";
// const CACHE_KEY = "bmp_sales_invoices_v5";

// // const formatRp = (val: number) =>
// //   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const toInvoiceNo = (
//   doc: Pick<SaleDoc, "id" | "reference_no" | "invoice_no">
// ): string => {
//   if (doc.invoice_no && doc.invoice_no.trim() !== "") {
//     return doc.invoice_no.trim();
//   }
//   const raw = (doc.reference_no || "").trim();
//   if (!raw) return `INV #${doc.id}`;
//   if (/\/SO(\/|$)/i.test(raw)) {
//     return raw.replace(/\/SO(\/|$)/i, "/INV$1");
//   }
//   if (/^SO\b/i.test(raw)) {
//     return raw.replace(/^SO\b/i, "INV");
//   }
//   return raw;
// };

// const todayStr = () => new Date().toISOString().split("T")[0];

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const terbilangId = (value: number): string => {
//   const n = Math.floor(Math.abs(value));
//   if (n === 0) return "Nol";

//   const satuan = [
//     "",
//     "Satu",
//     "Dua",
//     "Tiga",
//     "Empat",
//     "Lima",
//     "Enam",
//     "Tujuh",
//     "Delapan",
//     "Sembilan",
//     "Sepuluh",
//     "Sebelas",
//   ];

//   const convert = (num: number): string => {
//     if (num < 12) return satuan[num];
//     if (num < 20) return `${convert(num - 10)} Belas`;
//     if (num < 100) {
//       return `${convert(Math.floor(num / 10))} Puluh${num % 10 ? ` ${convert(num % 10)}` : ""
//         }`;
//     }
//     if (num < 200) {
//       return `Seratus${num - 100 ? ` ${convert(num - 100)}` : ""}`;
//     }
//     if (num < 1000) {
//       return `${convert(Math.floor(num / 100))} Ratus${num % 100 ? ` ${convert(num % 100)}` : ""
//         }`;
//     }
//     if (num < 2000) {
//       return `Seribu${num - 1000 ? ` ${convert(num - 1000)}` : ""}`;
//     }
//     if (num < 1_000_000) {
//       return `${convert(Math.floor(num / 1000))} Ribu${num % 1000 ? ` ${convert(num % 1000)}` : ""
//         }`;
//     }
//     if (num < 1_000_000_000) {
//       return `${convert(Math.floor(num / 1_000_000))} Juta${num % 1_000_000 ? ` ${convert(num % 1_000_000)}` : ""
//         }`;
//     }
//     if (num < 1_000_000_000_000) {
//       return `${convert(Math.floor(num / 1_000_000_000))} Miliar${num % 1_000_000_000 ? ` ${convert(num % 1_000_000_000)}` : ""
//         }`;
//     }
//     return `${convert(Math.floor(num / 1_000_000_000_000))} Triliun${num % 1_000_000_000_000 ? ` ${convert(num % 1_000_000_000_000)}` : ""
//       }`;
//   };

//   return `${convert(n).replace(/\s+/g, " ").trim()} Rupiah`;
// };

// // const buildInvoiceHtml = (
// //   doc: SaleDoc,
// //   company: CompanyInfo | null,
// //   banks: BankAccount[],
// //   labels: InvoicePrintLabels,
// //   formatDateFn: (s?: string | null) => string
// // ): string => {
// //   const companyName = (company?.name || "PT. BERLIAN MANDIRI PERKASA").trim();
// //   const companyAddress = (company?.address || "Surabaya, Jawa Timur").trim();
// //   const companyContacts = [
// //     company?.phone ? `Telp: ${company.phone}` : "",
// //     company?.email ? `Email: ${company.email}` : "",
// //   ]
// //     .filter(Boolean)
// //     .join("  •  ");

// //   const invoiceNo = doc.reference_no || `INV-#${doc.id}`;
// //   const totalAmount = Number(doc.total ?? 0);
// //   const paidAmount = Number(doc.paid_amount ?? 0);
// //   const remainingAmount = Math.max(0, totalAmount - paidAmount);

// //   const isPaid =
// //     doc.payment_status === "Lunas" || (remainingAmount <= 1 && totalAmount > 0);
// //   const isPartial = !isPaid && paidAmount > 0;

// //   const statusText = isPaid
// //     ? labels.statusPaid
// //     : isPartial
// //     ? labels.statusPartial
// //     : labels.statusUnpaid;

// //   const statusBadgeStyle = isPaid
// //     ? "background:#ecfdf5;color:#047857;border:1.5px solid #10b981;"
// //     : isPartial
// //     ? "background:#eff6ff;color:#1d4ed8;border:1.5px solid #3b82f6;"
// //     : "background:#fffbeb;color:#b45309;border:1.5px solid #f59e0b;";

// //   // Hitung Bruto, Diskon, DPP, PPN secara konsisten
// //   let brutoSum = 0;
// //   let discSum = 0;
// //   let taxSum = 0;

// //   const itemRowsHtml = doc.items
// //     .map((item, idx) => {
// //       const qty = Number(item.quantity ?? 0);
// //       const price = Number(item.price ?? 0);
// //       const bruto = qty * price;
// //       const disc = Math.min(bruto, Number(item.discount ?? 0));
// //       const dpp = bruto - disc;
// //       const taxRate = Number(item.tax_rate ?? 0);
// //       const taxAmt =
// //         item.tax_amount !== undefined && item.tax_amount !== null
// //           ? Number(item.tax_amount)
// //           : dpp * (taxRate / 100);
// //       const subTotal = Number(item.sub_total ?? dpp + taxAmt);

// //       brutoSum += bruto;
// //       discSum += disc;
// //       taxSum += taxAmt;

// //       return `
// //         <tr>
// //           <td class="c-center">${idx + 1}</td>
// //           <td>
// //             <div class="item-name">${escapeHtml(
// //               item.product?.name || item.product_sku
// //             )}</div>
// //             <div class="item-sku">SKU: ${escapeHtml(item.product_sku)}</div>
// //           </td>
// //           <td class="c-center">${qty.toLocaleString("id-ID")} ${escapeHtml(
// //         item.product?.unit || "Unit"
// //       )}</td>
// //           <td class="c-right">${formatRp(price)}</td>
// //           <td class="c-right ${disc > 0 ? "text-rose" : "text-muted"}">${
// //         disc > 0 ? `-${formatRp(disc)}` : "-"
// //       }</td>
// //           <td class="c-center text-muted">${
// //             taxRate > 0 ? `${taxRate}%` : "-"
// //           }</td>
// //           <td class="c-right bold">${formatRp(subTotal)}</td>
// //         </tr>`;
// //     })
// //     .join("");

// //   const effectiveDisc =
// //     doc.total_discount !== undefined && doc.total_discount !== null
// //       ? Number(doc.total_discount)
// //       : discSum;
// //   const effectiveTax =
// //     doc.total_tax !== undefined && doc.total_tax !== null
// //       ? Number(doc.total_tax)
// //       : taxSum;
// //   const dppTotal = Math.max(0, totalAmount - effectiveTax);

// //   // Kumpulkan nomor Surat Jalan unik (tidak diretur) jika ada
// //   const sjNumbers = Array.from(
// //     new Set(
// //       (doc.delivery_items ?? [])
// //         .map((d) =>
// //           d.delivery && d.delivery.status !== "Diretur"
// //             ? d.delivery.sj_number
// //             : null
// //         )
// //         .filter((v): v is string => Boolean(v))
// //     )
// //   );

// //   // Riwayat pembayaran atau informasi rekening bank perusahaan
// //   const payments = doc.payments ?? [];
// //   let paymentSectionHtml = "";
// //   if (payments.length > 0) {
// //     const payRows = payments
// //       .map(
// //         (p) => `
// //         <tr>
// //           <td>${escapeHtml(formatDateFn(p.date))}</td>
// //           <td>${escapeHtml(p.payment_type)}</td>
// //           <td>${escapeHtml(p.payment_account?.name || p.payment_account_code)}</td>
// //           <td class="mono">${escapeHtml(p.reference_no || "-")}</td>
// //           <td class="c-right bold text-emerald">${formatRp(p.amount)}</td>
// //         </tr>`
// //       )
// //       .join("");

// //     paymentSectionHtml = `
// //       <div class="pay-box">
// //         <div class="box-title">${escapeHtml(labels.paymentInfo)}</div>
// //         <table class="mini-table">
// //           <thead>
// //             <tr>
// //               <th>${escapeHtml(labels.colPayDate)}</th>
// //               <th>${escapeHtml(labels.colPayType)}</th>
// //               <th>${escapeHtml(labels.colPayBank)}</th>
// //               <th>${escapeHtml(labels.colPayRef)}</th>
// //               <th class="c-right">${escapeHtml(labels.colAmountIn)}</th>
// //             </tr>
// //           </thead>
// //           <tbody>${payRows}</tbody>
// //         </table>
// //       </div>`;
// //   } else if (banks.length > 0) {
// //     const bankItems = banks
// //       .slice(0, 4)
// //       .map(
// //         (b) =>
// //           `<li><strong>${escapeHtml(b.name)}</strong> <span class="text-muted">(${escapeHtml(
// //             b.code
// //           )})</span></li>`
// //       )
// //       .join("");
// //     paymentSectionHtml = `
// //       <div class="pay-box">
// //         <div class="box-title">${escapeHtml(labels.paymentInfo)}</div>
// //         <div class="pay-note">${escapeHtml(labels.transferNote)}</div>
// //         <ul class="bank-list">${bankItems}</ul>
// //       </div>`;
// //   }

// //   return `<!DOCTYPE html>
// // <html lang="${escapeHtml(labels.lang)}">
// // <head>
// //   <meta charset="UTF-8" />
// //   <title>Invoice - ${escapeHtml(invoiceNo)}</title>
// //   <style>
// //     @page { size: A4 portrait; margin: 14mm 16mm; }
// //     * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
// //     body {
// //       font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
// //       font-size: 11.5px;
// //       color: #1e293b;
// //       margin: 0;
// //       padding: 0;
// //       line-height: 1.45;
// //       background: #fff;
// //     }
// //     .top-accent {
// //       height: 5px;
// //       background: linear-gradient(90deg, #0f172a 0%, #1d4ed8 65%, #e11d48 100%);
// //       border-radius: 3px;
// //       margin-bottom: 16px;
// //     }
// //     .header-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 20px;
// //       padding-bottom: 14px;
// //       border-bottom: 1.5px solid #cbd5e1;
// //       margin-bottom: 16px;
// //     }
// //     .company-block { max-width: 58%; }
// //     .company-name {
// //       font-size: 17px;
// //       font-weight: 800;
// //       color: #0f172a;
// //       letter-spacing: 0.3px;
// //       margin-bottom: 4px;
// //     }
// //     .company-meta { font-size: 10.5px; color: #475569; line-height: 1.5; }
// //     .invoice-block { text-align: right; }
// //     .invoice-title {
// //       font-size: 20px;
// //       font-weight: 900;
// //       color: #0f172a;
// //       letter-spacing: 1px;
// //       margin-bottom: 4px;
// //     }
// //     .invoice-no {
// //       font-family: 'Courier New', monospace;
// //       font-size: 12px;
// //       font-weight: 700;
// //       color: #1e40af;
// //       margin-bottom: 8px;
// //     }
// //     .status-badge {
// //       display: inline-block;
// //       padding: 3px 10px;
// //       border-radius: 999px;
// //       font-size: 10px;
// //       font-weight: 800;
// //       letter-spacing: 0.6px;
// //       text-transform: uppercase;
// //     }

// //     .info-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       gap: 18px;
// //       margin-bottom: 18px;
// //     }
// //     .bill-to {
// //       flex: 1;
// //       background: #f8fafc;
// //       border: 1px solid #e2e8f0;
// //       border-left: 3.5px solid #0f172a;
// //       border-radius: 6px;
// //       padding: 10px 12px;
// //     }
// //     .meta-box {
// //       width: 245px;
// //       background: #f8fafc;
// //       border: 1px solid #e2e8f0;
// //       border-radius: 6px;
// //       padding: 10px 12px;
// //     }
// //     .section-eyebrow {
// //       font-size: 9.5px;
// //       font-weight: 800;
// //       text-transform: uppercase;
// //       letter-spacing: 0.7px;
// //       color: #64748b;
// //       margin-bottom: 4px;
// //     }
// //     .customer-name { font-size: 13.5px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
// //     .customer-detail { font-size: 10.5px; color: #475569; }
// //     table.meta-table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
// //     table.meta-table td { padding: 2.5px 0; vertical-align: top; }
// //     table.meta-table td:first-child { color: #64748b; font-weight: 600; width: 46%; }
// //     table.meta-table td:last-child { color: #0f172a; font-weight: 700; text-align: right; }

// //     table.items {
// //       width: 100%;
// //       border-collapse: collapse;
// //       margin-bottom: 16px;
// //       border: 1px solid #cbd5e1;
// //     }
// //     table.items thead th {
// //       background: #0f172a;
// //       color: #ffffff;
// //       font-size: 10px;
// //       font-weight: 700;
// //       text-transform: uppercase;
// //       letter-spacing: 0.4px;
// //       padding: 8px 8px;
// //       border-bottom: 1px solid #0f172a;
// //     }
// //     table.items tbody td {
// //       padding: 8px 8px;
// //       border-bottom: 1px solid #e2e8f0;
// //       vertical-align: top;
// //       font-size: 11px;
// //     }
// //     table.items tbody tr:nth-child(even) { background: #f8fafc; }
// //     .item-name { font-weight: 700; color: #0f172a; }
// //     .item-sku { font-size: 9.5px; color: #64748b; font-family: 'Courier New', monospace; margin-top: 1px; }

// //     .summary-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 20px;
// //       margin-bottom: 18px;
// //     }
// //     .left-col { flex: 1; display: flex; flex-direction: column; gap: 10px; }
// //     .terbilang-box {
// //       background: #f1f5f9;
// //       border: 1px dashed #94a3b8;
// //       border-radius: 6px;
// //       padding: 8px 12px;
// //     }
// //     .terbilang-text {
// //       font-size: 11px;
// //       font-weight: 700;
// //       font-style: italic;
// //       color: #0f172a;
// //     }
// //     .pay-box {
// //       border: 1px solid #e2e8f0;
// //       border-radius: 6px;
// //       padding: 9px 11px;
// //       background: #ffffff;
// //     }
// //     .box-title {
// //       font-size: 9.5px;
// //       font-weight: 800;
// //       text-transform: uppercase;
// //       letter-spacing: 0.5px;
// //       color: #475569;
// //       margin-bottom: 6px;
// //     }
// //     .pay-note { font-size: 10px; color: #64748b; margin-bottom: 5px; }
// //     .bank-list { margin: 0; padding-left: 16px; font-size: 10.5px; color: #1e293b; }
// //     .bank-list li { margin-bottom: 2px; }
// //     table.mini-table { width: 100%; border-collapse: collapse; font-size: 9.5px; }
// //     table.mini-table th {
// //       text-align: left;
// //       padding: 4px 5px;
// //       background: #f1f5f9;
// //       color: #475569;
// //       border-bottom: 1px solid #cbd5e1;
// //     }
// //     table.mini-table td {
// //       padding: 4px 5px;
// //       border-bottom: 1px solid #f1f5f9;
// //     }

// //     .totals-box {
// //       width: 265px;
// //       border: 1px solid #cbd5e1;
// //       border-radius: 6px;
// //       overflow: hidden;
// //     }
// //     table.totals-table { width: 100%; border-collapse: collapse; font-size: 11px; }
// //     table.totals-table td { padding: 6px 10px; border-bottom: 1px solid #f1f5f9; }
// //     table.totals-table td:last-child { text-align: right; font-weight: 700; }
// //     tr.grand-row td {
// //       background: #0f172a;
// //       color: #ffffff;
// //       font-size: 12.5px;
// //       font-weight: 800;
// //       padding: 8px 10px;
// //       border-bottom: none;
// //     }
// //     tr.balance-row td {
// //       background: ${remainingAmount > 1 ? "#fff1f2" : "#ecfdf5"};
// //       color: ${remainingAmount > 1 ? "#be123c" : "#047857"};
// //       font-size: 12px;
// //       font-weight: 800;
// //       padding: 7px 10px;
// //       border-top: 1px solid #e2e8f0;
// //       border-bottom: none;
// //     }

// //     .signatures {
// //       display: flex;
// //       justify-content: space-between;
// //       margin-top: 28px;
// //       padding-top: 8px;
// //       page-break-inside: avoid;
// //     }
// //     .sig-col {
// //       width: 40%;
// //       text-align: center;
// //       font-size: 11px;
// //     }
// //     .sig-space { height: 58px; }
// //     .sig-line {
// //       border-top: 1px solid #334155;
// //       padding-top: 5px;
// //       font-weight: 700;
// //       color: #0f172a;
// //     }
// //     .sig-sub { font-size: 9.5px; color: #64748b; }

// //     .footer-note {
// //       margin-top: 22px;
// //       padding-top: 10px;
// //       border-top: 1px solid #e2e8f0;
// //       text-align: center;
// //       font-size: 9.5px;
// //       color: #64748b;
// //     }

// //     .c-center { text-align: center; }
// //     .c-right { text-align: right; }
// //     .bold { font-weight: 700; }
// //     .mono { font-family: 'Courier New', monospace; }
// //     .text-muted { color: #64748b; }
// //     .text-rose { color: #be123c; }
// //     .text-emerald { color: #047857; }
// //   </style>
// // </head>
// // <body>
// //   <div class="top-accent"></div>

// //   <div class="header-grid">
// //     <div class="company-block">
// //       <div class="company-name">${escapeHtml(companyName)}</div>
// //       <div class="company-meta">
// //         <div>${escapeHtml(companyAddress)}</div>
// //         ${companyContacts ? `<div>${escapeHtml(companyContacts)}</div>` : ""}
// //       </div>
// //     </div>
// //     <div class="invoice-block">
// //       <div class="invoice-title">${escapeHtml(labels.title)}</div>
// //       <div class="invoice-no">${escapeHtml(invoiceNo)}</div>
// //       <span class="status-badge" style="${statusBadgeStyle}">${escapeHtml(
// //     statusText
// //   )}</span>
// //     </div>
// //   </div>

// //   <div class="info-grid">
// //     <div class="bill-to">
// //       <div class="section-eyebrow">${escapeHtml(labels.billTo)}</div>
// //       <div class="customer-name">${escapeHtml(doc.contact?.name || "-")}</div>
// //       ${
// //         doc.contact?.address
// //           ? `<div class="customer-detail">${escapeHtml(
// //               doc.contact.address
// //             )}</div>`
// //           : ""
// //       }
// //       ${
// //         doc.contact?.phone
// //           ? `<div class="customer-detail">Telp: ${escapeHtml(
// //               doc.contact.phone
// //             )}</div>`
// //           : ""
// //       }
// //     </div>

// //     <div class="meta-box">
// //       <table class="meta-table">
// //         <tr>
// //           <td>${escapeHtml(labels.invNo)}</td>
// //           <td class="mono">${escapeHtml(invoiceNo)}</td>
// //         </tr>
// //         <tr>
// //           <td>${escapeHtml(labels.invDate)}</td>
// //           <td>${escapeHtml(formatDateFn(doc.date || doc.due_date))}</td>
// //         </tr>
// //         <tr>
// //           <td>${escapeHtml(labels.dueDate)}</td>
// //           <td>${escapeHtml(formatDateFn(doc.due_date))}</td>
// //         </tr>
// //         ${
// //           sjNumbers.length > 0
// //             ? `<tr>
// //                 <td>${escapeHtml(labels.deliveryRef)}</td>
// //                 <td class="mono">${escapeHtml(sjNumbers.join(", "))}</td>
// //               </tr>`
// //             : ""
// //         }
// //       </table>
// //     </div>
// //   </div>

// //   <table class="items">
// //     <thead>
// //       <tr>
// //         <th style="width:30px;" class="c-center">No</th>
// //         <th>${escapeHtml(labels.colDesc)}</th>
// //         <th style="width:82px;" class="c-center">${escapeHtml(labels.colQty)}</th>
// //         <th style="width:105px;" class="c-right">${escapeHtml(
// //           labels.colPrice
// //         )}</th>
// //         <th style="width:90px;" class="c-right">${escapeHtml(
// //           labels.colDisc
// //         )}</th>
// //         <th style="width:52px;" class="c-center">${escapeHtml(
// //           labels.colTax
// //         )}</th>
// //         <th style="width:115px;" class="c-right">${escapeHtml(
// //           labels.colAmount
// //         )}</th>
// //       </tr>
// //     </thead>
// //     <tbody>
// //       ${itemRowsHtml}
// //     </tbody>
// //   </table>

// //   <div class="summary-grid">
// //     <div class="left-col">
// //       <div class="terbilang-box">
// //         <div class="section-eyebrow">${escapeHtml(labels.terbilang)}</div>
// //         <div class="terbilang-text"># ${escapeHtml(
// //           terbilangId(totalAmount)
// //         )} #</div>
// //       </div>
// //       ${paymentSectionHtml}
// //     </div>

// //     <div class="totals-box">
// //       <table class="totals-table">
// //         <tr>
// //           <td class="text-muted">${escapeHtml(labels.subtotalBruto)}</td>
// //           <td>${formatRp(brutoSum)}</td>
// //         </tr>
// //         ${
// //           effectiveDisc > 0
// //             ? `<tr>
// //                 <td class="text-muted">${escapeHtml(labels.totalDisc)}</td>
// //                 <td class="text-rose">-${formatRp(effectiveDisc)}</td>
// //               </tr>`
// //             : ""
// //         }
// //         <tr>
// //           <td class="text-muted">${escapeHtml(labels.dpp)}</td>
// //           <td>${formatRp(dppTotal)}</td>
// //         </tr>
// //         ${
// //           effectiveTax > 0
// //             ? `<tr>
// //                 <td class="text-muted">${escapeHtml(labels.totalTax)}</td>
// //                 <td>${formatRp(effectiveTax)}</td>
// //               </tr>`
// //             : ""
// //         }
// //         <tr class="grand-row">
// //           <td>${escapeHtml(labels.grandTotal)}</td>
// //           <td>${formatRp(totalAmount)}</td>
// //         </tr>
// //         <tr>
// //           <td class="text-muted">${escapeHtml(labels.paidAmount)}</td>
// //           <td class="text-emerald">${formatRp(paidAmount)}</td>
// //         </tr>
// //         <tr class="balance-row">
// //           <td>${escapeHtml(labels.remainingDue)}</td>
// //           <td>${formatRp(remainingAmount)}</td>
// //         </tr>
// //       </table>
// //     </div>
// //   </div>

// //   <div class="signatures">
// //     <div class="sig-col">
// //       <div>${escapeHtml(labels.receiverSig)}</div>
// //       <div class="sig-space"></div>
// //       <div class="sig-line">${escapeHtml(doc.contact?.name || "Pelanggan")}</div>
// //       <div class="sig-sub">Customer</div>
// //     </div>
// //     <div class="sig-col">
// //       <div>${escapeHtml(labels.senderSig)}</div>
// //       <div class="sig-space"></div>
// //       <div class="sig-line">${escapeHtml(companyName)}</div>
// //       <div class="sig-sub">Finance / Accounting</div>
// //     </div>
// //   </div>

// //   <div class="footer-note">${escapeHtml(labels.footerNote)}</div>
// // </body>
// // </html>`;
// // };

// // const buildInvoiceHtml = (
// //   doc: SaleDoc,
// //   company: CompanyInfo | null,
// //   labels: InvoicePrintLabels,
// //   formatDateFn: (s?: string | null) => string
// // ): string => {
// //   const companyName = (company?.name || "PT. BERLIAN MANDIRI PERKASA").trim();
// //   const companyAddress = (company?.address || "Surabaya, Jawa Timur").trim();
// //   const companyContacts = [
// //     company?.phone ? `Telp: ${company.phone}` : "",
// //     company?.email ? `Email: ${company.email}` : "",
// //   ]
// //     .filter(Boolean)
// //     .join("  •  ");

// //   const invoiceNo = doc.reference_no || `INV-#${doc.id}`;
// //   const totalAmount = Number(doc.total ?? 0);
// //   const paidAmount = Number(doc.paid_amount ?? 0);
// //   const remainingAmount = Math.max(0, totalAmount - paidAmount);

// //   // Hitung Bruto, Diskon, DPP, PPN secara konsisten
// //   let brutoSum = 0;
// //   let discSum = 0;
// //   let taxSum = 0;

// //   const itemRowsHtml = doc.items
// //     .map((item, idx) => {
// //       const qty = Number(item.quantity ?? 0);
// //       const price = Number(item.price ?? 0);
// //       const bruto = qty * price;
// //       const disc = Math.min(bruto, Number(item.discount ?? 0));
// //       const dpp = bruto - disc;
// //       const taxRate = Number(item.tax_rate ?? 0);
// //       const taxAmt =
// //         item.tax_amount !== undefined && item.tax_amount !== null
// //           ? Number(item.tax_amount)
// //           : dpp * (taxRate / 100);
// //       const subTotal = Number(item.sub_total ?? dpp + taxAmt);

// //       brutoSum += bruto;
// //       discSum += disc;
// //       taxSum += taxAmt;

// //       return `
// //         <tr>
// //           <td class="c-center">${idx + 1}</td>
// //           <td>
// //             <div class="item-name">${escapeHtml(
// //               item.product?.name || item.product_sku
// //             )}</div>
// //             <div class="item-sku">SKU: ${escapeHtml(item.product_sku)}</div>
// //           </td>
// //           <td class="c-center">${qty.toLocaleString("id-ID")} ${escapeHtml(
// //         item.product?.unit || "Unit"
// //       )}</td>
// //           <td class="c-right">${formatRp(price)}</td>
// //           <td class="c-right ${disc > 0 ? "text-rose" : "text-muted"}">${
// //         disc > 0 ? `-${formatRp(disc)}` : "-"
// //       }</td>
// //           <td class="c-center text-muted">${
// //             taxRate > 0 ? `${taxRate}%` : "-"
// //           }</td>
// //           <td class="c-right bold">${formatRp(subTotal)}</td>
// //         </tr>`;
// //     })
// //     .join("");

// //   const effectiveDisc =
// //     doc.total_discount !== undefined && doc.total_discount !== null
// //       ? Number(doc.total_discount)
// //       : discSum;
// //   const effectiveTax =
// //     doc.total_tax !== undefined && doc.total_tax !== null
// //       ? Number(doc.total_tax)
// //       : taxSum;
// //   const dppTotal = Math.max(0, totalAmount - effectiveTax);

// //   // Kumpulkan nomor Surat Jalan unik (tidak diretur) jika ada
// //   const sjNumbers = Array.from(
// //     new Set(
// //       (doc.delivery_items ?? [])
// //         .map((d) =>
// //           d.delivery && d.delivery.status !== "Diretur"
// //             ? d.delivery.sj_number
// //             : null
// //         )
// //         .filter((v): v is string => Boolean(v))
// //     )
// //   );

// //   return `<!DOCTYPE html>
// // <html lang="${escapeHtml(labels.lang)}">
// // <head>
// //   <meta charset="UTF-8" />
// //   <title>Invoice - ${escapeHtml(invoiceNo)}</title>
// //   <style>
// //     @page { size: A4 portrait; margin: 14mm 16mm; }
// //     * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
// //     body {
// //       font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
// //       font-size: 11.5px;
// //       color: #1e293b;
// //       margin: 0;
// //       padding: 0;
// //       line-height: 1.45;
// //       background: #fff;
// //     }
// //     .top-accent {
// //       height: 5px;
// //       background: linear-gradient(90deg, #0f172a 0%, #1d4ed8 65%, #e11d48 100%);
// //       border-radius: 3px;
// //       margin-bottom: 16px;
// //     }
// //     .header-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 20px;
// //       padding-bottom: 14px;
// //       border-bottom: 1.5px solid #cbd5e1;
// //       margin-bottom: 16px;
// //     }
// //     .company-block { max-width: 58%; }
// //     .company-name {
// //       font-size: 17px;
// //       font-weight: 800;
// //       color: #0f172a;
// //       letter-spacing: 0.3px;
// //       margin-bottom: 4px;
// //     }
// //     .company-meta { font-size: 10.5px; color: #475569; line-height: 1.5; }
// //     .invoice-block { text-align: right; }
// //     .invoice-title {
// //       font-size: 20px;
// //       font-weight: 900;
// //       color: #0f172a;
// //       letter-spacing: 1px;
// //       margin-bottom: 4px;
// //     }
// //     .invoice-no {
// //       font-family: 'Courier New', monospace;
// //       font-size: 12px;
// //       font-weight: 700;
// //       color: #1e40af;
// //     }

// //     .info-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       gap: 18px;
// //       margin-bottom: 18px;
// //     }
// //     .bill-to {
// //       flex: 1;
// //       background: #f8fafc;
// //       border: 1px solid #e2e8f0;
// //       border-left: 3.5px solid #0f172a;
// //       border-radius: 6px;
// //       padding: 10px 12px;
// //     }
// //     .meta-box {
// //       width: 245px;
// //       background: #f8fafc;
// //       border: 1px solid #e2e8f0;
// //       border-radius: 6px;
// //       padding: 10px 12px;
// //     }
// //     .section-eyebrow {
// //       font-size: 9.5px;
// //       font-weight: 800;
// //       text-transform: uppercase;
// //       letter-spacing: 0.7px;
// //       color: #64748b;
// //       margin-bottom: 4px;
// //     }
// //     .customer-name { font-size: 13.5px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
// //     .customer-detail { font-size: 10.5px; color: #475569; }
// //     table.meta-table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
// //     table.meta-table td { padding: 2.5px 0; vertical-align: top; }
// //     table.meta-table td:first-child { color: #64748b; font-weight: 600; width: 46%; }
// //     table.meta-table td:last-child { color: #0f172a; font-weight: 700; text-align: right; }

// //     table.items {
// //       width: 100%;
// //       border-collapse: collapse;
// //       margin-bottom: 16px;
// //       border: 1px solid #cbd5e1;
// //     }
// //     table.items thead th {
// //       background: #0f172a;
// //       color: #ffffff;
// //       font-size: 10px;
// //       font-weight: 700;
// //       text-transform: uppercase;
// //       letter-spacing: 0.4px;
// //       padding: 8px 8px;
// //       border-bottom: 1px solid #0f172a;
// //     }
// //     table.items tbody td {
// //       padding: 8px 8px;
// //       border-bottom: 1px solid #e2e8f0;
// //       vertical-align: top;
// //       font-size: 11px;
// //     }
// //     table.items tbody tr:nth-child(even) { background: #f8fafc; }
// //     .item-name { font-weight: 700; color: #0f172a; }
// //     .item-sku { font-size: 9.5px; color: #64748b; font-family: 'Courier New', monospace; margin-top: 1px; }

// //     .summary-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 20px;
// //       margin-bottom: 18px;
// //     }
// //     .left-col { flex: 1; }
// //     .terbilang-box {
// //       background: #f1f5f9;
// //       border: 1px dashed #94a3b8;
// //       border-radius: 6px;
// //       padding: 10px 12px;
// //     }
// //     .terbilang-text {
// //       font-size: 11px;
// //       font-weight: 700;
// //       font-style: italic;
// //       color: #0f172a;
// //     }

// //     .totals-box {
// //       width: 265px;
// //       border: 1px solid #cbd5e1;
// //       border-radius: 6px;
// //       overflow: hidden;
// //     }
// //     table.totals-table { width: 100%; border-collapse: collapse; font-size: 11px; }
// //     table.totals-table td { padding: 6px 10px; border-bottom: 1px solid #f1f5f9; }
// //     table.totals-table td:last-child { text-align: right; font-weight: 700; }
// //     tr.grand-row td {
// //       background: #0f172a;
// //       color: #ffffff;
// //       font-size: 12.5px;
// //       font-weight: 800;
// //       padding: 8px 10px;
// //       border-bottom: none;
// //     }
// //     tr.balance-row td {
// //       background: ${remainingAmount > 1 ? "#fff1f2" : "#ecfdf5"};
// //       color: ${remainingAmount > 1 ? "#be123c" : "#047857"};
// //       font-size: 12px;
// //       font-weight: 800;
// //       padding: 7px 10px;
// //       border-top: 1px solid #e2e8f0;
// //       border-bottom: none;
// //     }

// //     .signatures {
// //       display: flex;
// //       justify-content: space-between;
// //       margin-top: 28px;
// //       padding-top: 8px;
// //       page-break-inside: avoid;
// //     }
// //     .sig-col {
// //       width: 40%;
// //       text-align: center;
// //       font-size: 11px;
// //     }
// //     .sig-space { height: 58px; }
// //     .sig-line {
// //       border-top: 1px solid #334155;
// //       padding-top: 5px;
// //       font-weight: 700;
// //       color: #0f172a;
// //     }
// //     .sig-sub { font-size: 9.5px; color: #64748b; }

// //     .footer-note {
// //       margin-top: 22px;
// //       padding-top: 10px;
// //       border-top: 1px solid #e2e8f0;
// //       text-align: center;
// //       font-size: 9.5px;
// //       color: #64748b;
// //     }

// //     .c-center { text-align: center; }
// //     .c-right { text-align: right; }
// //     .bold { font-weight: 700; }
// //     .mono { font-family: 'Courier New', monospace; }
// //     .text-muted { color: #64748b; }
// //     .text-rose { color: #be123c; }
// //     .text-emerald { color: #047857; }
// //   </style>
// // </head>
// // <body>
// //   <div class="top-accent"></div>

// //   <div class="header-grid">
// //     <div class="company-block">
// //       <div class="company-name">${escapeHtml(companyName)}</div>
// //       <div class="company-meta">
// //         <div>${escapeHtml(companyAddress)}</div>
// //         ${companyContacts ? `<div>${escapeHtml(companyContacts)}</div>` : ""}
// //       </div>
// //     </div>
// //     <div class="invoice-block">
// //       <div class="invoice-title">${escapeHtml(labels.title)}</div>
// //       <div class="invoice-no">${escapeHtml(invoiceNo)}</div>
// //     </div>
// //   </div>

// //   <div class="info-grid">
// //     <div class="bill-to">
// //       <div class="section-eyebrow">${escapeHtml(labels.billTo)}</div>
// //       <div class="customer-name">${escapeHtml(doc.contact?.name || "-")}</div>
// //       ${
// //         doc.contact?.address
// //           ? `<div class="customer-detail">${escapeHtml(
// //               doc.contact.address
// //             )}</div>`
// //           : ""
// //       }
// //       ${
// //         doc.contact?.phone
// //           ? `<div class="customer-detail">Telp: ${escapeHtml(
// //               doc.contact.phone
// //             )}</div>`
// //           : ""
// //       }
// //     </div>

// //     <div class="meta-box">
// //       <table class="meta-table">
// //         <tr>
// //           <td>${escapeHtml(labels.invNo)}</td>
// //           <td class="mono">${escapeHtml(invoiceNo)}</td>
// //         </tr>
// //         <tr>
// //           <td>${escapeHtml(labels.invDate)}</td>
// //           <td>${escapeHtml(formatDateFn(doc.date || doc.due_date))}</td>
// //         </tr>
// //         <tr>
// //           <td>${escapeHtml(labels.dueDate)}</td>
// //           <td>${escapeHtml(formatDateFn(doc.due_date))}</td>
// //         </tr>
// //         ${
// //           sjNumbers.length > 0
// //             ? `<tr>
// //                 <td>${escapeHtml(labels.deliveryRef)}</td>
// //                 <td class="mono">${escapeHtml(sjNumbers.join(", "))}</td>
// //               </tr>`
// //             : ""
// //         }
// //       </table>
// //     </div>
// //   </div>

// //   <table class="items">
// //     <thead>
// //       <tr>
// //         <th style="width:30px;" class="c-center">No</th>
// //         <th>${escapeHtml(labels.colDesc)}</th>
// //         <th style="width:82px;" class="c-center">${escapeHtml(labels.colQty)}</th>
// //         <th style="width:105px;" class="c-right">${escapeHtml(
// //           labels.colPrice
// //         )}</th>
// //         <th style="width:90px;" class="c-right">${escapeHtml(
// //           labels.colDisc
// //         )}</th>
// //         <th style="width:52px;" class="c-center">${escapeHtml(
// //           labels.colTax
// //         )}</th>
// //         <th style="width:115px;" class="c-right">${escapeHtml(
// //           labels.colAmount
// //         )}</th>
// //       </tr>
// //     </thead>
// //     <tbody>
// //       ${itemRowsHtml}
// //     </tbody>
// //   </table>

// //   <div class="summary-grid">
// //     <div class="left-col">
// //       <div class="terbilang-box">
// //         <div class="section-eyebrow">${escapeHtml(labels.terbilang)}</div>
// //         <div class="terbilang-text"># ${escapeHtml(
// //           terbilangId(totalAmount)
// //         )} #</div>
// //       </div>
// //     </div>

// //     <div class="totals-box">
// //       <table class="totals-table">
// //         <tr>
// //           <td class="text-muted">${escapeHtml(labels.subtotalBruto)}</td>
// //           <td>${formatRp(brutoSum)}</td>
// //         </tr>
// //         ${
// //           effectiveDisc > 0
// //             ? `<tr>
// //                 <td class="text-muted">${escapeHtml(labels.totalDisc)}</td>
// //                 <td class="text-rose">-${formatRp(effectiveDisc)}</td>
// //               </tr>`
// //             : ""
// //         }
// //         <tr>
// //           <td class="text-muted">${escapeHtml(labels.dpp)}</td>
// //           <td>${formatRp(dppTotal)}</td>
// //         </tr>
// //         ${
// //           effectiveTax > 0
// //             ? `<tr>
// //                 <td class="text-muted">${escapeHtml(labels.totalTax)}</td>
// //                 <td>${formatRp(effectiveTax)}</td>
// //               </tr>`
// //             : ""
// //         }
// //         <tr class="grand-row">
// //           <td>${escapeHtml(labels.grandTotal)}</td>
// //           <td>${formatRp(totalAmount)}</td>
// //         </tr>
// //         <tr>
// //           <td class="text-muted">${escapeHtml(labels.paidAmount)}</td>
// //           <td class="text-emerald">${formatRp(paidAmount)}</td>
// //         </tr>
// //         <tr class="balance-row">
// //           <td>${escapeHtml(labels.remainingDue)}</td>
// //           <td>${formatRp(remainingAmount)}</td>
// //         </tr>
// //       </table>
// //     </div>
// //   </div>

// //   <div class="signatures">
// //     <div class="sig-col">
// //       <div>${escapeHtml(labels.receiverSig)}</div>
// //       <div class="sig-space"></div>
// //       <div class="sig-line">${escapeHtml(doc.contact?.name || "Pelanggan")}</div>
// //       <div class="sig-sub">Customer</div>
// //     </div>
// //     <div class="sig-col">
// //       <div>${escapeHtml(labels.senderSig)}</div>
// //       <div class="sig-space"></div>
// //       <div class="sig-line">${escapeHtml(companyName)}</div>
// //       <div class="sig-sub">Finance / Accounting</div>
// //     </div>
// //   </div>

// //   <div class="footer-note">${escapeHtml(labels.footerNote)}</div>
// // </body>
// // </html>`;
// // };

// // const buildInvoiceHtml = (
// //   doc: SaleDoc,
// //   company: CompanyInfo | null,
// //   labels: InvoicePrintLabels,
// //   formatDateFn: (s?: string | null) => string
// // ): string => {
// //   const companyName = (company?.name || "PT. BERLIAN MANDIRI PERKASA").trim();
// //   const companyAddress = (company?.address || "Surabaya, Jawa Timur").trim();
// //   const companyContacts = [
// //     company?.phone ? `Telp: ${company.phone}` : "",
// //     company?.email ? `Email: ${company.email}` : "",
// //   ]
// //     .filter(Boolean)
// //     .join("  •  ");

// //   const invoiceNo = doc.reference_no || `INV-#${doc.id}`;
// //   const totalAmount = Number(doc.total ?? 0);
// //   const paidAmount = Number(doc.paid_amount ?? 0);
// //   const remainingAmount = Math.max(0, totalAmount - paidAmount);

// //   let brutoSum = 0;
// //   let discSum = 0;
// //   let taxSum = 0;

// //   const itemRowsHtml = doc.items
// //     .map((item, idx) => {
// //       const qty = Number(item.quantity ?? 0);
// //       const price = Number(item.price ?? 0);
// //       const bruto = qty * price;
// //       const disc = Math.min(bruto, Number(item.discount ?? 0));
// //       const dpp = bruto - disc;
// //       const taxRate = Number(item.tax_rate ?? 0);
// //       const taxAmt =
// //         item.tax_amount !== undefined && item.tax_amount !== null
// //           ? Number(item.tax_amount)
// //           : dpp * (taxRate / 100);
// //       const subTotal = Number(item.sub_total ?? dpp + taxAmt);

// //       brutoSum += bruto;
// //       discSum += disc;
// //       taxSum += taxAmt;

// //       return `
// //         <tr>
// //           <td class="c-center">${idx + 1}</td>
// //           <td>
// //             <span class="item-name">${escapeHtml(
// //               item.product?.name || item.product_sku
// //             )}</span>
// //             <span class="item-sku">(${escapeHtml(item.product_sku)})</span>
// //           </td>
// //           <td class="c-center">${qty.toLocaleString("id-ID")} ${escapeHtml(
// //         item.product?.unit || "Unit"
// //       )}</td>
// //           <td class="c-right">${formatRp(price)}</td>
// //           <td class="c-right ${disc > 0 ? "text-rose" : "text-muted"}">${
// //         disc > 0 ? `-${formatRp(disc)}` : "-"
// //       }</td>
// //           <td class="c-center text-muted">${
// //             taxRate > 0 ? `${taxRate}%` : "-"
// //           }</td>
// //           <td class="c-right bold">${formatRp(subTotal)}</td>
// //         </tr>`;
// //     })
// //     .join("");

// //   const effectiveDisc =
// //     doc.total_discount !== undefined && doc.total_discount !== null
// //       ? Number(doc.total_discount)
// //       : discSum;
// //   const effectiveTax =
// //     doc.total_tax !== undefined && doc.total_tax !== null
// //       ? Number(doc.total_tax)
// //       : taxSum;
// //   const dppTotal = Math.max(0, totalAmount - effectiveTax);

// //   const sjNumbers = Array.from(
// //     new Set(
// //       (doc.delivery_items ?? [])
// //         .map((d) =>
// //           d.delivery && d.delivery.status !== "Diretur"
// //             ? d.delivery.sj_number
// //             : null
// //         )
// //         .filter((v): v is string => Boolean(v))
// //     )
// //   );

// //   return `<!DOCTYPE html>
// // <html lang="${escapeHtml(labels.lang)}">
// // <head>
// //   <meta charset="UTF-8" />
// //   <title>Invoice - ${escapeHtml(invoiceNo)}</title>
// //   <style>
// //     /* A5 Landscape = tepat setengah kertas A4 (210mm x 148mm) */
// //     @page { size: 210mm 148mm; margin: 6mm 10mm; }
// //     * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
// //     html, body {
// //       width: 100%;
// //       margin: 0;
// //       padding: 0;
// //       background: #fff;
// //     }
// //     body {
// //       font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
// //       font-size: 9.5px;
// //       color: #1e293b;
// //       line-height: 1.3;
// //     }
// //     .sheet {
// //       width: 100%;
// //       max-width: 190mm;
// //       margin: 0 auto;
// //     }
// //     .top-accent {
// //       height: 3.5px;
// //       background: linear-gradient(90deg, #0f172a 0%, #1d4ed8 65%, #e11d48 100%);
// //       border-radius: 2px;
// //       margin-bottom: 8px;
// //     }
// //     .header-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 12px;
// //       padding-bottom: 6px;
// //       border-bottom: 1.2px solid #cbd5e1;
// //       margin-bottom: 8px;
// //     }
// //     .company-block { max-width: 60%; }
// //     .company-name {
// //       font-size: 13.5px;
// //       font-weight: 800;
// //       color: #0f172a;
// //       letter-spacing: 0.2px;
// //       margin-bottom: 2px;
// //     }
// //     .company-meta { font-size: 8.5px; color: #475569; line-height: 1.35; }
// //     .invoice-block { text-align: right; }
// //     .invoice-title {
// //       font-size: 15px;
// //       font-weight: 900;
// //       color: #0f172a;
// //       letter-spacing: 0.8px;
// //       margin-bottom: 2px;
// //     }
// //     .invoice-no {
// //       font-family: 'Courier New', monospace;
// //       font-size: 10.5px;
// //       font-weight: 700;
// //       color: #1e40af;
// //     }

// //     .info-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       gap: 10px;
// //       margin-bottom: 8px;
// //     }
// //     .bill-to {
// //       flex: 1;
// //       background: #f8fafc;
// //       border: 1px solid #e2e8f0;
// //       border-left: 3px solid #0f172a;
// //       border-radius: 4px;
// //       padding: 6px 9px;
// //     }
// //     .meta-box {
// //       width: 210px;
// //       background: #f8fafc;
// //       border: 1px solid #e2e8f0;
// //       border-radius: 4px;
// //       padding: 6px 9px;
// //     }
// //     .section-eyebrow {
// //       font-size: 8px;
// //       font-weight: 800;
// //       text-transform: uppercase;
// //       letter-spacing: 0.6px;
// //       color: #64748b;
// //       margin-bottom: 2px;
// //     }
// //     .customer-name { font-size: 11px; font-weight: 800; color: #0f172a; margin-bottom: 1px; }
// //     .customer-detail { font-size: 8.5px; color: #475569; }
// //     table.meta-table { width: 100%; border-collapse: collapse; font-size: 8.5px; }
// //     table.meta-table td { padding: 1.5px 0; vertical-align: top; }
// //     table.meta-table td:first-child { color: #64748b; font-weight: 600; width: 46%; }
// //     table.meta-table td:last-child { color: #0f172a; font-weight: 700; text-align: right; }

// //     table.items {
// //       width: 100%;
// //       border-collapse: collapse;
// //       margin-bottom: 8px;
// //       border: 1px solid #cbd5e1;
// //     }
// //     table.items thead th {
// //       background: #0f172a;
// //       color: #ffffff;
// //       font-size: 8.5px;
// //       font-weight: 700;
// //       text-transform: uppercase;
// //       letter-spacing: 0.3px;
// //       padding: 4.5px 6px;
// //       border-bottom: 1px solid #0f172a;
// //     }
// //     table.items tbody td {
// //       padding: 4px 6px;
// //       border-bottom: 1px solid #e2e8f0;
// //       vertical-align: top;
// //       font-size: 9px;
// //     }
// //     table.items tbody tr:nth-child(even) { background: #f8fafc; }
// //     .item-name { font-weight: 700; color: #0f172a; }
// //     .item-sku { font-size: 8px; color: #64748b; font-family: 'Courier New', monospace; margin-left: 4px; }

// //     .summary-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 12px;
// //       margin-bottom: 8px;
// //       page-break-inside: avoid;
// //     }
// //     .left-col { flex: 1; }
// //     .terbilang-box {
// //       background: #f1f5f9;
// //       border: 1px dashed #94a3b8;
// //       border-radius: 4px;
// //       padding: 6px 9px;
// //     }
// //     .terbilang-text {
// //       font-size: 9.5px;
// //       font-weight: 700;
// //       font-style: italic;
// //       color: #0f172a;
// //     }

// //     .totals-box {
// //       width: 225px;
// //       border: 1px solid #cbd5e1;
// //       border-radius: 4px;
// //       overflow: hidden;
// //     }
// //     table.totals-table { width: 100%; border-collapse: collapse; font-size: 9px; }
// //     table.totals-table td { padding: 3.5px 8px; border-bottom: 1px solid #f1f5f9; }
// //     table.totals-table td:last-child { text-align: right; font-weight: 700; }
// //     tr.grand-row td {
// //       background: #0f172a;
// //       color: #ffffff;
// //       font-size: 10.5px;
// //       font-weight: 800;
// //       padding: 5px 8px;
// //       border-bottom: none;
// //     }
// //     tr.balance-row td {
// //       background: ${remainingAmount > 1 ? "#fff1f2" : "#ecfdf5"};
// //       color: ${remainingAmount > 1 ? "#be123c" : "#047857"};
// //       font-size: 10px;
// //       font-weight: 800;
// //       padding: 4.5px 8px;
// //       border-top: 1px solid #e2e8f0;
// //       border-bottom: none;
// //     }

// //     .signatures {
// //       display: flex;
// //       justify-content: space-between;
// //       margin-top: 10px;
// //       padding-top: 4px;
// //       page-break-inside: avoid;
// //     }
// //     .sig-col {
// //       width: 36%;
// //       text-align: center;
// //       font-size: 9px;
// //     }
// //     .sig-space { height: 34px; }
// //     .sig-line {
// //       border-top: 1px solid #334155;
// //       padding-top: 3px;
// //       font-weight: 700;
// //       color: #0f172a;
// //       font-size: 9.5px;
// //     }
// //     .sig-sub { font-size: 8px; color: #64748b; }

// //     .footer-note {
// //       margin-top: 8px;
// //       padding-top: 5px;
// //       border-top: 1px solid #e2e8f0;
// //       text-align: center;
// //       font-size: 8px;
// //       color: #64748b;
// //     }

// //     .c-center { text-align: center; }
// //     .c-right { text-align: right; }
// //     .bold { font-weight: 700; }
// //     .mono { font-family: 'Courier New', monospace; }
// //     .text-muted { color: #64748b; }
// //     .text-rose { color: #be123c; }
// //     .text-emerald { color: #047857; }
// //   </style>
// // </head>
// // <body>
// //   <div class="sheet">
// //     <div class="top-accent"></div>

// //     <div class="header-grid">
// //       <div class="company-block">
// //         <div class="company-name">${escapeHtml(companyName)}</div>
// //         <div class="company-meta">
// //           <div>${escapeHtml(companyAddress)}</div>
// //           ${companyContacts ? `<div>${escapeHtml(companyContacts)}</div>` : ""}
// //         </div>
// //       </div>
// //       <div class="invoice-block">
// //         <div class="invoice-title">${escapeHtml(labels.title)}</div>
// //         <div class="invoice-no">${escapeHtml(invoiceNo)}</div>
// //       </div>
// //     </div>

// //     <div class="info-grid">
// //       <div class="bill-to">
// //         <div class="section-eyebrow">${escapeHtml(labels.billTo)}</div>
// //         <div class="customer-name">${escapeHtml(doc.contact?.name || "-")}</div>
// //         ${
// //           doc.contact?.address
// //             ? `<div class="customer-detail">${escapeHtml(
// //                 doc.contact.address
// //               )}</div>`
// //             : ""
// //         }
// //         ${
// //           doc.contact?.phone
// //             ? `<div class="customer-detail">Telp: ${escapeHtml(
// //                 doc.contact.phone
// //               )}</div>`
// //             : ""
// //         }
// //       </div>

// //       <div class="meta-box">
// //         <table class="meta-table">
// //           <tr>
// //             <td>${escapeHtml(labels.invNo)}</td>
// //             <td class="mono">${escapeHtml(invoiceNo)}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.invDate)}</td>
// //             <td>${escapeHtml(formatDateFn(doc.date || doc.due_date))}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.dueDate)}</td>
// //             <td>${escapeHtml(formatDateFn(doc.due_date))}</td>
// //           </tr>
// //           ${
// //             sjNumbers.length > 0
// //               ? `<tr>
// //                   <td>${escapeHtml(labels.deliveryRef)}</td>
// //                   <td class="mono">${escapeHtml(sjNumbers.join(", "))}</td>
// //                 </tr>`
// //               : ""
// //           }
// //         </table>
// //       </div>
// //     </div>

// //     <table class="items">
// //       <thead>
// //         <tr>
// //           <th style="width:24px;" class="c-center">No</th>
// //           <th>${escapeHtml(labels.colDesc)}</th>
// //           <th style="width:68px;" class="c-center">${escapeHtml(labels.colQty)}</th>
// //           <th style="width:86px;" class="c-right">${escapeHtml(
// //             labels.colPrice
// //           )}</th>
// //           <th style="width:74px;" class="c-right">${escapeHtml(
// //             labels.colDisc
// //           )}</th>
// //           <th style="width:40px;" class="c-center">${escapeHtml(
// //             labels.colTax
// //           )}</th>
// //           <th style="width:94px;" class="c-right">${escapeHtml(
// //             labels.colAmount
// //           )}</th>
// //         </tr>
// //       </thead>
// //       <tbody>
// //         ${itemRowsHtml}
// //       </tbody>
// //     </table>

// //     <div class="summary-grid">
// //       <div class="left-col">
// //         <div class="terbilang-box">
// //           <div class="section-eyebrow">${escapeHtml(labels.terbilang)}</div>
// //           <div class="terbilang-text"># ${escapeHtml(
// //             terbilangId(totalAmount)
// //           )} #</div>
// //         </div>
// //       </div>

// //       <div class="totals-box">
// //         <table class="totals-table">
// //           <tr>
// //             <td class="text-muted">${escapeHtml(labels.subtotalBruto)}</td>
// //             <td>${formatRp(brutoSum)}</td>
// //           </tr>
// //           ${
// //             effectiveDisc > 0
// //               ? `<tr>
// //                   <td class="text-muted">${escapeHtml(labels.totalDisc)}</td>
// //                   <td class="text-rose">-${formatRp(effectiveDisc)}</td>
// //                 </tr>`
// //               : ""
// //           }
// //           <tr>
// //             <td class="text-muted">${escapeHtml(labels.dpp)}</td>
// //             <td>${formatRp(dppTotal)}</td>
// //           </tr>
// //           ${
// //             effectiveTax > 0
// //               ? `<tr>
// //                   <td class="text-muted">${escapeHtml(labels.totalTax)}</td>
// //                   <td>${formatRp(effectiveTax)}</td>
// //                 </tr>`
// //               : ""
// //           }
// //           <tr class="grand-row">
// //             <td>${escapeHtml(labels.grandTotal)}</td>
// //             <td>${formatRp(totalAmount)}</td>
// //           </tr>
// //           <tr>
// //             <td class="text-muted">${escapeHtml(labels.paidAmount)}</td>
// //             <td class="text-emerald">${formatRp(paidAmount)}</td>
// //           </tr>
// //           <tr class="balance-row">
// //             <td>${escapeHtml(labels.remainingDue)}</td>
// //             <td>${formatRp(remainingAmount)}</td>
// //           </tr>
// //         </table>
// //       </div>
// //     </div>

// //     <div class="signatures">
// //       <div class="sig-col">
// //         <div>${escapeHtml(labels.receiverSig)}</div>
// //         <div class="sig-space"></div>
// //         <div class="sig-line">${escapeHtml(doc.contact?.name || "Pelanggan")}</div>
// //         <div class="sig-sub">Customer</div>
// //       </div>
// //       <div class="sig-col">
// //         <div>${escapeHtml(labels.senderSig)}</div>
// //         <div class="sig-space"></div>
// //         <div class="sig-line">${escapeHtml(companyName)}</div>
// //         <div class="sig-sub">Finance / Accounting</div>
// //       </div>
// //     </div>

// //     <div class="footer-note">${escapeHtml(labels.footerNote)}</div>
// //   </div>
// // </body>
// // </html>`;
// // };

// // const buildInvoiceHtml = (
// //   doc: SaleDoc,
// //   company: CompanyInfo | null,
// //   labels: InvoicePrintLabels,
// //   formatDateFn: (s?: string | null) => string
// // ): string => {
// //   const companyName = (company?.name || "PT. BERLIAN MANDIRI PERKASA").trim();
// //   const companyAddress = (company?.address || "Surabaya, Jawa Timur").trim();
// //   const companyContacts = [
// //     company?.phone ? `Telp: ${company.phone}` : "",
// //     company?.email ? `Email: ${company.email}` : "",
// //   ]
// //     .filter(Boolean)
// //     .join("  •  ");

// //   const invoiceNo = doc.reference_no || `INV-#${doc.id}`;
// //   const totalAmount = Number(doc.total ?? 0);
// //   const paidAmount = Number(doc.paid_amount ?? 0);
// //   const remainingAmount = Math.max(0, totalAmount - paidAmount);

// //   // NIK / NPWP dinamis di kanan atas
// //   const rawTaxNumber = (doc.contact?.tax_id_number || "").trim();
// //   const taxIdLabel = doc.contact?.tax_id_type === "NIK" ? "NIK" : "NPWP";
// //   const taxIdLine = rawTaxNumber ? `${taxIdLabel}: ${rawTaxNumber}` : "";

// //   let brutoSum = 0;
// //   let discSum = 0;
// //   let taxSum = 0;

// //   const itemRowsHtml = doc.items
// //     .map((item, idx) => {
// //       const qty = Number(item.quantity ?? 0);
// //       const price = Number(item.price ?? 0);
// //       const bruto = qty * price;
// //       const disc = Math.min(bruto, Number(item.discount ?? 0));
// //       const dpp = bruto - disc;
// //       const taxRate = Number(item.tax_rate ?? 0);
// //       const taxAmt =
// //         item.tax_amount !== undefined && item.tax_amount !== null
// //           ? Number(item.tax_amount)
// //           : dpp * (taxRate / 100);
// //       const subTotal = Number(item.sub_total ?? dpp + taxAmt);

// //       brutoSum += bruto;
// //       discSum += disc;
// //       taxSum += taxAmt;

// //       return `
// //         <tr>
// //           <td class="c-center">${idx + 1}</td>
// //           <td>
// //             <span class="item-name">${escapeHtml(
// //               item.product?.name || item.product_sku
// //             )}</span>
// //             <span class="item-sku">(${escapeHtml(item.product_sku)})</span>
// //           </td>
// //           <td class="c-center">${qty.toLocaleString("id-ID")} ${escapeHtml(
// //         item.product?.unit || "Unit"
// //       )}</td>
// //           <td class="c-right">${formatRp(price)}</td>
// //           <td class="c-right">${disc > 0 ? `-${formatRp(disc)}` : "-"}</td>
// //           <td class="c-center">${taxRate > 0 ? `${taxRate}%` : "-"}</td>
// //           <td class="c-right bold">${formatRp(subTotal)}</td>
// //         </tr>`;
// //     })
// //     .join("");

// //   const effectiveDisc =
// //     doc.total_discount !== undefined && doc.total_discount !== null
// //       ? Number(doc.total_discount)
// //       : discSum;
// //   const effectiveTax =
// //     doc.total_tax !== undefined && doc.total_tax !== null
// //       ? Number(doc.total_tax)
// //       : taxSum;
// //   const dppTotal = Math.max(0, totalAmount - effectiveTax);

// //   const sjNumbers = Array.from(
// //     new Set(
// //       (doc.delivery_items ?? [])
// //         .map((d) =>
// //           d.delivery && d.delivery.status !== "Diretur"
// //             ? d.delivery.sj_number
// //             : null
// //         )
// //         .filter((v): v is string => Boolean(v))
// //     )
// //   );

// //   return `<!DOCTYPE html>
// // <html lang="${escapeHtml(labels.lang)}">
// // <head>
// //   <meta charset="UTF-8" />
// //   <title>Invoice - ${escapeHtml(invoiceNo)}</title>
// //   <style>
// //     /* A5 Landscape (210mm x 148mm) — 100% Hitam Putih & Hemat Tinta */
// //     @page { size: 210mm 148mm; margin: 6mm 10mm; }
// //     * { box-sizing: border-box; }
// //     html, body {
// //       width: 100%;
// //       margin: 0;
// //       padding: 0;
// //       background: #ffffff;
// //       color: #000000;
// //     }
// //     body {
// //       font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
// //       font-size: 9.5px;
// //       color: #000000;
// //       line-height: 1.3;
// //     }
// //     .sheet {
// //       width: 100%;
// //       max-width: 190mm;
// //       margin: 0 auto;
// //     }
// //     .header-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 12px;
// //       padding-bottom: 7px;
// //       border-bottom: 1.5px solid #000000;
// //       margin-bottom: 8px;
// //     }
// //     .company-block { max-width: 56%; }
// //     .company-name {
// //       font-size: 13.5px;
// //       font-weight: 800;
// //       color: #000000;
// //       letter-spacing: 0.2px;
// //       margin-bottom: 2px;
// //     }
// //     .company-meta { font-size: 8.5px; color: #000000; line-height: 1.35; }
// //     .invoice-block { text-align: right; max-width: 44%; }
// //     .invoice-title {
// //       font-size: 15px;
// //       font-weight: 900;
// //       color: #000000;
// //       letter-spacing: 0.8px;
// //       margin-bottom: 2px;
// //     }
// //     .invoice-no {
// //       font-family: 'Courier New', monospace;
// //       font-size: 10.5px;
// //       font-weight: 700;
// //       color: #000000;
// //     }
// //     .invoice-tax-id {
// //       font-family: 'Courier New', monospace;
// //       font-size: 9.5px;
// //       font-weight: 700;
// //       color: #000000;
// //       margin-top: 2px;
// //     }

// //     .info-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       gap: 10px;
// //       margin-bottom: 8px;
// //     }
// //     .bill-to {
// //       flex: 1;
// //       background: #ffffff;
// //       border: 1px solid #000000;
// //       padding: 6px 9px;
// //     }
// //     .meta-box {
// //       width: 215px;
// //       background: #ffffff;
// //       border: 1px solid #000000;
// //       padding: 6px 9px;
// //     }
// //     .section-eyebrow {
// //       font-size: 8px;
// //       font-weight: 800;
// //       text-transform: uppercase;
// //       letter-spacing: 0.6px;
// //       color: #000000;
// //       margin-bottom: 2px;
// //     }
// //     .customer-name { font-size: 11px; font-weight: 800; color: #000000; margin-bottom: 1px; }
// //     .customer-detail { font-size: 8.5px; color: #000000; }
// //     table.meta-table { width: 100%; border-collapse: collapse; font-size: 8.5px; }
// //     table.meta-table td { padding: 1.5px 0; vertical-align: top; color: #000000; }
// //     table.meta-table td:first-child { font-weight: 600; width: 46%; }
// //     table.meta-table td:last-child { font-weight: 700; text-align: right; }

// //     table.items {
// //       width: 100%;
// //       border-collapse: collapse;
// //       margin-bottom: 8px;
// //       border: 1px solid #000000;
// //     }
// //     table.items thead th {
// //       background: #ffffff;
// //       color: #000000;
// //       font-size: 8.5px;
// //       font-weight: 800;
// //       text-transform: uppercase;
// //       letter-spacing: 0.3px;
// //       padding: 5px 6px;
// //       border: 1px solid #000000;
// //       border-bottom: 1.5px solid #000000;
// //     }
// //     table.items tbody td {
// //       background: #ffffff;
// //       color: #000000;
// //       padding: 4px 6px;
// //       border: 1px solid #000000;
// //       vertical-align: top;
// //       font-size: 9px;
// //     }
// //     .item-name { font-weight: 700; color: #000000; }
// //     .item-sku { font-size: 8px; color: #000000; font-family: 'Courier New', monospace; margin-left: 4px; }

// //     .summary-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 12px;
// //       margin-bottom: 8px;
// //       page-break-inside: avoid;
// //     }
// //     .left-col { flex: 1; }
// //     .terbilang-box {
// //       background: #ffffff;
// //       border: 1px dashed #000000;
// //       padding: 6px 9px;
// //     }
// //     .terbilang-text {
// //       font-size: 9.5px;
// //       font-weight: 700;
// //       font-style: italic;
// //       color: #000000;
// //     }

// //     .totals-box {
// //       width: 225px;
// //       background: #ffffff;
// //       border: 1px solid #000000;
// //     }
// //     table.totals-table { width: 100%; border-collapse: collapse; font-size: 9px; }
// //     table.totals-table td {
// //       background: #ffffff;
// //       color: #000000;
// //       padding: 3.5px 8px;
// //       border-bottom: 1px solid #000000;
// //     }
// //     table.totals-table tr:last-child td { border-bottom: none; }
// //     table.totals-table td:last-child { text-align: right; font-weight: 700; }
// //     tr.grand-row td {
// //       background: #ffffff;
// //       color: #000000;
// //       font-size: 10.5px;
// //       font-weight: 900;
// //       padding: 5px 8px;
// //       border-top: 1.5px solid #000000;
// //       border-bottom: 1.5px solid #000000;
// //     }
// //     tr.balance-row td {
// //       background: #ffffff;
// //       color: #000000;
// //       font-size: 10px;
// //       font-weight: 800;
// //       padding: 4.5px 8px;
// //       border-top: 1px solid #000000;
// //       border-bottom: none;
// //     }

// //     .signatures {
// //       display: flex;
// //       justify-content: space-between;
// //       margin-top: 10px;
// //       padding-top: 4px;
// //       page-break-inside: avoid;
// //     }
// //     .sig-col {
// //       width: 36%;
// //       text-align: center;
// //       font-size: 9px;
// //       color: #000000;
// //     }
// //     .sig-space { height: 34px; }
// //     .sig-line {
// //       border-top: 1px solid #000000;
// //       padding-top: 3px;
// //       font-weight: 700;
// //       color: #000000;
// //       font-size: 9.5px;
// //     }
// //     .sig-sub { font-size: 8px; color: #000000; }

// //     .footer-note {
// //       margin-top: 8px;
// //       padding-top: 5px;
// //       border-top: 1px solid #000000;
// //       text-align: center;
// //       font-size: 8px;
// //       color: #000000;
// //     }

// //     .c-center { text-align: center; }
// //     .c-right { text-align: right; }
// //     .bold { font-weight: 700; }
// //     .mono { font-family: 'Courier New', monospace; }
// //   </style>
// // </head>
// // <body>
// //   <div class="sheet">
// //     <div class="header-grid">
// //       <div class="company-block">
// //         <div class="company-name">${escapeHtml(companyName)}</div>
// //         <div class="company-meta">
// //           <div>${escapeHtml(companyAddress)}</div>
// //           ${companyContacts ? `<div>${escapeHtml(companyContacts)}</div>` : ""}
// //         </div>
// //       </div>
// //       <div class="invoice-block">
// //         <div class="invoice-title">${escapeHtml(labels.title)}</div>
// //         <div class="invoice-no">${escapeHtml(invoiceNo)}</div>
// //         ${
// //           taxIdLine
// //             ? `<div class="invoice-tax-id">${escapeHtml(taxIdLine)}</div>`
// //             : ""
// //         }
// //       </div>
// //     </div>

// //     <div class="info-grid">
// //       <div class="bill-to">
// //         <div class="section-eyebrow">${escapeHtml(labels.billTo)}</div>
// //         <div class="customer-name">${escapeHtml(doc.contact?.name || "-")}</div>
// //         ${
// //           doc.contact?.address
// //             ? `<div class="customer-detail">${escapeHtml(
// //                 doc.contact.address
// //               )}</div>`
// //             : ""
// //         }
// //         ${
// //           doc.contact?.phone
// //             ? `<div class="customer-detail">Telp: ${escapeHtml(
// //                 doc.contact.phone
// //               )}</div>`
// //             : ""
// //         }
// //       </div>

// //       <div class="meta-box">
// //         <table class="meta-table">
// //           <tr>
// //             <td>${escapeHtml(labels.invNo)}</td>
// //             <td class="mono">${escapeHtml(invoiceNo)}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.invDate)}</td>
// //             <td>${escapeHtml(formatDateFn(doc.date || doc.due_date))}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.dueDate)}</td>
// //             <td>${escapeHtml(formatDateFn(doc.due_date))}</td>
// //           </tr>
// //           ${
// //             sjNumbers.length > 0
// //               ? `<tr>
// //                   <td>${escapeHtml(labels.deliveryRef)}</td>
// //                   <td class="mono">${escapeHtml(sjNumbers.join(", "))}</td>
// //                 </tr>`
// //               : ""
// //           }
// //         </table>
// //       </div>
// //     </div>

// //     <table class="items">
// //       <thead>
// //         <tr>
// //           <th style="width:24px;" class="c-center">No</th>
// //           <th>${escapeHtml(labels.colDesc)}</th>
// //           <th style="width:68px;" class="c-center">${escapeHtml(labels.colQty)}</th>
// //           <th style="width:86px;" class="c-right">${escapeHtml(
// //             labels.colPrice
// //           )}</th>
// //           <th style="width:74px;" class="c-right">${escapeHtml(
// //             labels.colDisc
// //           )}</th>
// //           <th style="width:40px;" class="c-center">${escapeHtml(
// //             labels.colTax
// //           )}</th>
// //           <th style="width:94px;" class="c-right">${escapeHtml(
// //             labels.colAmount
// //           )}</th>
// //         </tr>
// //       </thead>
// //       <tbody>
// //         ${itemRowsHtml}
// //       </tbody>
// //     </table>

// //     <div class="summary-grid">
// //       <div class="left-col">
// //         <div class="terbilang-box">
// //           <div class="section-eyebrow">${escapeHtml(labels.terbilang)}</div>
// //           <div class="terbilang-text"># ${escapeHtml(
// //             terbilangId(totalAmount)
// //           )} #</div>
// //         </div>
// //       </div>

// //       <div class="totals-box">
// //         <table class="totals-table">
// //           <tr>
// //             <td>${escapeHtml(labels.subtotalBruto)}</td>
// //             <td>${formatRp(brutoSum)}</td>
// //           </tr>
// //           ${
// //             effectiveDisc > 0
// //               ? `<tr>
// //                   <td>${escapeHtml(labels.totalDisc)}</td>
// //                   <td>-${formatRp(effectiveDisc)}</td>
// //                 </tr>`
// //               : ""
// //           }
// //           <tr>
// //             <td>${escapeHtml(labels.dpp)}</td>
// //             <td>${formatRp(dppTotal)}</td>
// //           </tr>
// //           ${
// //             effectiveTax > 0
// //               ? `<tr>
// //                   <td>${escapeHtml(labels.totalTax)}</td>
// //                   <td>${formatRp(effectiveTax)}</td>
// //                 </tr>`
// //               : ""
// //           }
// //           <tr class="grand-row">
// //             <td>${escapeHtml(labels.grandTotal)}</td>
// //             <td>${formatRp(totalAmount)}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.paidAmount)}</td>
// //             <td>${formatRp(paidAmount)}</td>
// //           </tr>
// //           <tr class="balance-row">
// //             <td>${escapeHtml(labels.remainingDue)}</td>
// //             <td>${formatRp(remainingAmount)}</td>
// //           </tr>
// //         </table>
// //       </div>
// //     </div>

// //     <div class="signatures">
// //       <div class="sig-col">
// //         <div>${escapeHtml(labels.receiverSig)}</div>
// //         <div class="sig-space"></div>
// //         <div class="sig-line">${escapeHtml(doc.contact?.name || "Pelanggan")}</div>
// //         <div class="sig-sub">Customer</div>
// //       </div>
// //       <div class="sig-col">
// //         <div>${escapeHtml(labels.senderSig)}</div>
// //         <div class="sig-space"></div>
// //         <div class="sig-line">${escapeHtml(companyName)}</div>
// //         <div class="sig-sub">Finance / Accounting</div>
// //       </div>
// //     </div>

// //     <div class="footer-note">${escapeHtml(labels.footerNote)}</div>
// //   </div>
// // </body>
// // </html>`;
// // };

// // const buildInvoiceHtml = (
// //   doc: SaleDoc,
// //   company: CompanyInfo | null,
// //   labels: InvoicePrintLabels,
// //   formatDateFn: (s?: string | null) => string
// // ): string => {
// //   const companyName = (company?.name || "PT. BERLIAN MANDIRI PERKASA").trim();
// //   const companyAddress = (company?.address || "Surabaya, Jawa Timur").trim();
// //   const companyContacts = [
// //     company?.phone ? `Telp: ${company.phone}` : "",
// //     company?.email ? `Email: ${company.email}` : "",
// //   ]
// //     .filter(Boolean)
// //     .join("  •  ");

// //   const invoiceNo = doc.reference_no || `INV-#${doc.id}`;
// //   const totalAmount = Number(doc.total ?? 0);
// //   const paidAmount = Number(doc.paid_amount ?? 0);
// //   const remainingAmount = Math.max(0, totalAmount - paidAmount);

// //   // NIK / NPWP dinamis di kolom Ditagihkan Kepada
// //   const rawTaxNumber = (doc.contact?.tax_id_number || "").trim();
// //   const taxIdLabel = doc.contact?.tax_id_type === "NIK" ? "NIK" : "NPWP";
// //   const taxIdLine = rawTaxNumber ? `${taxIdLabel}: ${rawTaxNumber}` : "";

// //   let brutoSum = 0;
// //   let discSum = 0;
// //   let taxSum = 0;

// //   const itemRowsHtml = doc.items
// //     .map((item, idx) => {
// //       const qty = Number(item.quantity ?? 0);
// //       const price = Number(item.price ?? 0);
// //       const bruto = qty * price;
// //       const disc = Math.min(bruto, Number(item.discount ?? 0));
// //       const dpp = bruto - disc;
// //       const taxRate = Number(item.tax_rate ?? 0);
// //       const taxAmt =
// //         item.tax_amount !== undefined && item.tax_amount !== null
// //           ? Number(item.tax_amount)
// //           : dpp * (taxRate / 100);
// //       const subTotal = Number(item.sub_total ?? dpp + taxAmt);

// //       brutoSum += bruto;
// //       discSum += disc;
// //       taxSum += taxAmt;

// //       return `
// //         <tr>
// //           <td class="c-center">${idx + 1}</td>
// //           <td>
// //             <span class="item-name">${escapeHtml(
// //               item.product?.name || item.product_sku
// //             )}</span>
// //             <span class="item-sku">(${escapeHtml(item.product_sku)})</span>
// //           </td>
// //           <td class="c-center">${qty.toLocaleString("id-ID")} ${escapeHtml(
// //         item.product?.unit || "Unit"
// //       )}</td>
// //           <td class="c-right">${formatRp(price)}</td>
// //           <td class="c-right">${disc > 0 ? `-${formatRp(disc)}` : "-"}</td>
// //           <td class="c-center">${taxRate > 0 ? `${taxRate}%` : "-"}</td>
// //           <td class="c-right bold">${formatRp(subTotal)}</td>
// //         </tr>`;
// //     })
// //     .join("");

// //   const effectiveDisc =
// //     doc.total_discount !== undefined && doc.total_discount !== null
// //       ? Number(doc.total_discount)
// //       : discSum;
// //   const effectiveTax =
// //     doc.total_tax !== undefined && doc.total_tax !== null
// //       ? Number(doc.total_tax)
// //       : taxSum;
// //   const dppTotal = Math.max(0, totalAmount - effectiveTax);

// //   const sjNumbers = Array.from(
// //     new Set(
// //       (doc.delivery_items ?? [])
// //         .map((d) =>
// //           d.delivery && d.delivery.status !== "Diretur"
// //             ? d.delivery.sj_number
// //             : null
// //         )
// //         .filter((v): v is string => Boolean(v))
// //     )
// //   );

// //   return `<!DOCTYPE html>
// // <html lang="${escapeHtml(labels.lang)}">
// // <head>
// //   <meta charset="UTF-8" />
// //   <title>Invoice - ${escapeHtml(invoiceNo)}</title>
// //   <style>
// //     /* A5 Landscape (210mm x 148mm) — 100% Hitam Putih & Hemat Tinta */
// //     @page { size: 210mm 148mm; margin: 6mm 10mm; }
// //     * { box-sizing: border-box; }
// //     html, body {
// //       width: 100%;
// //       margin: 0;
// //       padding: 0;
// //       background: #ffffff;
// //       color: #000000;
// //     }
// //     body {
// //       font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
// //       font-size: 9.5px;
// //       color: #000000;
// //       line-height: 1.3;
// //     }
// //     .sheet {
// //       width: 100%;
// //       max-width: 190mm;
// //       margin: 0 auto;
// //     }
// //     .header-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 12px;
// //       padding-bottom: 7px;
// //       border-bottom: 1.5px solid #000000;
// //       margin-bottom: 8px;
// //     }
// //     .company-block { max-width: 56%; }
// //     .company-name {
// //       font-size: 13.5px;
// //       font-weight: 800;
// //       color: #000000;
// //       letter-spacing: 0.2px;
// //       margin-bottom: 2px;
// //     }
// //     .company-meta { font-size: 8.5px; color: #000000; line-height: 1.35; }
// //     .invoice-block { text-align: right; max-width: 44%; }
// //     .invoice-title {
// //       font-size: 15px;
// //       font-weight: 900;
// //       color: #000000;
// //       letter-spacing: 0.8px;
// //       margin-bottom: 2px;
// //     }
// //     .invoice-no {
// //       font-family: 'Courier New', monospace;
// //       font-size: 10.5px;
// //       font-weight: 700;
// //       color: #000000;
// //     }

// //     .info-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       gap: 10px;
// //       margin-bottom: 8px;
// //     }
// //     .bill-to {
// //       flex: 1;
// //       background: #ffffff;
// //       border: 1px solid #000000;
// //       padding: 6px 9px;
// //     }
// //     .meta-box {
// //       width: 215px;
// //       background: #ffffff;
// //       border: 1px solid #000000;
// //       padding: 6px 9px;
// //     }
// //     .section-eyebrow {
// //       font-size: 8px;
// //       font-weight: 800;
// //       text-transform: uppercase;
// //       letter-spacing: 0.6px;
// //       color: #000000;
// //       margin-bottom: 2px;
// //     }
// //     .customer-name { font-size: 11px; font-weight: 800; color: #000000; margin-bottom: 1px; }
// //     .customer-tax-id {
// //       font-family: 'Courier New', monospace;
// //       font-size: 8.5px;
// //       font-weight: 700;
// //       color: #000000;
// //       margin-bottom: 1.5px;
// //     }
// //     .customer-detail { font-size: 8.5px; color: #000000; }
// //     table.meta-table { width: 100%; border-collapse: collapse; font-size: 8.5px; }
// //     table.meta-table td { padding: 1.5px 0; vertical-align: top; color: #000000; }
// //     table.meta-table td:first-child { font-weight: 600; width: 46%; }
// //     table.meta-table td:last-child { font-weight: 700; text-align: right; }

// //     table.items {
// //       width: 100%;
// //       border-collapse: collapse;
// //       margin-bottom: 8px;
// //       border: 1px solid #000000;
// //     }
// //     table.items thead th {
// //       background: #ffffff;
// //       color: #000000;
// //       font-size: 8.5px;
// //       font-weight: 800;
// //       text-transform: uppercase;
// //       letter-spacing: 0.3px;
// //       padding: 5px 6px;
// //       border: 1px solid #000000;
// //       border-bottom: 1.5px solid #000000;
// //     }
// //     table.items tbody td {
// //       background: #ffffff;
// //       color: #000000;
// //       padding: 4px 6px;
// //       border: 1px solid #000000;
// //       vertical-align: top;
// //       font-size: 9px;
// //     }
// //     .item-name { font-weight: 700; color: #000000; }
// //     .item-sku { font-size: 8px; color: #000000; font-family: 'Courier New', monospace; margin-left: 4px; }

// //     .summary-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 12px;
// //       margin-bottom: 8px;
// //       page-break-inside: avoid;
// //     }
// //     .left-col { flex: 1; }
// //     .terbilang-box {
// //       background: #ffffff;
// //       border: 1px dashed #000000;
// //       padding: 6px 9px;
// //     }
// //     .terbilang-text {
// //       font-size: 9.5px;
// //       font-weight: 700;
// //       font-style: italic;
// //       color: #000000;
// //     }

// //     .totals-box {
// //       width: 225px;
// //       background: #ffffff;
// //       border: 1px solid #000000;
// //     }
// //     table.totals-table { width: 100%; border-collapse: collapse; font-size: 9px; }
// //     table.totals-table td {
// //       background: #ffffff;
// //       color: #000000;
// //       padding: 3.5px 8px;
// //       border-bottom: 1px solid #000000;
// //     }
// //     table.totals-table tr:last-child td { border-bottom: none; }
// //     table.totals-table td:last-child { text-align: right; font-weight: 700; }
// //     tr.grand-row td {
// //       background: #ffffff;
// //       color: #000000;
// //       font-size: 10.5px;
// //       font-weight: 900;
// //       padding: 5px 8px;
// //       border-top: 1.5px solid #000000;
// //       border-bottom: 1.5px solid #000000;
// //     }
// //     tr.balance-row td {
// //       background: #ffffff;
// //       color: #000000;
// //       font-size: 10px;
// //       font-weight: 800;
// //       padding: 4.5px 8px;
// //       border-top: 1px solid #000000;
// //       border-bottom: none;
// //     }

// //     .signatures {
// //       display: flex;
// //       justify-content: space-between;
// //       margin-top: 10px;
// //       padding-top: 4px;
// //       page-break-inside: avoid;
// //     }
// //     .sig-col {
// //       width: 36%;
// //       text-align: center;
// //       font-size: 9px;
// //       color: #000000;
// //     }
// //     .sig-space { height: 34px; }
// //     .sig-line {
// //       border-top: 1px solid #000000;
// //       padding-top: 3px;
// //       font-weight: 700;
// //       color: #000000;
// //       font-size: 9.5px;
// //     }
// //     .sig-sub { font-size: 8px; color: #000000; }

// //     .footer-note {
// //       margin-top: 8px;
// //       padding-top: 5px;
// //       border-top: 1px solid #000000;
// //       text-align: center;
// //       font-size: 8px;
// //       color: #000000;
// //     }

// //     .c-center { text-align: center; }
// //     .c-right { text-align: right; }
// //     .bold { font-weight: 700; }
// //     .mono { font-family: 'Courier New', monospace; }
// //   </style>
// // </head>
// // <body>
// //   <div class="sheet">
// //     <div class="header-grid">
// //       <div class="company-block">
// //         <div class="company-name">${escapeHtml(companyName)}</div>
// //         <div class="company-meta">
// //           <div>${escapeHtml(companyAddress)}</div>
// //           ${companyContacts ? `<div>${escapeHtml(companyContacts)}</div>` : ""}
// //         </div>
// //       </div>
// //       <div class="invoice-block">
// //         <div class="invoice-title">${escapeHtml(labels.title)}</div>
// //         <div class="invoice-no">${escapeHtml(invoiceNo)}</div>
// //       </div>
// //     </div>

// //     <div class="info-grid">
// //       <div class="bill-to">
// //         <div class="section-eyebrow">${escapeHtml(labels.billTo)}</div>
// //         <div class="customer-name">${escapeHtml(doc.contact?.name || "-")}</div>
// //         ${
// //           taxIdLine
// //             ? `<div class="customer-tax-id">${escapeHtml(taxIdLine)}</div>`
// //             : ""
// //         }
// //         ${
// //           doc.contact?.address
// //             ? `<div class="customer-detail">${escapeHtml(
// //                 doc.contact.address
// //               )}</div>`
// //             : ""
// //         }
// //         ${
// //           doc.contact?.phone
// //             ? `<div class="customer-detail">Telp: ${escapeHtml(
// //                 doc.contact.phone
// //               )}</div>`
// //             : ""
// //         }
// //       </div>

// //       <div class="meta-box">
// //         <table class="meta-table">
// //           <tr>
// //             <td>${escapeHtml(labels.invNo)}</td>
// //             <td class="mono">${escapeHtml(invoiceNo)}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.invDate)}</td>
// //             <td>${escapeHtml(formatDateFn(doc.date || doc.due_date))}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.dueDate)}</td>
// //             <td>${escapeHtml(formatDateFn(doc.due_date))}</td>
// //           </tr>
// //           ${
// //             sjNumbers.length > 0
// //               ? `<tr>
// //                   <td>${escapeHtml(labels.deliveryRef)}</td>
// //                   <td class="mono">${escapeHtml(sjNumbers.join(", "))}</td>
// //                 </tr>`
// //               : ""
// //           }
// //         </table>
// //       </div>
// //     </div>

// //     <table class="items">
// //       <thead>
// //         <tr>
// //           <th style="width:24px;" class="c-center">No</th>
// //           <th>${escapeHtml(labels.colDesc)}</th>
// //           <th style="width:68px;" class="c-center">${escapeHtml(labels.colQty)}</th>
// //           <th style="width:86px;" class="c-right">${escapeHtml(
// //             labels.colPrice
// //           )}</th>
// //           <th style="width:74px;" class="c-right">${escapeHtml(
// //             labels.colDisc
// //           )}</th>
// //           <th style="width:40px;" class="c-center">${escapeHtml(
// //             labels.colTax
// //           )}</th>
// //           <th style="width:94px;" class="c-right">${escapeHtml(
// //             labels.colAmount
// //           )}</th>
// //         </tr>
// //       </thead>
// //       <tbody>
// //         ${itemRowsHtml}
// //       </tbody>
// //     </table>

// //     <div class="summary-grid">
// //       <div class="left-col">
// //         <div class="terbilang-box">
// //           <div class="section-eyebrow">${escapeHtml(labels.terbilang)}</div>
// //           <div class="terbilang-text"># ${escapeHtml(
// //             terbilangId(totalAmount)
// //           )} #</div>
// //         </div>
// //       </div>

// //       <div class="totals-box">
// //         <table class="totals-table">
// //           <tr>
// //             <td>${escapeHtml(labels.subtotalBruto)}</td>
// //             <td>${formatRp(brutoSum)}</td>
// //           </tr>
// //           ${
// //             effectiveDisc > 0
// //               ? `<tr>
// //                   <td>${escapeHtml(labels.totalDisc)}</td>
// //                   <td>-${formatRp(effectiveDisc)}</td>
// //                 </tr>`
// //               : ""
// //           }
// //           <tr>
// //             <td>${escapeHtml(labels.dpp)}</td>
// //             <td>${formatRp(dppTotal)}</td>
// //           </tr>
// //           ${
// //             effectiveTax > 0
// //               ? `<tr>
// //                   <td>${escapeHtml(labels.totalTax)}</td>
// //                   <td>${formatRp(effectiveTax)}</td>
// //                 </tr>`
// //               : ""
// //           }
// //           <tr class="grand-row">
// //             <td>${escapeHtml(labels.grandTotal)}</td>
// //             <td>${formatRp(totalAmount)}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.paidAmount)}</td>
// //             <td>${formatRp(paidAmount)}</td>
// //           </tr>
// //           <tr class="balance-row">
// //             <td>${escapeHtml(labels.remainingDue)}</td>
// //             <td>${formatRp(remainingAmount)}</td>
// //           </tr>
// //         </table>
// //       </div>
// //     </div>

// //     <div class="signatures">
// //       <div class="sig-col">
// //         <div>${escapeHtml(labels.receiverSig)}</div>
// //         <div class="sig-space"></div>
// //         <div class="sig-line">${escapeHtml(doc.contact?.name || "Pelanggan")}</div>
// //         <div class="sig-sub">Customer</div>
// //       </div>
// //       <div class="sig-col">
// //         <div>${escapeHtml(labels.senderSig)}</div>
// //         <div class="sig-space"></div>
// //         <div class="sig-line">${escapeHtml(companyName)}</div>
// //         <div class="sig-sub">Finance / Accounting</div>
// //       </div>
// //     </div>

// //     <div class="footer-note">${escapeHtml(labels.footerNote)}</div>
// //   </div>
// // </body>
// // </html>`;
// // };

// // const buildInvoiceHtml = (
// //   doc: SaleDoc,
// //   company: CompanyInfo | null,
// //   labels: InvoicePrintLabels,
// //   formatDateFn: (s?: string | null) => string
// // ): string => {
// //   const companyName = (company?.name || "PT. BERLIAN MANDIRI PERKASA").trim();
// //   const companyAddress = (company?.address || "Surabaya, Jawa Timur").trim();
// //   const companyContacts = [
// //     company?.phone ? `Telp: ${company.phone}` : "",
// //     company?.email ? `Email: ${company.email}` : "",
// //   ]
// //     .filter(Boolean)
// //     .join("  •  ");

// //   const invoiceNo = toInvoiceNo(doc);
// //   const totalAmount = Number(doc.total ?? 0);
// //   const paidAmount = Number(doc.paid_amount ?? 0);
// //   const remainingAmount = Math.max(0, totalAmount - paidAmount);

// //   // NIK / NPWP dinamis di kolom Ditagihkan Kepada
// //   const rawTaxNumber = (doc.contact?.tax_id_number || "").trim();
// //   const taxIdLabel = doc.contact?.tax_id_type === "NIK" ? "NIK" : "NPWP";
// //   const taxIdLine = rawTaxNumber ? `${taxIdLabel}: ${rawTaxNumber}` : "";

// //   let brutoSum = 0;
// //   let discSum = 0;
// //   let taxSum = 0;

// //   const itemRowsHtml = doc.items
// //     .map((item, idx) => {
// //       const qty = Number(item.quantity ?? 0);
// //       const price = Number(item.price ?? 0);
// //       const bruto = qty * price;
// //       const disc = Math.min(bruto, Number(item.discount ?? 0));
// //       const dpp = bruto - disc;
// //       const taxRate = Number(item.tax_rate ?? 0);
// //       const taxAmt =
// //         item.tax_amount !== undefined && item.tax_amount !== null
// //           ? Number(item.tax_amount)
// //           : dpp * (taxRate / 100);
// //       const subTotal = Number(item.sub_total ?? dpp + taxAmt);

// //       brutoSum += bruto;
// //       discSum += disc;
// //       taxSum += taxAmt;

// //       return `
// //         <tr>
// //           <td class="c-center">${idx + 1}</td>
// //           <td>
// //             <span class="item-name">${escapeHtml(
// //         item.product?.name || item.product_sku
// //       )}</span>
// //             <span class="item-sku">(${escapeHtml(item.product_sku)})</span>
// //           </td>
// //           <td class="c-center">${qty.toLocaleString("id-ID")} ${escapeHtml(
// //         item.product?.unit || "Unit"
// //       )}</td>
// //           <td class="c-right">${formatRp(price)}</td>
// //           <td class="c-right">${disc > 0 ? `-${formatRp(disc)}` : "-"}</td>
// //           <td class="c-center">${taxRate > 0 ? `${taxRate}%` : "-"}</td>
// //           <td class="c-right bold">${formatRp(subTotal)}</td>
// //         </tr>`;
// //     })
// //     .join("");

// //   const effectiveDisc =
// //     doc.total_discount !== undefined && doc.total_discount !== null
// //       ? Number(doc.total_discount)
// //       : discSum;
// //   const effectiveTax =
// //     doc.total_tax !== undefined && doc.total_tax !== null
// //       ? Number(doc.total_tax)
// //       : taxSum;
// //   const dppTotal = Math.max(0, totalAmount - effectiveTax);

// //   const sjNumbers = Array.from(
// //     new Set(
// //       (doc.delivery_items ?? [])
// //         .map((d) =>
// //           d.delivery && d.delivery.status !== "Diretur"
// //             ? d.delivery.sj_number
// //             : null
// //         )
// //         .filter((v): v is string => Boolean(v))
// //     )
// //   );

// //   return `<!DOCTYPE html>
// // <html lang="${escapeHtml(labels.lang)}">
// // <head>
// //   <meta charset="UTF-8" />
// //   <title>Invoice - ${escapeHtml(invoiceNo)}</title>
// //   <style>
// //     /* A5 Landscape (210mm x 148mm) — 100% Hitam Putih, Hemat Tinta & Font Lebih Besar */
// //     @page { size: 210mm 148mm; margin: 5mm 8mm; }
// //     * { box-sizing: border-box; }
// //     html, body {
// //       width: 100%;
// //       margin: 0;
// //       padding: 0;
// //       background: #ffffff;
// //       color: #000000;
// //     }
// //     body {
// //       font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
// //       font-size: 11.5px;
// //       color: #000000;
// //       line-height: 1.35;
// //     }
// //     .sheet {
// //       width: 100%;
// //       max-width: 194mm;
// //       margin: 0 auto;
// //     }
// //     .header-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 12px;
// //       padding-bottom: 6px;
// //       border-bottom: 1.5px solid #000000;
// //       margin-bottom: 8px;
// //     }
// //     .company-block { max-width: 56%; }
// //     .company-name {
// //       font-size: 16px;
// //       font-weight: 800;
// //       color: #000000;
// //       letter-spacing: 0.2px;
// //       margin-bottom: 2px;
// //     }
// //     .company-meta { font-size: 10.5px; color: #000000; line-height: 1.35; }
// //     .invoice-block { text-align: right; max-width: 44%; }
// //     .invoice-title {
// //       font-size: 18px;
// //       font-weight: 900;
// //       color: #000000;
// //       letter-spacing: 0.8px;
// //       margin-bottom: 2px;
// //     }
// //     .invoice-no {
// //       font-family: 'Courier New', monospace;
// //       font-size: 12.5px;
// //       font-weight: 700;
// //       color: #000000;
// //     }

// //     .info-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       gap: 10px;
// //       margin-bottom: 8px;
// //     }
// //     .bill-to {
// //       flex: 1;
// //       background: #ffffff;
// //       border: 1px solid #000000;
// //       padding: 6px 10px;
// //     }
// //     .meta-box {
// //       width: 255px;
// //       background: #ffffff;
// //       border: 1px solid #000000;
// //       padding: 6px 10px;
// //     }
// //     .section-eyebrow {
// //       font-size: 9.5px;
// //       font-weight: 800;
// //       text-transform: uppercase;
// //       letter-spacing: 0.6px;
// //       color: #000000;
// //       margin-bottom: 2px;
// //     }
// //     .customer-name { font-size: 13px; font-weight: 800; color: #000000; margin-bottom: 1px; }
// //     .customer-tax-id {
// //       font-family: 'Courier New', monospace;
// //       font-size: 10.5px;
// //       font-weight: 700;
// //       color: #000000;
// //       margin-bottom: 2px;
// //     }
// //     .customer-detail { font-size: 10.5px; color: #000000; }
// //     table.meta-table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
// //     table.meta-table td { padding: 1.5px 0; vertical-align: top; color: #000000; }
// //     table.meta-table td:first-child { font-weight: 600; width: 42%; }
// //     table.meta-table td:last-child { font-weight: 700; text-align: right; }

// //     table.items {
// //       width: 100%;
// //       border-collapse: collapse;
// //       margin-bottom: 8px;
// //       border: 1px solid #000000;
// //     }
// //     table.items thead th {
// //       background: #ffffff;
// //       color: #000000;
// //       font-size: 10.5px;
// //       font-weight: 800;
// //       text-transform: uppercase;
// //       letter-spacing: 0.3px;
// //       padding: 5.5px 6px;
// //       border: 1px solid #000000;
// //       border-bottom: 1.5px solid #000000;
// //     }
// //     table.items tbody td {
// //       background: #ffffff;
// //       color: #000000;
// //       padding: 5px 6px;
// //       border: 1px solid #000000;
// //       vertical-align: top;
// //       font-size: 11px;
// //     }
// //     .item-name { font-weight: 700; color: #000000; }
// //     .item-sku { font-size: 9.5px; color: #000000; font-family: 'Courier New', monospace; margin-left: 4px; }

// //     .summary-grid {
// //       display: flex;
// //       justify-content: space-between;
// //       align-items: flex-start;
// //       gap: 12px;
// //       margin-bottom: 8px;
// //       page-break-inside: avoid;
// //     }
// //     .left-col { flex: 1; }
// //     .terbilang-box {
// //       background: #ffffff;
// //       border: 1px dashed #000000;
// //       padding: 7px 10px;
// //     }
// //     .terbilang-text {
// //       font-size: 11px;
// //       font-weight: 700;
// //       font-style: italic;
// //       color: #000000;
// //     }

// //     .totals-box {
// //       width: 265px;
// //       background: #ffffff;
// //       border: 1px solid #000000;
// //     }
// //     table.totals-table { width: 100%; border-collapse: collapse; font-size: 11px; }
// //     table.totals-table td {
// //       background: #ffffff;
// //       color: #000000;
// //       padding: 4px 8px;
// //       border-bottom: 1px solid #000000;
// //     }
// //     table.totals-table tr:last-child td { border-bottom: none; }
// //     table.totals-table td:last-child { text-align: right; font-weight: 700; white-space: nowrap; }
// //     tr.grand-row td {
// //       background: #ffffff;
// //       color: #000000;
// //       font-size: 12.5px;
// //       font-weight: 900;
// //       padding: 5.5px 8px;
// //       border-top: 1.5px solid #000000;
// //       border-bottom: 1.5px solid #000000;
// //     }
// //     tr.balance-row td {
// //       background: #ffffff;
// //       color: #000000;
// //       font-size: 12px;
// //       font-weight: 800;
// //       padding: 5px 8px;
// //       border-top: 1px solid #000000;
// //       border-bottom: none;
// //     }

// //     .signatures {
// //       display: flex;
// //       justify-content: space-between;
// //       margin-top: 10px;
// //       padding-top: 4px;
// //       page-break-inside: avoid;
// //     }
// //     .sig-col {
// //       width: 38%;
// //       text-align: center;
// //       font-size: 11px;
// //       color: #000000;
// //     }
// //     .sig-space { height: 34px; }
// //     .sig-line {
// //       border-top: 1px solid #000000;
// //       padding-top: 3px;
// //       font-weight: 700;
// //       color: #000000;
// //       font-size: 11.5px;
// //     }
// //     .sig-sub { font-size: 9.5px; color: #000000; }

// //     .footer-note {
// //       margin-top: 8px;
// //       padding-top: 5px;
// //       border-top: 1px solid #000000;
// //       text-align: center;
// //       font-size: 9.5px;
// //       color: #000000;
// //     }

// //     .c-center { text-align: center; }
// //     .c-right { text-align: right; }
// //     .bold { font-weight: 700; }
// //     .mono { font-family: 'Courier New', monospace; }
// //   </style>
// // </head>
// // <body>
// //   <div class="sheet">
// //     <div class="header-grid">
// //       <div class="company-block">
// //         <div class="company-name">${escapeHtml(companyName)}</div>
// //         <div class="company-meta">
// //           <div>${escapeHtml(companyAddress)}</div>
// //           ${companyContacts ? `<div>${escapeHtml(companyContacts)}</div>` : ""}
// //         </div>
// //       </div>
// //       <div class="invoice-block">
// //         <div class="invoice-title">${escapeHtml(labels.title)}</div>
// //         <div class="invoice-no">${escapeHtml(invoiceNo)}</div>
// //       </div>
// //     </div>

// //     <div class="info-grid">
// //       <div class="bill-to">
// //         <div class="section-eyebrow">${escapeHtml(labels.billTo)}</div>
// //         <div class="customer-name">${escapeHtml(doc.contact?.name || "-")}</div>
// //         ${taxIdLine
// //       ? `<div class="customer-tax-id">${escapeHtml(taxIdLine)}</div>`
// //       : ""
// //     }
// //         ${doc.contact?.address
// //       ? `<div class="customer-detail">${escapeHtml(
// //         doc.contact.address
// //       )}</div>`
// //       : ""
// //     }
// //         ${doc.contact?.phone
// //       ? `<div class="customer-detail">Telp: ${escapeHtml(
// //         doc.contact.phone
// //       )}</div>`
// //       : ""
// //     }
// //       </div>

// //       <div class="meta-box">
// //         <table class="meta-table">
// //           <tr>
// //             <td>${escapeHtml(labels.invNo)}</td>
// //             <td class="mono">${escapeHtml(invoiceNo)}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.invDate)}</td>
// //             <td>${escapeHtml(formatDateFn(doc.date || doc.due_date))}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.dueDate)}</td>
// //             <td>${escapeHtml(formatDateFn(doc.due_date))}</td>
// //           </tr>
// //           ${sjNumbers.length > 0
// //       ? `<tr>
// //                   <td>${escapeHtml(labels.deliveryRef)}</td>
// //                   <td class="mono">${escapeHtml(sjNumbers.join(", "))}</td>
// //                 </tr>`
// //       : ""
// //     }
// //         </table>
// //       </div>
// //     </div>

// //     <table class="items">
// //       <thead>
// //         <tr>
// //           <th style="width:28px;" class="c-center">No</th>
// //           <th>${escapeHtml(labels.colDesc)}</th>
// //           <th style="width:76px;" class="c-center">${escapeHtml(labels.colQty)}</th>
// //           <th style="width:98px;" class="c-right">${escapeHtml(
// //       labels.colPrice
// //     )}</th>
// //           <th style="width:84px;" class="c-right">${escapeHtml(
// //       labels.colDisc
// //     )}</th>
// //           <th style="width:44px;" class="c-center">${escapeHtml(
// //       labels.colTax
// //     )}</th>
// //           <th style="width:110px;" class="c-right">${escapeHtml(
// //       labels.colAmount
// //     )}</th>
// //         </tr>
// //       </thead>
// //       <tbody>
// //         ${itemRowsHtml}
// //       </tbody>
// //     </table>

// //     <div class="summary-grid">
// //       <div class="left-col">
// //         <div class="terbilang-box">
// //           <div class="section-eyebrow">${escapeHtml(labels.terbilang)}</div>
// //           <div class="terbilang-text"># ${escapeHtml(
// //       terbilangId(totalAmount)
// //     )} #</div>
// //         </div>
// //       </div>

// //       <div class="totals-box">
// //         <table class="totals-table">
// //           <tr>
// //             <td>${escapeHtml(labels.subtotalBruto)}</td>
// //             <td>${formatRp(brutoSum)}</td>
// //           </tr>
// //           ${effectiveDisc > 0
// //       ? `<tr>
// //                   <td>${escapeHtml(labels.totalDisc)}</td>
// //                   <td>-${formatRp(effectiveDisc)}</td>
// //                 </tr>`
// //       : ""
// //     }
// //           <tr>
// //             <td>${escapeHtml(labels.dpp)}</td>
// //             <td>${formatRp(dppTotal)}</td>
// //           </tr>
// //           ${effectiveTax > 0
// //       ? `<tr>
// //                   <td>${escapeHtml(labels.totalTax)}</td>
// //                   <td>${formatRp(effectiveTax)}</td>
// //                 </tr>`
// //       : ""
// //     }
// //           <tr class="grand-row">
// //             <td>${escapeHtml(labels.grandTotal)}</td>
// //             <td>${formatRp(totalAmount)}</td>
// //           </tr>
// //           <tr>
// //             <td>${escapeHtml(labels.paidAmount)}</td>
// //             <td>${formatRp(paidAmount)}</td>
// //           </tr>
// //           <tr class="balance-row">
// //             <td>${escapeHtml(labels.remainingDue)}</td>
// //             <td>${formatRp(remainingAmount)}</td>
// //           </tr>
// //         </table>
// //       </div>
// //     </div>

// //     <div class="signatures">
// //       <div class="sig-col">
// //         <div>${escapeHtml(labels.receiverSig)}</div>
// //         <div class="sig-space"></div>
// //         <div class="sig-line">${escapeHtml(doc.contact?.name || "Pelanggan")}</div>
// //         <div class="sig-sub">Customer</div>
// //       </div>
// //       <div class="sig-col">
// //         <div>${escapeHtml(labels.senderSig)}</div>
// //         <div class="sig-space"></div>
// //         <div class="sig-line">${escapeHtml(companyName)}</div>
// //         <div class="sig-sub">Finance / Accounting</div>
// //       </div>
// //     </div>

// //     <div class="footer-note">${escapeHtml(labels.footerNote)}</div>
// //   </div>
// // </body>
// // </html>`;
// // };

// const buildInvoiceHtml = (
//   doc: SaleDoc,
//   company: CompanyInfo | null,
//   labels: InvoicePrintLabels,
//   formatDateFn: (s?: string | null) => string
// ): string => {
//   const companyName = (company?.name || "PT. BERLIAN MANDIRI PERKASA").trim();
//   const companyAddress = (company?.address || "Surabaya, Jawa Timur").trim();
//   const companyContacts = [
//     company?.phone ? `Telp: ${company.phone}` : "",
//     company?.email ? `Email: ${company.email}` : "",
//   ]
//     .filter(Boolean)
//     .join("  •  ");

//   const invoiceNo = toInvoiceNo(doc);
//   const totalAmount = Number(doc.total ?? 0);
//   const paidAmount = Number(doc.paid_amount ?? 0);
//   const remainingAmount = Math.max(0, totalAmount - paidAmount);

//   // NIK / NPWP dinamis di kolom Ditagihkan Kepada
//   const rawTaxNumber = (doc.contact?.tax_id_number || "").trim();
//   const taxIdLabel = doc.contact?.tax_id_type === "NIK" ? "NIK" : "NPWP";
//   const taxIdLine = rawTaxNumber ? `${taxIdLabel}: ${rawTaxNumber}` : "";

//   let brutoSum = 0;
//   let discSum = 0;
//   let taxSum = 0;

//   const itemRowsHtml = doc.items
//     .map((item, idx) => {
//       const qty = Number(item.quantity ?? 0);
//       const price = Number(item.price ?? 0);
//       const bruto = qty * price;
//       const disc = Math.min(bruto, Number(item.discount ?? 0));
//       const dpp = bruto - disc;
//       const taxRate = Number(item.tax_rate ?? 0);
//       const taxAmt =
//         item.tax_amount !== undefined && item.tax_amount !== null
//           ? Number(item.tax_amount)
//           : dpp * (taxRate / 100);
//       const subTotal = Number(item.sub_total ?? dpp + taxAmt);

//       brutoSum += bruto;
//       discSum += disc;
//       taxSum += taxAmt;

//       return `
//         <tr>
//           <td class="c-center">${idx + 1}</td>
//           <td>
//             <span class="item-name">${escapeHtml(
//               item.product?.name || item.product_sku
//             )}</span>
//             <span class="item-sku">(${escapeHtml(item.product_sku)})</span>
//           </td>
//           <td class="c-center">${qty.toLocaleString("id-ID")} ${escapeHtml(
//         item.product?.unit || "Unit"
//       )}</td>
//           <td class="c-right">${formatRp(price)}</td>
//           <td class="c-right">${disc > 0 ? `-${formatRp(disc)}` : "-"}</td>
//           <td class="c-center">${taxRate > 0 ? `${taxRate}%` : "-"}</td>
//           <td class="c-right bold">${formatRp(subTotal)}</td>
//         </tr>`;
//     })
//     .join("");

//   const effectiveDisc =
//     doc.total_discount !== undefined && doc.total_discount !== null
//       ? Number(doc.total_discount)
//       : discSum;
//   const effectiveTax =
//     doc.total_tax !== undefined && doc.total_tax !== null
//       ? Number(doc.total_tax)
//       : taxSum;
//   const dppTotal = Math.max(0, totalAmount - effectiveTax);

//   const sjNumbers = Array.from(
//     new Set(
//       (doc.delivery_items ?? [])
//         .map((d) =>
//           d.delivery && d.delivery.status !== "Diretur"
//             ? d.delivery.sj_number
//             : null
//         )
//         .filter((v): v is string => Boolean(v))
//     )
//   );

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>Invoice - ${escapeHtml(invoiceNo)}</title>
//   <style>
//     /* A5 Landscape (210mm x 148mm) — margin: 0 menghilangkan header/footer cetak bawaan browser */
//     @page { size: 210mm 148mm; margin: 0; }
//     * { box-sizing: border-box; }
//     html, body {
//       width: 100%;
//       margin: 0;
//       padding: 0;
//       background: #ffffff;
//       color: #000000;
//     }
//     body {
//       font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
//       font-size: 11.5px;
//       color: #000000;
//       line-height: 1.35;
//       padding: 6mm 9mm;
//     }
//     .sheet {
//       width: 100%;
//       margin: 0 auto;
//     }
//     .header-grid {
//       display: flex;
//       justify-content: space-between;
//       align-items: flex-start;
//       gap: 12px;
//       padding-bottom: 6px;
//       border-bottom: 1.5px solid #000000;
//       margin-bottom: 8px;
//     }
//     .company-block { max-width: 56%; }
//     .company-name {
//       font-size: 16px;
//       font-weight: 800;
//       color: #000000;
//       letter-spacing: 0.2px;
//       margin-bottom: 2px;
//     }
//     .company-meta { font-size: 10.5px; color: #000000; line-height: 1.35; }
//     .invoice-block { text-align: right; max-width: 44%; }
//     .invoice-title {
//       font-size: 18px;
//       font-weight: 900;
//       color: #000000;
//       letter-spacing: 0.8px;
//       margin-bottom: 2px;
//     }
//     .invoice-no {
//       font-family: 'Courier New', monospace;
//       font-size: 12.5px;
//       font-weight: 700;
//       color: #000000;
//     }

//     .info-grid {
//       display: flex;
//       justify-content: space-between;
//       gap: 10px;
//       margin-bottom: 8px;
//     }
//     .bill-to {
//       flex: 1;
//       background: #ffffff;
//       border: 1px solid #000000;
//       padding: 6px 10px;
//     }
//     .meta-box {
//       width: 255px;
//       background: #ffffff;
//       border: 1px solid #000000;
//       padding: 6px 10px;
//     }
//     .section-eyebrow {
//       font-size: 9.5px;
//       font-weight: 800;
//       text-transform: uppercase;
//       letter-spacing: 0.6px;
//       color: #000000;
//       margin-bottom: 2px;
//     }
//     .customer-name { font-size: 13px; font-weight: 800; color: #000000; margin-bottom: 1px; }
//     .customer-tax-id {
//       font-family: 'Courier New', monospace;
//       font-size: 10.5px;
//       font-weight: 700;
//       color: #000000;
//       margin-bottom: 2px;
//     }
//     .customer-detail { font-size: 10.5px; color: #000000; }
//     table.meta-table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
//     table.meta-table td { padding: 1.5px 0; vertical-align: top; color: #000000; }
//     table.meta-table td:first-child { font-weight: 600; width: 42%; }
//     table.meta-table td:last-child { font-weight: 700; text-align: right; }

//     table.items {
//       width: 100%;
//       border-collapse: collapse;
//       margin-bottom: 8px;
//       border: 1px solid #000000;
//     }
//     table.items thead th {
//       background: #ffffff;
//       color: #000000;
//       font-size: 10.5px;
//       font-weight: 800;
//       text-transform: uppercase;
//       letter-spacing: 0.3px;
//       padding: 5.5px 6px;
//       border: 1px solid #000000;
//       border-bottom: 1.5px solid #000000;
//     }
//     table.items tbody td {
//       background: #ffffff;
//       color: #000000;
//       padding: 5px 6px;
//       border: 1px solid #000000;
//       vertical-align: top;
//       font-size: 11px;
//     }
//     .item-name { font-weight: 700; color: #000000; }
//     .item-sku { font-size: 9.5px; color: #000000; font-family: 'Courier New', monospace; margin-left: 4px; }

//     .summary-grid {
//       display: flex;
//       justify-content: space-between;
//       align-items: flex-start;
//       gap: 12px;
//       margin-bottom: 10px;
//       page-break-inside: avoid;
//     }
//     .left-col { flex: 1; }
//     .terbilang-box {
//       background: #ffffff;
//       border: 1px dashed #000000;
//       padding: 9px 12px;
//     }
//     .terbilang-box .section-eyebrow {
//       font-size: 10.5px;
//       margin-bottom: 4px;
//     }
//     .terbilang-text {
//       font-size: 13.5px;
//       font-weight: 800;
//       font-style: italic;
//       color: #000000;
//       line-height: 1.4;
//     }

//     .totals-box {
//       width: 265px;
//       background: #ffffff;
//       border: 1px solid #000000;
//     }
//     table.totals-table { width: 100%; border-collapse: collapse; font-size: 11px; }
//     table.totals-table td {
//       background: #ffffff;
//       color: #000000;
//       padding: 4px 8px;
//       border-bottom: 1px solid #000000;
//     }
//     table.totals-table tr:last-child td { border-bottom: none; }
//     table.totals-table td:last-child { text-align: right; font-weight: 700; white-space: nowrap; }
//     tr.grand-row td {
//       background: #ffffff;
//       color: #000000;
//       font-size: 12.5px;
//       font-weight: 900;
//       padding: 5.5px 8px;
//       border-top: 1.5px solid #000000;
//       border-bottom: 1.5px solid #000000;
//     }
//     tr.balance-row td {
//       background: #ffffff;
//       color: #000000;
//       font-size: 12px;
//       font-weight: 800;
//       padding: 5px 8px;
//       border-top: 1px solid #000000;
//       border-bottom: none;
//     }

//     .signatures {
//       display: flex;
//       justify-content: space-between;
//       margin-top: 14px;
//       padding-top: 4px;
//       page-break-inside: avoid;
//     }
//     .sig-col {
//       width: 40%;
//       text-align: center;
//       font-size: 12px;
//       font-weight: 600;
//       color: #000000;
//     }
//     .sig-space { height: 66px; }
//     .sig-line {
//       border-top: 1.2px solid #000000;
//       padding-top: 4px;
//       font-weight: 800;
//       color: #000000;
//       font-size: 12.5px;
//     }

//     .c-center { text-align: center; }
//     .c-right { text-align: right; }
//     .bold { font-weight: 700; }
//     .mono { font-family: 'Courier New', monospace; }
//   </style>
// </head>
// <body>
//   <div class="sheet">
//     <div class="header-grid">
//       <div class="company-block">
//         <div class="company-name">${escapeHtml(companyName)}</div>
//         <div class="company-meta">
//           <div>${escapeHtml(companyAddress)}</div>
//           ${companyContacts ? `<div>${escapeHtml(companyContacts)}</div>` : ""}
//         </div>
//       </div>
//       <div class="invoice-block">
//         <div class="invoice-title">${escapeHtml(labels.title)}</div>
//         <div class="invoice-no">${escapeHtml(invoiceNo)}</div>
//       </div>
//     </div>

//     <div class="info-grid">
//       <div class="bill-to">
//         <div class="section-eyebrow">${escapeHtml(labels.billTo)}</div>
//         <div class="customer-name">${escapeHtml(doc.contact?.name || "-")}</div>
//         ${
//           taxIdLine
//             ? `<div class="customer-tax-id">${escapeHtml(taxIdLine)}</div>`
//             : ""
//         }
//         ${
//           doc.contact?.address
//             ? `<div class="customer-detail">${escapeHtml(
//                 doc.contact.address
//               )}</div>`
//             : ""
//         }
//         ${
//           doc.contact?.phone
//             ? `<div class="customer-detail">Telp: ${escapeHtml(
//                 doc.contact.phone
//               )}</div>`
//             : ""
//         }
//       </div>

//       <div class="meta-box">
//         <table class="meta-table">
//           <tr>
//             <td>${escapeHtml(labels.invNo)}</td>
//             <td class="mono">${escapeHtml(invoiceNo)}</td>
//           </tr>
//           <tr>
//             <td>${escapeHtml(labels.invDate)}</td>
//             <td>${escapeHtml(formatDateFn(doc.date || doc.due_date))}</td>
//           </tr>
//           <tr>
//             <td>${escapeHtml(labels.dueDate)}</td>
//             <td>${escapeHtml(formatDateFn(doc.due_date))}</td>
//           </tr>
//           ${
//             sjNumbers.length > 0
//               ? `<tr>
//                   <td>${escapeHtml(labels.deliveryRef)}</td>
//                   <td class="mono">${escapeHtml(sjNumbers.join(", "))}</td>
//                 </tr>`
//               : ""
//           }
//         </table>
//       </div>
//     </div>

//     <table class="items">
//       <thead>
//         <tr>
//           <th style="width:28px;" class="c-center">No</th>
//           <th>${escapeHtml(labels.colDesc)}</th>
//           <th style="width:76px;" class="c-center">${escapeHtml(labels.colQty)}</th>
//           <th style="width:98px;" class="c-right">${escapeHtml(
//             labels.colPrice
//           )}</th>
//           <th style="width:84px;" class="c-right">${escapeHtml(
//             labels.colDisc
//           )}</th>
//           <th style="width:44px;" class="c-center">${escapeHtml(
//             labels.colTax
//           )}</th>
//           <th style="width:110px;" class="c-right">${escapeHtml(
//             labels.colAmount
//           )}</th>
//         </tr>
//       </thead>
//       <tbody>
//         ${itemRowsHtml}
//       </tbody>
//     </table>

//     <div class="summary-grid">
//       <div class="left-col">
//         <div class="terbilang-box">
//           <div class="section-eyebrow">${escapeHtml(labels.terbilang)}</div>
//           <div class="terbilang-text"># ${escapeHtml(
//             terbilangId(totalAmount)
//           )} #</div>
//         </div>
//       </div>

//       <div class="totals-box">
//         <table class="totals-table">
//           <tr>
//             <td>${escapeHtml(labels.subtotalBruto)}</td>
//             <td>${formatRp(brutoSum)}</td>
//           </tr>
//           ${
//             effectiveDisc > 0
//               ? `<tr>
//                   <td>${escapeHtml(labels.totalDisc)}</td>
//                   <td>-${formatRp(effectiveDisc)}</td>
//                 </tr>`
//               : ""
//           }
//           <tr>
//             <td>${escapeHtml(labels.dpp)}</td>
//             <td>${formatRp(dppTotal)}</td>
//           </tr>
//           ${
//             effectiveTax > 0
//               ? `<tr>
//                   <td>${escapeHtml(labels.totalTax)}</td>
//                   <td>${formatRp(effectiveTax)}</td>
//                 </tr>`
//               : ""
//           }
//           <tr class="grand-row">
//             <td>${escapeHtml(labels.grandTotal)}</td>
//             <td>${formatRp(totalAmount)}</td>
//           </tr>
//           <tr>
//             <td>${escapeHtml(labels.paidAmount)}</td>
//             <td>${formatRp(paidAmount)}</td>
//           </tr>
//           <tr class="balance-row">
//             <td>${escapeHtml(labels.remainingDue)}</td>
//             <td>${formatRp(remainingAmount)}</td>
//           </tr>
//         </table>
//       </div>
//     </div>

//     <div class="signatures">
//       <div class="sig-col">
//         <div>${escapeHtml(labels.receiverSig)}</div>
//         <div class="sig-space"></div>
//         <div class="sig-line">${escapeHtml(doc.contact?.name || "Pelanggan")}</div>
//       </div>
//       <div class="sig-col">
//         <div>${escapeHtml(labels.senderSig)}</div>
//         <div class="sig-space"></div>
//         <div class="sig-line">${escapeHtml(companyName)}</div>
//       </div>
//     </div>
//   </div>
// </body>
// </html>`;
// };

// // const printInvoiceDirect = (
// //   doc: SaleDoc,
// //   company: CompanyInfo | null,
// //   banks: BankAccount[],
// //   labels: InvoicePrintLabels,
// //   formatDateFn: (s?: string | null) => string
// // ) => {
// //   const html = buildInvoiceHtml(doc, company, banks, labels, formatDateFn);
// //   const iframe = document.createElement("iframe");
// //   iframe.style.position = "fixed";
// //   iframe.style.right = "0";
// //   iframe.style.bottom = "0";
// //   iframe.style.width = "0";
// //   iframe.style.height = "0";
// //   iframe.style.border = "0";
// //   iframe.setAttribute("aria-hidden", "true");
// //   document.body.appendChild(iframe);

// //   const iframeDoc = iframe.contentWindow?.document;
// //   if (!iframeDoc || !iframe.contentWindow) {
// //     document.body.removeChild(iframe);
// //     return;
// //   }

// //   const prevTitle = document.title;
// //   const safeRef = (doc.reference_no || `SO-${doc.id}`).replace(/\//g, "-");
// //   document.title = `Invoice_${safeRef}`;

// //   let cleaned = false;
// //   const cleanup = () => {
// //     if (cleaned) return;
// //     cleaned = true;
// //     document.title = prevTitle;
// //     if (iframe.parentNode) {
// //       iframe.parentNode.removeChild(iframe);
// //     }
// //   };

// //   iframeDoc.open();
// //   iframeDoc.write(html);
// //   iframeDoc.close();

// //   const win = iframe.contentWindow;
// //   win.addEventListener("afterprint", cleanup);

// //   setTimeout(() => {
// //     win.focus();
// //     win.print();
// //     setTimeout(cleanup, 60000);
// //   }, 150);
// // };

// // const printInvoiceDirect = (
// //   doc: SaleDoc,
// //   company: CompanyInfo | null,
// //   labels: InvoicePrintLabels,
// //   formatDateFn: (s?: string | null) => string
// // ) => {
// //   const html = buildInvoiceHtml(doc, company, labels, formatDateFn);
// //   const iframe = document.createElement("iframe");
// //   iframe.style.position = "fixed";
// //   iframe.style.right = "0";
// //   iframe.style.bottom = "0";
// //   iframe.style.width = "0";
// //   iframe.style.height = "0";
// //   iframe.style.border = "0";
// //   iframe.setAttribute("aria-hidden", "true");
// //   document.body.appendChild(iframe);

// //   const iframeDoc = iframe.contentWindow?.document;
// //   if (!iframeDoc || !iframe.contentWindow) {
// //     document.body.removeChild(iframe);
// //     return;
// //   }

// //   const prevTitle = document.title;
// //   const safeRef = (doc.reference_no || `SO-${doc.id}`).replace(/\//g, "-");
// //   document.title = `Invoice_${safeRef}`;

// //   let cleaned = false;
// //   const cleanup = () => {
// //     if (cleaned) return;
// //     cleaned = true;
// //     document.title = prevTitle;
// //     if (iframe.parentNode) {
// //       iframe.parentNode.removeChild(iframe);
// //     }
// //   };

// //   iframeDoc.open();
// //   iframeDoc.write(html);
// //   iframeDoc.close();

// //   const win = iframe.contentWindow;
// //   win.addEventListener("afterprint", cleanup);

// //   setTimeout(() => {
// //     win.focus();
// //     win.print();
// //     setTimeout(cleanup, 60000);
// //   }, 150);
// // };

// const printInvoiceDirect = (
//   doc: SaleDoc,
//   company: CompanyInfo | null,
//   labels: InvoicePrintLabels,
//   formatDateFn: (s?: string | null) => string
// ) => {
//   const html = buildInvoiceHtml(doc, company, labels, formatDateFn);
//   const iframe = document.createElement("iframe");
//   iframe.style.position = "fixed";
//   iframe.style.right = "0";
//   iframe.style.bottom = "0";
//   iframe.style.width = "0";
//   iframe.style.height = "0";
//   iframe.style.border = "0";
//   iframe.setAttribute("aria-hidden", "true");
//   document.body.appendChild(iframe);

//   const iframeDoc = iframe.contentWindow?.document;
//   if (!iframeDoc || !iframe.contentWindow) {
//     document.body.removeChild(iframe);
//     return;
//   }

//   const prevTitle = document.title;
//   const safeRef = toInvoiceNo(doc).replace(/\//g, "-");
//   document.title = `Invoice_${safeRef}`;

//   let cleaned = false;
//   const cleanup = () => {
//     if (cleaned) return;
//     cleaned = true;
//     document.title = prevTitle;
//     if (iframe.parentNode) {
//       iframe.parentNode.removeChild(iframe);
//     }
//   };

//   iframeDoc.open();
//   iframeDoc.write(html);
//   iframeDoc.close();

//   const win = iframe.contentWindow;
//   win.addEventListener("afterprint", cleanup);

//   setTimeout(() => {
//     win.focus();
//     win.print();
//     setTimeout(cleanup, 60000);
//   }, 150);
// };

// const getItemsSummary = (items: SaleItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesInvoicePage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";
//   // const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getDeliveryBadgeText = useCallback(
//     (ds?: string) => {
//       if (ds === "Terkirim Penuh") return t("salesInvoice.statusFullDelivered");
//       if (ds === "Dikirim Sebagian")
//         return t("salesInvoice.statusPartialDelivered");
//       return t("salesInvoice.statusNotDelivered");
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<InvSortCol, string>>(
//     () => ({
//       reference_no: t("salesInvoice.colRefNo"),
//       customer: t("salesInvoice.colCustomer"),
//       product: t("salesInvoice.colProduct"),
//       due_date: t("salesInvoice.colPaidDueDate"),
//       total: t("salesInvoice.colTotalBill"),
//       paid_amount: t("salesInvoice.colPaidAmount"),
//       remaining_amount: t("salesInvoice.colRemaining"),
//       delivery_status: t("salesInvoice.colDeliveryStatus"),
//       status: t("salesInvoice.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<InvoiceCache | null>(
//     readSwrCache<InvoiceCache>(CACHE_KEY)
//   );

//   const [readyDeliveries, setReadyDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.readyDeliveries ?? []
//   );
//   const [invoices, setInvoices] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.invoices ?? []
//   );
//   const [banks, setBanks] = useState<BankAccount[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [company, setCompany] = useState<CompanyInfo | null>(
//     () => initialCacheRef.current?.company ?? null
//   );
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Real-time 0ms Search & Per-Column Filter/Sort
//   const [search, setSearch] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState<number>(20);
//   const tableTopRef = useRef<HTMLDivElement | null>(null);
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
//   } = useTableColumnControls<InvTextCol, InvSortCol>(INV_TEXT_COLS);

//   // Modals
//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Modal Edit Jatuh Tempo & Catatan Invoice
//   const [editInvTarget, setEditInvTarget] = useState<SaleDoc | null>(null);
//   const [editInvDueDate, setEditInvDueDate] = useState(todayStr());
//   const [editInvNotes, setEditInvNotes] = useState("");

//   // Modal Edit Pembayaran (DP / Cicilan / Pelunasan)
//   const [editPayTarget, setEditPayTarget] = useState<{
//     sale: SaleDoc;
//     payment: SalePayment;
//   } | null>(null);
//   const [editPayDate, setEditPayDate] = useState(todayStr());
//   const [editPayType, setEditPayType] = useState<"DP" | "Cicilan" | "Pelunasan">("Pelunasan");
//   const [editPayAccount, setEditPayAccount] = useState("");
//   const [editPayAmount, setEditPayAmount] = useState<number>(0);
//   const [editPayNotes, setEditPayNotes] = useState("");

//   // Form Payment
//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentType, setPaymentType] = useState<
//     "DP" | "Cicilan" | "Pelunasan"
//   >("Pelunasan");
//   const [amount, setAmount] = useState<number>(0);
//   const [remainingHint, setRemainingHint] = useState<number>(0);
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(todayStr());
//   const [paymentNotes, setPaymentNotes] = useState("");

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/sales/invoices", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: InvoiceCache = {
//           readyDeliveries: d?.readyDeliveries ?? [],
//           invoices: d?.invoices ?? [],
//           banks: d?.banks ?? [],
//           company: d?.company ?? null,
//         };
//         setReadyDeliveries(fresh.readyDeliveries);
//         setInvoices(fresh.invoices);
//         setBanks(fresh.banks);
//         setCompany(fresh.company);
//         writeSwrCache(CACHE_KEY, fresh);
//         setDetailDoc((prev) => {
//           if (!prev) return prev;
//           const allDocs = [...fresh.readyDeliveries, ...fresh.invoices];
//           return allDocs.find((item) => item.id === prev.id) ?? null;
//         });
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesInvoice.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchData(false);
//     const handleUpdated = () => fetchData(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchData]);

//   // const handlePrintInvoice = useCallback(
//   //   (doc: SaleDoc) => {
//   //     printInvoiceDirect(
//   //       doc,
//   //       company,
//   //       banks,
//   //       {
//   //         lang: locale === "en" ? "en" : "id",
//   //         title: t("salesInvoice.printInvoiceTitle"),
//   //         billTo: t("salesInvoice.printBillTo"),
//   //         invNo: t("salesInvoice.printInvNo"),
//   //         invDate: t("salesInvoice.printInvDate"),
//   //         dueDate: t("salesInvoice.printDueDate"),
//   //         deliveryRef: t("salesInvoice.printDeliveryRef"),
//   //         colDesc: t("salesInvoice.printColDesc"),
//   //         colQty: t("salesInvoice.printColQty"),
//   //         colPrice: t("salesInvoice.printColPrice"),
//   //         colDisc: t("salesInvoice.printColDisc"),
//   //         colTax: t("salesInvoice.printColTax"),
//   //         colAmount: t("salesInvoice.printColAmount"),
//   //         terbilang: t("salesInvoice.printTerbilang"),
//   //         subtotalBruto: t("salesInvoice.printSubtotalBruto"),
//   //         totalDisc: t("salesInvoice.printTotalDisc"),
//   //         dpp: t("salesInvoice.printDpp"),
//   //         totalTax: t("salesInvoice.printTotalTax"),
//   //         grandTotal: t("salesInvoice.printGrandTotal"),
//   //         paidAmount: t("salesInvoice.printPaidAmount"),
//   //         remainingDue: t("salesInvoice.printRemainingDue"),
//   //         paymentInfo: t("salesInvoice.printPaymentInfo"),
//   //         transferNote: t("salesInvoice.printTransferNote"),
//   //         receiverSig: t("salesInvoice.printReceiverSig"),
//   //         senderSig: t("salesInvoice.printSenderSig"),
//   //         footerNote: t("salesInvoice.printFooterNote"),
//   //         statusPaid: t("salesInvoice.statusPaid"),
//   //         statusPartial: t("salesInvoice.statusPartial"),
//   //         statusUnpaid: t("salesInvoice.statusUnpaid"),
//   //         colPayDate: t("salesOrder.colDate"),
//   //         colPayType: t("salesInvoice.colPayType"),
//   //         colPayBank: t("salesInvoice.colPayBank"),
//   //         colPayRef: t("salesInvoice.colPayRef"),
//   //         colAmountIn: t("salesInvoice.colAmountIn"),
//   //       },
//   //       formatDate
//   //     );
//   //   },
//   //   [company, banks, locale, t, formatDate]
//   // );

//   const handlePrintInvoice = useCallback(
//     (doc: SaleDoc) => {
//       printInvoiceDirect(
//         doc,
//         company,
//         {
//           lang: locale === "en" ? "en" : "id",
//           title: t("salesInvoice.printInvoiceTitle"),
//           billTo: t("salesInvoice.printBillTo"),
//           invNo: t("salesInvoice.printInvNo"),
//           invDate: t("salesInvoice.printInvDate"),
//           dueDate: t("salesInvoice.printDueDate"),
//           deliveryRef: t("salesInvoice.printDeliveryRef"),
//           colDesc: t("salesInvoice.printColDesc"),
//           colQty: t("salesInvoice.printColQty"),
//           colPrice: t("salesInvoice.printColPrice"),
//           colDisc: t("salesInvoice.printColDisc"),
//           colTax: t("salesInvoice.printColTax"),
//           colAmount: t("salesInvoice.printColAmount"),
//           terbilang: t("salesInvoice.printTerbilang"),
//           subtotalBruto: t("salesInvoice.printSubtotalBruto"),
//           totalDisc: t("salesInvoice.printTotalDisc"),
//           dpp: t("salesInvoice.printDpp"),
//           totalTax: t("salesInvoice.printTotalTax"),
//           grandTotal: t("salesInvoice.printGrandTotal"),
//           paidAmount: t("salesInvoice.printPaidAmount"),
//           remainingDue: t("salesInvoice.printRemainingDue"),
//           receiverSig: t("salesInvoice.printReceiverSig"),
//           senderSig: t("salesInvoice.printSenderSig"),
//           // footerNote: t("salesInvoice.printFooterNote"),
//         },
//         formatDate
//       );
//     },
//     [company, locale, t, formatDate]
//   );

//   const unifiedRows = useMemo<UnifiedInvoiceRow[]>(() => {
//     const out: UnifiedInvoiceRow[] = [];

//     if (filter === "all" || filter === "unpaid") {
//       for (const so of readyDeliveries) {
//         const paid = Number(so.paid_amount ?? 0);
//         const rem = Math.max(0, Number(so.total) - paid);
//         out.push({
//           ...so,
//           isPaid: false,
//           paidCalc: paid,
//           remainingCalc: rem,
//           displayStatus:
//             paid > 0
//               ? t("salesInvoice.statusPartial")
//               : t("salesInvoice.statusUnpaid"),
//           displayDeliveryStatus: getDeliveryBadgeText(so.delivery_status),
//         });
//       }
//     }

//     if (filter === "all" || filter === "paid") {
//       for (const inv of invoices) {
//         const totalNum = Number(inv.total);
//         out.push({
//           ...inv,
//           isPaid: true,
//           paidCalc: totalNum,
//           remainingCalc: 0,
//           displayStatus: t("salesInvoice.statusPaid"),
//           displayDeliveryStatus: getDeliveryBadgeText(inv.delivery_status),
//         });
//       }
//     }

//     return out;
//   }, [filter, readyDeliveries, invoices, t, getDeliveryBadgeText]);

//   // const extractTextCol = useCallback(
//   //   (row: UnifiedInvoiceRow, col: InvTextCol): string => {
//   //     switch (col) {
//   //       case "reference_no":
//   //         return row.reference_no || `SO #${row.id}`;
//   //       case "customer":
//   //         return row.contact?.name || "";
//   //       case "product":
//   //         return getFirstProductName(row.items);
//   //       case "delivery_status":
//   //         return row.displayDeliveryStatus;
//   //       case "status":
//   //         return row.displayStatus;
//   //     }
//   //   },
//   //   []
//   // );

//   const extractTextCol = useCallback(
//     (row: UnifiedInvoiceRow, col: InvTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return toInvoiceNo(row);
//         case "customer":
//           return row.contact?.name || "";
//         case "product":
//           return getFirstProductName(row.items);
//         case "delivery_status":
//           return row.displayDeliveryStatus;
//         case "status":
//           return row.displayStatus;
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(unifiedRows, INV_TEXT_COLS, extractTextCol),
//     [unifiedRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     // const filtered = unifiedRows.filter((row) => {
//     //   const refLabel = row.reference_no || `SO #${row.id}`;

//     //   if (q !== "") {
//     //     const haystack = [
//     //       refLabel,
//     //       row.contact?.name || "",
//     //       row.displayStatus,
//     //       row.displayDeliveryStatus,
//     //       formatDate(row.due_date),
//     //       getItemsSummary(row.items),
//     //     ]
//     //       .join(" ")
//     //       .toLowerCase();
//     //     if (!haystack.includes(q)) return false;
//     //   }

//     //   if (!matchesTextColumnFilter(refLabel, columnFilters.reference_no))
//     //     return false;

//     const filtered = unifiedRows.filter((row) => {
//       const targetDate = (row.due_date || row.date || "").slice(0, 10);
//       if (startDate && (!targetDate || targetDate < startDate)) return false;
//       if (endDate && (!targetDate || targetDate > endDate)) return false;

//       const invLabel = toInvoiceNo(row);

//       if (q !== "") {
//         const haystack = [
//           invLabel,
//           row.reference_no || "",
//           row.contact?.name || "",
//           row.displayStatus,
//           row.displayDeliveryStatus,
//           formatDate(row.due_date),
//           getItemsSummary(row.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(invLabel, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(row.contact?.name, columnFilters.customer))
//         return false;
//       if (
//         !matchesTextColumnFilter(
//           row.displayDeliveryStatus,
//           columnFilters.delivery_status
//         )
//       )
//         return false;
//       if (!matchesTextColumnFilter(row.displayStatus, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(row.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(row.items), {
//             text: "",
//             firstLetter: prodFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "paid_amount") {
//         cmp = a.paidCalc - b.paidCalc;
//       } else if (key === "remaining_amount") {
//         cmp = a.remainingCalc - b.remainingCalc;
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     unifiedRows,
//     search,
//     startDate,
//     endDate,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//   ]);

//   // const hasAnyFilterOrSort =
//   //   search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   // const resetAllFilters = () => {
//   //   setSearch("");
//   //   resetAllColumnControls();
//   // };

//   const hasAnyFilterOrSort =
//     search.trim() !== "" ||
//     startDate !== "" ||
//     endDate !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     setStartDate("");
//     setEndDate("");
//     resetAllColumnControls();
//   };

//   // Pagination: reset ke halaman 1 saat filter/tab/pencarian berubah & clamp saat data berkurang
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [filter, search, startDate, endDate, columnFilters, sortConfig, pageSize]);

//   const totalPages = Math.max(1, Math.ceil(displayedRows.length / pageSize));
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);

//   useEffect(() => {
//     if (currentPage > totalPages) {
//       setCurrentPage(totalPages);
//     }
//   }, [currentPage, totalPages]);

//   const paginatedRows = useMemo(() => {
//     const start = (safePage - 1) * pageSize;
//     return displayedRows.slice(start, start + pageSize);
//   }, [displayedRows, safePage, pageSize]);

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//     tableTopRef.current?.scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//   };

//   const handleSelectSo = (idStr: string) => {
//     setSelectedSoId(idStr);
//     const found = readyDeliveries.find((s) => String(s.id) === idStr);
//     if (found) {
//       const rem = Math.max(
//         0,
//         Number(found.total) - Number(found.paid_amount ?? 0)
//       );
//       setRemainingHint(rem);
//       setAmount(Math.round(rem));
//     } else {
//       setRemainingHint(0);
//       setAmount(0);
//     }
//   };

//   const openPayModal = (soId?: number) => {
//     if (soId) handleSelectSo(String(soId));
//     else {
//       setSelectedSoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const getPaymentTypeLabel = (type: string) => {
//     if (type === "DP") return t("salesInvoice.payTypeDp");
//     if (type === "Cicilan") return t("salesInvoice.payTypeInstallment");
//     if (type === "Pelunasan") return t("salesInvoice.payTypeFull");
//     return type;
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;
//     if (
//       !window.confirm(
//         t("salesInvoice.confirmPayType", {
//           type: getPaymentTypeLabel(paymentType),
//           amount: formatRp(amount),
//         })
//       )
//     )
//       return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/sales/${selectedSoId}/invoice`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesInvoice.paySuccess"),
//       });
//       setShowPayModal(false);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesInvoice.errPayment")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditInvModal = (doc: SaleDoc) => {
//     setEditInvTarget(doc);
//     setEditInvDueDate(
//       doc.due_date ? doc.due_date.split("T")[0] : todayStr()
//     );
//     setEditInvNotes(doc.notes || "");
//   };

//   const handleEditInvSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editInvTarget) return;
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.put(`/sales/${editInvTarget.id}`, {
//         due_date: editInvDueDate,
//         notes: editInvNotes.trim(),
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Invoice berhasil diperbarui.",
//       });
//       setEditInvTarget(null);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memperbarui Invoice."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteInvoice = async (doc: SaleDoc) => {
//     const refLabel = toInvoiceNo(doc);
//     if (!window.confirm(t("salesInvoice.confirmDeleteInv", { ref: refLabel }))) {
//       return;
//     }
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/sales/${doc.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Dokumen Invoice berhasil dihapus.",
//       });
//       if (detailDoc?.id === doc.id) setDetailDoc(null);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, "Gagal menghapus Invoice.");
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditPayModal = (sale: SaleDoc, payment: SalePayment) => {
//     setEditPayTarget({ sale, payment });
//     setEditPayDate(payment.date ? payment.date.split("T")[0] : todayStr());
//     setEditPayType(
//       payment.payment_type === "DP" || payment.payment_type === "Cicilan"
//         ? payment.payment_type
//         : "Pelunasan"
//     );
//     setEditPayAccount(payment.payment_account_code || "");
//     setEditPayAmount(Math.round(Number(payment.amount) || 0));
//     setEditPayNotes(payment.notes || "");
//   };

//   const handleEditPaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editPayTarget) return;
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.put(
//         `/sales/payments/${editPayTarget.payment.id}`,
//         {
//           date: editPayDate,
//           payment_account: editPayAccount,
//           amount: editPayAmount,
//           payment_type: editPayType,
//           notes: editPayNotes.trim() || null,
//         }
//       );
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pembayaran berhasil diperbarui.",
//       });
//       setEditPayTarget(null);
//       clearSwrCacheByPrefix("bmp_sales_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, "Gagal memperbarui pembayaran.");
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeletePayment = async (pay: SalePayment) => {
//     if (
//       !window.confirm(
//         t("salesInvoice.confirmDeletePay", {
//           amount: formatRp(pay.amount),
//           ref: pay.reference_no || `#${pay.id}`,
//         })
//       )
//     ) {
//       return;
//     }
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/sales/payments/${pay.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pembayaran berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, "Gagal menghapus pembayaran.");
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderDeliveryBadge = (ds?: string, label?: string) => {
//     if (ds === "Terkirim Penuh") {
//       return (
//         <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/40 whitespace-nowrap">
//           {label}
//         </span>
//       );
//     }
//     if (ds === "Dikirim Sebagian") {
//       return (
//         <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/40 whitespace-nowrap">
//           {label}
//         </span>
//       );
//     }
//     return (
//       <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 whitespace-nowrap">
//         {label}
//       </span>
//     );
//   };

//   const renderProducts = (items: SaleItem[], bgClass: string) => {
//     if (items.length === 1) {
//       const first = items[0];
//       return (
//         <div>
//           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//             {first.product?.name || first.product_sku}
//           </div>
//           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//             {first.quantity.toLocaleString("id-ID")}{" "}
//             {first.product?.unit || "Unit"}
//           </span>
//         </div>
//       );
//     }
//     if (items.length > 1) {
//       return (
//         <ul className="space-y-1">
//           {items.map((item, i) => (
//             <li
//               key={i}
//               className={`flex justify-between gap-2 px-2 py-1 rounded border border-slate-200/70 dark:border-slate-600/50 ${bgClass}`}
//             >
//               <span className="truncate text-slate-700 dark:text-slate-200">
//                 &bull; {item.product?.name || item.product_sku}
//               </span>
//               <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 shrink-0">
//                 {item.quantity.toLocaleString("id-ID")}{" "}
//                 {item.product?.unit || ""}
//               </span>
//             </li>
//           ))}
//         </ul>
//       );
//     }
//     return <span className="text-slate-400">-</span>;
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${feedback.type === "success"
//             ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
//             : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
//             }`}
//         >
//           <span>{feedback.msg}</span>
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
//             <FileText className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
//             {t("salesInvoice.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesInvoice.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> {t("salesInvoice.receiveDpBtn")}
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${filter === "all"
//             ? "bg-rose-600 text-white shadow-sm"
//             : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//             }`}
//         >
//           {t("salesInvoice.filterAll")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + invoices.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${filter === "unpaid"
//             ? "bg-rose-600 text-white shadow-sm"
//             : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//             }`}
//         >
//           {t("salesInvoice.filterUnpaidDp")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
//             {loading ? "..." : readyDeliveries.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${filter === "paid"
//             ? "bg-rose-600 text-white shadow-sm"
//             : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//             }`}
//         >
//           {t("salesInvoice.filterPaid")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : invoices.length}
//           </span>
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         {/* <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("salesInvoice.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-rose-500 font-medium text-sm"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           {hasAnyFilterOrSort && (
//             <button
//               type="button"
//               onClick={resetAllFilters}
//               className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//             >
//               <RotateCcw className="w-3.5 h-3.5" /> {t("table.resetFilter")}
//             </button>
//           )}
//         </div> */}

//         <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
//           {/* Filter Rentang Tanggal */}
//           <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
//               <Calendar className="w-4 h-4 text-rose-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-rose-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-rose-500 dark:[color-scheme:dark]"
//             />
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setStartDate("");
//                   setEndDate("");
//                 }}
//                 className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-500 dark:text-slate-300 transition-colors"
//                 title={isEn ? "Clear date range" : "Hapus filter tanggal"}
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           {/* Live Search */}
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("salesInvoice.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-rose-500 font-medium text-sm"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           {hasAnyFilterOrSort && (
//             <button
//               type="button"
//               onClick={resetAllFilters}
//               className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full lg:w-auto shrink-0 transition-colors"
//             >
//               <RotateCcw className="w-3.5 h-3.5" /> {t("table.resetFilter")}
//             </button>
//           )}
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               {t("table.showingOf", {
//                 shown: displayedRows.length,
//                 total: unifiedRows.length,
//               })}{" "}
//               {t("salesInvoice.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {(startDate || endDate) && (
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
//                     {isEn ? "Date:" : "Tanggal:"}{" "}
//                     {startDate ? formatDate(startDate) : "..."} -{" "}
//                     {endDate ? formatDate(endDate) : "..."}
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setStartDate("");
//                         setEndDate("");
//                       }}
//                       className="hover:text-red-500"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 )}
//                 {INV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold"
//                     >
//                       {colLabels[col]}:
//                       {f.firstLetter &&
//                         ` ${t("table.startsWith")} "${f.firstLetter}"`}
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     {t("table.sortPrefix")} {colLabels[sortConfig.key]} (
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

//       {/* TABEL */}
//       <div
//       ref={tableTopRef} 
//       className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1080px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.reference_no}
//                     colKey="reference_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reference_no}
//                     isOpen={openFilterCol?.key === "reference_no"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.customer}
//                     colKey="customer"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.customer}
//                     isOpen={openFilterCol?.key === "customer"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.product}
//                     colKey="product"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.product}
//                     isOpen={openFilterCol?.key === "product"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.due_date}
//                     colKey="due_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.total}
//                     colKey="total"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.paid_amount}
//                     colKey="paid_amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.remaining_amount}
//                     colKey="remaining_amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label={colLabels.delivery_status}
//                     colKey="delivery_status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.delivery_status}
//                     isOpen={openFilterCol?.key === "delivery_status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label={colLabels.status}
//                     colKey="status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.status}
//                     isOpen={openFilterCol?.key === "status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold text-center">
//                   {t("salesInvoice.colAction")}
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
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-28 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedRows.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={10}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesInvoice.emptyFiltered")
//                       : t("salesInvoice.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 // displayedRows.map((row) =>
//                 paginatedRows.map((row) =>
//                   !row.isPaid ? (
//                     <tr
//                       key={`u-${row.id}`}
//                       className="border-b border-slate-100 dark:border-slate-700 bg-amber-50/40 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
//                     >
//                       {/* <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {row.reference_no || `SO #${row.id}`}
//                       </td> */}
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {toInvoiceNo(row)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                         {row.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs max-w-[230px]">
//                         {renderProducts(
//                           row.items,
//                           "bg-white/70 dark:bg-slate-700/50"
//                         )}
//                       </td>
//                       <td className="p-4 text-sm italic text-slate-400 dark:text-slate-500">
//                         {row.due_date
//                           ? `${t("salesInvoice.duePrefix")} ${formatDate(
//                             row.due_date
//                           )}`
//                           : "-"}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                         {formatRp(row.total)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                         {formatRp(row.paidCalc)}
//                       </td>
//                       <td className="p-4 font-black text-sm text-amber-700 dark:text-amber-400 text-right">
//                         {formatRp(row.remainingCalc)}
//                       </td>
//                       <td className="p-4 text-center">
//                         {renderDeliveryBadge(
//                           row.delivery_status,
//                           row.displayDeliveryStatus
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${row.paidCalc > 0
//                             ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40"
//                             : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40"
//                             }`}
//                         >
//                           {row.displayStatus}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openPayModal(row.id)}
//                             className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" />{" "}
//                             {row.paidCalc > 0
//                               ? t("salesInvoice.payPartialBtn")
//                               : t("salesInvoice.payDpBtn")}
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handlePrintInvoice(row)}
//                             title={t("salesInvoice.printPdfTitle")}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Printer className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(row)}
//                             className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => openEditInvModal(row)}
//                             title={t("salesInvoice.editTitle")}
//                             className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteInvoice(row)}
//                             title={t("salesInvoice.deleteTitle")}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ) : (
//                     <tr
//                       key={`p-${row.id}`}
//                       className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {/* {row.reference_no || `SO #${row.id}`} */}
//                         {toInvoiceNo(row)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                         {row.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs max-w-[230px]">
//                         {renderProducts(
//                           row.items,
//                           "bg-slate-50 dark:bg-slate-700/50"
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                         {formatDate(row.due_date)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                         {formatRp(row.total)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                         {formatRp(row.paidCalc)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-400 dark:text-slate-500 text-right">
//                         Rp 0
//                       </td>
//                       <td className="p-4 text-center">
//                         {renderDeliveryBadge(
//                           row.delivery_status,
//                           row.displayDeliveryStatus
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/40 rounded-full text-xs font-bold">
//                           {t("salesInvoice.statusPaid")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => handlePrintInvoice(row)}
//                             title={t("salesInvoice.printPdfTitle")}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Printer className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(row)}
//                             className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   )
//                 )
//               )}
//             </tbody>
//           </table>
//         </div>
//         {!loading && (
//           <PaginationBar
//             currentPage={safePage}
//             totalItems={displayedRows.length}
//             pageSize={pageSize}
//             itemUnit={t("salesInvoice.docUnit")}
//             accent="rose"
//             isEn={isEn}
//             onPageChange={handlePageChange}
//             onPageSizeChange={(size) => {
//               setPageSize(size);
//               setCurrentPage(1);
//             }}
//           />
//         )}
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={colLabels}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL DETAIL & RIWAYAT MULTI-BANK */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 gap-3">
//               {/* <h3 className="text-xl font-bold text-slate-800 dark:text-white truncate">
//                 {t("salesInvoice.modalDetailTitle")}{" "}
//                 {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3> */}
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white truncate">
//                 {t("salesInvoice.modalDetailTitle")} {toInvoiceNo(detailDoc)}
//               </h3>
//               <div className="flex items-center gap-2 shrink-0">
//                 <button
//                   type="button"
//                   onClick={() => handlePrintInvoice(detailDoc)}
//                   className="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Printer className="w-4 h-4" />{" "}
//                   {t("salesInvoice.printPdfBtn")}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setDetailDoc(null)}
//                   className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>
//             </div>
//             <div className="p-6 overflow-y-auto space-y-6">
//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("salesInvoice.itemsSection")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3">{t("salesInvoice.colProduct")}</th>
//                         <th className="p-3 text-center">
//                           {t("salesInvoice.colQty")}
//                         </th>
//                         <th className="p-3 text-center">
//                           {t("salesDelivery.colDelivered")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colSellPrice")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesOrder.discountShort")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colSubtotal")}
//                         </th>
                        
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.items.map((item, i) => (
//                         <tr
//                           key={i}
//                           className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                         >
//                           <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                             {item.product?.name || item.product_sku}
//                           </td>
//                           <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                             {item.quantity.toLocaleString("id-ID")}
//                           </td>
//                           <td className="p-3 text-center font-bold text-purple-600 dark:text-purple-400">
//                             {(item.delivered_qty ?? 0).toLocaleString("id-ID")}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                             {formatRp(item.price)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                             {(item.discount ?? 0) > 0
//                               ? `-${formatRp(item.discount!)}`
//                               : "-"}
//                           </td>
//                           <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                             {formatRp(item.sub_total)}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                     <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                       <tr>
//                         <th
//                           colSpan={5}
//                           className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                         >
//                           Grand Total
//                         </th>
//                         <th className="p-3 text-right font-black text-rose-700 dark:text-rose-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("salesInvoice.paymentHistoryTitle")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">{t("salesOrder.colDate")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayType")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayBank")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayRef")}</th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colAmountIn")}
//                         </th>
//                         <th className="p-3 text-center">
//                           {t("salesInvoice.colAction")}
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.payments && detailDoc.payments.length > 0 ? (
//                         detailDoc.payments.map((pay) => (
//                           <tr
//                             key={pay.id}
//                             className="border-t border-slate-100 dark:border-slate-700"
//                           >
//                             <td className="p-3 text-slate-700 dark:text-slate-300">
//                               {formatDate(pay.date)}
//                             </td>
//                             <td className="p-3">
//                               <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
//                                 {getPaymentTypeLabel(pay.payment_type)}
//                               </span>
//                             </td>
//                             <td className="p-3 font-semibold text-slate-800 dark:text-white">
//                               {pay.payment_account?.name ||
//                                 pay.payment_account_code}
//                             </td>
//                             <td className="p-3 font-mono text-xs text-slate-500 dark:text-slate-400">
//                               {pay.reference_no || "-"}
//                             </td>
//                             <td className="p-3 text-right font-bold text-emerald-600 dark:text-emerald-400">
//                               {formatRp(pay.amount)}
//                             </td>
//                             <td className="p-3 text-center">
//                               <div className="flex items-center justify-center gap-1">
//                                 <button
//                                   type="button"
//                                   onClick={() => openEditPayModal(detailDoc, pay)}
//                                   title={t("salesInvoice.editPayTitle")}
//                                   className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-1.5 rounded-lg transition-colors"
//                                 >
//                                   <Edit className="w-3.5 h-3.5" />
//                                 </button>
//                                 <button
//                                   type="button"
//                                   disabled={submitting}
//                                   onClick={() => handleDeletePayment(pay)}
//                                   title={t("salesInvoice.deletePayTitle")}
//                                   className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-50 p-1.5 rounded-lg transition-colors"
//                                 >
//                                   <Trash2 className="w-3.5 h-3.5" />
//                                 </button>
//                               </div>
//                             </td>
//                           </tr>
//                         ))
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan={5}
//                             className="p-4 text-center text-xs text-slate-400 dark:text-slate-500"
//                           >
//                             {t("salesInvoice.emptyPayments")}
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesInvoice.modalPayDpTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowPayModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.selectBillLabel")}
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => handleSelectSo(e.target.value)}
//                   className="w-full border border-rose-200 dark:border-rose-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesInvoice.selectDeliveryPlaceholder")}
//                   </option>
//                   {readyDeliveries.map((so) => {
//                     const rem = Math.max(
//                       0,
//                       Number(so.total) - Number(so.paid_amount ?? 0)
//                     );
//                     return (
//                       // <option key={so.id} value={so.id}>
//                       //   [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}{" "}
//                       //   - {t("salesInvoice.remainingHint")} {formatRp(rem)}
//                       // </option>
//                       <option key={so.id} value={so.id}>
//                         [{toInvoiceNo(so)}] {so.contact?.name} -{" "}
//                         {t("salesInvoice.remainingHint")} {formatRp(rem)}
//                       </option>
//                     );
//                   })}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payTypeLabel")}
//                   </label>
//                   <select
//                     value={paymentType}
//                     onChange={(e) =>
//                       setPaymentType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="DP">{t("salesInvoice.payTypeDp")}</option>
//                     <option value="Cicilan">
//                       {t("salesInvoice.payTypeInstallment")}
//                     </option>
//                     <option value="Pelunasan">
//                       {t("salesInvoice.payTypeFull")}
//                     </option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.amountReceivedLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     {t("salesInvoice.remainingHint")} {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.selectBankLabel")}
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="" disabled>
//                       {t("salesInvoice.selectBankPlaceholder")}
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.notesOptional")}
//                 </label>
//                 <input
//                   type="text"
//                   value={paymentNotes}
//                   onChange={(e) => setPaymentNotes(e.target.value)}
//                   placeholder={t("salesInvoice.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesInvoice.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("salesOrder.saving")
//                     : t("salesInvoice.savePayBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL EDIT JATUH TEMPO & CATATAN INVOICE */}
//       {editInvTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setEditInvTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                   <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
//                   {t("salesInvoice.modalEditInvTitle")}
//                 </h3>
//                 <p className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400 mt-0.5">
//                   {toInvoiceNo(editInvTarget)} • {editInvTarget.contact?.name}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setEditInvTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleEditInvSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesOrder.colDueDate")}
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={editInvDueDate}
//                   onChange={(e) => setEditInvDueDate(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.notesOptional")}
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={editInvNotes}
//                   onChange={(e) => setEditInvNotes(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditInvTarget(null)}
//                   className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesInvoice.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("salesOrder.saving")
//                     : t("salesInvoice.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL EDIT PEMBAYARAN INVOICE */}
//       {editPayTarget && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 backdrop-blur-sm"
//           onClick={() => setEditPayTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                   <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
//                   {t("salesInvoice.modalEditPayTitle")}
//                 </h3>
//                 <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
//                   {toInvoiceNo(editPayTarget.sale)} •{" "}
//                   {editPayTarget.payment.reference_no ||
//                     `#${editPayTarget.payment.id}`}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setEditPayTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleEditPaySubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payTypeLabel")}
//                   </label>
//                   <select
//                     value={editPayType}
//                     onChange={(e) =>
//                       setEditPayType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="DP">{t("salesInvoice.payTypeDp")}</option>
//                     <option value="Cicilan">
//                       {t("salesInvoice.payTypeInstallment")}
//                     </option>
//                     <option value="Pelunasan">
//                       {t("salesInvoice.payTypeFull")}
//                     </option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.amountReceivedLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={editPayAmount}
//                     onChange={(e) => setEditPayAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-black text-right outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.selectBankLabel")}
//                   </label>
//                   <select
//                     required
//                     value={editPayAccount}
//                     onChange={(e) => setEditPayAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       {t("salesInvoice.selectBankPlaceholder")}
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={editPayDate}
//                     onChange={(e) => setEditPayDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.notesOptional")}
//                 </label>
//                 <input
//                   type="text"
//                   value={editPayNotes}
//                   onChange={(e) => setEditPayNotes(e.target.value)}
//                   placeholder={t("salesInvoice.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditPayTarget(null)}
//                   className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesInvoice.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("salesOrder.saving")
//                     : t("salesInvoice.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SalesInvoicePage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   PlusCircle,
//   DollarSign,
//   Eye,
//   Printer,
//   Download,
//   ChevronDown,
//   X,
//   CheckCircle,
//   Search,
//   RotateCcw,
//   Edit,
//   Trash2,
//   Save,
//   Calendar,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";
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
// import PaginationBar from "../components/PaginationBar";
// import {
//   swalSuccess,
//   swalError,
//   swalInfo,
//   swalConfirm,
//   swalConfirmDelete,
// } from "../lib/swal";
// import {
//   escapeExportHtml,
//   exportTableToExcel,
//   exportTableToPdf,
// } from "../lib/tableExport";

// type BankAccount = { code: string; name: string };
// type CompanyInfo = {
//   name?: string | null;
//   address?: string | null;
//   phone?: string | null;
//   email?: string | null;
// };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   delivered_qty?: number;
//   price: number;
//   discount?: number;
//   tax_rate?: number;
//   tax_amount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SalePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   notes?: string | null;
//   payment_account?: { name: string };
// };
// type SaleDeliveryLink = {
//   id: number;
//   delivery?: {
//     id: number;
//     sj_number?: string | null;
//     delivery_date?: string | null;
//     status?: string | null;
//   } | null;
// };
// type SaleDoc = {
//   id: number;
//   date?: string;
//   reference_no?: string | null;
//   invoice_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   total_tax?: number;
//   total_discount?: number;
//   paid_amount?: number;
//   status: string;
//   payment_status?: string;
//   delivery_status?: string;
//   notes?: string | null;
//   contact?: {
//     name: string;
//     phone?: string | null;
//     address?: string | null;
//     tax_id_type?: "NIK" | "NPWP" | null;
//     tax_id_number?: string | null;
//   };
//   payment_account?: { name: string };
//   items: SaleItem[];
//   payments?: SalePayment[];
//   delivery_items?: SaleDeliveryLink[];
// };

// type UnifiedInvoiceRow = SaleDoc & {
//   isPaid: boolean;
//   paidCalc: number;
//   remainingCalc: number;
//   displayStatus: string;
//   displayDeliveryStatus: string;
// };

// type InvoiceCache = {
//   readyDeliveries: SaleDoc[];
//   invoices: SaleDoc[];
//   banks: BankAccount[];
//   company: CompanyInfo | null;
// };

// type InvoicePrintLabels = {
//   lang: string;
//   title: string;
//   billTo: string;
//   invNo: string;
//   invDate: string;
//   dueDate: string;
//   deliveryRef: string;
//   colDesc: string;
//   colQty: string;
//   colPrice: string;
//   colDisc: string;
//   colTax: string;
//   colAmount: string;
//   terbilang: string;
//   subtotalBruto: string;
//   totalDisc: string;
//   dpp: string;
//   totalTax: string;
//   grandTotal: string;
//   paidAmount: string;
//   remainingDue: string;
//   receiverSig: string;
//   senderSig: string;
// };

// type InvTextCol =
//   | "reference_no"
//   | "customer"
//   | "product"
//   | "delivery_status"
//   | "status";
// type InvSortCol =
//   | InvTextCol
//   | "due_date"
//   | "total"
//   | "paid_amount"
//   | "remaining_amount";

// const INV_TEXT_COLS: readonly InvTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "delivery_status",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_invoices_v5";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const toInvoiceNo = (
//   doc: Pick<SaleDoc, "id" | "reference_no" | "invoice_no">
// ): string => {
//   if (doc.invoice_no && doc.invoice_no.trim() !== "") {
//     return doc.invoice_no.trim();
//   }
//   const raw = (doc.reference_no || "").trim();
//   if (!raw) return `INV #${doc.id}`;
//   if (/\/SO(\/|$)/i.test(raw)) {
//     return raw.replace(/\/SO(\/|$)/i, "/INV$1");
//   }
//   if (/^SO\b/i.test(raw)) {
//     return raw.replace(/^SO\b/i, "INV");
//   }
//   return raw;
// };

// const todayStr = () => new Date().toISOString().split("T")[0];

// const terbilangId = (value: number): string => {
//   const n = Math.floor(Math.abs(value));
//   if (n === 0) return "Nol";

//   const satuan = [
//     "",
//     "Satu",
//     "Dua",
//     "Tiga",
//     "Empat",
//     "Lima",
//     "Enam",
//     "Tujuh",
//     "Delapan",
//     "Sembilan",
//     "Sepuluh",
//     "Sebelas",
//   ];

//   const convert = (num: number): string => {
//     if (num < 12) return satuan[num];
//     if (num < 20) return `${convert(num - 10)} Belas`;
//     if (num < 100) {
//       return `${convert(Math.floor(num / 10))} Puluh${
//         num % 10 ? ` ${convert(num % 10)}` : ""
//       }`;
//     }
//     if (num < 200) {
//       return `Seratus${num - 100 ? ` ${convert(num - 100)}` : ""}`;
//     }
//     if (num < 1000) {
//       return `${convert(Math.floor(num / 100))} Ratus${
//         num % 100 ? ` ${convert(num % 100)}` : ""
//       }`;
//     }
//     if (num < 2000) {
//       return `Seribu${num - 1000 ? ` ${convert(num - 1000)}` : ""}`;
//     }
//     if (num < 1_000_000) {
//       return `${convert(Math.floor(num / 1000))} Ribu${
//         num % 1000 ? ` ${convert(num % 1000)}` : ""
//       }`;
//     }
//     if (num < 1_000_000_000) {
//       return `${convert(Math.floor(num / 1_000_000))} Juta${
//         num % 1_000_000 ? ` ${convert(num % 1_000_000)}` : ""
//       }`;
//     }
//     if (num < 1_000_000_000_000) {
//       return `${convert(Math.floor(num / 1_000_000_000))} Miliar${
//         num % 1_000_000_000 ? ` ${convert(num % 1_000_000_000)}` : ""
//       }`;
//     }
//     return `${convert(Math.floor(num / 1_000_000_000_000))} Triliun${
//       num % 1_000_000_000_000 ? ` ${convert(num % 1_000_000_000_000)}` : ""
//     }`;
//   };

//   return `${convert(n).replace(/\s+/g, " ").trim()} Rupiah`;
// };

// const buildInvoiceHtml = (
//   doc: SaleDoc,
//   company: CompanyInfo | null,
//   labels: InvoicePrintLabels,
//   formatDateFn: (s?: string | null) => string
// ): string => {
//   const companyName = (company?.name || "PT. BERLIAN MANDIRI PERKASA").trim();
//   const companyAddress = (company?.address || "Surabaya, Jawa Timur").trim();
//   const companyContacts = [
//     company?.phone ? `Telp: ${company.phone}` : "",
//     company?.email ? `Email: ${company.email}` : "",
//   ]
//     .filter(Boolean)
//     .join("  •  ");

//   const invoiceNo = toInvoiceNo(doc);
//   const totalAmount = Number(doc.total ?? 0);
//   const paidAmount = Number(doc.paid_amount ?? 0);
//   const remainingAmount = Math.max(0, totalAmount - paidAmount);

//   const rawTaxNumber = (doc.contact?.tax_id_number || "").trim();
//   const taxIdLabel = doc.contact?.tax_id_type === "NIK" ? "NIK" : "NPWP";
//   const taxIdLine = rawTaxNumber ? `${taxIdLabel}: ${rawTaxNumber}` : "";

//   let brutoSum = 0;
//   let discSum = 0;
//   let taxSum = 0;

//   const itemRowsHtml = doc.items
//     .map((item, idx) => {
//       const qty = Number(item.quantity ?? 0);
//       const price = Number(item.price ?? 0);
//       const bruto = qty * price;
//       const disc = Math.min(bruto, Number(item.discount ?? 0));
//       const dpp = bruto - disc;
//       const taxRate = Number(item.tax_rate ?? 0);
//       const taxAmt =
//         item.tax_amount !== undefined && item.tax_amount !== null
//           ? Number(item.tax_amount)
//           : dpp * (taxRate / 100);
//       const subTotal = Number(item.sub_total ?? dpp + taxAmt);

//       brutoSum += bruto;
//       discSum += disc;
//       taxSum += taxAmt;

//       return `
//         <tr>
//           <td class="c-center">${idx + 1}</td>
//           <td>
//             <span class="item-name">${escapeExportHtml(
//               item.product?.name || item.product_sku
//             )}</span>
//             <span class="item-sku">(${escapeExportHtml(item.product_sku)})</span>
//           </td>
//           <td class="c-center">${qty.toLocaleString("id-ID")} ${escapeExportHtml(
//         item.product?.unit || "Unit"
//       )}</td>
//           <td class="c-right">${formatRp(price)}</td>
//           <td class="c-right">${disc > 0 ? `-${formatRp(disc)}` : "-"}</td>
//           <td class="c-center">${taxRate > 0 ? `${taxRate}%` : "-"}</td>
//           <td class="c-right bold">${formatRp(subTotal)}</td>
//         </tr>`;
//     })
//     .join("");

//   const effectiveDisc =
//     doc.total_discount !== undefined && doc.total_discount !== null
//       ? Number(doc.total_discount)
//       : discSum;
//   const effectiveTax =
//     doc.total_tax !== undefined && doc.total_tax !== null
//       ? Number(doc.total_tax)
//       : taxSum;
//   const dppTotal = Math.max(0, totalAmount - effectiveTax);

//   const sjNumbers = Array.from(
//     new Set(
//       (doc.delivery_items ?? [])
//         .map((d) =>
//           d.delivery && d.delivery.status !== "Diretur"
//             ? d.delivery.sj_number
//             : null
//         )
//         .filter((v): v is string => Boolean(v))
//     )
//   );

//   return `<!DOCTYPE html>
// <html lang="${escapeExportHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>Invoice - ${escapeExportHtml(invoiceNo)}</title>
//   <style>
//     @page { size: 210mm 148mm; margin: 0; }
//     * { box-sizing: border-box; }
//     html, body { width: 100%; margin: 0; padding: 0; background: #ffffff; color: #000000; }
//     body { font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif; font-size: 11.5px; color: #000000; line-height: 1.35; padding: 6mm 9mm; }
//     .sheet { width: 100%; margin: 0 auto; }
//     .header-grid { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding-bottom: 6px; border-bottom: 1.5px solid #000000; margin-bottom: 8px; }
//     .company-block { max-width: 56%; }
//     .company-name { font-size: 16px; font-weight: 800; color: #000000; letter-spacing: 0.2px; margin-bottom: 2px; }
//     .company-meta { font-size: 10.5px; color: #000000; line-height: 1.35; }
//     .invoice-block { text-align: right; max-width: 44%; }
//     .invoice-title { font-size: 18px; font-weight: 900; color: #000000; letter-spacing: 0.8px; margin-bottom: 2px; }
//     .invoice-no { font-family: 'Courier New', monospace; font-size: 12.5px; font-weight: 700; color: #000000; }
//     .info-grid { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
//     .bill-to { flex: 1; background: #ffffff; border: 1px solid #000000; padding: 6px 10px; }
//     .meta-box { width: 255px; background: #ffffff; border: 1px solid #000000; padding: 6px 10px; }
//     .section-eyebrow { font-size: 9.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: #000000; margin-bottom: 2px; }
//     .customer-name { font-size: 13px; font-weight: 800; color: #000000; margin-bottom: 1px; }
//     .customer-tax-id { font-family: 'Courier New', monospace; font-size: 10.5px; font-weight: 700; color: #000000; margin-bottom: 2px; }
//     .customer-detail { font-size: 10.5px; color: #000000; }
//     table.meta-table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
//     table.meta-table td { padding: 1.5px 0; vertical-align: top; color: #000000; }
//     table.meta-table td:first-child { font-weight: 600; width: 42%; }
//     table.meta-table td:last-child { font-weight: 700; text-align: right; }
//     table.items { width: 100%; border-collapse: collapse; margin-bottom: 8px; border: 1px solid #000000; }
//     table.items thead th { background: #ffffff; color: #000000; font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.3px; padding: 5.5px 6px; border: 1px solid #000000; border-bottom: 1.5px solid #000000; }
//     table.items tbody td { background: #ffffff; color: #000000; padding: 5px 6px; border: 1px solid #000000; vertical-align: top; font-size: 11px; }
//     .item-name { font-weight: 700; color: #000000; }
//     .item-sku { font-size: 9.5px; color: #000000; font-family: 'Courier New', monospace; margin-left: 4px; }
//     .summary-grid { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 10px; page-break-inside: avoid; }
//     .left-col { flex: 1; }
//     .terbilang-box { background: #ffffff; border: 1px dashed #000000; padding: 9px 12px; }
//     .terbilang-box .section-eyebrow { font-size: 10.5px; margin-bottom: 4px; }
//     .terbilang-text { font-size: 13.5px; font-weight: 800; font-style: italic; color: #000000; line-height: 1.4; }
//     .totals-box { width: 265px; background: #ffffff; border: 1px solid #000000; }
//     table.totals-table { width: 100%; border-collapse: collapse; font-size: 11px; }
//     table.totals-table td { background: #ffffff; color: #000000; padding: 4px 8px; border-bottom: 1px solid #000000; }
//     table.totals-table tr:last-child td { border-bottom: none; }
//     table.totals-table td:last-child { text-align: right; font-weight: 700; white-space: nowrap; }
//     tr.grand-row td { background: #ffffff; color: #000000; font-size: 12.5px; font-weight: 900; padding: 5.5px 8px; border-top: 1.5px solid #000000; border-bottom: 1.5px solid #000000; }
//     tr.balance-row td { background: #ffffff; color: #000000; font-size: 12px; font-weight: 800; padding: 5px 8px; border-top: 1px solid #000000; border-bottom: none; }
//     .signatures { display: flex; justify-content: space-between; margin-top: 14px; padding-top: 4px; page-break-inside: avoid; }
//     .sig-col { width: 40%; text-align: center; font-size: 12px; font-weight: 600; color: #000000; }
//     .sig-space { height: 66px; }
//     .sig-line { border-top: 1.2px solid #000000; padding-top: 4px; font-weight: 800; color: #000000; font-size: 12.5px; }
//     .c-center { text-align: center; }
//     .c-right { text-align: right; }
//     .bold { font-weight: 700; }
//     .mono { font-family: 'Courier New', monospace; }
//   </style>
// </head>
// <body>
//   <div class="sheet">
//     <div class="header-grid">
//       <div class="company-block">
//         <div class="company-name">${escapeExportHtml(companyName)}</div>
//         <div class="company-meta">
//           <div>${escapeExportHtml(companyAddress)}</div>
//           ${companyContacts ? `<div>${escapeExportHtml(companyContacts)}</div>` : ""}
//         </div>
//       </div>
//       <div class="invoice-block">
//         <div class="invoice-title">${escapeExportHtml(labels.title)}</div>
//         <div class="invoice-no">${escapeExportHtml(invoiceNo)}</div>
//       </div>
//     </div>

//     <div class="info-grid">
//       <div class="bill-to">
//         <div class="section-eyebrow">${escapeExportHtml(labels.billTo)}</div>
//         <div class="customer-name">${escapeExportHtml(doc.contact?.name || "-")}</div>
//         ${taxIdLine ? `<div class="customer-tax-id">${escapeExportHtml(taxIdLine)}</div>` : ""}
//         ${
//           doc.contact?.address
//             ? `<div class="customer-detail">${escapeExportHtml(doc.contact.address)}</div>`
//             : ""
//         }
//         ${
//           doc.contact?.phone
//             ? `<div class="customer-detail">Telp: ${escapeExportHtml(doc.contact.phone)}</div>`
//             : ""
//         }
//       </div>

//       <div class="meta-box">
//         <table class="meta-table">
//           <tr>
//             <td>${escapeExportHtml(labels.invNo)}</td>
//             <td class="mono">${escapeExportHtml(invoiceNo)}</td>
//           </tr>
//           <tr>
//             <td>${escapeExportHtml(labels.invDate)}</td>
//             <td>${escapeExportHtml(formatDateFn(doc.date || doc.due_date))}</td>
//           </tr>
//           <tr>
//             <td>${escapeExportHtml(labels.dueDate)}</td>
//             <td>${escapeExportHtml(formatDateFn(doc.due_date))}</td>
//           </tr>
//           ${
//             sjNumbers.length > 0
//               ? `<tr>
//                   <td>${escapeExportHtml(labels.deliveryRef)}</td>
//                   <td class="mono">${escapeExportHtml(sjNumbers.join(", "))}</td>
//                 </tr>`
//               : ""
//           }
//         </table>
//       </div>
//     </div>

//     <table class="items">
//       <thead>
//         <tr>
//           <th style="width:28px;" class="c-center">No</th>
//           <th>${escapeExportHtml(labels.colDesc)}</th>
//           <th style="width:76px;" class="c-center">${escapeExportHtml(labels.colQty)}</th>
//           <th style="width:98px;" class="c-right">${escapeExportHtml(labels.colPrice)}</th>
//           <th style="width:84px;" class="c-right">${escapeExportHtml(labels.colDisc)}</th>
//           <th style="width:44px;" class="c-center">${escapeExportHtml(labels.colTax)}</th>
//           <th style="width:110px;" class="c-right">${escapeExportHtml(labels.colAmount)}</th>
//         </tr>
//       </thead>
//       <tbody>${itemRowsHtml}</tbody>
//     </table>

//     <div class="summary-grid">
//       <div class="left-col">
//         <div class="terbilang-box">
//           <div class="section-eyebrow">${escapeExportHtml(labels.terbilang)}</div>
//           <div class="terbilang-text"># ${escapeExportHtml(terbilangId(totalAmount))} #</div>
//         </div>
//       </div>

//       <div class="totals-box">
//         <table class="totals-table">
//           <tr>
//             <td>${escapeExportHtml(labels.subtotalBruto)}</td>
//             <td>${formatRp(brutoSum)}</td>
//           </tr>
//           ${
//             effectiveDisc > 0
//               ? `<tr><td>${escapeExportHtml(labels.totalDisc)}</td><td>-${formatRp(effectiveDisc)}</td></tr>`
//               : ""
//           }
//           <tr>
//             <td>${escapeExportHtml(labels.dpp)}</td>
//             <td>${formatRp(dppTotal)}</td>
//           </tr>
//           ${
//             effectiveTax > 0
//               ? `<tr><td>${escapeExportHtml(labels.totalTax)}</td><td>${formatRp(effectiveTax)}</td></tr>`
//               : ""
//           }
//           <tr class="grand-row">
//             <td>${escapeExportHtml(labels.grandTotal)}</td>
//             <td>${formatRp(totalAmount)}</td>
//           </tr>
//           <tr>
//             <td>${escapeExportHtml(labels.paidAmount)}</td>
//             <td>${formatRp(paidAmount)}</td>
//           </tr>
//           <tr class="balance-row">
//             <td>${escapeExportHtml(labels.remainingDue)}</td>
//             <td>${formatRp(remainingAmount)}</td>
//           </tr>
//         </table>
//       </div>
//     </div>

//     <div class="signatures">
//       <div class="sig-col">
//         <div>${escapeExportHtml(labels.receiverSig)}</div>
//         <div class="sig-space"></div>
//         <div class="sig-line">${escapeExportHtml(doc.contact?.name || "Pelanggan")}</div>
//       </div>
//       <div class="sig-col">
//         <div>${escapeExportHtml(labels.senderSig)}</div>
//         <div class="sig-space"></div>
//         <div class="sig-line">${escapeExportHtml(companyName)}</div>
//       </div>
//     </div>
//   </div>
// </body>
// </html>`;
// };

// const printInvoiceDirect = (
//   doc: SaleDoc,
//   company: CompanyInfo | null,
//   labels: InvoicePrintLabels,
//   formatDateFn: (s?: string | null) => string
// ) => {
//   const html = buildInvoiceHtml(doc, company, labels, formatDateFn);
//   const iframe = document.createElement("iframe");
//   iframe.style.position = "fixed";
//   iframe.style.right = "0";
//   iframe.style.bottom = "0";
//   iframe.style.width = "0";
//   iframe.style.height = "0";
//   iframe.style.border = "0";
//   iframe.setAttribute("aria-hidden", "true");
//   document.body.appendChild(iframe);

//   const iframeDoc = iframe.contentWindow?.document;
//   if (!iframeDoc || !iframe.contentWindow) {
//     document.body.removeChild(iframe);
//     return;
//   }

//   const prevTitle = document.title;
//   const safeRef = toInvoiceNo(doc).replace(/\//g, "-");
//   document.title = `Invoice_${safeRef}`;

//   let cleaned = false;
//   const cleanup = () => {
//     if (cleaned) return;
//     cleaned = true;
//     document.title = prevTitle;
//     if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
//   };

//   iframeDoc.open();
//   iframeDoc.write(html);
//   iframeDoc.close();

//   const win = iframe.contentWindow;
//   win.addEventListener("afterprint", cleanup);

//   setTimeout(() => {
//     win.focus();
//     win.print();
//     setTimeout(cleanup, 60000);
//   }, 150);
// };

// const getItemsSummary = (items: SaleItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesInvoicePage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getDeliveryBadgeText = useCallback(
//     (ds?: string) => {
//       if (ds === "Terkirim Penuh") return t("salesInvoice.statusFullDelivered");
//       if (ds === "Dikirim Sebagian")
//         return t("salesInvoice.statusPartialDelivered");
//       return t("salesInvoice.statusNotDelivered");
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<InvSortCol, string>>(
//     () => ({
//       reference_no: t("salesInvoice.colRefNo"),
//       customer: t("salesInvoice.colCustomer"),
//       product: t("salesInvoice.colProduct"),
//       due_date: t("salesInvoice.colPaidDueDate"),
//       total: t("salesInvoice.colTotalBill"),
//       paid_amount: t("salesInvoice.colPaidAmount"),
//       remaining_amount: t("salesInvoice.colRemaining"),
//       delivery_status: t("salesInvoice.colDeliveryStatus"),
//       status: t("salesInvoice.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<InvoiceCache | null>(
//     readSwrCache<InvoiceCache>(CACHE_KEY)
//   );

//   const [readyDeliveries, setReadyDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.readyDeliveries ?? []
//   );
//   const [invoices, setInvoices] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.invoices ?? []
//   );
//   const [banks, setBanks] = useState<BankAccount[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [company, setCompany] = useState<CompanyInfo | null>(
//     () => initialCacheRef.current?.company ?? null
//   );
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);

//   const [search, setSearch] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState<number>(20);
//   const tableTopRef = useRef<HTMLDivElement | null>(null);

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
//   } = useTableColumnControls<InvTextCol, InvSortCol>(INV_TEXT_COLS);

//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   const [editInvTarget, setEditInvTarget] = useState<SaleDoc | null>(null);
//   const [editInvDueDate, setEditInvDueDate] = useState(todayStr());
//   const [editInvNotes, setEditInvNotes] = useState("");

//   const [editPayTarget, setEditPayTarget] = useState<{
//     sale: SaleDoc;
//     payment: SalePayment;
//   } | null>(null);
//   const [editPayDate, setEditPayDate] = useState(todayStr());
//   const [editPayType, setEditPayType] = useState<
//     "DP" | "Cicilan" | "Pelunasan"
//   >("Pelunasan");
//   const [editPayAccount, setEditPayAccount] = useState("");
//   const [editPayAmount, setEditPayAmount] = useState<number>(0);
//   const [editPayNotes, setEditPayNotes] = useState("");

//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentType, setPaymentType] = useState<
//     "DP" | "Cicilan" | "Pelunasan"
//   >("Pelunasan");
//   const [amount, setAmount] = useState<number>(0);
//   const [remainingHint, setRemainingHint] = useState<number>(0);
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(todayStr());
//   const [paymentNotes, setPaymentNotes] = useState("");

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/sales/invoices", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: InvoiceCache = {
//           readyDeliveries: d?.readyDeliveries ?? [],
//           invoices: d?.invoices ?? [],
//           banks: d?.banks ?? [],
//           company: d?.company ?? null,
//         };
//         setReadyDeliveries(fresh.readyDeliveries);
//         setInvoices(fresh.invoices);
//         setBanks(fresh.banks);
//         setCompany(fresh.company);
//         writeSwrCache(CACHE_KEY, fresh);
//         setDetailDoc((prev) => {
//           if (!prev) return prev;
//           const allDocs = [...fresh.readyDeliveries, ...fresh.invoices];
//           return allDocs.find((item) => item.id === prev.id) ?? null;
//         });
//       } catch (err) {
//         void swalError(extractApiError(err, t("salesInvoice.errLoad")), {
//           isEn,
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t, isEn]
//   );

//   useEffect(() => {
//     fetchData(false);
//     const handleUpdated = () => fetchData(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchData]);

//   const handlePrintInvoice = useCallback(
//     (doc: SaleDoc) => {
//       printInvoiceDirect(
//         doc,
//         company,
//         {
//           lang: isEn ? "en" : "id",
//           title: t("salesInvoice.printInvoiceTitle"),
//           billTo: t("salesInvoice.printBillTo"),
//           invNo: t("salesInvoice.printInvNo"),
//           invDate: t("salesInvoice.printInvDate"),
//           dueDate: t("salesInvoice.printDueDate"),
//           deliveryRef: t("salesInvoice.printDeliveryRef"),
//           colDesc: t("salesInvoice.printColDesc"),
//           colQty: t("salesInvoice.printColQty"),
//           colPrice: t("salesInvoice.printColPrice"),
//           colDisc: t("salesInvoice.printColDisc"),
//           colTax: t("salesInvoice.printColTax"),
//           colAmount: t("salesInvoice.printColAmount"),
//           terbilang: t("salesInvoice.printTerbilang"),
//           subtotalBruto: t("salesInvoice.printSubtotalBruto"),
//           totalDisc: t("salesInvoice.printTotalDisc"),
//           dpp: t("salesInvoice.printDpp"),
//           totalTax: t("salesInvoice.printTotalTax"),
//           grandTotal: t("salesInvoice.printGrandTotal"),
//           paidAmount: t("salesInvoice.printPaidAmount"),
//           remainingDue: t("salesInvoice.printRemainingDue"),
//           receiverSig: t("salesInvoice.printReceiverSig"),
//           senderSig: t("salesInvoice.printSenderSig"),
//         },
//         formatDate
//       );
//     },
//     [company, isEn, t, formatDate]
//   );

//   const unifiedRows = useMemo<UnifiedInvoiceRow[]>(() => {
//     const out: UnifiedInvoiceRow[] = [];

//     if (filter === "all" || filter === "unpaid") {
//       for (const so of readyDeliveries) {
//         const paid = Number(so.paid_amount ?? 0);
//         const rem = Math.max(0, Number(so.total) - paid);
//         out.push({
//           ...so,
//           isPaid: false,
//           paidCalc: paid,
//           remainingCalc: rem,
//           displayStatus:
//             paid > 0
//               ? t("salesInvoice.statusPartial")
//               : t("salesInvoice.statusUnpaid"),
//           displayDeliveryStatus: getDeliveryBadgeText(so.delivery_status),
//         });
//       }
//     }

//     if (filter === "all" || filter === "paid") {
//       for (const inv of invoices) {
//         const totalNum = Number(inv.total);
//         out.push({
//           ...inv,
//           isPaid: true,
//           paidCalc: totalNum,
//           remainingCalc: 0,
//           displayStatus: t("salesInvoice.statusPaid"),
//           displayDeliveryStatus: getDeliveryBadgeText(inv.delivery_status),
//         });
//       }
//     }

//     return out;
//   }, [filter, readyDeliveries, invoices, t, getDeliveryBadgeText]);

//   const extractTextCol = useCallback(
//     (row: UnifiedInvoiceRow, col: InvTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return toInvoiceNo(row);
//         case "customer":
//           return row.contact?.name || "";
//         case "product":
//           return getFirstProductName(row.items);
//         case "delivery_status":
//           return row.displayDeliveryStatus;
//         case "status":
//           return row.displayStatus;
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(unifiedRows, INV_TEXT_COLS, extractTextCol),
//     [unifiedRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = unifiedRows.filter((row) => {
//       const targetDate = (row.due_date || row.date || "").slice(0, 10);
//       if (startDate && (!targetDate || targetDate < startDate)) return false;
//       if (endDate && (!targetDate || targetDate > endDate)) return false;

//       const invLabel = toInvoiceNo(row);

//       if (q !== "") {
//         const haystack = [
//           invLabel,
//           row.reference_no || "",
//           row.contact?.name || "",
//           row.displayStatus,
//           row.displayDeliveryStatus,
//           formatDate(row.due_date),
//           getItemsSummary(row.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(invLabel, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(row.contact?.name, columnFilters.customer))
//         return false;
//       if (
//         !matchesTextColumnFilter(
//           row.displayDeliveryStatus,
//           columnFilters.delivery_status
//         )
//       )
//         return false;
//       if (!matchesTextColumnFilter(row.displayStatus, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(row.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(row.items), {
//             text: "",
//             firstLetter: prodFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "paid_amount") {
//         cmp = a.paidCalc - b.paidCalc;
//       } else if (key === "remaining_amount") {
//         cmp = a.remainingCalc - b.remainingCalc;
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     unifiedRows,
//     search,
//     startDate,
//     endDate,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" ||
//     startDate !== "" ||
//     endDate !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     setStartDate("");
//     setEndDate("");
//     resetAllColumnControls();
//   };

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [filter, search, startDate, endDate, columnFilters, sortConfig, pageSize]);

//   const totalPages = Math.max(1, Math.ceil(displayedRows.length / pageSize));
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);

//   useEffect(() => {
//     if (currentPage > totalPages) setCurrentPage(totalPages);
//   }, [currentPage, totalPages]);

//   const paginatedRows = useMemo(() => {
//     const start = (safePage - 1) * pageSize;
//     return displayedRows.slice(start, start + pageSize);
//   }, [displayedRows, safePage, pageSize]);

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//     tableTopRef.current?.scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//   };

//   const handleExportData = (format: "excel" | "pdf") => {
//     if (displayedRows.length === 0) {
//       void swalInfo(
//         isEn
//           ? "No Sales Invoice data to export."
//           : "Tidak ada data Faktur Penjualan untuk diekspor.",
//         { icon: "warning", isEn }
//       );
//       return;
//     }

//     const totalBillSum = displayedRows.reduce(
//       (sum, r) => sum + Number(r.total ?? 0),
//       0
//     );
//     const totalPaidSum = displayedRows.reduce((sum, r) => sum + r.paidCalc, 0);
//     const totalRemSum = displayedRows.reduce(
//       (sum, r) => sum + r.remainingCalc,
//       0
//     );

//     const statusTabLabel =
//       filter === "unpaid"
//         ? t("salesInvoice.filterUnpaidDp")
//         : filter === "paid"
//         ? t("salesInvoice.filterPaid")
//         : t("salesInvoice.filterAll");

//     const datePart =
//       startDate || endDate
//         ? `${isEn ? "Period:" : "Periode:"} ${
//             startDate ? formatDate(startDate) : "..."
//           } - ${endDate ? formatDate(endDate) : "..."}`
//         : isEn
//         ? "All Periods"
//         : "Semua Periode";

//     const periodLabel = `${datePart}  |  ${statusTabLabel}`;
//     const printDate = new Date().toLocaleString(dateLocale, {
//       day: "2-digit",
//       month: "long",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });

//     const config = {
//       title: isEn
//         ? "SALES INVOICE & RECEIVABLES REPORT"
//         : "LAPORAN FAKTUR PENJUALAN & PIUTANG (SALES INVOICE)",
//       filenamePrefix: `Faktur_Penjualan_${filter}`,
//       periodLabel,
//       printDate,
//       lang: (isEn ? "en" : "id") as "id" | "en",
//       accentColor: "#be123c",
//       orientation: "landscape" as const,
//       isFiltered: hasAnyFilterOrSort || filter !== "all",
//       filteredNote: isEn
//         ? `Exported ${displayedRows.length} of ${
//             readyDeliveries.length + invoices.length
//           } invoices based on active filters.`
//         : `Mengekspor ${displayedRows.length} dari ${
//             readyDeliveries.length + invoices.length
//           } faktur sesuai filter aktif.`,
//       emptyText: t("salesInvoice.empty"),
//       companyName: company?.name || "PT. BERLIAN MANDIRI PERKASA",
//       columns: [
//         { header: "No.", width: "32px", align: "center" as const },
//         { header: colLabels.reference_no, width: "120px", align: "center" as const },
//         { header: colLabels.customer, width: "135px", align: "left" as const },
//         { header: colLabels.product, align: "left" as const },
//         { header: colLabels.due_date, width: "86px", align: "center" as const },
//         { header: colLabels.total, width: "108px", align: "right" as const },
//         { header: colLabels.paid_amount, width: "105px", align: "right" as const },
//         { header: colLabels.remaining_amount, width: "108px", align: "right" as const },
//         { header: colLabels.delivery_status, width: "92px", align: "center" as const },
//         { header: colLabels.status, width: "92px", align: "center" as const },
//       ],
//       rows: displayedRows.map((row, idx) => {
//         const itemsHtml =
//           row.items.length > 0
//             ? row.items
//                 .map(
//                   (it) =>
//                     `&bull; ${escapeExportHtml(
//                       it.product?.name || it.product_sku
//                     )} (<b>${Number(it.quantity || 0).toLocaleString("id-ID")} ${escapeExportHtml(
//                       it.product?.unit || "Unit"
//                     )}</b>)`
//                 )
//                 .join("<br />")
//             : "-";

//         return [
//           { text: String(idx + 1), align: "center" as const },
//           {
//             text: toInvoiceNo(row),
//             align: "center" as const,
//             bold: true,
//             mono: true,
//             asText: true,
//           },
//           { text: row.contact?.name || "-", bold: true },
//           { html: itemsHtml },
//           { text: formatDate(row.due_date), align: "center" as const, nowrap: true },
//           { text: formatRp(row.total), align: "right" as const, bold: true, nowrap: true },
//           { text: formatRp(row.paidCalc), align: "right" as const, nowrap: true },
//           { text: formatRp(row.remainingCalc), align: "right" as const, bold: true, nowrap: true },
//           { text: row.displayDeliveryStatus, align: "center" as const },
//           { text: row.displayStatus, align: "center" as const, bold: true },
//         ];
//       }),
//       footerCells: [
//         {
//           colSpan: 5,
//           text: isEn
//             ? `GRAND TOTAL (${displayedRows.length} Invoices)`
//             : `TOTAL KESELURUHAN (${displayedRows.length} Faktur)`,
//           align: "right" as const,
//         },
//         { colSpan: 1, text: formatRp(totalBillSum), align: "right" as const },
//         { colSpan: 1, text: formatRp(totalPaidSum), align: "right" as const },
//         { colSpan: 1, text: formatRp(totalRemSum), align: "right" as const },
//         { colSpan: 2, text: "-", align: "center" as const },
//       ],
//     };

//     if (format === "excel") {
//       exportTableToExcel(config);
//       void swalSuccess(
//         isEn
//           ? "Sales Invoice Excel file downloaded."
//           : "File Excel Faktur Penjualan berhasil diunduh.",
//         { isEn }
//       );
//     } else {
//       exportTableToPdf(config);
//     }
//   };

//   const handleSelectSo = (idStr: string) => {
//     setSelectedSoId(idStr);
//     const found = readyDeliveries.find((s) => String(s.id) === idStr);
//     if (found) {
//       const rem = Math.max(
//         0,
//         Number(found.total) - Number(found.paid_amount ?? 0)
//       );
//       setRemainingHint(rem);
//       setAmount(Math.round(rem));
//     } else {
//       setRemainingHint(0);
//       setAmount(0);
//     }
//   };

//   const openPayModal = (soId?: number) => {
//     if (soId) handleSelectSo(String(soId));
//     else {
//       setSelectedSoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const getPaymentTypeLabel = (type: string) => {
//     if (type === "DP") return t("salesInvoice.payTypeDp");
//     if (type === "Cicilan") return t("salesInvoice.payTypeInstallment");
//     if (type === "Pelunasan") return t("salesInvoice.payTypeFull");
//     return type;
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;

//     const confirmed = await swalConfirm({
//       icon: "question",
//       variant: "success",
//       title: isEn ? "Confirm Payment?" : "Konfirmasi Pembayaran?",
//       text: t("salesInvoice.confirmPayType", {
//         type: getPaymentTypeLabel(paymentType),
//         amount: formatRp(amount),
//       }),
//       isEn,
//     });
//     if (!confirmed) return;

//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${selectedSoId}/invoice`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setShowPayModal(false);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//       void swalSuccess(res.data?.message || t("salesInvoice.paySuccess"), {
//         isEn,
//       });
//     } catch (err) {
//       void swalError(extractApiError(err, t("salesInvoice.errPayment")), {
//         isEn,
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditInvModal = (doc: SaleDoc) => {
//     setEditInvTarget(doc);
//     setEditInvDueDate(doc.due_date ? doc.due_date.split("T")[0] : todayStr());
//     setEditInvNotes(doc.notes || "");
//   };

//   const handleEditInvSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editInvTarget) return;
//     setSubmitting(true);
//     try {
//       const res = await api.put(`/sales/${editInvTarget.id}`, {
//         due_date: editInvDueDate,
//         notes: editInvNotes.trim(),
//       });
//       setEditInvTarget(null);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//       void swalSuccess(
//         res.data?.message ||
//           (isEn ? "Invoice updated successfully." : "Invoice berhasil diperbarui."),
//         { isEn }
//       );
//     } catch (err) {
//       void swalError(
//         extractApiError(
//           err,
//           isEn ? "Failed to update invoice." : "Gagal memperbarui Invoice."
//         ),
//         { isEn }
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteInvoice = async (doc: SaleDoc) => {
//     const refLabel = toInvoiceNo(doc);
//     const confirmed = await swalConfirmDelete({
//       title: isEn ? "Delete Invoice?" : "Hapus Invoice?",
//       text: t("salesInvoice.confirmDeleteInv", { ref: refLabel }),
//       isEn,
//     });
//     if (!confirmed) return;

//     setSubmitting(true);
//     try {
//       const res = await api.delete(`/sales/${doc.id}`);
//       if (detailDoc?.id === doc.id) setDetailDoc(null);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//       void swalSuccess(
//         res.data?.message ||
//           (isEn
//             ? "Invoice deleted successfully."
//             : "Dokumen Invoice berhasil dihapus."),
//         { isEn }
//       );
//     } catch (err) {
//       void swalError(
//         extractApiError(
//           err,
//           isEn ? "Failed to delete invoice." : "Gagal menghapus Invoice."
//         ),
//         { isEn }
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditPayModal = (sale: SaleDoc, payment: SalePayment) => {
//     setEditPayTarget({ sale, payment });
//     setEditPayDate(payment.date ? payment.date.split("T")[0] : todayStr());
//     setEditPayType(
//       payment.payment_type === "DP" || payment.payment_type === "Cicilan"
//         ? payment.payment_type
//         : "Pelunasan"
//     );
//     setEditPayAccount(payment.payment_account_code || "");
//     setEditPayAmount(Math.round(Number(payment.amount) || 0));
//     setEditPayNotes(payment.notes || "");
//   };

//   const handleEditPaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editPayTarget) return;
//     setSubmitting(true);
//     try {
//       const res = await api.put(
//         `/sales/payments/${editPayTarget.payment.id}`,
//         {
//           date: editPayDate,
//           payment_account: editPayAccount,
//           amount: editPayAmount,
//           payment_type: editPayType,
//           notes: editPayNotes.trim() || null,
//         }
//       );
//       setEditPayTarget(null);
//       clearSwrCacheByPrefix("bmp_sales_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//       void swalSuccess(
//         res.data?.message ||
//           (isEn
//             ? "Payment updated successfully."
//             : "Pembayaran berhasil diperbarui."),
//         { isEn }
//       );
//     } catch (err) {
//       void swalError(
//         extractApiError(
//           err,
//           isEn ? "Failed to update payment." : "Gagal memperbarui pembayaran."
//         ),
//         { isEn }
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeletePayment = async (pay: SalePayment) => {
//     const confirmed = await swalConfirmDelete({
//       title: isEn ? "Delete Payment?" : "Hapus Pembayaran?",
//       text: t("salesInvoice.confirmDeletePay", {
//         amount: formatRp(pay.amount),
//         ref: pay.reference_no || `#${pay.id}`,
//       }),
//       isEn,
//     });
//     if (!confirmed) return;

//     setSubmitting(true);
//     try {
//       const res = await api.delete(`/sales/payments/${pay.id}`);
//       clearSwrCacheByPrefix("bmp_sales_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//       void swalSuccess(
//         res.data?.message ||
//           (isEn
//             ? "Payment deleted successfully."
//             : "Pembayaran berhasil dihapus."),
//         { isEn }
//       );
//     } catch (err) {
//       void swalError(
//         extractApiError(
//           err,
//           isEn ? "Failed to delete payment." : "Gagal menghapus pembayaran."
//         ),
//         { isEn }
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderDeliveryBadge = (ds?: string, label?: string) => {
//     if (ds === "Terkirim Penuh") {
//       return (
//         <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/40 whitespace-nowrap">
//           {label}
//         </span>
//       );
//     }
//     if (ds === "Dikirim Sebagian") {
//       return (
//         <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/40 whitespace-nowrap">
//           {label}
//         </span>
//       );
//     }
//     return (
//       <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 whitespace-nowrap">
//         {label}
//       </span>
//     );
//   };

//   const renderProducts = (items: SaleItem[], bgClass: string) => {
//     if (items.length === 1) {
//       const first = items[0];
//       return (
//         <div>
//           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//             {first.product?.name || first.product_sku}
//           </div>
//           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//             {first.quantity.toLocaleString("id-ID")}{" "}
//             {first.product?.unit || "Unit"}
//           </span>
//         </div>
//       );
//     }
//     if (items.length > 1) {
//       return (
//         <ul className="space-y-1">
//           {items.map((item, i) => (
//             <li
//               key={i}
//               className={`flex justify-between gap-2 px-2 py-1 rounded border border-slate-200/70 dark:border-slate-600/50 ${bgClass}`}
//             >
//               <span className="truncate text-slate-700 dark:text-slate-200">
//                 &bull; {item.product?.name || item.product_sku}
//               </span>
//               <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 shrink-0">
//                 {item.quantity.toLocaleString("id-ID")} {item.product?.unit || ""}
//               </span>
//             </li>
//           ))}
//         </ul>
//       );
//     }
//     return <span className="text-slate-400">-</span>;
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <FileText className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
//             {t("salesInvoice.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesInvoice.subtitle")}
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR EXCEL / PDF */}
//           <div className="relative group z-20 flex-1 sm:flex-none">
//             <button
//               type="button"
//               disabled={loading || displayedRows.length === 0}
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-50 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//             >
//               <Printer className="w-4 h-4" />{" "}
//               {isEn ? "Export Data" : "Ekspor Data"}
//               <ChevronDown className="w-4 h-4" />
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <button
//                   type="button"
//                   onClick={() => handleExportData("excel")}
//                   className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2"
//                 >
//                   <Download className="w-4 h-4 text-emerald-600" />
//                   {isEn ? "Download Excel (.xls)" : "Unduh Excel (.xls)"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExportData("pdf")}
//                   className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2"
//                 >
//                   <Printer className="w-4 h-4 text-rose-600" />
//                   {isEn ? "Print / Save PDF" : "Cetak / Simpan PDF"}
//                 </button>
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() => openPayModal()}
//             className="flex-1 sm:flex-none bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <PlusCircle className="w-4 h-4" /> {t("salesInvoice.receiveDpBtn")}
//           </button>
//         </div>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "all"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("salesInvoice.filterAll")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + invoices.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "unpaid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("salesInvoice.filterUnpaidDp")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
//             {loading ? "..." : readyDeliveries.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "paid"
//               ? "bg-rose-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("salesInvoice.filterPaid")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : invoices.length}
//           </span>
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
//           <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
//               <Calendar className="w-4 h-4 text-rose-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-rose-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-rose-500 dark:[color-scheme:dark]"
//             />
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setStartDate("");
//                   setEndDate("");
//                 }}
//                 className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-500 dark:text-slate-300 transition-colors"
//                 title={isEn ? "Clear date range" : "Hapus filter tanggal"}
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("salesInvoice.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-rose-500 font-medium text-sm"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           {hasAnyFilterOrSort && (
//             <button
//               type="button"
//               onClick={resetAllFilters}
//               className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full lg:w-auto shrink-0 transition-colors"
//             >
//               <RotateCcw className="w-3.5 h-3.5" /> {t("table.resetFilter")}
//             </button>
//           )}
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               {t("table.showingOf", {
//                 shown: displayedRows.length,
//                 total: unifiedRows.length,
//               })}{" "}
//               {t("salesInvoice.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {(startDate || endDate) && (
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
//                     {isEn ? "Date:" : "Tanggal:"}{" "}
//                     {startDate ? formatDate(startDate) : "..."} -{" "}
//                     {endDate ? formatDate(endDate) : "..."}
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setStartDate("");
//                         setEndDate("");
//                       }}
//                       className="hover:text-red-500"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 )}
//                 {INV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold"
//                     >
//                       {colLabels[col]}:
//                       {f.firstLetter &&
//                         ` ${t("table.startsWith")} "${f.firstLetter}"`}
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     {t("table.sortPrefix")} {colLabels[sortConfig.key]} (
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

//       {/* TABEL */}
//       <div
//         ref={tableTopRef}
//         className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
//       >
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1080px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.reference_no}
//                     colKey="reference_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reference_no}
//                     isOpen={openFilterCol?.key === "reference_no"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.customer}
//                     colKey="customer"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.customer}
//                     isOpen={openFilterCol?.key === "customer"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.product}
//                     colKey="product"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.product}
//                     isOpen={openFilterCol?.key === "product"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.due_date}
//                     colKey="due_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.total}
//                     colKey="total"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.paid_amount}
//                     colKey="paid_amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.remaining_amount}
//                     colKey="remaining_amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label={colLabels.delivery_status}
//                     colKey="delivery_status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.delivery_status}
//                     isOpen={openFilterCol?.key === "delivery_status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label={colLabels.status}
//                     colKey="status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.status}
//                     isOpen={openFilterCol?.key === "status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold text-center">
//                   {t("salesInvoice.colAction")}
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
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 ml-auto" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" /></td>
//                     <td className="p-4"><div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" /></td>
//                     <td className="p-4"><div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" /></td>
//                     <td className="p-4"><div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-28 mx-auto" /></td>
//                   </tr>
//                 ))
//               ) : displayedRows.length === 0 ? (
//                 <tr>
//                   <td colSpan={10} className="p-10 text-center text-slate-500 dark:text-slate-400">
//                     {hasAnyFilterOrSort
//                       ? t("salesInvoice.emptyFiltered")
//                       : t("salesInvoice.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedRows.map((row) =>
//                   !row.isPaid ? (
//                     <tr
//                       key={`u-${row.id}`}
//                       className="border-b border-slate-100 dark:border-slate-700 bg-amber-50/40 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
//                     >
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {toInvoiceNo(row)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                         {row.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs max-w-[230px]">
//                         {renderProducts(
//                           row.items,
//                           "bg-white/70 dark:bg-slate-700/50"
//                         )}
//                       </td>
//                       <td className="p-4 text-sm italic text-slate-400 dark:text-slate-500">
//                         {row.due_date
//                           ? `${t("salesInvoice.duePrefix")} ${formatDate(
//                               row.due_date
//                             )}`
//                           : "-"}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                         {formatRp(row.total)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                         {formatRp(row.paidCalc)}
//                       </td>
//                       <td className="p-4 font-black text-sm text-amber-700 dark:text-amber-400 text-right">
//                         {formatRp(row.remainingCalc)}
//                       </td>
//                       <td className="p-4 text-center">
//                         {renderDeliveryBadge(
//                           row.delivery_status,
//                           row.displayDeliveryStatus
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${
//                             row.paidCalc > 0
//                               ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40"
//                               : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40"
//                           }`}
//                         >
//                           {row.displayStatus}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openPayModal(row.id)}
//                             className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" />{" "}
//                             {row.paidCalc > 0
//                               ? t("salesInvoice.payPartialBtn")
//                               : t("salesInvoice.payDpBtn")}
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handlePrintInvoice(row)}
//                             title={t("salesInvoice.printPdfTitle")}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Printer className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(row)}
//                             className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => openEditInvModal(row)}
//                             title={t("salesInvoice.editTitle")}
//                             className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteInvoice(row)}
//                             title={t("salesInvoice.deleteTitle")}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ) : (
//                     <tr
//                       key={`p-${row.id}`}
//                       className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {toInvoiceNo(row)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
//                         {row.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs max-w-[230px]">
//                         {renderProducts(
//                           row.items,
//                           "bg-slate-50 dark:bg-slate-700/50"
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                         {formatDate(row.due_date)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                         {formatRp(row.total)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                         {formatRp(row.paidCalc)}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-400 dark:text-slate-500 text-right">
//                         Rp 0
//                       </td>
//                       <td className="p-4 text-center">
//                         {renderDeliveryBadge(
//                           row.delivery_status,
//                           row.displayDeliveryStatus
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/40 rounded-full text-xs font-bold">
//                           {t("salesInvoice.statusPaid")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => handlePrintInvoice(row)}
//                             title={t("salesInvoice.printPdfTitle")}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Printer className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(row)}
//                             className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   )
//                 )
//               )}
//             </tbody>
//           </table>
//         </div>
//         {!loading && (
//           <PaginationBar
//             currentPage={safePage}
//             totalItems={displayedRows.length}
//             pageSize={pageSize}
//             itemUnit={t("salesInvoice.docUnit")}
//             accent="rose"
//             isEn={isEn}
//             onPageChange={handlePageChange}
//             onPageSizeChange={(size) => {
//               setPageSize(size);
//               setCurrentPage(1);
//             }}
//           />
//         )}
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={colLabels}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL DETAIL & RIWAYAT MULTI-BANK */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 gap-3">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white truncate">
//                 {t("salesInvoice.modalDetailTitle")} {toInvoiceNo(detailDoc)}
//               </h3>
//               <div className="flex items-center gap-2 shrink-0">
//                 <button
//                   type="button"
//                   onClick={() => handlePrintInvoice(detailDoc)}
//                   className="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Printer className="w-4 h-4" />{" "}
//                   {t("salesInvoice.printPdfBtn")}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setDetailDoc(null)}
//                   className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>
//             </div>
//             <div className="p-6 overflow-y-auto space-y-6">
//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("salesInvoice.itemsSection")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3">{t("salesInvoice.colProduct")}</th>
//                         <th className="p-3 text-center">
//                           {t("salesInvoice.colQty")}
//                         </th>
//                         <th className="p-3 text-center">
//                           {t("salesDelivery.colDelivered")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colSellPrice")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesOrder.discountShort")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colSubtotal")}
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.items.map((item, i) => (
//                         <tr
//                           key={i}
//                           className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                         >
//                           <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                             {item.product?.name || item.product_sku}
//                           </td>
//                           <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                             {item.quantity.toLocaleString("id-ID")}
//                           </td>
//                           <td className="p-3 text-center font-bold text-purple-600 dark:text-purple-400">
//                             {(item.delivered_qty ?? 0).toLocaleString("id-ID")}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                             {formatRp(item.price)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                             {(item.discount ?? 0) > 0
//                               ? `-${formatRp(item.discount!)}`
//                               : "-"}
//                           </td>
//                           <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                             {formatRp(item.sub_total)}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                     <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                       <tr>
//                         <th
//                           colSpan={5}
//                           className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                         >
//                           Grand Total
//                         </th>
//                         <th className="p-3 text-right font-black text-rose-700 dark:text-rose-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("salesInvoice.paymentHistoryTitle")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">{t("salesOrder.colDate")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayType")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayBank")}</th>
//                         <th className="p-3">{t("salesInvoice.colPayRef")}</th>
//                         <th className="p-3 text-right">
//                           {t("salesInvoice.colAmountIn")}
//                         </th>
//                         <th className="p-3 text-center">
//                           {t("salesInvoice.colAction")}
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {detailDoc.payments && detailDoc.payments.length > 0 ? (
//                         detailDoc.payments.map((pay) => (
//                           <tr
//                             key={pay.id}
//                             className="border-t border-slate-100 dark:border-slate-700"
//                           >
//                             <td className="p-3 text-slate-700 dark:text-slate-300">
//                               {formatDate(pay.date)}
//                             </td>
//                             <td className="p-3">
//                               <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
//                                 {getPaymentTypeLabel(pay.payment_type)}
//                               </span>
//                             </td>
//                             <td className="p-3 font-semibold text-slate-800 dark:text-white">
//                               {pay.payment_account?.name ||
//                                 pay.payment_account_code}
//                             </td>
//                             <td className="p-3 font-mono text-xs text-slate-500 dark:text-slate-400">
//                               {pay.reference_no || "-"}
//                             </td>
//                             <td className="p-3 text-right font-bold text-emerald-600 dark:text-emerald-400">
//                               {formatRp(pay.amount)}
//                             </td>
//                             <td className="p-3 text-center">
//                               <div className="flex items-center justify-center gap-1">
//                                 <button
//                                   type="button"
//                                   onClick={() => openEditPayModal(detailDoc, pay)}
//                                   title={t("salesInvoice.editPayTitle")}
//                                   className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-1.5 rounded-lg transition-colors"
//                                 >
//                                   <Edit className="w-3.5 h-3.5" />
//                                 </button>
//                                 <button
//                                   type="button"
//                                   disabled={submitting}
//                                   onClick={() => handleDeletePayment(pay)}
//                                   title={t("salesInvoice.deletePayTitle")}
//                                   className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-50 p-1.5 rounded-lg transition-colors"
//                                 >
//                                   <Trash2 className="w-3.5 h-3.5" />
//                                 </button>
//                               </div>
//                             </td>
//                           </tr>
//                         ))
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan={6}
//                             className="p-4 text-center text-xs text-slate-400 dark:text-slate-500"
//                           >
//                             {t("salesInvoice.emptyPayments")}
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesInvoice.modalPayDpTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowPayModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.selectBillLabel")}
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => handleSelectSo(e.target.value)}
//                   className="w-full border border-rose-200 dark:border-rose-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesInvoice.selectDeliveryPlaceholder")}
//                   </option>
//                   {readyDeliveries.map((so) => {
//                     const rem = Math.max(
//                       0,
//                       Number(so.total) - Number(so.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={so.id} value={so.id}>
//                         [{toInvoiceNo(so)}] {so.contact?.name} -{" "}
//                         {t("salesInvoice.remainingHint")} {formatRp(rem)}
//                       </option>
//                     );
//                   })}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payTypeLabel")}
//                   </label>
//                   <select
//                     value={paymentType}
//                     onChange={(e) =>
//                       setPaymentType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="DP">{t("salesInvoice.payTypeDp")}</option>
//                     <option value="Cicilan">
//                       {t("salesInvoice.payTypeInstallment")}
//                     </option>
//                     <option value="Pelunasan">
//                       {t("salesInvoice.payTypeFull")}
//                     </option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.amountReceivedLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     {t("salesInvoice.remainingHint")} {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.selectBankLabel")}
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500"
//                   >
//                     <option value="" disabled>
//                       {t("salesInvoice.selectBankPlaceholder")}
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.notesOptional")}
//                 </label>
//                 <input
//                   type="text"
//                   value={paymentNotes}
//                   onChange={(e) => setPaymentNotes(e.target.value)}
//                   placeholder={t("salesInvoice.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesInvoice.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("salesOrder.saving")
//                     : t("salesInvoice.savePayBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL EDIT JATUH TEMPO & CATATAN INVOICE */}
//       {editInvTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setEditInvTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                   <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
//                   {t("salesInvoice.modalEditInvTitle")}
//                 </h3>
//                 <p className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400 mt-0.5">
//                   {toInvoiceNo(editInvTarget)} • {editInvTarget.contact?.name}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setEditInvTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleEditInvSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesOrder.colDueDate")}
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={editInvDueDate}
//                   onChange={(e) => setEditInvDueDate(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.notesOptional")}
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={editInvNotes}
//                   onChange={(e) => setEditInvNotes(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditInvTarget(null)}
//                   className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesInvoice.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("salesOrder.saving")
//                     : t("salesInvoice.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL EDIT PEMBAYARAN INVOICE */}
//       {editPayTarget && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 backdrop-blur-sm"
//           onClick={() => setEditPayTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                   <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
//                   {t("salesInvoice.modalEditPayTitle")}
//                 </h3>
//                 <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
//                   {toInvoiceNo(editPayTarget.sale)} •{" "}
//                   {editPayTarget.payment.reference_no ||
//                     `#${editPayTarget.payment.id}`}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setEditPayTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleEditPaySubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payTypeLabel")}
//                   </label>
//                   <select
//                     value={editPayType}
//                     onChange={(e) =>
//                       setEditPayType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="DP">{t("salesInvoice.payTypeDp")}</option>
//                     <option value="Cicilan">
//                       {t("salesInvoice.payTypeInstallment")}
//                     </option>
//                     <option value="Pelunasan">
//                       {t("salesInvoice.payTypeFull")}
//                     </option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.amountReceivedLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={editPayAmount}
//                     onChange={(e) => setEditPayAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-black text-right outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.selectBankLabel")}
//                   </label>
//                   <select
//                     required
//                     value={editPayAccount}
//                     onChange={(e) => setEditPayAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       {t("salesInvoice.selectBankPlaceholder")}
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("salesInvoice.payDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={editPayDate}
//                     onChange={(e) => setEditPayDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesInvoice.notesOptional")}
//                 </label>
//                 <input
//                   type="text"
//                   value={editPayNotes}
//                   onChange={(e) => setEditPayNotes(e.target.value)}
//                   placeholder={t("salesInvoice.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditPayTarget(null)}
//                   className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesInvoice.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("salesOrder.saving")
//                     : t("salesInvoice.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SalesInvoicePage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  FileText,
  PlusCircle,
  DollarSign,
  Eye,
  Printer,
  Download,
  ChevronDown,
  X,
  CheckCircle,
  Search,
  RotateCcw,
  Edit,
  Trash2,
  Save,
  Calendar,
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
import PaginationBar from "../components/PaginationBar";
import {
  swalSuccess,
  swalError,
  swalInfo,
  swalConfirm,
  swalConfirmDelete,
} from "../lib/swal";
import {
  escapeExportHtml,
  exportTableToExcel,
  exportTableToPdf,
} from "../lib/tableExport";

type BankAccount = { code: string; name: string };
type CompanyInfo = {
  name?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
};
type SaleItem = {
  product_sku: string;
  quantity: number;
  delivered_qty?: number;
  price: number;
  discount?: number;
  tax_rate?: number;
  tax_amount?: number;
  sub_total: number;
  product?: { name: string; unit?: string };
};
type SalePayment = {
  id: number;
  date: string;
  payment_type: string;
  payment_account_code: string;
  amount: number;
  reference_no?: string;
  notes?: string | null;
  payment_account?: { name: string };
};
type SaleDeliveryLink = {
  id: number;
  delivery?: {
    id: number;
    sj_number?: string | null;
    delivery_date?: string | null;
    status?: string | null;
  } | null;
};
type SaleDoc = {
  id: number;
  date?: string;
  reference_no?: string | null;
  invoice_no?: string | null;
  due_date?: string | null;
  total: number;
  total_tax?: number;
  total_discount?: number;
  paid_amount?: number;
  status: string;
  payment_status?: string;
  delivery_status?: string;
  notes?: string | null;
  contact?: {
    name: string;
    phone?: string | null;
    address?: string | null;
    tax_id_type?: "NIK" | "NPWP" | null;
    tax_id_number?: string | null;
  };
  payment_account?: { name: string };
  items: SaleItem[];
  payments?: SalePayment[];
  delivery_items?: SaleDeliveryLink[];
};

type UnifiedInvoiceRow = SaleDoc & {
  isPaid: boolean;
  paidCalc: number;
  remainingCalc: number;
  displayStatus: string;
  displayDeliveryStatus: string;
};

type InvoiceCache = {
  readyDeliveries: SaleDoc[];
  invoices: SaleDoc[];
  banks: BankAccount[];
  company: CompanyInfo | null;
};

type InvoicePrintLabels = {
  lang: string;
  title: string;
  billTo: string;
  invNo: string;
  invDate: string;
  dueDate: string;
  deliveryRef: string;
  colDesc: string;
  colQty: string;
  colPrice: string;
  colDisc: string;
  colTax: string;
  colAmount: string;
  terbilang: string;
  subtotalBruto: string;
  totalDisc: string;
  dpp: string;
  totalTax: string;
  grandTotal: string;
  paidAmount: string;
  remainingDue: string;
  receiverSig: string;
  senderSig: string;
};

type InvTextCol =
  | "reference_no"
  | "customer"
  | "product"
  | "delivery_status"
  | "status";
type InvSortCol =
  | InvTextCol
  | "due_date"
  | "total"
  | "paid_amount"
  | "remaining_amount";

const INV_TEXT_COLS: readonly InvTextCol[] = [
  "reference_no",
  "customer",
  "product",
  "delivery_status",
  "status",
];

const CACHE_KEY = "bmp_sales_invoices_v5";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const toInvoiceNo = (
  doc: Pick<SaleDoc, "id" | "reference_no" | "invoice_no">
): string => {
  if (doc.invoice_no && doc.invoice_no.trim() !== "") {
    return doc.invoice_no.trim();
  }
  const raw = (doc.reference_no || "").trim();
  if (!raw) return `INV #${doc.id}`;
  if (/\/SO(\/|$)/i.test(raw)) {
    return raw.replace(/\/SO(\/|$)/i, "/INV$1");
  }
  if (/^SO\b/i.test(raw)) {
    return raw.replace(/^SO\b/i, "INV");
  }
  return raw;
};

const todayStr = () => new Date().toISOString().split("T")[0];

const terbilangId = (value: number): string => {
  const n = Math.floor(Math.abs(value));
  if (n === 0) return "Nol";

  const satuan = [
    "",
    "Satu",
    "Dua",
    "Tiga",
    "Empat",
    "Lima",
    "Enam",
    "Tujuh",
    "Delapan",
    "Sembilan",
    "Sepuluh",
    "Sebelas",
  ];

  const convert = (num: number): string => {
    if (num < 12) return satuan[num];
    if (num < 20) return `${convert(num - 10)} Belas`;
    if (num < 100) {
      return `${convert(Math.floor(num / 10))} Puluh${
        num % 10 ? ` ${convert(num % 10)}` : ""
      }`;
    }
    if (num < 200) {
      return `Seratus${num - 100 ? ` ${convert(num - 100)}` : ""}`;
    }
    if (num < 1000) {
      return `${convert(Math.floor(num / 100))} Ratus${
        num % 100 ? ` ${convert(num % 100)}` : ""
      }`;
    }
    if (num < 2000) {
      return `Seribu${num - 1000 ? ` ${convert(num - 1000)}` : ""}`;
    }
    if (num < 1_000_000) {
      return `${convert(Math.floor(num / 1000))} Ribu${
        num % 1000 ? ` ${convert(num % 1000)}` : ""
      }`;
    }
    if (num < 1_000_000_000) {
      return `${convert(Math.floor(num / 1_000_000))} Juta${
        num % 1_000_000 ? ` ${convert(num % 1_000_000)}` : ""
      }`;
    }
    if (num < 1_000_000_000_000) {
      return `${convert(Math.floor(num / 1_000_000_000))} Miliar${
        num % 1_000_000_000 ? ` ${convert(num % 1_000_000_000)}` : ""
      }`;
    }
    return `${convert(Math.floor(num / 1_000_000_000_000))} Triliun${
      num % 1_000_000_000_000 ? ` ${convert(num % 1_000_000_000_000)}` : ""
    }`;
  };

  return `${convert(n).replace(/\s+/g, " ").trim()} Rupiah`;
};

const buildInvoiceHtml = (
  doc: SaleDoc,
  company: CompanyInfo | null,
  labels: InvoicePrintLabels,
  formatDateFn: (s?: string | null) => string
): string => {
  const companyName = (company?.name || "PT. BERLIAN MANDIRI PERKASA").trim();
  const companyAddress = (company?.address || "Surabaya, Jawa Timur").trim();
  const companyContacts = [
    company?.phone ? `Telp: ${company.phone}` : "",
    company?.email ? `Email: ${company.email}` : "",
  ]
    .filter(Boolean)
    .join("  •  ");

  const invoiceNo = toInvoiceNo(doc);
  const totalAmount = Number(doc.total ?? 0);
  const paidAmount = Number(doc.paid_amount ?? 0);
  const remainingAmount = Math.max(0, totalAmount - paidAmount);

  const rawTaxNumber = (doc.contact?.tax_id_number || "").trim();
  const taxIdLabel = doc.contact?.tax_id_type === "NIK" ? "NIK" : "NPWP";
  const taxIdLine = rawTaxNumber ? `${taxIdLabel}: ${rawTaxNumber}` : "";

  let brutoSum = 0;
  let discSum = 0;
  let taxSum = 0;

  const itemRowsHtml = doc.items
    .map((item, idx) => {
      const qty = Number(item.quantity ?? 0);
      const price = Number(item.price ?? 0);
      const bruto = qty * price;
      const disc = Math.min(bruto, Number(item.discount ?? 0));
      const dpp = bruto - disc;
      const taxRate = Number(item.tax_rate ?? 0);
      const taxAmt =
        item.tax_amount !== undefined && item.tax_amount !== null
          ? Number(item.tax_amount)
          : dpp * (taxRate / 100);
      const subTotal = Number(item.sub_total ?? dpp + taxAmt);

      brutoSum += bruto;
      discSum += disc;
      taxSum += taxAmt;

      return `
        <tr>
          <td class="c-center">${idx + 1}</td>
          <td>
            <span class="item-name">${escapeExportHtml(
              item.product?.name || item.product_sku
            )}</span>
            <span class="item-sku">(${escapeExportHtml(item.product_sku)})</span>
          </td>
          <td class="c-center">${qty.toLocaleString("id-ID")} ${escapeExportHtml(
        item.product?.unit || "Unit"
      )}</td>
          <td class="c-right">${formatRp(price)}</td>
          <td class="c-right">${disc > 0 ? `-${formatRp(disc)}` : "-"}</td>
          <td class="c-center">${taxRate > 0 ? `${taxRate}%` : "-"}</td>
          <td class="c-right bold">${formatRp(subTotal)}</td>
        </tr>`;
    })
    .join("");

  const effectiveDisc =
    doc.total_discount !== undefined && doc.total_discount !== null
      ? Number(doc.total_discount)
      : discSum;
  const effectiveTax =
    doc.total_tax !== undefined && doc.total_tax !== null
      ? Number(doc.total_tax)
      : taxSum;
  const dppTotal = Math.max(0, totalAmount - effectiveTax);

  const sjNumbers = Array.from(
    new Set(
      (doc.delivery_items ?? [])
        .map((d) =>
          d.delivery && d.delivery.status !== "Diretur"
            ? d.delivery.sj_number
            : null
        )
        .filter((v): v is string => Boolean(v))
    )
  );

  return `<!DOCTYPE html>
<html lang="${escapeExportHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>Invoice - ${escapeExportHtml(invoiceNo)}</title>
  <style>
    @page { size: 210mm 148mm; margin: 0; }
    * { box-sizing: border-box; }
    html, body { width: 100%; margin: 0; padding: 0; background: #ffffff; color: #000000; }
    body { font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif; font-size: 11.5px; color: #000000; line-height: 1.35; padding: 6mm 9mm; }
    .sheet { width: 100%; margin: 0 auto; }
    .header-grid { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding-bottom: 6px; border-bottom: 1.5px solid #000000; margin-bottom: 8px; }
    .company-block { max-width: 56%; }
    .company-name { font-size: 16px; font-weight: 800; color: #000000; letter-spacing: 0.2px; margin-bottom: 2px; }
    .company-meta { font-size: 10.5px; color: #000000; line-height: 1.35; }
    .invoice-block { text-align: right; max-width: 44%; }
    .invoice-title { font-size: 18px; font-weight: 900; color: #000000; letter-spacing: 0.8px; margin-bottom: 2px; }
    .invoice-no { font-family: 'Courier New', monospace; font-size: 12.5px; font-weight: 700; color: #000000; }
    .info-grid { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
    .bill-to { flex: 1; background: #ffffff; border: 1px solid #000000; padding: 6px 10px; }
    .meta-box { width: 255px; background: #ffffff; border: 1px solid #000000; padding: 6px 10px; }
    .section-eyebrow { font-size: 9.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: #000000; margin-bottom: 2px; }
    .customer-name { font-size: 13px; font-weight: 800; color: #000000; margin-bottom: 1px; }
    .customer-tax-id { font-family: 'Courier New', monospace; font-size: 10.5px; font-weight: 700; color: #000000; margin-bottom: 2px; }
    .customer-detail { font-size: 10.5px; color: #000000; }
    table.meta-table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
    table.meta-table td { padding: 1.5px 0; vertical-align: top; color: #000000; }
    table.meta-table td:first-child { font-weight: 600; width: 42%; }
    table.meta-table td:last-child { font-weight: 700; text-align: right; }
    table.items { width: 100%; border-collapse: collapse; margin-bottom: 8px; border: 1px solid #000000; }
    table.items thead th { background: #ffffff; color: #000000; font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.3px; padding: 5.5px 6px; border: 1px solid #000000; border-bottom: 1.5px solid #000000; }
    table.items tbody td { background: #ffffff; color: #000000; padding: 5px 6px; border: 1px solid #000000; vertical-align: top; font-size: 11px; }
    .item-name { font-weight: 700; color: #000000; }
    .item-sku { font-size: 9.5px; color: #000000; font-family: 'Courier New', monospace; margin-left: 4px; }
    .summary-grid { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 10px; page-break-inside: avoid; }
    .left-col { flex: 1; }
    .terbilang-box { background: #ffffff; border: 1px dashed #000000; padding: 9px 12px; }
    .terbilang-box .section-eyebrow { font-size: 10.5px; margin-bottom: 4px; }
    .terbilang-text { font-size: 13.5px; font-weight: 800; font-style: italic; color: #000000; line-height: 1.4; }
    .totals-box { width: 265px; background: #ffffff; border: 1px solid #000000; }
    table.totals-table { width: 100%; border-collapse: collapse; font-size: 11px; }
    table.totals-table td { background: #ffffff; color: #000000; padding: 4px 8px; border-bottom: 1px solid #000000; }
    table.totals-table tr:last-child td { border-bottom: none; }
    table.totals-table td:last-child { text-align: right; font-weight: 700; white-space: nowrap; }
    tr.grand-row td { background: #ffffff; color: #000000; font-size: 12.5px; font-weight: 900; padding: 5.5px 8px; border-top: 1.5px solid #000000; border-bottom: 1.5px solid #000000; }
    tr.balance-row td { background: #ffffff; color: #000000; font-size: 12px; font-weight: 800; padding: 5px 8px; border-top: 1px solid #000000; border-bottom: none; }
    .signatures { display: flex; justify-content: space-between; margin-top: 14px; padding-top: 4px; page-break-inside: avoid; }
    .sig-col { width: 40%; text-align: center; font-size: 12px; font-weight: 600; color: #000000; }
    .sig-space { height: 66px; }
    .sig-line { border-top: 1.2px solid #000000; padding-top: 4px; font-weight: 800; color: #000000; font-size: 12.5px; }
    .c-center { text-align: center; }
    .c-right { text-align: right; }
    .bold { font-weight: 700; }
    .mono { font-family: 'Courier New', monospace; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header-grid">
      <div class="company-block">
        <div class="company-name">${escapeExportHtml(companyName)}</div>
        <div class="company-meta">
          <div>${escapeExportHtml(companyAddress)}</div>
          ${companyContacts ? `<div>${escapeExportHtml(companyContacts)}</div>` : ""}
        </div>
      </div>
      <div class="invoice-block">
        <div class="invoice-title">${escapeExportHtml(labels.title)}</div>
        <div class="invoice-no">${escapeExportHtml(invoiceNo)}</div>
      </div>
    </div>

    <div class="info-grid">
      <div class="bill-to">
        <div class="section-eyebrow">${escapeExportHtml(labels.billTo)}</div>
        <div class="customer-name">${escapeExportHtml(doc.contact?.name || "-")}</div>
        ${taxIdLine ? `<div class="customer-tax-id">${escapeExportHtml(taxIdLine)}</div>` : ""}
        ${
          doc.contact?.address
            ? `<div class="customer-detail">${escapeExportHtml(doc.contact.address)}</div>`
            : ""
        }
        ${
          doc.contact?.phone
            ? `<div class="customer-detail">Telp: ${escapeExportHtml(doc.contact.phone)}</div>`
            : ""
        }
      </div>

      <div class="meta-box">
        <table class="meta-table">
          <tr>
            <td>${escapeExportHtml(labels.invNo)}</td>
            <td class="mono">${escapeExportHtml(invoiceNo)}</td>
          </tr>
          <tr>
            <td>${escapeExportHtml(labels.invDate)}</td>
            <td>${escapeExportHtml(formatDateFn(doc.date || doc.due_date))}</td>
          </tr>
          <tr>
            <td>${escapeExportHtml(labels.dueDate)}</td>
            <td>${escapeExportHtml(formatDateFn(doc.due_date))}</td>
          </tr>
          ${
            sjNumbers.length > 0
              ? `<tr>
                  <td>${escapeExportHtml(labels.deliveryRef)}</td>
                  <td class="mono">${escapeExportHtml(sjNumbers.join(", "))}</td>
                </tr>`
              : ""
          }
        </table>
      </div>
    </div>

    <table class="items">
      <thead>
        <tr>
          <th style="width:28px;" class="c-center">No</th>
          <th>${escapeExportHtml(labels.colDesc)}</th>
          <th style="width:76px;" class="c-center">${escapeExportHtml(labels.colQty)}</th>
          <th style="width:98px;" class="c-right">${escapeExportHtml(labels.colPrice)}</th>
          <th style="width:84px;" class="c-right">${escapeExportHtml(labels.colDisc)}</th>
          <th style="width:44px;" class="c-center">${escapeExportHtml(labels.colTax)}</th>
          <th style="width:110px;" class="c-right">${escapeExportHtml(labels.colAmount)}</th>
        </tr>
      </thead>
      <tbody>${itemRowsHtml}</tbody>
    </table>

    <div class="summary-grid">
      <div class="left-col">
        <div class="terbilang-box">
          <div class="section-eyebrow">${escapeExportHtml(labels.terbilang)}</div>
          <div class="terbilang-text"># ${escapeExportHtml(terbilangId(totalAmount))} #</div>
        </div>
      </div>

      <div class="totals-box">
        <table class="totals-table">
          <tr>
            <td>${escapeExportHtml(labels.subtotalBruto)}</td>
            <td>${formatRp(brutoSum)}</td>
          </tr>
          ${
            effectiveDisc > 0
              ? `<tr><td>${escapeExportHtml(labels.totalDisc)}</td><td>-${formatRp(effectiveDisc)}</td></tr>`
              : ""
          }
          <tr>
            <td>${escapeExportHtml(labels.dpp)}</td>
            <td>${formatRp(dppTotal)}</td>
          </tr>
          ${
            effectiveTax > 0
              ? `<tr><td>${escapeExportHtml(labels.totalTax)}</td><td>${formatRp(effectiveTax)}</td></tr>`
              : ""
          }
          <tr class="grand-row">
            <td>${escapeExportHtml(labels.grandTotal)}</td>
            <td>${formatRp(totalAmount)}</td>
          </tr>
          <tr>
            <td>${escapeExportHtml(labels.paidAmount)}</td>
            <td>${formatRp(paidAmount)}</td>
          </tr>
          <tr class="balance-row">
            <td>${escapeExportHtml(labels.remainingDue)}</td>
            <td>${formatRp(remainingAmount)}</td>
          </tr>
        </table>
      </div>
    </div>

    <div class="signatures">
      <div class="sig-col">
        <div>${escapeExportHtml(labels.receiverSig)}</div>
        <div class="sig-space"></div>
        <div class="sig-line">${escapeExportHtml(doc.contact?.name || "Pelanggan")}</div>
      </div>
      <div class="sig-col">
        <div>${escapeExportHtml(labels.senderSig)}</div>
        <div class="sig-space"></div>
        <div class="sig-line">${escapeExportHtml(companyName)}</div>
      </div>
    </div>
  </div>
</body>
</html>`;
};

const printInvoiceDirect = (
  doc: SaleDoc,
  company: CompanyInfo | null,
  labels: InvoicePrintLabels,
  formatDateFn: (s?: string | null) => string
) => {
  const html = buildInvoiceHtml(doc, company, labels, formatDateFn);
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  const iframeDoc = iframe.contentWindow?.document;
  if (!iframeDoc || !iframe.contentWindow) {
    document.body.removeChild(iframe);
    return;
  }

  const prevTitle = document.title;
  const safeRef = toInvoiceNo(doc).replace(/\//g, "-");
  document.title = `Invoice_${safeRef}`;

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    document.title = prevTitle;
    if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
  };

  iframeDoc.open();
  iframeDoc.write(html);
  iframeDoc.close();

  const win = iframe.contentWindow;
  win.addEventListener("afterprint", cleanup);

  setTimeout(() => {
    win.focus();
    win.print();
    setTimeout(cleanup, 60000);
  }, 150);
};

const getItemsSummary = (items: SaleItem[]) =>
  items
    .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
    .join(", ");

const getFirstProductName = (items: SaleItem[]) =>
  items[0]?.product?.name || items[0]?.product_sku || "";

export default function SalesInvoicePage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string | null) =>
      s ? new Date(s).toLocaleDateString(dateLocale) : "-",
    [dateLocale]
  );

  const getDeliveryBadgeText = useCallback(
    (ds?: string) => {
      if (ds === "Terkirim Penuh") return t("salesInvoice.statusFullDelivered");
      if (ds === "Dikirim Sebagian")
        return t("salesInvoice.statusPartialDelivered");
      return t("salesInvoice.statusNotDelivered");
    },
    [t]
  );

  const colLabels = useMemo<Record<InvSortCol, string>>(
    () => ({
      reference_no: t("salesInvoice.colRefNo"),
      customer: t("salesInvoice.colCustomer"),
      product: t("salesInvoice.colProduct"),
      due_date: t("salesInvoice.colPaidDueDate"),
      total: t("salesInvoice.colTotalBill"),
      paid_amount: t("salesInvoice.colPaidAmount"),
      remaining_amount: t("salesInvoice.colRemaining"),
      delivery_status: t("salesInvoice.colDeliveryStatus"),
      status: t("salesInvoice.colStatus"),
    }),
    [t]
  );

  const initialCacheRef = useRef<InvoiceCache | null>(
    readSwrCache<InvoiceCache>(CACHE_KEY)
  );

  const [readyDeliveries, setReadyDeliveries] = useState<SaleDoc[]>(
    () => initialCacheRef.current?.readyDeliveries ?? []
  );
  const [invoices, setInvoices] = useState<SaleDoc[]>(
    () => initialCacheRef.current?.invoices ?? []
  );
  const [banks, setBanks] = useState<BankAccount[]>(
    () => initialCacheRef.current?.banks ?? []
  );
  const [company, setCompany] = useState<CompanyInfo | null>(
    () => initialCacheRef.current?.company ?? null
  );
  const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);

  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const tableTopRef = useRef<HTMLDivElement | null>(null);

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
  } = useTableColumnControls<InvTextCol, InvSortCol>(INV_TEXT_COLS);

  const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
  const [showPayModal, setShowPayModal] = useState(false);

  const [editInvTarget, setEditInvTarget] = useState<SaleDoc | null>(null);
  const [editInvDueDate, setEditInvDueDate] = useState(todayStr());
  const [editInvNotes, setEditInvNotes] = useState("");

  const [editPayTarget, setEditPayTarget] = useState<{
    sale: SaleDoc;
    payment: SalePayment;
  } | null>(null);
  const [editPayDate, setEditPayDate] = useState(todayStr());
  const [editPayType, setEditPayType] = useState<
    "DP" | "Cicilan" | "Pelunasan"
  >("Pelunasan");
  const [editPayAccount, setEditPayAccount] = useState("");
  const [editPayAmount, setEditPayAmount] = useState<number>(0);
  const [editPayNotes, setEditPayNotes] = useState("");

  const [selectedSoId, setSelectedSoId] = useState("");
  const [paymentType, setPaymentType] = useState<
    "DP" | "Cicilan" | "Pelunasan"
  >("Pelunasan");
  const [amount, setAmount] = useState<number>(0);
  const [remainingHint, setRemainingHint] = useState<number>(0);
  const [paymentAccount, setPaymentAccount] = useState("");
  const [paymentDate, setPaymentDate] = useState(todayStr());
  const [paymentNotes, setPaymentNotes] = useState("");

  const fetchData = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/sales/invoices", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: InvoiceCache = {
          readyDeliveries: d?.readyDeliveries ?? [],
          invoices: d?.invoices ?? [],
          banks: d?.banks ?? [],
          company: d?.company ?? null,
        };
        setReadyDeliveries(fresh.readyDeliveries);
        setInvoices(fresh.invoices);
        setBanks(fresh.banks);
        setCompany(fresh.company);
        writeSwrCache(CACHE_KEY, fresh);
        setDetailDoc((prev) => {
          if (!prev) return prev;
          const allDocs = [...fresh.readyDeliveries, ...fresh.invoices];
          return allDocs.find((item) => item.id === prev.id) ?? null;
        });
      } catch (err) {
        void swalError(extractApiError(err, t("salesInvoice.errLoad")), {
          isEn,
        });
      } finally {
        setLoading(false);
      }
    },
    [t, isEn]
  );

  useEffect(() => {
    fetchData(false);
    const handleUpdated = () => fetchData(true);
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchData]);

  const handlePrintInvoice = useCallback(
    (doc: SaleDoc) => {
      printInvoiceDirect(
        doc,
        company,
        {
          lang: isEn ? "en" : "id",
          title: t("salesInvoice.printInvoiceTitle"),
          billTo: t("salesInvoice.printBillTo"),
          invNo: t("salesInvoice.printInvNo"),
          invDate: t("salesInvoice.printInvDate"),
          dueDate: t("salesInvoice.printDueDate"),
          deliveryRef: t("salesInvoice.printDeliveryRef"),
          colDesc: t("salesInvoice.printColDesc"),
          colQty: t("salesInvoice.printColQty"),
          colPrice: t("salesInvoice.printColPrice"),
          colDisc: t("salesInvoice.printColDisc"),
          colTax: t("salesInvoice.printColTax"),
          colAmount: t("salesInvoice.printColAmount"),
          terbilang: t("salesInvoice.printTerbilang"),
          subtotalBruto: t("salesInvoice.printSubtotalBruto"),
          totalDisc: t("salesInvoice.printTotalDisc"),
          dpp: t("salesInvoice.printDpp"),
          totalTax: t("salesInvoice.printTotalTax"),
          grandTotal: t("salesInvoice.printGrandTotal"),
          paidAmount: t("salesInvoice.printPaidAmount"),
          remainingDue: t("salesInvoice.printRemainingDue"),
          receiverSig: t("salesInvoice.printReceiverSig"),
          senderSig: t("salesInvoice.printSenderSig"),
        },
        formatDate
      );
    },
    [company, isEn, t, formatDate]
  );

  const unifiedRows = useMemo<UnifiedInvoiceRow[]>(() => {
    const out: UnifiedInvoiceRow[] = [];

    if (filter === "all" || filter === "unpaid") {
      for (const so of readyDeliveries) {
        const paid = Number(so.paid_amount ?? 0);
        const rem = Math.max(0, Number(so.total) - paid);
        out.push({
          ...so,
          isPaid: false,
          paidCalc: paid,
          remainingCalc: rem,
          displayStatus:
            paid > 0
              ? t("salesInvoice.statusPartial")
              : t("salesInvoice.statusUnpaid"),
          displayDeliveryStatus: getDeliveryBadgeText(so.delivery_status),
        });
      }
    }

    if (filter === "all" || filter === "paid") {
      for (const inv of invoices) {
        const totalNum = Number(inv.total);
        out.push({
          ...inv,
          isPaid: true,
          paidCalc: totalNum,
          remainingCalc: 0,
          displayStatus: t("salesInvoice.statusPaid"),
          displayDeliveryStatus: getDeliveryBadgeText(inv.delivery_status),
        });
      }
    }

    return out;
  }, [filter, readyDeliveries, invoices, t, getDeliveryBadgeText]);

  const extractTextCol = useCallback(
    (row: UnifiedInvoiceRow, col: InvTextCol): string => {
      switch (col) {
        case "reference_no":
          return toInvoiceNo(row);
        case "customer":
          return row.contact?.name || "";
        case "product":
          return getFirstProductName(row.items);
        case "delivery_status":
          return row.displayDeliveryStatus;
        case "status":
          return row.displayStatus;
      }
    },
    []
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(unifiedRows, INV_TEXT_COLS, extractTextCol),
    [unifiedRows, extractTextCol]
  );

  const displayedRows = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = unifiedRows.filter((row) => {
      const targetDate = (row.due_date || row.date || "").slice(0, 10);
      if (startDate && (!targetDate || targetDate < startDate)) return false;
      if (endDate && (!targetDate || targetDate > endDate)) return false;

      const invLabel = toInvoiceNo(row);

      if (q !== "") {
        const haystack = [
          invLabel,
          row.reference_no || "",
          row.contact?.name || "",
          row.displayStatus,
          row.displayDeliveryStatus,
          formatDate(row.due_date),
          getItemsSummary(row.items),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(invLabel, columnFilters.reference_no))
        return false;
      if (!matchesTextColumnFilter(row.contact?.name, columnFilters.customer))
        return false;
      if (
        !matchesTextColumnFilter(
          row.displayDeliveryStatus,
          columnFilters.delivery_status
        )
      )
        return false;
      if (!matchesTextColumnFilter(row.displayStatus, columnFilters.status))
        return false;

      const prodFilter = columnFilters.product;
      if (prodFilter.text.trim() || prodFilter.firstLetter) {
        const allNames = getItemsSummary(row.items).toLowerCase();
        if (
          prodFilter.text.trim() &&
          !allNames.includes(prodFilter.text.trim().toLowerCase())
        ) {
          return false;
        }
        if (
          prodFilter.firstLetter &&
          !matchesTextColumnFilter(getFirstProductName(row.items), {
            text: "",
            firstLetter: prodFilter.firstLetter,
          })
        ) {
          return false;
        }
      }

      return true;
    });

    if (!sortConfig) return filtered;
    const { key, direction } = sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "due_date") {
        cmp = compareDateStrings(a.due_date, b.due_date);
      } else if (key === "total") {
        cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
      } else if (key === "paid_amount") {
        cmp = a.paidCalc - b.paidCalc;
      } else if (key === "remaining_amount") {
        cmp = a.remainingCalc - b.remainingCalc;
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    unifiedRows,
    search,
    startDate,
    endDate,
    columnFilters,
    sortConfig,
    extractTextCol,
    formatDate,
  ]);

  // Total dinamis dari seluruh item yang lolos filter aktif (tanggal, tab status, search, & filter kolom)
  const summaryTotals = useMemo(() => {
    return displayedRows.reduce(
      (acc, row) => {
        acc.totalBill += Number(row.total ?? 0);
        acc.totalPaid += row.paidCalc;
        acc.totalRemaining += row.remainingCalc;
        return acc;
      },
      { totalBill: 0, totalPaid: 0, totalRemaining: 0 }
    );
  }, [displayedRows]);

  const hasAnyFilterOrSort =
    search.trim() !== "" ||
    startDate !== "" ||
    endDate !== "" ||
    hasActiveColumnFilters ||
    sortConfig !== null;

  const resetAllFilters = () => {
    setSearch("");
    setStartDate("");
    setEndDate("");
    resetAllColumnControls();
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, search, startDate, endDate, columnFilters, sortConfig, pageSize]);

  const totalPages = Math.max(1, Math.ceil(displayedRows.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return displayedRows.slice(start, start + pageSize);
  }, [displayedRows, safePage, pageSize]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    tableTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  const handleExportData = (format: "excel" | "pdf") => {
    if (displayedRows.length === 0) {
      void swalInfo(
        isEn
          ? "No Sales Invoice data to export."
          : "Tidak ada data Faktur Penjualan untuk diekspor.",
        { icon: "warning", isEn }
      );
      return;
    }

    const totalBillSum = summaryTotals.totalBill;
    const totalPaidSum = summaryTotals.totalPaid;
    const totalRemSum = summaryTotals.totalRemaining;

    const statusTabLabel =
      filter === "unpaid"
        ? t("salesInvoice.filterUnpaidDp")
        : filter === "paid"
        ? t("salesInvoice.filterPaid")
        : t("salesInvoice.filterAll");

    const datePart =
      startDate || endDate
        ? `${isEn ? "Period:" : "Periode:"} ${
            startDate ? formatDate(startDate) : "..."
          } - ${endDate ? formatDate(endDate) : "..."}`
        : isEn
        ? "All Periods"
        : "Semua Periode";

    const periodLabel = `${datePart}  |  ${statusTabLabel}`;
    const printDate = new Date().toLocaleString(dateLocale, {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const config = {
      title: isEn
        ? "SALES INVOICE & RECEIVABLES REPORT"
        : "LAPORAN FAKTUR PENJUALAN & PIUTANG (SALES INVOICE)",
      filenamePrefix: `Faktur_Penjualan_${filter}`,
      periodLabel,
      printDate,
      lang: (isEn ? "en" : "id") as "id" | "en",
      accentColor: "#be123c",
      orientation: "landscape" as const,
      isFiltered: hasAnyFilterOrSort || filter !== "all",
      filteredNote: isEn
        ? `Exported ${displayedRows.length} of ${
            readyDeliveries.length + invoices.length
          } invoices based on active filters.`
        : `Mengekspor ${displayedRows.length} dari ${
            readyDeliveries.length + invoices.length
          } faktur sesuai filter aktif.`,
      emptyText: t("salesInvoice.empty"),
      companyName: company?.name || "PT. BERLIAN MANDIRI PERKASA",
      columns: [
        { header: "No.", width: "32px", align: "center" as const },
        { header: colLabels.reference_no, width: "120px", align: "center" as const },
        { header: colLabels.customer, width: "135px", align: "left" as const },
        { header: colLabels.product, align: "left" as const },
        { header: colLabels.due_date, width: "86px", align: "center" as const },
        { header: colLabels.total, width: "108px", align: "right" as const },
        { header: colLabels.paid_amount, width: "105px", align: "right" as const },
        { header: colLabels.remaining_amount, width: "108px", align: "right" as const },
        { header: colLabels.delivery_status, width: "92px", align: "center" as const },
        { header: colLabels.status, width: "92px", align: "center" as const },
      ],
      rows: displayedRows.map((row, idx) => {
        const itemsHtml =
          row.items.length > 0
            ? row.items
                .map(
                  (it) =>
                    `&bull; ${escapeExportHtml(
                      it.product?.name || it.product_sku
                    )} (<b>${Number(it.quantity || 0).toLocaleString("id-ID")} ${escapeExportHtml(
                      it.product?.unit || "Unit"
                    )}</b>)`
                )
                .join("<br />")
            : "-";

        return [
          { text: String(idx + 1), align: "center" as const },
          {
            text: toInvoiceNo(row),
            align: "center" as const,
            bold: true,
            mono: true,
            asText: true,
          },
          { text: row.contact?.name || "-", bold: true },
          { html: itemsHtml },
          { text: formatDate(row.due_date), align: "center" as const, nowrap: true },
          { text: formatRp(row.total), align: "right" as const, bold: true, nowrap: true },
          { text: formatRp(row.paidCalc), align: "right" as const, nowrap: true },
          { text: formatRp(row.remainingCalc), align: "right" as const, bold: true, nowrap: true },
          { text: row.displayDeliveryStatus, align: "center" as const },
          { text: row.displayStatus, align: "center" as const, bold: true },
        ];
      }),
      footerCells: [
        {
          colSpan: 5,
          text: isEn
            ? `GRAND TOTAL (${displayedRows.length} Invoices)`
            : `TOTAL KESELURUHAN (${displayedRows.length} Faktur)`,
          align: "right" as const,
        },
        { colSpan: 1, text: formatRp(totalBillSum), align: "right" as const },
        { colSpan: 1, text: formatRp(totalPaidSum), align: "right" as const },
        { colSpan: 1, text: formatRp(totalRemSum), align: "right" as const },
        { colSpan: 2, text: "-", align: "center" as const },
      ],
    };

    if (format === "excel") {
      exportTableToExcel(config);
      void swalSuccess(
        isEn
          ? "Sales Invoice Excel file downloaded."
          : "File Excel Faktur Penjualan berhasil diunduh.",
        { isEn }
      );
    } else {
      exportTableToPdf(config);
    }
  };

  const handleSelectSo = (idStr: string) => {
    setSelectedSoId(idStr);
    const found = readyDeliveries.find((s) => String(s.id) === idStr);
    if (found) {
      const rem = Math.max(
        0,
        Number(found.total) - Number(found.paid_amount ?? 0)
      );
      setRemainingHint(rem);
      setAmount(Math.round(rem));
    } else {
      setRemainingHint(0);
      setAmount(0);
    }
  };

  const openPayModal = (soId?: number) => {
    if (soId) handleSelectSo(String(soId));
    else {
      setSelectedSoId("");
      setRemainingHint(0);
      setAmount(0);
    }
    setPaymentDate(todayStr());
    setPaymentNotes("");
    setShowPayModal(true);
  };

  const getPaymentTypeLabel = (type: string) => {
    if (type === "DP") return t("salesInvoice.payTypeDp");
    if (type === "Cicilan") return t("salesInvoice.payTypeInstallment");
    if (type === "Pelunasan") return t("salesInvoice.payTypeFull");
    return type;
  };

  const handlePaySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSoId) return;

    const confirmed = await swalConfirm({
      icon: "question",
      variant: "success",
      title: isEn ? "Confirm Payment?" : "Konfirmasi Pembayaran?",
      text: t("salesInvoice.confirmPayType", {
        type: getPaymentTypeLabel(paymentType),
        amount: formatRp(amount),
      }),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.post(`/sales/${selectedSoId}/invoice`, {
        due_date: paymentDate,
        payment_account: paymentAccount,
        amount,
        payment_type: paymentType,
        payment_notes: paymentNotes,
      });
      setShowPayModal(false);
      clearSwrCacheByPrefix("bmp_sales_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(res.data?.message || t("salesInvoice.paySuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("salesInvoice.errPayment")), {
        isEn,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const openEditInvModal = (doc: SaleDoc) => {
    setEditInvTarget(doc);
    setEditInvDueDate(doc.due_date ? doc.due_date.split("T")[0] : todayStr());
    setEditInvNotes(doc.notes || "");
  };

  const handleEditInvSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editInvTarget) return;
    setSubmitting(true);
    try {
      const res = await api.put(`/sales/${editInvTarget.id}`, {
        due_date: editInvDueDate,
        notes: editInvNotes.trim(),
      });
      setEditInvTarget(null);
      clearSwrCacheByPrefix("bmp_sales_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(
        res.data?.message ||
          (isEn ? "Invoice updated successfully." : "Invoice berhasil diperbarui."),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn ? "Failed to update invoice." : "Gagal memperbarui Invoice."
        ),
        { isEn }
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteInvoice = async (doc: SaleDoc) => {
    const refLabel = toInvoiceNo(doc);
    const confirmed = await swalConfirmDelete({
      title: isEn ? "Delete Invoice?" : "Hapus Invoice?",
      text: t("salesInvoice.confirmDeleteInv", { ref: refLabel }),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.delete(`/sales/${doc.id}`);
      if (detailDoc?.id === doc.id) setDetailDoc(null);
      clearSwrCacheByPrefix("bmp_sales_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(
        res.data?.message ||
          (isEn
            ? "Invoice deleted successfully."
            : "Dokumen Invoice berhasil dihapus."),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn ? "Failed to delete invoice." : "Gagal menghapus Invoice."
        ),
        { isEn }
      );
    } finally {
      setSubmitting(false);
    }
  };

  const openEditPayModal = (sale: SaleDoc, payment: SalePayment) => {
    setEditPayTarget({ sale, payment });
    setEditPayDate(payment.date ? payment.date.split("T")[0] : todayStr());
    setEditPayType(
      payment.payment_type === "DP" || payment.payment_type === "Cicilan"
        ? payment.payment_type
        : "Pelunasan"
    );
    setEditPayAccount(payment.payment_account_code || "");
    setEditPayAmount(Math.round(Number(payment.amount) || 0));
    setEditPayNotes(payment.notes || "");
  };

  const handleEditPaySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editPayTarget) return;
    setSubmitting(true);
    try {
      const res = await api.put(
        `/sales/payments/${editPayTarget.payment.id}`,
        {
          date: editPayDate,
          payment_account: editPayAccount,
          amount: editPayAmount,
          payment_type: editPayType,
          notes: editPayNotes.trim() || null,
        }
      );
      setEditPayTarget(null);
      clearSwrCacheByPrefix("bmp_sales_");
      clearSwrCacheByPrefix("bmp_journals_");
      clearSwrCacheByPrefix("bmp_accounts_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(
        res.data?.message ||
          (isEn
            ? "Payment updated successfully."
            : "Pembayaran berhasil diperbarui."),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn ? "Failed to update payment." : "Gagal memperbarui pembayaran."
        ),
        { isEn }
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePayment = async (pay: SalePayment) => {
    const confirmed = await swalConfirmDelete({
      title: isEn ? "Delete Payment?" : "Hapus Pembayaran?",
      text: t("salesInvoice.confirmDeletePay", {
        amount: formatRp(pay.amount),
        ref: pay.reference_no || `#${pay.id}`,
      }),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.delete(`/sales/payments/${pay.id}`);
      clearSwrCacheByPrefix("bmp_sales_");
      clearSwrCacheByPrefix("bmp_journals_");
      clearSwrCacheByPrefix("bmp_accounts_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(
        res.data?.message ||
          (isEn
            ? "Payment deleted successfully."
            : "Pembayaran berhasil dihapus."),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn ? "Failed to delete payment." : "Gagal menghapus pembayaran."
        ),
        { isEn }
      );
    } finally {
      setSubmitting(false);
    }
  };

  const renderDeliveryBadge = (ds?: string, label?: string) => {
    if (ds === "Terkirim Penuh") {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/40 whitespace-nowrap">
          {label}
        </span>
      );
    }
    if (ds === "Dikirim Sebagian") {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/40 whitespace-nowrap">
          {label}
        </span>
      );
    }
    return (
      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 whitespace-nowrap">
        {label}
      </span>
    );
  };

  const renderProducts = (items: SaleItem[], bgClass: string) => {
    if (items.length === 1) {
      const first = items[0];
      return (
        <div>
          <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
            {first.product?.name || first.product_sku}
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {first.quantity.toLocaleString("id-ID")}{" "}
            {first.product?.unit || "Unit"}
          </span>
        </div>
      );
    }
    if (items.length > 1) {
      return (
        <ul className="space-y-1">
          {items.map((item, i) => (
            <li
              key={i}
              className={`flex justify-between gap-2 px-2 py-1 rounded border border-slate-200/70 dark:border-slate-600/50 ${bgClass}`}
            >
              <span className="truncate text-slate-700 dark:text-slate-200">
                &bull; {item.product?.name || item.product_sku}
              </span>
              <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 shrink-0">
                {item.quantity.toLocaleString("id-ID")} {item.product?.unit || ""}
              </span>
            </li>
          ))}
        </ul>
      );
    }
    return <span className="text-slate-400">-</span>;
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
            <FileText className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
            {t("salesInvoice.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
            {t("salesInvoice.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* DROPDOWN EKSPOR EXCEL / PDF */}
          <div className="relative group z-20 flex-1 sm:flex-none">
            <button
              type="button"
              disabled={loading || displayedRows.length === 0}
              className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-50 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Printer className="w-4 h-4" />{" "}
              {isEn ? "Export Data" : "Ekspor Data"}
              <ChevronDown className="w-4 h-4" />
            </button>
            <div className="absolute right-0 top-full pt-1 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => handleExportData("excel")}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-emerald-600" />
                  {isEn ? "Download Excel (.xls)" : "Unduh Excel (.xls)"}
                </button>
                <button
                  type="button"
                  onClick={() => handleExportData("pdf")}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2"
                >
                  <Printer className="w-4 h-4 text-rose-600" />
                  {isEn ? "Print / Save PDF" : "Cetak / Simpan PDF"}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openPayModal()}
            className="flex-1 sm:flex-none bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <PlusCircle className="w-4 h-4" /> {t("salesInvoice.receiveDpBtn")}
          </button>
        </div>
      </div>

      {/* FILTER TAB */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
            filter === "all"
              ? "bg-rose-600 text-white shadow-sm"
              : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
          }`}
        >
          {t("salesInvoice.filterAll")}{" "}
          <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
            {loading ? "..." : readyDeliveries.length + invoices.length}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setFilter("unpaid")}
          className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
            filter === "unpaid"
              ? "bg-rose-600 text-white shadow-sm"
              : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
          }`}
        >
          {t("salesInvoice.filterUnpaidDp")}{" "}
          <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
            {loading ? "..." : readyDeliveries.length}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setFilter("paid")}
          className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
            filter === "paid"
              ? "bg-rose-600 text-white shadow-sm"
              : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
          }`}
        >
          {t("salesInvoice.filterPaid")}{" "}
          <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
            {loading ? "..." : invoices.length}
          </span>
        </button>
      </div>

      {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
              <Calendar className="w-4 h-4 text-rose-500" />
              {isEn ? "Period:" : "Periode:"}
            </span>
            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-rose-500 dark:[color-scheme:dark]"
            />
            <span className="text-slate-400 font-bold">-</span>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-rose-500 dark:[color-scheme:dark]"
            />
            {(startDate || endDate) && (
              <button
                type="button"
                onClick={() => {
                  setStartDate("");
                  setEndDate("");
                }}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-500 dark:text-slate-300 transition-colors"
                title={isEn ? "Clear date range" : "Hapus filter tanggal"}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("salesInvoice.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-rose-500 font-medium text-sm"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {hasAnyFilterOrSort && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full lg:w-auto shrink-0 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {t("table.resetFilter")}
            </button>
          )}
        </div>

        {!loading && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {t("table.showingOf", {
                shown: displayedRows.length,
                total: unifiedRows.length,
              })}{" "}
              {t("salesInvoice.docUnit")}
            </span>

            {hasAnyFilterOrSort && (
              <div className="flex flex-wrap items-center gap-1.5">
                {(startDate || endDate) && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
                    {isEn ? "Date:" : "Tanggal:"}{" "}
                    {startDate ? formatDate(startDate) : "..."} -{" "}
                    {endDate ? formatDate(endDate) : "..."}
                    <button
                      type="button"
                      onClick={() => {
                        setStartDate("");
                        setEndDate("");
                      }}
                      className="hover:text-red-500"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {INV_TEXT_COLS.map((col) => {
                  const f = columnFilters[col];
                  if (!f.text.trim() && !f.firstLetter) return null;
                  return (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold"
                    >
                      {colLabels[col]}:
                      {f.firstLetter &&
                        ` ${t("table.startsWith")} "${f.firstLetter}"`}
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
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
                    {t("table.sortPrefix")} {colLabels[sortConfig.key]} (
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

      {/* RINGKASAN TOTAL TAGIHAN, SUDAH DIBAYAR, & SISA TAGIHAN (MENGIKUTI FILTER AKTIF) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-600 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("salesInvoice.colTotalBill")}
            </span>
            <FileText className="w-4 h-4 text-rose-500" />
          </div>
          <div className="mt-2 text-2xl font-black text-slate-800 dark:text-white">
            {loading ? "..." : formatRp(summaryTotals.totalBill)}
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {loading
              ? ""
              : `${displayedRows.length} ${t("salesInvoice.docUnit")}${
                  startDate || endDate
                    ? ` • ${startDate ? formatDate(startDate) : "..."} - ${
                        endDate ? formatDate(endDate) : "..."
                      }`
                    : ""
                }`}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("salesInvoice.colPaidAmount")}
            </span>
            <CheckCircle className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-black text-emerald-600 dark:text-emerald-400">
            {loading ? "..." : formatRp(summaryTotals.totalPaid)}
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {isEn ? "Total payments received" : "Total pembayaran diterima"}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-amber-500 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("salesInvoice.colRemaining")}
            </span>
            <DollarSign className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-black text-amber-600 dark:text-amber-400">
            {loading ? "..." : formatRp(summaryTotals.totalRemaining)}
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {isEn
              ? "Outstanding receivables (filtered)"
              : "Sisa piutang belum lunas (sesuai filter)"}
          </p>
        </div>
      </div>

      {/* TABEL */}
      <div
        ref={tableTopRef}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1080px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.reference_no}
                    colKey="reference_no"
                    sortConfig={sortConfig}
                    filter={columnFilters.reference_no}
                    isOpen={openFilterCol?.key === "reference_no"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.customer}
                    colKey="customer"
                    sortConfig={sortConfig}
                    filter={columnFilters.customer}
                    isOpen={openFilterCol?.key === "customer"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.product}
                    colKey="product"
                    sortConfig={sortConfig}
                    filter={columnFilters.product}
                    isOpen={openFilterCol?.key === "product"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4">
                  <NumericColumnHeader
                    label={colLabels.due_date}
                    colKey="due_date"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="left"
                  />
                </th>
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.total}
                    colKey="total"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.paid_amount}
                    colKey="paid_amount"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.remaining_amount}
                    colKey="remaining_amount"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-center">
                  <TextColumnHeader
                    label={colLabels.delivery_status}
                    colKey="delivery_status"
                    sortConfig={sortConfig}
                    filter={columnFilters.delivery_status}
                    isOpen={openFilterCol?.key === "delivery_status"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                    align="center"
                  />
                </th>
                <th className="p-4 text-center">
                  <TextColumnHeader
                    label={colLabels.status}
                    colKey="status"
                    sortConfig={sortConfig}
                    filter={columnFilters.status}
                    isOpen={openFilterCol?.key === "status"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                    align="center"
                  />
                </th>
                <th className="p-4 font-semibold text-center">
                  {t("salesInvoice.colAction")}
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
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" /></td>
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" /></td>
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" /></td>
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" /></td>
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" /></td>
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 ml-auto" /></td>
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" /></td>
                    <td className="p-4"><div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" /></td>
                    <td className="p-4"><div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" /></td>
                    <td className="p-4"><div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-28 mx-auto" /></td>
                  </tr>
                ))
              ) : displayedRows.length === 0 ? (
                <tr>
                  <td colSpan={10} className="p-10 text-center text-slate-500 dark:text-slate-400">
                    {hasAnyFilterOrSort
                      ? t("salesInvoice.emptyFiltered")
                      : t("salesInvoice.empty")}
                  </td>
                </tr>
              ) : (
                paginatedRows.map((row) =>
                  !row.isPaid ? (
                    <tr
                      key={`u-${row.id}`}
                      className="border-b border-slate-100 dark:border-slate-700 bg-amber-50/40 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                    >
                      <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
                        {toInvoiceNo(row)}
                      </td>
                      <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
                        {row.contact?.name || "-"}
                      </td>
                      <td className="p-4 text-xs max-w-[230px]">
                        {renderProducts(
                          row.items,
                          "bg-white/70 dark:bg-slate-700/50"
                        )}
                      </td>
                      <td className="p-4 text-sm italic text-slate-400 dark:text-slate-500">
                        {row.due_date
                          ? `${t("salesInvoice.duePrefix")} ${formatDate(
                              row.due_date
                            )}`
                          : "-"}
                      </td>
                      <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
                        {formatRp(row.total)}
                      </td>
                      <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
                        {formatRp(row.paidCalc)}
                      </td>
                      <td className="p-4 font-black text-sm text-amber-700 dark:text-amber-400 text-right">
                        {formatRp(row.remainingCalc)}
                      </td>
                      <td className="p-4 text-center">
                        {renderDeliveryBadge(
                          row.delivery_status,
                          row.displayDeliveryStatus
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${
                            row.paidCalc > 0
                              ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40"
                              : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40"
                          }`}
                        >
                          {row.displayStatus}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => openPayModal(row.id)}
                            className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
                          >
                            <DollarSign className="w-3.5 h-3.5" />{" "}
                            {row.paidCalc > 0
                              ? t("salesInvoice.payPartialBtn")
                              : t("salesInvoice.payDpBtn")}
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePrintInvoice(row)}
                            title={t("salesInvoice.printPdfTitle")}
                            className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDetailDoc(row)}
                            className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditInvModal(row)}
                            title={t("salesInvoice.editTitle")}
                            className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteInvoice(row)}
                            title={t("salesInvoice.deleteTitle")}
                            className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    <tr
                      key={`p-${row.id}`}
                      className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
                        {toInvoiceNo(row)}
                      </td>
                      <td className="p-4 font-bold text-sm text-rose-700 dark:text-rose-400">
                        {row.contact?.name || "-"}
                      </td>
                      <td className="p-4 text-xs max-w-[230px]">
                        {renderProducts(
                          row.items,
                          "bg-slate-50 dark:bg-slate-700/50"
                        )}
                      </td>
                      <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                        {formatDate(row.due_date)}
                      </td>
                      <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
                        {formatRp(row.total)}
                      </td>
                      <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
                        {formatRp(row.paidCalc)}
                      </td>
                      <td className="p-4 font-bold text-sm text-slate-400 dark:text-slate-500 text-right">
                        Rp 0
                      </td>
                      <td className="p-4 text-center">
                        {renderDeliveryBadge(
                          row.delivery_status,
                          row.displayDeliveryStatus
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/40 rounded-full text-xs font-bold">
                          {t("salesInvoice.statusPaid")}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => handlePrintInvoice(row)}
                            title={t("salesInvoice.printPdfTitle")}
                            className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDetailDoc(row)}
                            className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )
              )}
            </tbody>
            {!loading && displayedRows.length > 0 && (
              <tfoot className="bg-slate-100 dark:bg-slate-900/70 border-t-2 border-slate-300 dark:border-slate-600">
                <tr>
                  <td
                    colSpan={4}
                    className="p-4 text-right text-xs font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-200"
                  >
                    {isEn
                      ? `GRAND TOTAL (${displayedRows.length} Invoices)`
                      : `TOTAL KESELURUHAN (${displayedRows.length} Faktur)`}
                  </td>
                  <td className="p-4 text-right font-black text-sm text-slate-900 dark:text-white whitespace-nowrap">
                    {formatRp(summaryTotals.totalBill)}
                  </td>
                  <td className="p-4 text-right font-black text-sm text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    {formatRp(summaryTotals.totalPaid)}
                  </td>
                  <td className="p-4 text-right font-black text-sm text-amber-700 dark:text-amber-400 whitespace-nowrap">
                    {formatRp(summaryTotals.totalRemaining)}
                  </td>
                  <td colSpan={3} className="p-4" />
                </tr>
              </tfoot>
            )}
          </table>
        </div>
        {!loading && (
          <PaginationBar
            currentPage={safePage}
            totalItems={displayedRows.length}
            pageSize={pageSize}
            itemUnit={t("salesInvoice.docUnit")}
            accent="rose"
            isEn={isEn}
            onPageChange={handlePageChange}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
          />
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

      {/* MODAL DETAIL & RIWAYAT MULTI-BANK */}
      {detailDoc && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setDetailDoc(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 gap-3">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white truncate">
                {t("salesInvoice.modalDetailTitle")} {toInvoiceNo(detailDoc)}
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handlePrintInvoice(detailDoc)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Printer className="w-4 h-4" />{" "}
                  {t("salesInvoice.printPdfBtn")}
                </button>
                <button
                  type="button"
                  onClick={() => setDetailDoc(null)}
                  className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
                  {t("salesInvoice.itemsSection")}
                </h4>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
                      <tr>
                        <th className="p-3">{t("salesInvoice.colProduct")}</th>
                        <th className="p-3 text-center">
                          {t("salesInvoice.colQty")}
                        </th>
                        <th className="p-3 text-center">
                          {t("salesDelivery.colDelivered")}
                        </th>
                        <th className="p-3 text-right">
                          {t("salesInvoice.colSellPrice")}
                        </th>
                        <th className="p-3 text-right">
                          {t("salesOrder.discountShort")}
                        </th>
                        <th className="p-3 text-right">
                          {t("salesInvoice.colSubtotal")}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {detailDoc.items.map((item, i) => (
                        <tr
                          key={i}
                          className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
                        >
                          <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
                            {item.product?.name || item.product_sku}
                          </td>
                          <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
                            {item.quantity.toLocaleString("id-ID")}
                          </td>
                          <td className="p-3 text-center font-bold text-purple-600 dark:text-purple-400">
                            {(item.delivered_qty ?? 0).toLocaleString("id-ID")}
                          </td>
                          <td className="p-3 text-right text-slate-600 dark:text-slate-400">
                            {formatRp(item.price)}
                          </td>
                          <td className="p-3 text-right text-rose-600 dark:text-rose-400">
                            {(item.discount ?? 0) > 0
                              ? `-${formatRp(item.discount!)}`
                              : "-"}
                          </td>
                          <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
                            {formatRp(item.sub_total)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
                      <tr>
                        <th
                          colSpan={5}
                          className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
                        >
                          Grand Total
                        </th>
                        <th className="p-3 text-right font-black text-rose-700 dark:text-rose-400 text-lg">
                          {formatRp(detailDoc.total)}
                        </th>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
                  {t("salesInvoice.paymentHistoryTitle")}
                </h4>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
                      <tr>
                        <th className="p-3">{t("salesOrder.colDate")}</th>
                        <th className="p-3">{t("salesInvoice.colPayType")}</th>
                        <th className="p-3">{t("salesInvoice.colPayBank")}</th>
                        <th className="p-3">{t("salesInvoice.colPayRef")}</th>
                        <th className="p-3 text-right">
                          {t("salesInvoice.colAmountIn")}
                        </th>
                        <th className="p-3 text-center">
                          {t("salesInvoice.colAction")}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {detailDoc.payments && detailDoc.payments.length > 0 ? (
                        detailDoc.payments.map((pay) => (
                          <tr
                            key={pay.id}
                            className="border-t border-slate-100 dark:border-slate-700"
                          >
                            <td className="p-3 text-slate-700 dark:text-slate-300">
                              {formatDate(pay.date)}
                            </td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                                {getPaymentTypeLabel(pay.payment_type)}
                              </span>
                            </td>
                            <td className="p-3 font-semibold text-slate-800 dark:text-white">
                              {pay.payment_account?.name ||
                                pay.payment_account_code}
                            </td>
                            <td className="p-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                              {pay.reference_no || "-"}
                            </td>
                            <td className="p-3 text-right font-bold text-emerald-600 dark:text-emerald-400">
                              {formatRp(pay.amount)}
                            </td>
                            <td className="p-3 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openEditPayModal(detailDoc, pay)}
                                  title={t("salesInvoice.editPayTitle")}
                                  className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-1.5 rounded-lg transition-colors"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={submitting}
                                  onClick={() => handleDeletePayment(pay)}
                                  title={t("salesInvoice.deletePayTitle")}
                                  className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-50 p-1.5 rounded-lg transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={6}
                            className="p-4 text-center text-xs text-slate-400 dark:text-slate-500"
                          >
                            {t("salesInvoice.emptyPayments")}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL TERIMA PEMBAYARAN */}
      {showPayModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowPayModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {t("salesInvoice.modalPayDpTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowPayModal(false)}
                className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("salesInvoice.selectBillLabel")}
                </label>
                <select
                  required
                  value={selectedSoId}
                  onChange={(e) => handleSelectSo(e.target.value)}
                  className="w-full border border-rose-200 dark:border-rose-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-rose-500"
                >
                  <option value="" disabled>
                    {t("salesInvoice.selectDeliveryPlaceholder")}
                  </option>
                  {readyDeliveries.map((so) => {
                    const rem = Math.max(
                      0,
                      Number(so.total) - Number(so.paid_amount ?? 0)
                    );
                    return (
                      <option key={so.id} value={so.id}>
                        [{toInvoiceNo(so)}] {so.contact?.name} -{" "}
                        {t("salesInvoice.remainingHint")} {formatRp(rem)}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("salesInvoice.payTypeLabel")}
                  </label>
                  <select
                    value={paymentType}
                    onChange={(e) =>
                      setPaymentType(
                        e.target.value as "DP" | "Cicilan" | "Pelunasan"
                      )
                    }
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    <option value="DP">{t("salesInvoice.payTypeDp")}</option>
                    <option value="Cicilan">
                      {t("salesInvoice.payTypeInstallment")}
                    </option>
                    <option value="Pelunasan">
                      {t("salesInvoice.payTypeFull")}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("salesInvoice.amountReceivedLabel")}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-rose-500"
                  />
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
                    {t("salesInvoice.remainingHint")} {formatRp(remainingHint)}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("salesInvoice.selectBankLabel")}
                  </label>
                  <select
                    required
                    value={paymentAccount}
                    onChange={(e) => setPaymentAccount(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    <option value="" disabled>
                      {t("salesInvoice.selectBankPlaceholder")}
                    </option>
                    {banks.map((b) => (
                      <option key={b.code} value={b.code}>
                        [{b.code}] {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("salesInvoice.payDateLabel")}
                  </label>
                  <input
                    type="date"
                    required
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("salesInvoice.notesOptional")}
                </label>
                <input
                  type="text"
                  value={paymentNotes}
                  onChange={(e) => setPaymentNotes(e.target.value)}
                  placeholder={t("salesInvoice.notesPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowPayModal(false)}
                  className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("salesInvoice.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />{" "}
                  {submitting
                    ? t("salesOrder.saving")
                    : t("salesInvoice.savePayBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT JATUH TEMPO & CATATAN INVOICE */}
      {editInvTarget && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
          onClick={() => setEditInvTarget(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {t("salesInvoice.modalEditInvTitle")}
                </h3>
                <p className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400 mt-0.5">
                  {toInvoiceNo(editInvTarget)} • {editInvTarget.contact?.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditInvTarget(null)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleEditInvSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("salesOrder.colDueDate")}
                </label>
                <input
                  type="date"
                  required
                  value={editInvDueDate}
                  onChange={(e) => setEditInvDueDate(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("salesInvoice.notesOptional")}
                </label>
                <textarea
                  rows={3}
                  value={editInvNotes}
                  onChange={(e) => setEditInvNotes(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setEditInvTarget(null)}
                  className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("salesInvoice.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting
                    ? t("salesOrder.saving")
                    : t("salesInvoice.saveEditBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT PEMBAYARAN INVOICE */}
      {editPayTarget && (
        <div
          className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 backdrop-blur-sm"
          onClick={() => setEditPayTarget(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {t("salesInvoice.modalEditPayTitle")}
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                  {toInvoiceNo(editPayTarget.sale)} •{" "}
                  {editPayTarget.payment.reference_no ||
                    `#${editPayTarget.payment.id}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditPayTarget(null)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleEditPaySubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("salesInvoice.payTypeLabel")}
                  </label>
                  <select
                    value={editPayType}
                    onChange={(e) =>
                      setEditPayType(
                        e.target.value as "DP" | "Cicilan" | "Pelunasan"
                      )
                    }
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="DP">{t("salesInvoice.payTypeDp")}</option>
                    <option value="Cicilan">
                      {t("salesInvoice.payTypeInstallment")}
                    </option>
                    <option value="Pelunasan">
                      {t("salesInvoice.payTypeFull")}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("salesInvoice.amountReceivedLabel")}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={editPayAmount}
                    onChange={(e) => setEditPayAmount(Number(e.target.value))}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-black text-right outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("salesInvoice.selectBankLabel")}
                  </label>
                  <select
                    required
                    value={editPayAccount}
                    onChange={(e) => setEditPayAccount(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="" disabled>
                      {t("salesInvoice.selectBankPlaceholder")}
                    </option>
                    {banks.map((b) => (
                      <option key={b.code} value={b.code}>
                        [{b.code}] {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("salesInvoice.payDateLabel")}
                  </label>
                  <input
                    type="date"
                    required
                    value={editPayDate}
                    onChange={(e) => setEditPayDate(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("salesInvoice.notesOptional")}
                </label>
                <input
                  type="text"
                  value={editPayNotes}
                  onChange={(e) => setEditPayNotes(e.target.value)}
                  placeholder={t("salesInvoice.notesPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setEditPayTarget(null)}
                  className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("salesInvoice.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting
                    ? t("salesOrder.saving")
                    : t("salesInvoice.saveEditBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}