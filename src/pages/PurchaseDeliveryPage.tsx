// // src/pages/PurchaseDelivery.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { 
//   CheckSquare, Search, Truck, X, Loader2, PackageCheck 
// } from "lucide-react";

// // Tipe Data
// type Supplier = { id: number; name: string; };
// type PurchaseItem = { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product: { name: string; unit: string; } };
// type Purchase = { id: number; date: string; reference_no: string; contact: Supplier; total: number; status: string; items: PurchaseItem[] };

// export default function PurchaseDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<Purchase[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<Purchase[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [selectedPO, setSelectedPO] = useState<Purchase | null>(null);

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [delRes, poRes] = await Promise.all([
//         api.get('/purchases?status=Pengiriman'), // Ambil riwayat penerimaan
//         api.get('/purchases?status=Pesanan')     // Ambil PO yang siap diterima
//       ]);
//       setDeliveries(delRes.data.data || []);
//       setPendingOrders(poRes.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectPO = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const poId = Number(e.target.value);
//     const po = pendingOrders.find(p => p.id === poId);
//     setSelectedPO(po || null);
//   };

//   const handleProcessDelivery = async () => {
//     if (!selectedPO) return;
    
//     setIsProcessing(true);
//     try {
//       await api.put(`/purchases/${selectedPO.id}/receive`);
//       alert("Barang berhasil diterima! Stok dan HPP Produk telah di-update secara otomatis.");
//       setIsModalOpen(false);
//       setSelectedPO(null);
//       fetchData(); // Refresh data
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal memproses penerimaan barang");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const filteredDeliveries = deliveries.filter(d => 
//     d.reference_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     d.contact.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10 relative">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Truck className="text-emerald-600" size={28} /> Pengiriman Pembelian
//           </h1>
//           <p className="text-slate-500 mt-1">Terima barang dari Supplier dan otomatis update stok & HPP</p>
//         </div>
//         <button 
//           onClick={() => { setSelectedPO(null); setIsModalOpen(true); }}
//           className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <CheckSquare size={18} /> Proses Penerimaan Barang
//         </button>
//       </div>

//       {/* TABEL RIWAYAT PENERIMAAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari No. Referensi atau Supplier..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-16 text-center">ID</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tanggal PO</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi PO</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pemasok</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredDeliveries.length === 0 ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Belum ada barang yang diterima.</td></tr>
//               ) : (
//                 filteredDeliveries.map((del) => (
//                   <tr key={del.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm text-center font-bold text-slate-400">#{del.id}</td>
//                     <td className="p-4 text-sm text-slate-700">{new Date(del.date).toLocaleDateString('id-ID')}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{del.reference_no || '-'}</td>
//                     <td className="p-4 text-sm font-medium text-blue-700">{del.contact.name}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold flex items-center justify-center gap-1 w-max mx-auto">
//                         <PackageCheck size={14} /> Diterima
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL PROSES PENERIMAAN BARANG */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[95vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Proses Penerimaan Barang dari PO</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <div className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                
//                 {/* Pilih PO yang pending */}
//                 <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100">
//                   <label className="block text-sm font-bold text-blue-900 mb-2">Pilih Pesanan (PO) yang Datang</label>
//                   <select 
//                     className="w-full border border-blue-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white font-medium"
//                     value={selectedPO?.id || ""} onChange={handleSelectPO}
//                   >
//                     <option value="" disabled>-- Pilih Dokumen PO yang berstatus 'Pesanan' --</option>
//                     {pendingOrders.map(po => (
//                       <option key={po.id} value={po.id}>
//                         {po.reference_no ? `[${po.reference_no}] ` : `[PO #${po.id}] `} 
//                         - {po.contact.name} (Tgl: {new Date(po.date).toLocaleDateString('id-ID')})
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Detail Barang yang Akan Diterima */}
//                 {selectedPO && (
//                   <div>
//                     <h4 className="font-bold text-slate-800 mb-3 border-b pb-2">Rincian Barang yang akan masuk Gudang</h4>
//                     <table className="w-full text-left border-collapse border border-slate-300">
//                       <thead className="bg-slate-100">
//                         <tr>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center">No</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold">SKU / Nama Produk</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-center">Kuantitas</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Harga Beli Baru</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {selectedPO.items.map((item, idx) => (
//                           <tr key={idx} className="bg-emerald-50/30">
//                             <td className="p-2 border border-slate-300 text-center text-sm">{idx + 1}</td>
//                             <td className="p-2 border border-slate-300 text-sm">
//                               <span className="font-mono font-bold text-slate-600 mr-2">[{item.product_sku}]</span>
//                               {item.product?.name || 'Unknown Product'}
//                             </td>
//                             <td className="p-2 border border-slate-300 text-center text-sm font-bold text-emerald-700">
//                               + {item.quantity} {item.product?.unit}
//                             </td>
//                             <td className="p-2 border border-slate-300 text-right text-sm">
//                               {formatRupiah(item.price)}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
                    
//                     <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800 flex gap-2">
//                       <div className="font-bold">Info Sistem:</div>
//                       <div>
//                         Menyelesaikan proses ini akan otomatis <b>menambah Stok Gudang</b> dan <b>memperbarui HPP (Harga Pokok)</b> produk menggunakan metode rata-rata (Moving Average).
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* FOOTER ACTION */}
//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
//                 <button 
//                   onClick={handleProcessDelivery} 
//                   disabled={isProcessing || !selectedPO} 
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
//                 >
//                   {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <><CheckSquare size={18} /> Proses & Simpan ke Gudang</>}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseDeliveryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Truck, CheckSquare, Eye, CornerUpRight, X } from "lucide-react";

// type PurchaseItem = {
//   id: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string };
// };
// type Purchase = {
//   id: number;
//   date: string;
//   reference_no: string;
//   status: string;
//   total: number;
//   notes: string;
//   contact?: { name: string };
//   items?: PurchaseItem[];
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function PurchaseDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<Purchase[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<Purchase[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [detailPo, setDetailPo] = useState<Purchase | null>(null);
//   const [showReceiveModal, setShowReceiveModal] = useState(false);
//   const [selectedPoId, setSelectedPoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<Purchase | null>(null);
//   const [returnReason, setReturnReason] = useState("");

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
//       const [dRes, pRes] = await Promise.all([
//         fetch(`${API_BASE}/purchases?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/purchases?status=Pesanan`, { headers: authHeaders() }),
//       ]);
//       setDeliveries((await dRes.json()).data || []);
//       setPendingOrders((await pRes.json()).data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleReceive = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId) return;
//     if (!window.confirm("Terima barang, perbarui HPP Moving Average, dan catat Jurnal Hutang Usaha?")) return;

//     const res = await fetch(`${API_BASE}/purchases/${selectedPoId}/receive`, {
//       method: "PUT",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses penerimaan");
//     alert(json.message);
//     setShowReceiveModal(false);
//     setSelectedPoId("");
//     await fetchData();
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !returnReason.trim()) return;
//     if (!window.confirm("Proses retur pembelian (Debit Note) dan keluarkan stok?")) return;

//     const res = await fetch(`${API_BASE}/purchases/${returnTarget.id}/return`, {
//       method: "POST",
//       headers: authHeaders(),
//       body: JSON.stringify({ reason: returnReason }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses retur");
//     alert(json.message);
//     setReturnTarget(null);
//     setReturnReason("");
//     await fetchData();
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Truck className="text-emerald-600 w-7 h-7" /> Penerimaan Pembelian
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Terima barang dari Pemasok, update HPP Moving Average, dan catat Jurnal Hutang Usaha
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowReceiveModal(true)}
//           className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
//         >
//           <CheckSquare className="w-4 h-4" /> Proses Penerimaan
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-32 font-semibold text-slate-600 text-sm">Tanggal PO</th>
//                 <th className="p-4 w-48 font-semibold text-slate-600 text-sm">Supplier</th>
//                 <th className="p-4 font-semibold text-slate-600 text-sm">Catatan Penerimaan</th>
//                 <th className="p-4 w-32 text-center font-semibold text-slate-600 text-sm">Status</th>
//                 <th className="p-4 text-center font-semibold text-slate-600 text-sm">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data penerimaan...
//                   </td>
//                 </tr>
//               ) : deliveries.length > 0 ? (
//                 deliveries.map((del) => (
//                   <tr key={del.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm font-medium text-slate-700">
//                       {new Date(del.date).toLocaleDateString("id-ID")}
//                     </td>
//                     <td className="p-4 font-bold text-sm text-slate-800">{del.contact?.name || "-"}</td>
//                     <td className="p-4 text-xs font-medium text-slate-600 whitespace-pre-wrap">
//                       {del.notes || "Tidak ada catatan"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">
//                         Diterima
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(del)}
//                           title="Lihat Detail Barang"
//                           className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           title="Retur Barang ke Supplier (Debit Note)"
//                           className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg"
//                         >
//                           <CornerUpRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500">
//                     Belum ada riwayat penerimaan barang.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL TERIMA BARANG */}
//       {showReceiveModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowReceiveModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Terima Barang dari PO</h3>
//               <button type="button" onClick={() => setShowReceiveModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReceive} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   Dokumen Pesanan (PO)
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => setSelectedPoId(e.target.value)}
//                   className="w-full border border-emerald-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">-- Pilih PO yang Diterima --</option>
//                   {pendingOrders.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name} - {formatRp(po.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-900">
//                 <b>Info Sistem:</b> Menyimpan form ini akan menambah stok, merevisi HPP (Moving Average), dan membuat Jurnal Hutang Usaha otomatis.
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowReceiveModal(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <CheckSquare className="w-4 h-4" /> Simpan ke Gudang
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR */}
//       {returnTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setReturnTarget(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-rose-50">
//               <h3 className="text-lg font-bold text-rose-800 flex items-center gap-2">
//                 <CornerUpRight className="w-5 h-5" /> Retur Pembelian (Debit Note)
//               </h3>
//               <button type="button" onClick={() => setReturnTarget(null)} className="text-slate-400 hover:text-rose-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border">
//                 Supplier: <b className="text-slate-800">{returnTarget.contact?.name}</b>
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">Alasan Retur / Komplain</label>
//                 <textarea
//                   required
//                   rows={3}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder="Cth: Barang cacat pabrik, kadaluwarsa..."
//                   className="w-full border border-slate-300 rounded-lg p-3 text-sm"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold"
//                 >
//                   Keluarkan &amp; Retur
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL */}
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Rincian Penerimaan: {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-slate-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">Produk</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">Qty Diterima</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">Harga Beli</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">Subtotal</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {(detailPo.items || []).map((it) => (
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

// src/pages/PurchaseDeliveryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Truck, CheckSquare, Eye, CornerUpRight, X } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type PurchaseItem = {
//   id: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string };
// };
// type Purchase = {
//   id: number;
//   date: string;
//   reference_no: string;
//   status: string;
//   total: number;
//   notes: string;
//   contact?: { name: string };
//   items?: PurchaseItem[];
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function PurchaseDeliveryPage() {
//   const { locale, t } = useLanguage();
//   const [deliveries, setDeliveries] = useState<Purchase[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<Purchase[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [detailPo, setDetailPo] = useState<Purchase | null>(null);
//   const [showReceiveModal, setShowReceiveModal] = useState(false);
//   const [selectedPoId, setSelectedPoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<Purchase | null>(null);
//   const [returnReason, setReturnReason] = useState("");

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
//       const [dRes, pRes] = await Promise.all([
//         fetch(`${API_BASE}/purchases?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/purchases?status=Pesanan`, { headers: authHeaders() }),
//       ]);
//       setDeliveries((await dRes.json()).data || []);
//       setPendingOrders((await pRes.json()).data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleReceive = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId) return;
//     if (!window.confirm(t("purchaseDelivery.confirmReceive"))) return;

//     const res = await fetch(`${API_BASE}/purchases/${selectedPoId}/receive`, {
//       method: "PUT",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || t("purchaseDelivery.errReceive"));
//     alert(json.message);
//     setShowReceiveModal(false);
//     setSelectedPoId("");
//     await fetchData();
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !returnReason.trim()) return;
//     if (!window.confirm(t("purchaseDelivery.confirmReturn"))) return;

//     const res = await fetch(`${API_BASE}/purchases/${returnTarget.id}/return`, {
//       method: "POST",
//       headers: authHeaders(),
//       body: JSON.stringify({ reason: returnReason }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || t("purchaseDelivery.errReturn"));
//     alert(json.message);
//     setReturnTarget(null);
//     setReturnReason("");
//     await fetchData();
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Truck className="text-emerald-600 w-7 h-7" /> {t("purchaseDelivery.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("purchaseDelivery.subtitle")}</p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowReceiveModal(true)}
//           className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
//         >
//           <CheckSquare className="w-4 h-4" /> {t("purchaseDelivery.processBtn")}
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-32 font-semibold text-slate-600 text-sm">{t("purchaseDelivery.colPoDate")}</th>
//                 <th className="p-4 w-48 font-semibold text-slate-600 text-sm">{t("purchaseDelivery.colSupplier")}</th>
//                 <th className="p-4 font-semibold text-slate-600 text-sm">{t("purchaseDelivery.colNotes")}</th>
//                 <th className="p-4 w-32 text-center font-semibold text-slate-600 text-sm">{t("purchaseDelivery.colStatus")}</th>
//                 <th className="p-4 text-center font-semibold text-slate-600 text-sm">{t("purchaseDelivery.colAction")}</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500 animate-pulse">
//                     {t("purchaseDelivery.loading")}
//                   </td>
//                 </tr>
//               ) : deliveries.length > 0 ? (
//                 deliveries.map((del) => (
//                   <tr key={del.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm font-medium text-slate-700">
//                       {new Date(del.date).toLocaleDateString(locale === "id" ? "id-ID" : "en-GB")}
//                     </td>
//                     <td className="p-4 font-bold text-sm text-slate-800">{del.contact?.name || "-"}</td>
//                     <td className="p-4 text-xs font-medium text-slate-600 whitespace-pre-wrap">
//                       {del.notes || t("purchaseDelivery.noNotes")}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">
//                         {t("purchaseDelivery.statusReceived")}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(del)}
//                           title={t("purchaseDelivery.viewDetail")}
//                           className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           title={t("purchaseDelivery.returnItem")}
//                           className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg"
//                         >
//                           <CornerUpRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500">
//                     {t("purchaseDelivery.empty")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL TERIMA BARANG */}
//       {showReceiveModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowReceiveModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">{t("purchaseDelivery.modalReceiveTitle")}</h3>
//               <button type="button" onClick={() => setShowReceiveModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReceive} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   {t("purchaseDelivery.selectPoLabel")}
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => setSelectedPoId(e.target.value)}
//                   className="w-full border border-emerald-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">{t("purchaseDelivery.selectPoPlaceholder")}</option>
//                   {pendingOrders.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name} - {formatRp(po.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-900">
//                 <b>{t("purchaseDelivery.systemInfoTitle")}</b> {t("purchaseDelivery.systemInfoDesc")}
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowReceiveModal(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <CheckSquare className="w-4 h-4" /> {t("purchaseDelivery.saveToWarehouse")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR */}
//       {returnTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setReturnTarget(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-rose-50">
//               <h3 className="text-lg font-bold text-rose-800 flex items-center gap-2">
//                 <CornerUpRight className="w-5 h-5" /> {t("purchaseDelivery.modalReturnTitle")}
//               </h3>
//               <button type="button" onClick={() => setReturnTarget(null)} className="text-slate-400 hover:text-rose-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border">
//                 {t("purchaseDelivery.colSupplier")}: <b className="text-slate-800">{returnTarget.contact?.name}</b>
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   {t("purchaseDelivery.returnReasonLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={3}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder={t("purchaseDelivery.returnReasonPlaceholder")}
//                   className="w-full border border-slate-300 rounded-lg p-3 text-sm"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold"
//                 >
//                   {t("purchaseDelivery.processReturnBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL */}
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {t("purchaseDelivery.detailTitle")} {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-slate-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">{t("purchaseOrder.colProduct")}</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">{t("purchaseDelivery.colQtyReceived")}</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">{t("purchaseOrder.colBuyPrice")}</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">{t("purchaseOrder.colSubtotal")}</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {(detailPo.items || []).map((it) => (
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

// // src/pages/purchases/PurchaseDeliveryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Truck, CheckSquare, Eye, CornerUpRight, X } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type Warehouse = { id: number; code?: string; name: string };
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchaseDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: PurchaseItem[];
// };

// const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) => (s ? new Date(s).toLocaleDateString("id-ID") : "-");

// export default function PurchaseDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<PurchaseDoc[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<PurchaseDoc[]>([]);
//   const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showReceiveModal, setShowReceiveModal] = useState(false);
//   const [receivePoId, setReceivePoId] = useState("");
//   const [receiveWhId, setReceiveWhId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<PurchaseDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/purchases/deliveries");
//       const d = res.data?.data;
//       setDeliveries(d?.deliveries ?? []);
//       setPendingOrders(d?.pendingOrders ?? []);
//       setWarehouses(d?.warehouses ?? []);
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memuat data penerimaan.") });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleReceive = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!receivePoId || !receiveWhId || !window.confirm("Simpan barang ke gudang dan catat Jurnal Hutang?")) return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${receivePoId}/receive`, {
//         warehouse_id: Number(receiveWhId),
//       });
//       setFeedback({ type: "success", msg: res.data?.message || "Penerimaan berhasil diproses." });
//       setShowReceiveModal(false);
//       setReceivePoId("");
//       setReceiveWhId("");
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memproses penerimaan.") });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !window.confirm("Proses retur barang ke Supplier? Tindakan tidak dapat dibatalkan.")) return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${returnTarget.id}/return`, {
//         warehouse_id: Number(returnWhId),
//         reason: returnReason,
//       });
//       setFeedback({ type: "success", msg: res.data?.message || "Retur berhasil diproses." });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memproses retur.") });
//     } finally {
//       setSubmitting(false);
//     }
//   };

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

//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold flex items-center gap-3">
//             <Truck className="text-emerald-600 w-7 h-7" /> Penerimaan Pembelian
//           </h1>
//           <p className="text-slate-500 mt-1">Pilih Gudang Penyimpanan untuk PO yang datang dari Pemasok</p>
//         </div>
//         <button
//           onClick={() => setShowReceiveModal(true)}
//           className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center"
//         >
//           <CheckSquare className="w-4 h-4" /> Proses Penerimaan
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b text-sm text-slate-600">
//               <tr>
//                 <th className="p-4 w-32 font-semibold">Tanggal PO</th>
//                 <th className="p-4 w-48 font-semibold">Supplier</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Catatan Gudang Penerima</th>
//                 <th className="p-4 w-32 text-center font-semibold">Status</th>
//                 <th className="p-4 text-center font-semibold">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr key={i} className="border-b animate-pulse">
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-20" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-32" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-36" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-48" /></td>
//                     <td className="p-4"><div className="h-6 bg-slate-200 rounded-full w-20 mx-auto" /></td>
//                     <td className="p-4"><div className="h-6 bg-slate-200 rounded w-16 mx-auto" /></td>
//                   </tr>
//                 ))
//               ) : deliveries.length === 0 ? (
//                 <tr><td colSpan={6} className="p-10 text-center text-slate-500">Belum ada riwayat penerimaan barang.</td></tr>
//               ) : (
//                 deliveries.map((del) => (
//                   <tr key={del.id} className="border-b hover:bg-slate-50">
//                     <td className="p-4 text-sm font-medium">{formatDate(del.date)}</td>
//                     <td className="p-4 font-bold text-sm">{del.contact?.name || "-"}</td>
//                     <td className="p-4 text-xs max-w-[230px]">
//                       {del.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold truncate">{del.items[0].product?.name || del.items[0].product_sku}</div>
//                           <span className="text-[11px] text-slate-500">
//                             {del.items[0].quantity.toLocaleString("id-ID")} {del.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : (
//                         <ul className="space-y-1">
//                           {del.items.map((item, i) => (
//                             <li key={i} className="flex justify-between gap-2 bg-slate-50 px-2 py-1 rounded border">
//                               <span className="truncate">• {item.product?.name || item.product_sku}</span>
//                               <span className="text-[10px] font-bold text-emerald-600 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")} {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </td>
//                     <td className="p-4 text-xs text-slate-600 whitespace-pre-wrap">{del.notes || "Tidak ada catatan"}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">Diterima</span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button onClick={() => setDetailDoc(del)} className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg" title="Lihat Detail">
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button onClick={() => setReturnTarget(del)} className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg" title="Retur Barang">
//                           <CornerUpRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL DETAIL */}
//       {detailDoc && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm" onClick={() => setDetailDoc(null)}>
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600" onClick={(e) => e.stopPropagation()}>
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Rincian Penerimaan: {detailDoc.reference_no || `#${detailDoc.id}`}</h3>
//               <button onClick={() => setDetailDoc(null)}><X className="w-5 h-5 text-slate-400" /></button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border border-slate-200 text-sm">
//                 <thead className="bg-slate-100">
//                   <tr>
//                     <th className="p-3">Produk</th>
//                     <th className="p-3 text-center">Qty Diterima</th>
//                     <th className="p-3 text-right">Harga Beli</th>
//                     <th className="p-3 text-right">Subtotal</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailDoc.items.map((item, i) => (
//                     <tr key={i} className="border-t">
//                       <td className="p-3 font-medium">{item.product?.name || item.product_sku}</td>
//                       <td className="p-3 text-center font-bold">{item.quantity.toLocaleString("id-ID")}</td>
//                       <td className="p-3 text-right">{formatRp(item.price)}</td>
//                       <td className="p-3 text-right font-bold">{formatRp(item.sub_total)}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//                 <tfoot className="bg-slate-50 border-t">
//                   <tr>
//                     <th colSpan={3} className="p-3 text-right uppercase text-slate-600">Grand Total</th>
//                     <th className="p-3 text-right font-black text-emerald-700 text-lg">{formatRp(detailDoc.total)}</th>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA BARANG */}
//       {showReceiveModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600 shadow-2xl">
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Terima Barang dari PO</h3>
//               <button onClick={() => setShowReceiveModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
//             </div>
//             <form onSubmit={handleReceive} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold mb-1">Dokumen Pesanan (PO)</label>
//                 <select required value={receivePoId} onChange={(e) => setReceivePoId(e.target.value)} className="w-full border border-emerald-200 rounded-lg p-3 font-semibold">
//                   <option value="" disabled>-- Pilih PO yang Diterima --</option>
//                   {pendingOrders.map((po) => (
//                     <option key={po.id} value={po.id}>[{po.reference_no || `PO #${po.id}`}] {po.contact?.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold mb-1">Bongkar Muat di Gudang</label>
//                 <select required value={receiveWhId} onChange={(e) => setReceiveWhId(e.target.value)} className="w-full border rounded-lg p-3 font-bold text-indigo-700 bg-slate-50">
//                   <option value="" disabled>-- Pilih Lokasi Gudang --</option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>{w.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button type="button" onClick={() => setShowReceiveModal(false)} className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Batal</button>
//                 <button type="submit" disabled={submitting} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <CheckSquare className="w-4 h-4" /> Simpan ke Gudang
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR */}
//       {returnTarget && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600 shadow-2xl">
//             <div className="flex justify-between items-center p-5 border-b bg-rose-50">
//               <h3 className="text-lg font-bold text-rose-800 flex items-center gap-2">
//                 <CornerUpRight className="w-5 h-5" /> Retur Pembelian (Debit Note)
//               </h3>
//               <button onClick={() => setReturnTarget(null)}><X className="w-5 h-5 text-slate-400" /></button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm bg-slate-50 p-3 rounded-lg border">
//                 Supplier: <b>{returnTarget.contact?.name}</b> ({returnTarget.reference_no || `PO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold mb-1">Keluarkan dari Gudang</label>
//                 <select required value={returnWhId} onChange={(e) => setReturnWhId(e.target.value)} className="w-full border rounded-lg p-3">
//                   <option value="" disabled>-- Pilih Gudang Asal Retur --</option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>{w.code ? `[${w.code}] ` : ""}{w.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold mb-1">Alasan Retur</label>
//                 <textarea required rows={2} value={returnReason} onChange={(e) => setReturnReason(e.target.value)} placeholder="Cth: Barang cacat pabrik..." className="w-full border rounded-lg p-3" />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button type="button" onClick={() => setReturnTarget(null)} className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Batal</button>
//                 <button type="submit" disabled={submitting} className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <CornerUpRight className="w-4 h-4" /> Keluarkan & Retur
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/purchases/PurchaseDeliveryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Truck, CheckSquare, Eye, CornerUpRight, X } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type Warehouse = { id: number; code?: string; name: string };
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchaseDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: PurchaseItem[];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// export default function PurchaseDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<PurchaseDoc[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<PurchaseDoc[]>([]);
//   const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showReceiveModal, setShowReceiveModal] = useState(false);
//   const [receivePoId, setReceivePoId] = useState("");
//   const [receiveWhId, setReceiveWhId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<PurchaseDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/purchases/deliveries");
//       const d = res.data?.data;
//       setDeliveries(d?.deliveries ?? []);
//       setPendingOrders(d?.pendingOrders ?? []);
//       setWarehouses(d?.warehouses ?? []);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data penerimaan."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleReceive = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !receivePoId ||
//       !receiveWhId ||
//       !window.confirm("Simpan barang ke gudang dan catat Jurnal Hutang?")
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${receivePoId}/receive`, {
//         warehouse_id: Number(receiveWhId),
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penerimaan berhasil diproses.",
//       });
//       setShowReceiveModal(false);
//       setReceivePoId("");
//       setReceiveWhId("");
//       await fetchData();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses penerimaan."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !returnTarget ||
//       !window.confirm(
//         "Proses retur barang ke Supplier? Tindakan tidak dapat dibatalkan."
//       )
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${returnTarget.id}/return`, {
//         warehouse_id: Number(returnWhId),
//         reason: returnReason,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Retur berhasil diproses.",
//       });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       await fetchData();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses retur."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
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
//             <Truck className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
//             Penerimaan Pembelian
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Pilih Gudang Penyimpanan untuk PO yang datang dari Pemasok
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowReceiveModal(true)}
//           className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <CheckSquare className="w-4 h-4" /> Proses Penerimaan
//         </button>
//       </div>

//       {/* TABEL PENERIMAAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-32 font-semibold">Tanggal PO</th>
//                 <th className="p-4 w-48 font-semibold">Supplier</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Catatan Gudang Penerima</th>
//                 <th className="p-4 w-32 text-center font-semibold">Status</th>
//                 <th className="p-4 text-center font-semibold">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : deliveries.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada riwayat penerimaan barang.
//                   </td>
//                 </tr>
//               ) : (
//                 deliveries.map((del) => (
//                   <tr
//                     key={del.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                       {formatDate(del.date)}
//                     </td>
//                     <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                       {del.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[230px]">
//                       {del.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {del.items[0].product?.name ||
//                               del.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {del.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {del.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : (
//                         <ul className="space-y-1">
//                           {del.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </td>
//                     <td className="p-4 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {del.notes || "Tidak ada catatan"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold border border-emerald-200 dark:border-emerald-800/40">
//                         Diterima
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                           title="Lihat Detail"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title="Retur Barang"
//                         >
//                           <CornerUpRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL DETAIL */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Penerimaan: {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailDoc(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse text-sm">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                     <tr>
//                       <th className="p-3">Produk</th>
//                       <th className="p-3 text-center">Qty Diterima</th>
//                       <th className="p-3 text-right">Harga Beli</th>
//                       <th className="p-3 text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailDoc.items.map((item, i) => (
//                       <tr
//                         key={i}
//                         className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                       >
//                         <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                           {item.product?.name || item.product_sku}
//                         </td>
//                         <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                           {item.quantity.toLocaleString("id-ID")}
//                         </td>
//                         <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                           {formatRp(item.price)}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={3}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         Grand Total
//                       </th>
//                       <th className="p-3 text-right font-black text-emerald-700 dark:text-emerald-400 text-lg">
//                         {formatRp(detailDoc.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA BARANG */}
//       {showReceiveModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowReceiveModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Terima Barang dari PO
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowReceiveModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReceive} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Dokumen Pesanan (PO)
//                 </label>
//                 <select
//                   required
//                   value={receivePoId}
//                   onChange={(e) => setReceivePoId(e.target.value)}
//                   className="w-full border border-emerald-200 dark:border-emerald-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih PO yang Diterima --
//                   </option>
//                   {pendingOrders.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Bongkar Muat di Gudang
//                 </label>
//                 <select
//                   required
//                   value={receiveWhId}
//                   onChange={(e) => setReceiveWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold text-indigo-700 dark:text-indigo-400 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Lokasi Gudang --
//                   </option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>Info Sistem Stok:</b> Sistem akan otomatis menambahkan stok
//                 ke Gudang terpilih, memperbarui HPP (Moving Average), dan
//                 mencatat Jurnal Hutang Usaha.
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowReceiveModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckSquare className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan ke Gudang"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR */}
//       {returnTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setReturnTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-lg font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <CornerUpRight className="w-5 h-5" /> Retur Pembelian (Debit
//                 Note)
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setReturnTarget(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-rose-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
//                 Supplier:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `PO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Keluarkan dari Gudang
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Gudang Asal Retur --
//                   </option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>
//                       {w.code ? `[${w.code}] ` : ""}
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Alasan Retur
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder="Cth: Barang cacat pabrik..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CornerUpRight className="w-4 h-4" />{" "}
//                   {submitting ? "Memproses..." : "Keluarkan & Retur"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseDeliveryPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { Truck, CheckSquare, Eye, CornerUpRight, X } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type Warehouse = { id: number; code?: string; name: string };
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchaseDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: PurchaseItem[];
// };

// type DeliveryCache = {
//   deliveries: PurchaseDoc[];
//   pendingOrders: PurchaseDoc[];
//   warehouses: Warehouse[];
// };

// const CACHE_KEY = "bmp_purchase_deliveries_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// export default function PurchaseDeliveryPage() {
//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [pendingOrders, setPendingOrders] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.pendingOrders ?? []
//   );
//   const [warehouses, setWarehouses] = useState<Warehouse[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showReceiveModal, setShowReceiveModal] = useState(false);
//   const [receivePoId, setReceivePoId] = useState("");
//   const [receiveWhId, setReceiveWhId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<PurchaseDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/purchases/deliveries", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: DeliveryCache = {
//         deliveries: d?.deliveries ?? [],
//         pendingOrders: d?.pendingOrders ?? [],
//         warehouses: d?.warehouses ?? [],
//       };
//       setDeliveries(fresh.deliveries);
//       setPendingOrders(fresh.pendingOrders);
//       setWarehouses(fresh.warehouses);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data penerimaan."),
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

//   const handleReceive = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !receivePoId ||
//       !receiveWhId ||
//       !window.confirm("Simpan barang ke gudang dan catat Jurnal Hutang?")
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${receivePoId}/receive`, {
//         warehouse_id: Number(receiveWhId),
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penerimaan berhasil diproses.",
//       });
//       setShowReceiveModal(false);
//       setReceivePoId("");
//       setReceiveWhId("");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses penerimaan."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !returnTarget ||
//       !window.confirm(
//         "Proses retur barang ke Supplier? Tindakan tidak dapat dibatalkan."
//       )
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${returnTarget.id}/return`, {
//         warehouse_id: Number(returnWhId),
//         reason: returnReason,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Retur berhasil diproses.",
//       });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses retur."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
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
//             <Truck className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
//             Penerimaan Pembelian
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Pilih Gudang Penyimpanan untuk PO yang datang dari Pemasok
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowReceiveModal(true)}
//           className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <CheckSquare className="w-4 h-4" /> Proses Penerimaan
//         </button>
//       </div>

//       {/* TABEL PENERIMAAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-32 font-semibold">Tanggal PO</th>
//                 <th className="p-4 w-48 font-semibold">Supplier</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Catatan Gudang Penerima</th>
//                 <th className="p-4 w-32 text-center font-semibold">Status</th>
//                 <th className="p-4 text-center font-semibold">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : deliveries.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada riwayat penerimaan barang.
//                   </td>
//                 </tr>
//               ) : (
//                 deliveries.map((del) => (
//                   <tr
//                     key={del.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                       {formatDate(del.date)}
//                     </td>
//                     <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                       {del.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[230px]">
//                       {del.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {del.items[0].product?.name ||
//                               del.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {del.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {del.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : (
//                         <ul className="space-y-1">
//                           {del.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </td>
//                     <td className="p-4 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {del.notes || "Tidak ada catatan"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold border border-emerald-200 dark:border-emerald-800/40">
//                         Diterima
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                           title="Lihat Detail"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title="Retur Barang"
//                         >
//                           <CornerUpRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL DETAIL */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Penerimaan: {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailDoc(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse text-sm">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                     <tr>
//                       <th className="p-3">Produk</th>
//                       <th className="p-3 text-center">Qty Diterima</th>
//                       <th className="p-3 text-right">Harga Beli</th>
//                       <th className="p-3 text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailDoc.items.map((item, i) => (
//                       <tr
//                         key={i}
//                         className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                       >
//                         <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                           {item.product?.name || item.product_sku}
//                         </td>
//                         <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                           {item.quantity.toLocaleString("id-ID")}
//                         </td>
//                         <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                           {formatRp(item.price)}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={3}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         Grand Total
//                       </th>
//                       <th className="p-3 text-right font-black text-emerald-700 dark:text-emerald-400 text-lg">
//                         {formatRp(detailDoc.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA BARANG */}
//       {showReceiveModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowReceiveModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Terima Barang dari PO
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowReceiveModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReceive} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Dokumen Pesanan (PO)
//                 </label>
//                 <select
//                   required
//                   value={receivePoId}
//                   onChange={(e) => setReceivePoId(e.target.value)}
//                   className="w-full border border-emerald-200 dark:border-emerald-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih PO yang Diterima --
//                   </option>
//                   {pendingOrders.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Bongkar Muat di Gudang
//                 </label>
//                 <select
//                   required
//                   value={receiveWhId}
//                   onChange={(e) => setReceiveWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold text-indigo-700 dark:text-indigo-400 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Lokasi Gudang --
//                   </option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>Info Sistem Stok:</b> Sistem akan otomatis menambahkan stok
//                 ke Gudang terpilih, memperbarui HPP (Moving Average), dan
//                 mencatat Jurnal Hutang Usaha.
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowReceiveModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckSquare className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan ke Gudang"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR */}
//       {returnTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setReturnTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-lg font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <CornerUpRight className="w-5 h-5" /> Retur Pembelian (Debit
//                 Note)
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setReturnTarget(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-rose-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
//                 Supplier:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `PO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Keluarkan dari Gudang
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Gudang Asal Retur --
//                   </option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>
//                       {w.code ? `[${w.code}] ` : ""}
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Alasan Retur
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder="Cth: Barang cacat pabrik..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CornerUpRight className="w-4 h-4" />{" "}
//                   {submitting ? "Memproses..." : "Keluarkan & Retur"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseDeliveryPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Truck,
//   CheckSquare,
//   Eye,
//   CornerUpRight,
//   X,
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

// type Warehouse = { id: number; code?: string; name: string };
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchaseDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: PurchaseItem[];
// };

// type DeliveryCache = {
//   deliveries: PurchaseDoc[];
//   pendingOrders: PurchaseDoc[];
//   warehouses: Warehouse[];
// };

// type DelivTextCol = "supplier" | "product" | "notes" | "status";
// type DelivSortCol = DelivTextCol | "date";

// const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
//   "supplier",
//   "product",
//   "notes",
//   "status",
// ];

// const DELIV_COL_LABELS: Record<DelivSortCol, string> = {
//   date: "Tanggal PO",
//   supplier: "Supplier",
//   product: "Produk",
//   notes: "Catatan Gudang Penerima",
//   status: "Status",
// };

// const CACHE_KEY = "bmp_purchase_deliveries_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const getItemsSummary = (items: PurchaseItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseDeliveryPage() {
//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [pendingOrders, setPendingOrders] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.pendingOrders ?? []
//   );
//   const [warehouses, setWarehouses] = useState<Warehouse[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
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
//   } = useTableColumnControls<DelivTextCol, DelivSortCol>(DELIV_TEXT_COLS);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showReceiveModal, setShowReceiveModal] = useState(false);
//   const [receivePoId, setReceivePoId] = useState("");
//   const [receiveWhId, setReceiveWhId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<PurchaseDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/purchases/deliveries", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: DeliveryCache = {
//         deliveries: d?.deliveries ?? [],
//         pendingOrders: d?.pendingOrders ?? [],
//         warehouses: d?.warehouses ?? [],
//       };
//       setDeliveries(fresh.deliveries);
//       setPendingOrders(fresh.pendingOrders);
//       setWarehouses(fresh.warehouses);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data penerimaan."),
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

//   const extractTextCol = useCallback(
//     (del: PurchaseDoc, col: DelivTextCol): string => {
//       switch (col) {
//         case "supplier":
//           return del.contact?.name || "";
//         case "product":
//           return getFirstProductName(del.items);
//         case "notes":
//           return del.notes || "";
//         case "status":
//           return "Diterima";
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(deliveries, DELIV_TEXT_COLS, extractTextCol),
//     [deliveries, extractTextCol]
//   );

//   const displayedDeliveries = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = deliveries.filter((del) => {
//       if (q !== "") {
//         const haystack = [
//           del.reference_no || "",
//           del.contact?.name || "",
//           del.notes || "",
//           formatDate(del.date),
//           getItemsSummary(del.items),
//           "diterima",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(del.contact?.name, columnFilters.supplier))
//         return false;
//       if (!matchesTextColumnFilter(del.notes, columnFilters.notes))
//         return false;
//       if (!matchesTextColumnFilter("Diterima", columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(del.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(del.items), {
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
//       const cmp =
//         key === "date"
//           ? compareDateStrings(a.date, b.date)
//           : compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [deliveries, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleReceive = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !receivePoId ||
//       !receiveWhId ||
//       !window.confirm("Simpan barang ke gudang dan catat Jurnal Hutang?")
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${receivePoId}/receive`, {
//         warehouse_id: Number(receiveWhId),
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penerimaan berhasil diproses.",
//       });
//       setShowReceiveModal(false);
//       setReceivePoId("");
//       setReceiveWhId("");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses penerimaan."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !returnTarget ||
//       !window.confirm(
//         "Proses retur barang ke Supplier? Tindakan tidak dapat dibatalkan."
//       )
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${returnTarget.id}/return`, {
//         warehouse_id: Number(returnWhId),
//         reason: returnReason,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Retur berhasil diproses.",
//       });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses retur."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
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
//             <Truck className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
//             Penerimaan Pembelian
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Pilih Gudang Penyimpanan untuk PO yang datang dari Pemasok
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowReceiveModal(true)}
//           className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <CheckSquare className="w-4 h-4" /> Proses Penerimaan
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
//               placeholder="Cari supplier, produk, no. PO, atau catatan gudang penerima (real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm"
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
//                 {displayedDeliveries.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {deliveries.length}
//               </b>{" "}
//               penerimaan
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {DELIV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold"
//                     >
//                       {DELIV_COL_LABELS[col]}:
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
//                     Urut: {DELIV_COL_LABELS[sortConfig.key]} (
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

//       {/* TABEL PENERIMAAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label="Tanggal PO"
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-48">
//                   <TextColumnHeader
//                     label="Supplier"
//                     colKey="supplier"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.supplier}
//                     isOpen={openFilterCol?.key === "supplier"}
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
//                   <TextColumnHeader
//                     label="Catatan Gudang Penerima"
//                     colKey="notes"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.notes}
//                     isOpen={openFilterCol?.key === "notes"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-32 text-center">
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
//                 <th className="p-4 text-center font-semibold">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedDeliveries.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada data penerimaan yang cocok dengan pencarian atau filter."
//                       : "Belum ada riwayat penerimaan barang."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedDeliveries.map((del) => (
//                   <tr
//                     key={del.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                       {formatDate(del.date)}
//                     </td>
//                     <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                       {del.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[230px]">
//                       {del.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {del.items[0].product?.name ||
//                               del.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {del.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {del.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : (
//                         <ul className="space-y-1">
//                           {del.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </td>
//                     <td className="p-4 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {del.notes || "Tidak ada catatan"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold border border-emerald-200 dark:border-emerald-800/40">
//                         Diterima
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                           title="Lihat Detail"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title="Retur Barang"
//                         >
//                           <CornerUpRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={DELIV_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL DETAIL */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Penerimaan: {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailDoc(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse text-sm">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                     <tr>
//                       <th className="p-3">Produk</th>
//                       <th className="p-3 text-center">Qty Diterima</th>
//                       <th className="p-3 text-right">Harga Beli</th>
//                       <th className="p-3 text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailDoc.items.map((item, i) => (
//                       <tr
//                         key={i}
//                         className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                       >
//                         <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                           {item.product?.name || item.product_sku}
//                         </td>
//                         <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                           {item.quantity.toLocaleString("id-ID")}
//                         </td>
//                         <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                           {formatRp(item.price)}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={3}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         Grand Total
//                       </th>
//                       <th className="p-3 text-right font-black text-emerald-700 dark:text-emerald-400 text-lg">
//                         {formatRp(detailDoc.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA BARANG */}
//       {showReceiveModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowReceiveModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Terima Barang dari PO
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowReceiveModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReceive} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Dokumen Pesanan (PO)
//                 </label>
//                 <select
//                   required
//                   value={receivePoId}
//                   onChange={(e) => setReceivePoId(e.target.value)}
//                   className="w-full border border-emerald-200 dark:border-emerald-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih PO yang Diterima --
//                   </option>
//                   {pendingOrders.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Bongkar Muat di Gudang
//                 </label>
//                 <select
//                   required
//                   value={receiveWhId}
//                   onChange={(e) => setReceiveWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold text-indigo-700 dark:text-indigo-400 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Lokasi Gudang --
//                   </option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>Info Sistem Stok:</b> Sistem akan otomatis menambahkan stok
//                 ke Gudang terpilih, memperbarui HPP (Moving Average), dan
//                 mencatat Jurnal Hutang Usaha.
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowReceiveModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckSquare className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan ke Gudang"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR */}
//       {returnTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setReturnTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-lg font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <CornerUpRight className="w-5 h-5" /> Retur Pembelian (Debit
//                 Note)
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setReturnTarget(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-rose-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
//                 Supplier:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `PO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Keluarkan dari Gudang
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Gudang Asal Retur --
//                   </option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>
//                       {w.code ? `[${w.code}] ` : ""}
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Alasan Retur
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder="Cth: Barang cacat pabrik..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CornerUpRight className="w-4 h-4" />{" "}
//                   {submitting ? "Memproses..." : "Keluarkan & Retur"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseDeliveryPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Truck,
//   CheckSquare,
//   Eye,
//   CornerUpRight,
//   X,
//   Search,
//   RotateCcw,
//   Edit, 
//   Trash2, 
//   Save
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

// type Warehouse = { id: number; code?: string; name: string };
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchaseDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: PurchaseItem[];
// };

// type DeliveryCache = {
//   deliveries: PurchaseDoc[];
//   pendingOrders: PurchaseDoc[];
//   warehouses: Warehouse[];
// };

// type DelivTextCol = "supplier" | "product" | "notes" | "status";
// type DelivSortCol = DelivTextCol | "date";

// const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
//   "supplier",
//   "product",
//   "notes",
//   "status",
// ];

// const CACHE_KEY = "bmp_purchase_deliveries_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const getItemsSummary = (items: PurchaseItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseDeliveryPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//     [dateLocale]
//   );

//   const receivedLabel = t("purchaseDelivery.statusReceived");

//   const colLabels = useMemo<Record<DelivSortCol, string>>(
//     () => ({
//       date: t("purchaseDelivery.colPoDate"),
//       supplier: t("purchaseDelivery.colSupplier"),
//       product: t("purchaseOrder.colProduct"),
//       notes: t("purchaseDelivery.colNotes"),
//       status: t("purchaseDelivery.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [pendingOrders, setPendingOrders] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.pendingOrders ?? []
//   );
//   const [warehouses, setWarehouses] = useState<Warehouse[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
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
//   } = useTableColumnControls<DelivTextCol, DelivSortCol>(DELIV_TEXT_COLS);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showReceiveModal, setShowReceiveModal] = useState(false);
//   const [receivePoId, setReceivePoId] = useState("");
//   const [receiveWhId, setReceiveWhId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<PurchaseDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   // Modal Edit Penerimaan Barang
//   const [editTarget, setEditTarget] = useState<PurchaseDoc | null>(null);
//   const [editDate, setEditDate] = useState("");
//   const [editNotes, setEditNotes] = useState("");

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/purchases/deliveries", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: DeliveryCache = {
//           deliveries: d?.deliveries ?? [],
//           pendingOrders: d?.pendingOrders ?? [],
//           warehouses: d?.warehouses ?? [],
//         };
//         setDeliveries(fresh.deliveries);
//         setPendingOrders(fresh.pendingOrders);
//         setWarehouses(fresh.warehouses);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("purchaseDelivery.errLoad")),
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

//   const extractTextCol = useCallback(
//     (del: PurchaseDoc, col: DelivTextCol): string => {
//       switch (col) {
//         case "supplier":
//           return del.contact?.name || "";
//         case "product":
//           return getFirstProductName(del.items);
//         case "notes":
//           return del.notes || "";
//         case "status":
//           return receivedLabel;
//       }
//     },
//     [receivedLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(deliveries, DELIV_TEXT_COLS, extractTextCol),
//     [deliveries, extractTextCol]
//   );

//   const displayedDeliveries = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = deliveries.filter((del) => {
//       if (q !== "") {
//         const haystack = [
//           del.reference_no || "",
//           del.contact?.name || "",
//           del.notes || "",
//           formatDate(del.date),
//           getItemsSummary(del.items),
//           receivedLabel,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(del.contact?.name, columnFilters.supplier))
//         return false;
//       if (!matchesTextColumnFilter(del.notes, columnFilters.notes))
//         return false;
//       if (!matchesTextColumnFilter(receivedLabel, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(del.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(del.items), {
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
//       const cmp =
//         key === "date"
//           ? compareDateStrings(a.date, b.date)
//           : compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     deliveries,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     receivedLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleReceive = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !receivePoId ||
//       !receiveWhId ||
//       !window.confirm(t("purchaseDelivery.confirmReceive"))
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${receivePoId}/receive`, {
//         warehouse_id: Number(receiveWhId),
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseDelivery.receiveSuccess"),
//       });
//       setShowReceiveModal(false);
//       setReceivePoId("");
//       setReceiveWhId("");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("purchaseDelivery.errReceive")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !window.confirm(t("purchaseDelivery.confirmReturn")))
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${returnTarget.id}/return`, {
//         warehouse_id: Number(returnWhId),
//         reason: returnReason,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseDelivery.returnSuccess"),
//       });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("purchaseDelivery.errReturn")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditDelivery = (del: PurchaseDoc) => {
//     setEditTarget(del);
//     setEditDate(del.date ? del.date.split("T")[0] : new Date().toISOString().split("T")[0]);
//     setEditNotes(del.notes || "");
//   };

//   const handleUpdateDelivery = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editTarget) return;
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.put(`/purchases/${editTarget.id}/delivery`, {
//         date: editDate,
//         notes: editNotes.trim(),
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data penerimaan berhasil diperbarui.",
//       });
//       setEditTarget(null);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memperbarui penerimaan barang."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleCancelReceive = async (del: PurchaseDoc) => {
//     const refLabel = del.reference_no || `PO #${del.id}`;
//     if (
//       !window.confirm(
//         t("purchaseDelivery.confirmCancelReceive", { ref: refLabel })
//       )
//     ) {
//       return;
//     }
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/purchases/${del.id}/receive`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penerimaan barang berhasil dibatalkan.",
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_products_");
//       clearSwrCacheByPrefix("bmp_inventory_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, "Gagal membatalkan penerimaan barang.");
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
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
//             <Truck className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
//             {t("purchaseDelivery.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("purchaseDelivery.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowReceiveModal(true)}
//           className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <CheckSquare className="w-4 h-4" /> {t("purchaseDelivery.processBtn")}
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
//               placeholder={t("purchaseDelivery.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm"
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
//                 shown: displayedDeliveries.length,
//                 total: deliveries.length,
//               })}{" "}
//               {t("purchaseDelivery.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {DELIV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold"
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

//       {/* TABEL PENERIMAAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-48">
//                   <TextColumnHeader
//                     label={colLabels.supplier}
//                     colKey="supplier"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.supplier}
//                     isOpen={openFilterCol?.key === "supplier"}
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
//                   <TextColumnHeader
//                     label={colLabels.notes}
//                     colKey="notes"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.notes}
//                     isOpen={openFilterCol?.key === "notes"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-32 text-center">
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
//                 <th className="p-4 text-center font-semibold">
//                   {t("purchaseDelivery.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedDeliveries.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("purchaseDelivery.emptyFiltered")
//                       : t("purchaseDelivery.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedDeliveries.map((del) => (
//                   <tr
//                     key={del.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                       {formatDate(del.date)}
//                     </td>
//                     <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                       {del.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[230px]">
//                       {del.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {del.items[0].product?.name ||
//                               del.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {del.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {del.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : (
//                         <ul className="space-y-1">
//                           {del.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </td>
//                     <td className="p-4 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {del.notes || t("purchaseDelivery.noNotes")}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold border border-emerald-200 dark:border-emerald-800/40">
//                         {receivedLabel}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseDelivery.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditDelivery(del)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseDelivery.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           disabled={submitting}
//                           onClick={() => handleCancelReceive(del)}
//                           className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-50 p-2 rounded-lg transition-colors"
//                           title={t("purchaseDelivery.cancelTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseDelivery.returnItem")}
//                         >
//                           <CornerUpRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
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

//       {/* MODAL DETAIL */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseDelivery.detailTitle")}{" "}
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
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse text-sm">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                     <tr>
//                       <th className="p-3">{t("purchaseOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("purchaseDelivery.colQtyReceived")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colBuyPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailDoc.items.map((item, i) => (
//                       <tr
//                         key={i}
//                         className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                       >
//                         <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                           {item.product?.name || item.product_sku}
//                         </td>
//                         <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                           {item.quantity.toLocaleString("id-ID")}
//                         </td>
//                         <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                           {formatRp(item.price)}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={3}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         {t("purchaseOrder.grandTotalAll")}
//                       </th>
//                       <th className="p-3 text-right font-black text-emerald-700 dark:text-emerald-400 text-lg">
//                         {formatRp(detailDoc.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA BARANG */}
//       {showReceiveModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowReceiveModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseDelivery.modalReceiveTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowReceiveModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReceive} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.selectPoLabel")}
//                 </label>
//                 <select
//                   required
//                   value={receivePoId}
//                   onChange={(e) => setReceivePoId(e.target.value)}
//                   className="w-full border border-emerald-200 dark:border-emerald-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     {t("purchaseDelivery.selectPoPlaceholder")}
//                   </option>
//                   {pendingOrders.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.receiveWhLabel")}
//                 </label>
//                 <select
//                   required
//                   value={receiveWhId}
//                   onChange={(e) => setReceiveWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold text-indigo-700 dark:text-indigo-400 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     {t("purchaseDelivery.receiveWhPlaceholder")}
//                   </option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>{t("purchaseDelivery.systemInfoTitle")}</b>{" "}
//                 {t("purchaseDelivery.systemInfoDesc")}
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowReceiveModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckSquare className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("purchaseOrder.saving")
//                     : t("purchaseDelivery.saveToWarehouse")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR */}
//       {returnTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setReturnTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-lg font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <CornerUpRight className="w-5 h-5" />{" "}
//                 {t("purchaseDelivery.modalReturnTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setReturnTarget(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-rose-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
//                 {t("purchaseDelivery.colSupplier")}:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `PO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.returnWhLabel")}
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("purchaseDelivery.returnWhPlaceholder")}
//                   </option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>
//                       {w.code ? `[${w.code}] ` : ""}
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.returnReasonLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder={t("purchaseDelivery.returnReasonPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CornerUpRight className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("purchaseDelivery.processReturnBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL EDIT PENERIMAAN */}
//       {editTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setEditTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                   <Edit className="w-5 h-5 text-blue-600 dark:text-blue-400" />
//                   {t("purchaseDelivery.modalEditTitle")}
//                 </h3>
//                 <p className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
//                   {editTarget.reference_no || `PO #${editTarget.id}`} •{" "}
//                   {editTarget.contact?.name}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setEditTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleUpdateDelivery} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.colPoDate")}
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={editDate}
//                   onChange={(e) => setEditDate(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.colNotes")}
//                 </label>
//                 <textarea
//                   rows={4}
//                   value={editNotes}
//                   onChange={(e) => setEditNotes(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("purchaseDelivery.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseDeliveryPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Truck,
//   CheckSquare,
//   Eye,
//   CornerUpRight,
//   X,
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

// type Warehouse = { id: number; code?: string; name: string };
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchaseDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: PurchaseItem[];
// };

// type DeliveryCache = {
//   deliveries: PurchaseDoc[];
//   pendingOrders: PurchaseDoc[];
//   warehouses: Warehouse[];
// };

// type DelivTextCol = "supplier" | "product" | "notes" | "status";
// type DelivSortCol = DelivTextCol | "date";

// const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
//   "supplier",
//   "product",
//   "notes",
//   "status",
// ];

// const CACHE_KEY = "bmp_purchase_deliveries_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const getItemsSummary = (items: PurchaseItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseDeliveryPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const receivedLabel = t("purchaseDelivery.statusReceived");

//   const colLabels = useMemo<Record<DelivSortCol, string>>(
//     () => ({
//       date: t("purchaseDelivery.colPoDate"),
//       supplier: t("purchaseDelivery.colSupplier"),
//       product: t("purchaseOrder.colProduct"),
//       notes: t("purchaseDelivery.colNotes"),
//       status: t("purchaseDelivery.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [pendingOrders, setPendingOrders] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.pendingOrders ?? []
//   );
//   const [warehouses, setWarehouses] = useState<Warehouse[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Real-time 0ms Search, Date Filter, Pagination & Per-Column Filter/Sort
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
//   } = useTableColumnControls<DelivTextCol, DelivSortCol>(DELIV_TEXT_COLS);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showReceiveModal, setShowReceiveModal] = useState(false);
//   const [receivePoId, setReceivePoId] = useState("");
//   const [receiveWhId, setReceiveWhId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<PurchaseDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   // Modal Edit Penerimaan Barang
//   const [editTarget, setEditTarget] = useState<PurchaseDoc | null>(null);
//   const [editDate, setEditDate] = useState("");
//   const [editNotes, setEditNotes] = useState("");

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/purchases/deliveries", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: DeliveryCache = {
//           deliveries: d?.deliveries ?? [],
//           pendingOrders: d?.pendingOrders ?? [],
//           warehouses: d?.warehouses ?? [],
//         };
//         setDeliveries(fresh.deliveries);
//         setPendingOrders(fresh.pendingOrders);
//         setWarehouses(fresh.warehouses);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("purchaseDelivery.errLoad")),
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

//   const extractTextCol = useCallback(
//     (del: PurchaseDoc, col: DelivTextCol): string => {
//       switch (col) {
//         case "supplier":
//           return del.contact?.name || "";
//         case "product":
//           return getFirstProductName(del.items);
//         case "notes":
//           return del.notes || "";
//         case "status":
//           return receivedLabel;
//       }
//     },
//     [receivedLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(deliveries, DELIV_TEXT_COLS, extractTextCol),
//     [deliveries, extractTextCol]
//   );

//   const displayedDeliveries = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = deliveries.filter((del) => {
//       const docDate = (del.date || "").slice(0, 10);
//       if (startDate && (!docDate || docDate < startDate)) return false;
//       if (endDate && (!docDate || docDate > endDate)) return false;

//       if (q !== "") {
//         const haystack = [
//           del.reference_no || "",
//           del.contact?.name || "",
//           del.notes || "",
//           formatDate(del.date),
//           getItemsSummary(del.items),
//           receivedLabel,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(del.contact?.name, columnFilters.supplier))
//         return false;
//       if (!matchesTextColumnFilter(del.notes, columnFilters.notes))
//         return false;
//       if (!matchesTextColumnFilter(receivedLabel, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(del.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(del.items), {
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
//       const cmp =
//         key === "date"
//           ? compareDateStrings(a.date, b.date)
//           : compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     deliveries,
//     search,
//     startDate,
//     endDate,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     receivedLabel,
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
//   }, [search, startDate, endDate, columnFilters, sortConfig, pageSize]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(displayedDeliveries.length / pageSize)
//   );
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);

//   useEffect(() => {
//     if (currentPage > totalPages) {
//       setCurrentPage(totalPages);
//     }
//   }, [currentPage, totalPages]);

//   const paginatedDeliveries = useMemo(() => {
//     const start = (safePage - 1) * pageSize;
//     return displayedDeliveries.slice(start, start + pageSize);
//   }, [displayedDeliveries, safePage, pageSize]);

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//     tableTopRef.current?.scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//   };

//   const handleReceive = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !receivePoId ||
//       !receiveWhId ||
//       !window.confirm(t("purchaseDelivery.confirmReceive"))
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${receivePoId}/receive`, {
//         warehouse_id: Number(receiveWhId),
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseDelivery.receiveSuccess"),
//       });
//       setShowReceiveModal(false);
//       setReceivePoId("");
//       setReceiveWhId("");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("purchaseDelivery.errReceive")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !window.confirm(t("purchaseDelivery.confirmReturn")))
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${returnTarget.id}/return`, {
//         warehouse_id: Number(returnWhId),
//         reason: returnReason,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseDelivery.returnSuccess"),
//       });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("purchaseDelivery.errReturn")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditDelivery = (del: PurchaseDoc) => {
//     setEditTarget(del);
//     setEditDate(
//       del.date
//         ? del.date.split("T")[0]
//         : new Date().toISOString().split("T")[0]
//     );
//     setEditNotes(del.notes || "");
//   };

//   const handleUpdateDelivery = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editTarget) return;
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.put(`/purchases/${editTarget.id}/delivery`, {
//         date: editDate,
//         notes: editNotes.trim(),
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data penerimaan berhasil diperbarui.",
//       });
//       setEditTarget(null);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memperbarui penerimaan barang."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleCancelReceive = async (del: PurchaseDoc) => {
//     const refLabel = del.reference_no || `PO #${del.id}`;
//     if (
//       !window.confirm(
//         t("purchaseDelivery.confirmCancelReceive", { ref: refLabel })
//       )
//     ) {
//       return;
//     }
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/purchases/${del.id}/receive`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penerimaan barang berhasil dibatalkan.",
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_products_");
//       clearSwrCacheByPrefix("bmp_inventory_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(
//         err,
//         "Gagal membatalkan penerimaan barang."
//       );
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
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
//             <Truck className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
//             {t("purchaseDelivery.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("purchaseDelivery.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowReceiveModal(true)}
//           className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <CheckSquare className="w-4 h-4" /> {t("purchaseDelivery.processBtn")}
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
//           {/* Filter Rentang Tanggal */}
//           <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
//               <Calendar className="w-4 h-4 text-emerald-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500 dark:[color-scheme:dark]"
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
//               placeholder={t("purchaseDelivery.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm"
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
//                 shown: displayedDeliveries.length,
//                 total: deliveries.length,
//               })}{" "}
//               {t("purchaseDelivery.docUnit")}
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
//                 {DELIV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold"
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

//       {/* TABEL PENERIMAAN */}
//       <div
//         ref={tableTopRef}
//         className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
//       >
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-48">
//                   <TextColumnHeader
//                     label={colLabels.supplier}
//                     colKey="supplier"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.supplier}
//                     isOpen={openFilterCol?.key === "supplier"}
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
//                   <TextColumnHeader
//                     label={colLabels.notes}
//                     colKey="notes"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.notes}
//                     isOpen={openFilterCol?.key === "notes"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-32 text-center">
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
//                 <th className="p-4 text-center font-semibold">
//                   {t("purchaseDelivery.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedDeliveries.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("purchaseDelivery.emptyFiltered")
//                       : t("purchaseDelivery.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedDeliveries.map((del) => (
//                   <tr
//                     key={del.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                       {formatDate(del.date)}
//                     </td>
//                     <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                       {del.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[230px]">
//                       {del.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {del.items[0].product?.name ||
//                               del.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {del.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {del.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : (
//                         <ul className="space-y-1">
//                           {del.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </td>
//                     <td className="p-4 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {del.notes || t("purchaseDelivery.noNotes")}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold border border-emerald-200 dark:border-emerald-800/40">
//                         {receivedLabel}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseDelivery.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditDelivery(del)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseDelivery.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           disabled={submitting}
//                           onClick={() => handleCancelReceive(del)}
//                           className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-50 p-2 rounded-lg transition-colors"
//                           title={t("purchaseDelivery.cancelTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseDelivery.returnItem")}
//                         >
//                           <CornerUpRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {!loading && (
//           <PaginationBar
//             currentPage={safePage}
//             totalItems={displayedDeliveries.length}
//             pageSize={pageSize}
//             itemUnit={t("purchaseDelivery.docUnit")}
//             accent="emerald"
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

//       {/* MODAL DETAIL */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseDelivery.detailTitle")}{" "}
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
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse text-sm">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                     <tr>
//                       <th className="p-3">{t("purchaseOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("purchaseDelivery.colQtyReceived")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colBuyPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailDoc.items.map((item, i) => (
//                       <tr
//                         key={i}
//                         className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                       >
//                         <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                           {item.product?.name || item.product_sku}
//                         </td>
//                         <td className="p-3 text-center font-bold text-slate-700 dark:text-slate-300">
//                           {item.quantity.toLocaleString("id-ID")}
//                         </td>
//                         <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                           {formatRp(item.price)}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={3}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         {t("purchaseOrder.grandTotalAll")}
//                       </th>
//                       <th className="p-3 text-right font-black text-emerald-700 dark:text-emerald-400 text-lg">
//                         {formatRp(detailDoc.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL TERIMA BARANG */}
//       {showReceiveModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowReceiveModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseDelivery.modalReceiveTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowReceiveModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReceive} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.selectPoLabel")}
//                 </label>
//                 <select
//                   required
//                   value={receivePoId}
//                   onChange={(e) => setReceivePoId(e.target.value)}
//                   className="w-full border border-emerald-200 dark:border-emerald-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     {t("purchaseDelivery.selectPoPlaceholder")}
//                   </option>
//                   {pendingOrders.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.receiveWhLabel")}
//                 </label>
//                 <select
//                   required
//                   value={receiveWhId}
//                   onChange={(e) => setReceiveWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold text-indigo-700 dark:text-indigo-400 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     {t("purchaseDelivery.receiveWhPlaceholder")}
//                   </option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>{t("purchaseDelivery.systemInfoTitle")}</b>{" "}
//                 {t("purchaseDelivery.systemInfoDesc")}
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowReceiveModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckSquare className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("purchaseOrder.saving")
//                     : t("purchaseDelivery.saveToWarehouse")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR */}
//       {returnTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setReturnTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-lg font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <CornerUpRight className="w-5 h-5" />{" "}
//                 {t("purchaseDelivery.modalReturnTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setReturnTarget(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-rose-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
//                 {t("purchaseDelivery.colSupplier")}:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `PO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.returnWhLabel")}
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("purchaseDelivery.returnWhPlaceholder")}
//                   </option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>
//                       {w.code ? `[${w.code}] ` : ""}
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.returnReasonLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder={t("purchaseDelivery.returnReasonPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CornerUpRight className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("purchaseDelivery.processReturnBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL EDIT PENERIMAAN */}
//       {editTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setEditTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                   <Edit className="w-5 h-5 text-blue-600 dark:text-blue-400" />
//                   {t("purchaseDelivery.modalEditTitle")}
//                 </h3>
//                 <p className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
//                   {editTarget.reference_no || `PO #${editTarget.id}`} •{" "}
//                   {editTarget.contact?.name}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setEditTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleUpdateDelivery} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.colPoDate")}
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={editDate}
//                   onChange={(e) => setEditDate(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseDelivery.colNotes")}
//                 </label>
//                 <textarea
//                   rows={4}
//                   value={editNotes}
//                   onChange={(e) => setEditNotes(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("purchaseDelivery.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/PurchaseDeliveryPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  Truck,
  CheckSquare,
  Eye,
  CornerUpRight,
  X,
  Search,
  RotateCcw,
  Edit,
  Trash2,
  Save,
  Calendar,
  Printer,
  Download,
  ChevronDown,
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

type Warehouse = { id: number; code?: string; name: string };
type PurchaseItem = {
  product_sku: string;
  quantity: number;
  price: number;
  sub_total: number;
  product?: { name: string; unit?: string };
};
type PurchaseDoc = {
  id: number;
  date: string;
  reference_no?: string | null;
  total: number;
  notes?: string;
  contact?: { name: string };
  items: PurchaseItem[];
};

type DeliveryCache = {
  deliveries: PurchaseDoc[];
  pendingOrders: PurchaseDoc[];
  warehouses: Warehouse[];
};

type DelivTextCol = "supplier" | "product" | "notes" | "status";
type DelivSortCol = DelivTextCol | "date";

const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
  "supplier",
  "product",
  "notes",
  "status",
];

const CACHE_KEY = "bmp_purchase_deliveries_v1";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const getItemsSummary = (items: PurchaseItem[]) =>
  items
    .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
    .join(", ");

const getFirstProductName = (items: PurchaseItem[]) =>
  items[0]?.product?.name || items[0]?.product_sku || "";

export default function PurchaseDeliveryPage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string | null) =>
      s ? new Date(s).toLocaleDateString(dateLocale) : "-",
    [dateLocale]
  );

  const receivedLabel = t("purchaseDelivery.statusReceived");

  const colLabels = useMemo<Record<DelivSortCol, string>>(
    () => ({
      date: t("purchaseDelivery.colPoDate"),
      supplier: t("purchaseDelivery.colSupplier"),
      product: t("purchaseOrder.colProduct"),
      notes: t("purchaseDelivery.colNotes"),
      status: t("purchaseDelivery.colStatus"),
    }),
    [t]
  );

  const initialCacheRef = useRef<DeliveryCache | null>(
    readSwrCache<DeliveryCache>(CACHE_KEY)
  );
  const skipNextFinanceEventRef = useRef(false);

  const [deliveries, setDeliveries] = useState<PurchaseDoc[]>(
    () => initialCacheRef.current?.deliveries ?? []
  );
  const [pendingOrders, setPendingOrders] = useState<PurchaseDoc[]>(
    () => initialCacheRef.current?.pendingOrders ?? []
  );
  const [warehouses, setWarehouses] = useState<Warehouse[]>(
    () => initialCacheRef.current?.warehouses ?? []
  );
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);

  // Real-time 0ms Search, Date Filter, Pagination & Per-Column Filter/Sort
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
  } = useTableColumnControls<DelivTextCol, DelivSortCol>(DELIV_TEXT_COLS);

  const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [receivePoId, setReceivePoId] = useState("");
  const [receiveWhId, setReceiveWhId] = useState("");

  const [returnTarget, setReturnTarget] = useState<PurchaseDoc | null>(null);
  const [returnWhId, setReturnWhId] = useState("");
  const [returnReason, setReturnReason] = useState("");

  // Modal Edit Penerimaan Barang
  const [editTarget, setEditTarget] = useState<PurchaseDoc | null>(null);
  const [editDate, setEditDate] = useState("");
  const [editNotes, setEditNotes] = useState("");

  const fetchData = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/purchases/deliveries", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: DeliveryCache = {
          deliveries: d?.deliveries ?? [],
          pendingOrders: d?.pendingOrders ?? [],
          warehouses: d?.warehouses ?? [],
        };
        setDeliveries(fresh.deliveries);
        setPendingOrders(fresh.pendingOrders);
        setWarehouses(fresh.warehouses);
        writeSwrCache(CACHE_KEY, fresh);
      } catch (err) {
        void swalError(extractApiError(err, t("purchaseDelivery.errLoad")), {
          isEn,
        });
      } finally {
        setLoading(false);
      }
    },
    [t, isEn]
  );

  useEffect(() => {
    void fetchData(false);
    const handleUpdated = () => {
      if (skipNextFinanceEventRef.current) {
        skipNextFinanceEventRef.current = false;
        return;
      }
      void fetchData(true);
    };
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchData]);

  const extractTextCol = useCallback(
    (del: PurchaseDoc, col: DelivTextCol): string => {
      switch (col) {
        case "supplier":
          return del.contact?.name || "";
        case "product":
          return getFirstProductName(del.items);
        case "notes":
          return del.notes || "";
        case "status":
          return receivedLabel;
      }
    },
    [receivedLabel]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(deliveries, DELIV_TEXT_COLS, extractTextCol),
    [deliveries, extractTextCol]
  );

  const displayedDeliveries = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = deliveries.filter((del) => {
      const docDate = (del.date || "").slice(0, 10);
      if (startDate && (!docDate || docDate < startDate)) return false;
      if (endDate && (!docDate || docDate > endDate)) return false;

      if (q !== "") {
        const haystack = [
          del.reference_no || "",
          del.contact?.name || "",
          del.notes || "",
          formatDate(del.date),
          getItemsSummary(del.items),
          receivedLabel,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(del.contact?.name, columnFilters.supplier))
        return false;
      if (!matchesTextColumnFilter(del.notes, columnFilters.notes))
        return false;
      if (!matchesTextColumnFilter(receivedLabel, columnFilters.status))
        return false;

      const prodFilter = columnFilters.product;
      if (prodFilter.text.trim() || prodFilter.firstLetter) {
        const allNames = getItemsSummary(del.items).toLowerCase();
        if (
          prodFilter.text.trim() &&
          !allNames.includes(prodFilter.text.trim().toLowerCase())
        ) {
          return false;
        }
        if (
          prodFilter.firstLetter &&
          !matchesTextColumnFilter(getFirstProductName(del.items), {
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
      const cmp =
        key === "date"
          ? compareDateStrings(a.date, b.date)
          : compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    deliveries,
    search,
    startDate,
    endDate,
    columnFilters,
    sortConfig,
    extractTextCol,
    formatDate,
    receivedLabel,
  ]);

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
  }, [search, startDate, endDate, columnFilters, sortConfig, pageSize]);

  const totalPages = Math.max(
    1,
    Math.ceil(displayedDeliveries.length / pageSize)
  );
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedDeliveries = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return displayedDeliveries.slice(start, start + pageSize);
  }, [displayedDeliveries, safePage, pageSize]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    tableTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  const handleExportData = (format: "excel" | "pdf") => {
    if (displayedDeliveries.length === 0) {
      void swalInfo(
        isEn
          ? "No goods receipt data to export."
          : "Tidak ada data Penerimaan Barang untuk diekspor.",
        { icon: "warning", isEn }
      );
      return;
    }

    const totalQty = displayedDeliveries.reduce(
      (sum, d) =>
        sum + d.items.reduce((s, it) => s + Number(it.quantity || 0), 0),
      0
    );
    const totalValue = displayedDeliveries.reduce(
      (sum, d) => sum + Number(d.total ?? 0),
      0
    );
    const periodLabel =
      startDate || endDate
        ? `${isEn ? "Period:" : "Periode:"} ${
            startDate ? formatDate(startDate) : "..."
          } - ${endDate ? formatDate(endDate) : "..."}`
        : isEn
        ? "All Periods"
        : "Semua Periode";
    const printDate = new Date().toLocaleString(dateLocale, {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const config = {
      title: isEn
        ? "GOODS RECEIPT LIST REPORT"
        : "LAPORAN DAFTAR PENERIMAAN BARANG PEMBELIAN",
      filenamePrefix: "Penerimaan_Barang",
      periodLabel,
      printDate,
      lang: (isEn ? "en" : "id") as "id" | "en",
      accentColor: "#059669",
      orientation: "landscape" as const,
      isFiltered: hasAnyFilterOrSort,
      filteredNote: isEn
        ? `Exported ${displayedDeliveries.length} of ${deliveries.length} receipts based on active filters.`
        : `Mengekspor ${displayedDeliveries.length} dari ${deliveries.length} penerimaan sesuai filter aktif.`,
      emptyText: t("purchaseDelivery.empty"),
      columns: [
        { header: "No.", width: "34px", align: "center" as const },
        { header: colLabels.date, width: "88px", align: "center" as const },
        {
          header: isEn ? "PO No." : "No. PO",
          width: "120px",
          align: "center" as const,
        },
        { header: colLabels.supplier, width: "145px", align: "left" as const },
        { header: colLabels.product, align: "left" as const },
        { header: colLabels.notes, width: "170px", align: "left" as const },
        { header: colLabels.status, width: "88px", align: "center" as const },
        {
          header: isEn ? "Total Value" : "Total Nilai",
          width: "115px",
          align: "right" as const,
        },
      ],
      rows: displayedDeliveries.map((del, idx) => {
        const itemsHtml =
          del.items.length > 0
            ? del.items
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
          { text: formatDate(del.date), align: "center" as const, nowrap: true },
          {
            text: del.reference_no || `PO #${del.id}`,
            align: "center" as const,
            bold: true,
            mono: true,
            asText: true,
          },
          { text: del.contact?.name || "-", bold: true },
          { html: itemsHtml },
          { text: del.notes || "-" },
          { text: receivedLabel, align: "center" as const, bold: true },
          {
            text: formatRp(del.total),
            align: "right" as const,
            bold: true,
            nowrap: true,
          },
        ];
      }),
      footerCells: [
        {
          colSpan: 6,
          text: isEn
            ? `TOTAL RECEIPTS (${displayedDeliveries.length} Documents)`
            : `TOTAL PENERIMAAN (${displayedDeliveries.length} Dokumen)`,
          align: "right" as const,
        },
        {
          colSpan: 1,
          text: `${totalQty.toLocaleString("id-ID")} Unit`,
          align: "center" as const,
        },
        { colSpan: 1, text: formatRp(totalValue), align: "right" as const },
      ],
    };

    if (format === "excel") {
      exportTableToExcel(config);
      void swalSuccess(
        isEn
          ? "Goods Receipt Excel file downloaded."
          : "File Excel Penerimaan Barang berhasil diunduh.",
        { isEn }
      );
    } else {
      exportTableToPdf(config);
    }
  };

  const handleReceive = async (e: FormEvent) => {
    e.preventDefault();
    if (!receivePoId || !receiveWhId) {
      void swalInfo(
        isEn
          ? "Please select both Purchase Order and destination warehouse."
          : "Silakan pilih Purchase Order dan gudang tujuan terlebih dahulu.",
        { icon: "warning", isEn }
      );
      return;
    }

    const confirmed = await swalConfirm({
      icon: "question",
      variant: "success",
      title: isEn ? "Confirm Goods Receipt?" : "Konfirmasi Penerimaan Barang?",
      text: t("purchaseDelivery.confirmReceive"),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.post(`/purchases/${receivePoId}/receive`, {
        warehouse_id: Number(receiveWhId),
      });
      setShowReceiveModal(false);
      setReceivePoId("");
      setReceiveWhId("");
      clearSwrCacheByPrefix("bmp_purchase_");
      await fetchData(true);
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(
        res.data?.message || t("purchaseDelivery.receiveSuccess"),
        { isEn }
      );
    } catch (err) {
      void swalError(extractApiError(err, t("purchaseDelivery.errReceive")), {
        isEn,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReturn = async (e: FormEvent) => {
    e.preventDefault();
    if (!returnTarget) return;

    const confirmed = await swalConfirm({
      icon: "warning",
      variant: "danger",
      title: isEn ? "Process Purchase Return?" : "Proses Retur Pembelian?",
      text: t("purchaseDelivery.confirmReturn"),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.post(`/purchases/${returnTarget.id}/return`, {
        warehouse_id: Number(returnWhId),
        reason: returnReason,
      });
      setReturnTarget(null);
      setReturnWhId("");
      setReturnReason("");
      clearSwrCacheByPrefix("bmp_purchase_");
      await fetchData(true);
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(
        res.data?.message || t("purchaseDelivery.returnSuccess"),
        { isEn }
      );
    } catch (err) {
      void swalError(extractApiError(err, t("purchaseDelivery.errReturn")), {
        isEn,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const openEditDelivery = (del: PurchaseDoc) => {
    setEditTarget(del);
    setEditDate(
      del.date
        ? del.date.split("T")[0]
        : new Date().toISOString().split("T")[0]
    );
    setEditNotes(del.notes || "");
  };

  const handleUpdateDelivery = async (e: FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    setSubmitting(true);
    try {
      const res = await api.put(`/purchases/${editTarget.id}/delivery`, {
        date: editDate,
        notes: editNotes.trim(),
      });
      setEditTarget(null);
      clearSwrCacheByPrefix("bmp_purchase_");
      clearSwrCacheByPrefix("bmp_journals_");
      await fetchData(true);
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(
        res.data?.message ||
          (isEn
            ? "Goods receipt updated successfully."
            : "Data penerimaan berhasil diperbarui."),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn
            ? "Failed to update goods receipt."
            : "Gagal memperbarui penerimaan barang."
        ),
        { isEn }
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelReceive = async (del: PurchaseDoc) => {
    const refLabel = del.reference_no || `PO #${del.id}`;
    const confirmed = await swalConfirmDelete({
      title: isEn ? "Cancel Goods Receipt?" : "Batalkan Penerimaan Barang?",
      text: t("purchaseDelivery.confirmCancelReceive", { ref: refLabel }),
      confirmText: isEn ? "Yes, Cancel Receipt" : "Ya, Batalkan",
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.delete(`/purchases/${del.id}/receive`);
      clearSwrCacheByPrefix("bmp_purchase_");
      clearSwrCacheByPrefix("bmp_products_");
      clearSwrCacheByPrefix("bmp_inventory_");
      clearSwrCacheByPrefix("bmp_journals_");
      clearSwrCacheByPrefix("bmp_accounts_");
      await fetchData(true);
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(
        res.data?.message ||
          (isEn
            ? "Goods receipt cancelled successfully."
            : "Penerimaan barang berhasil dibatalkan."),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn
            ? "Failed to cancel goods receipt."
            : "Gagal membatalkan penerimaan barang."
        ),
        { isEn }
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
            <Truck className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
            {t("purchaseDelivery.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
            {t("purchaseDelivery.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* DROPDOWN EKSPOR EXCEL / PDF */}
          <div className="relative group z-20 flex-1 sm:flex-none">
            <button
              type="button"
              disabled={loading || displayedDeliveries.length === 0}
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
                  <Printer className="w-4 h-4 text-teal-600" />
                  {isEn ? "Print / Save PDF" : "Cetak / Simpan PDF"}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowReceiveModal(true)}
            className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm justify-center transition-colors"
          >
            <CheckSquare className="w-4 h-4" />{" "}
            {t("purchaseDelivery.processBtn")}
          </button>
        </div>
      </div>

      {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          {/* Filter Rentang Tanggal */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
              <Calendar className="w-4 h-4 text-emerald-500" />
              {isEn ? "Period:" : "Periode:"}
            </span>
            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500 dark:[color-scheme:dark]"
            />
            <span className="text-slate-400 font-bold">-</span>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500 dark:[color-scheme:dark]"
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

          {/* Live Search */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("purchaseDelivery.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm"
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
                shown: displayedDeliveries.length,
                total: deliveries.length,
              })}{" "}
              {t("purchaseDelivery.docUnit")}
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
                {DELIV_TEXT_COLS.map((col) => {
                  const f = columnFilters[col];
                  if (!f.text.trim() && !f.firstLetter) return null;
                  return (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold"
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

      {/* TABEL PENERIMAAN */}
      <div
        ref={tableTopRef}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 w-36">
                  <NumericColumnHeader
                    label={colLabels.date}
                    colKey="date"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="left"
                  />
                </th>
                <th className="p-4 w-48">
                  <TextColumnHeader
                    label={colLabels.supplier}
                    colKey="supplier"
                    sortConfig={sortConfig}
                    filter={columnFilters.supplier}
                    isOpen={openFilterCol?.key === "supplier"}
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
                  <TextColumnHeader
                    label={colLabels.notes}
                    colKey="notes"
                    sortConfig={sortConfig}
                    filter={columnFilters.notes}
                    isOpen={openFilterCol?.key === "notes"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 w-32 text-center">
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
                <th className="p-4 text-center font-semibold">
                  {t("purchaseDelivery.colAction")}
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
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : displayedDeliveries.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="p-10 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyFilterOrSort
                      ? t("purchaseDelivery.emptyFiltered")
                      : t("purchaseDelivery.empty")}
                  </td>
                </tr>
              ) : (
                paginatedDeliveries.map((del) => (
                  <tr
                    key={del.id}
                    className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {formatDate(del.date)}
                    </td>
                    <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
                      {del.contact?.name || "-"}
                    </td>
                    <td className="p-4 text-xs max-w-[230px]">
                      {del.items.length === 1 ? (
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {del.items[0].product?.name ||
                              del.items[0].product_sku}
                          </div>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {del.items[0].quantity.toLocaleString("id-ID")}{" "}
                            {del.items[0].product?.unit || "Unit"}
                          </span>
                        </div>
                      ) : (
                        <ul className="space-y-1">
                          {del.items.map((item, i) => (
                            <li
                              key={i}
                              className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
                            >
                              <span className="truncate text-slate-700 dark:text-slate-200">
                                &bull; {item.product?.name || item.product_sku}
                              </span>
                              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                                {item.quantity.toLocaleString("id-ID")}{" "}
                                {item.product?.unit || ""}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>
                    <td className="p-4 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
                      {del.notes || t("purchaseDelivery.noNotes")}
                    </td>
                    <td className="p-4 text-center">
                      <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold border border-emerald-200 dark:border-emerald-800/40">
                        {receivedLabel}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailDoc(del)}
                          className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
                          title={t("purchaseDelivery.viewDetail")}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditDelivery(del)}
                          className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                          title={t("purchaseDelivery.editTitle")}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => handleCancelReceive(del)}
                          className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-50 p-2 rounded-lg transition-colors"
                          title={t("purchaseDelivery.cancelTitle")}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setReturnTarget(del)}
                          className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
                          title={t("purchaseDelivery.returnItem")}
                        >
                          <CornerUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && (
          <PaginationBar
            currentPage={safePage}
            totalItems={displayedDeliveries.length}
            pageSize={pageSize}
            itemUnit={t("purchaseDelivery.docUnit")}
            accent="emerald"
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

      {/* MODAL DETAIL */}
      {detailDoc && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setDetailDoc(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {t("purchaseDelivery.detailTitle")}{" "}
                {detailDoc.reference_no || `#${detailDoc.id}`}
              </h3>
              <button
                type="button"
                onClick={() => setDetailDoc(null)}
                className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 max-h-[75vh] overflow-y-auto">
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
                    <tr>
                      <th className="p-3">{t("purchaseOrder.colProduct")}</th>
                      <th className="p-3 text-center">
                        {t("purchaseDelivery.colQtyReceived")}
                      </th>
                      <th className="p-3 text-right">
                        {t("purchaseOrder.colBuyPrice")}
                      </th>
                      <th className="p-3 text-right">
                        {t("purchaseOrder.colSubtotal")}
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
                        <td className="p-3 text-right text-slate-600 dark:text-slate-400">
                          {formatRp(item.price)}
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
                        colSpan={3}
                        className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
                      >
                        {t("purchaseOrder.grandTotalAll")}
                      </th>
                      <th className="p-3 text-right font-black text-emerald-700 dark:text-emerald-400 text-lg">
                        {formatRp(detailDoc.total)}
                      </th>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL TERIMA BARANG */}
      {showReceiveModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowReceiveModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600 dark:border-emerald-500 shadow-2xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {t("purchaseDelivery.modalReceiveTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowReceiveModal(false)}
                className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleReceive} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("purchaseDelivery.selectPoLabel")}
                </label>
                <select
                  required
                  value={receivePoId}
                  onChange={(e) => setReceivePoId(e.target.value)}
                  className="w-full border border-emerald-200 dark:border-emerald-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="" disabled>
                    {t("purchaseDelivery.selectPoPlaceholder")}
                  </option>
                  {pendingOrders.map((po) => (
                    <option key={po.id} value={po.id}>
                      [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("purchaseDelivery.receiveWhLabel")}
                </label>
                <select
                  required
                  value={receiveWhId}
                  onChange={(e) => setReceiveWhId(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold text-indigo-700 dark:text-indigo-400 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="" disabled>
                    {t("purchaseDelivery.receiveWhPlaceholder")}
                  </option>
                  {warehouses.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
                <b>{t("purchaseDelivery.systemInfoTitle")}</b>{" "}
                {t("purchaseDelivery.systemInfoDesc")}
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowReceiveModal(false)}
                  className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <CheckSquare className="w-4 h-4" />{" "}
                  {submitting
                    ? t("purchaseOrder.saving")
                    : t("purchaseDelivery.saveToWarehouse")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL RETUR */}
      {returnTarget && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setReturnTarget(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
              <h3 className="text-lg font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
                <CornerUpRight className="w-5 h-5" />{" "}
                {t("purchaseDelivery.modalReturnTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setReturnTarget(null)}
                className="text-slate-400 dark:text-slate-500 hover:text-rose-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleReturn} className="p-6 space-y-4">
              <p className="text-sm bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                {t("purchaseDelivery.colSupplier")}:{" "}
                <b className="text-slate-800 dark:text-white">
                  {returnTarget.contact?.name}
                </b>{" "}
                ({returnTarget.reference_no || `PO #${returnTarget.id}`})
              </p>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("purchaseDelivery.returnWhLabel")}
                </label>
                <select
                  required
                  value={returnWhId}
                  onChange={(e) => setReturnWhId(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
                >
                  <option value="" disabled>
                    {t("purchaseDelivery.returnWhPlaceholder")}
                  </option>
                  {warehouses.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.code ? `[${w.code}] ` : ""}
                      {w.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("purchaseDelivery.returnReasonLabel")}
                </label>
                <textarea
                  required
                  rows={2}
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  placeholder={t("purchaseDelivery.returnReasonPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setReturnTarget(null)}
                  className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <CornerUpRight className="w-4 h-4" />{" "}
                  {submitting
                    ? t("header.processing")
                    : t("purchaseDelivery.processReturnBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT PENERIMAAN */}
      {editTarget && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setEditTarget(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <Edit className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  {t("purchaseDelivery.modalEditTitle")}
                </h3>
                <p className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {editTarget.reference_no || `PO #${editTarget.id}`} •{" "}
                  {editTarget.contact?.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditTarget(null)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleUpdateDelivery} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("purchaseDelivery.colPoDate")}
                </label>
                <input
                  type="date"
                  required
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("purchaseDelivery.colNotes")}
                </label>
                <textarea
                  rows={4}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setEditTarget(null)}
                  className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting
                    ? t("header.processing")
                    : t("purchaseDelivery.saveEditBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}