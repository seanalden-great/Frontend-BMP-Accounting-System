// // src/pages/SalesDelivery.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { 
//   Send, Search, Truck, X, Loader2, PackageMinus 
// } from "lucide-react";

// // Tipe Data
// type Customer = { id: number; name: string; };
// type SaleItem = { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product: { name: string; unit: string; } };
// type Sale = { id: number; date: string; reference_no: string; contact: Customer; total: number; status: string; items: SaleItem[] };

// export default function SalesDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<Sale[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<Sale[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [selectedSO, setSelectedSO] = useState<Sale | null>(null);

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [delRes, soRes] = await Promise.all([
//         api.get('/sales?status=Pengiriman'), // Ambil riwayat pengiriman
//         api.get('/sales?status=Pesanan')     // Ambil SO yang siap dikirim
//       ]);
//       setDeliveries(delRes.data.data || []);
//       setPendingOrders(soRes.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectSO = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const soId = Number(e.target.value);
//     const so = pendingOrders.find(p => p.id === soId);
//     setSelectedSO(so || null);
//   };

//   const handleProcessDelivery = async () => {
//     if (!selectedSO) return;
    
//     setIsProcessing(true);
//     try {
//       await api.put(`/sales/${selectedSO.id}/deliver`);
//       alert("Barang berhasil dikirim! Stok gudang telah dikurangi secara otomatis.");
//       setIsModalOpen(false);
//       setSelectedSO(null);
//       fetchData(); 
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal memproses pengiriman barang. Pastikan stok mencukupi.");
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
//             <Truck className="text-purple-600" size={28} /> Pengiriman Penjualan
//           </h1>
//           <p className="text-slate-500 mt-1">Kirim barang ke Pelanggan dan otomatis kurangi stok gudang</p>
//         </div>
//         <button 
//           onClick={() => { setSelectedSO(null); setIsModalOpen(true); }}
//           className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Send size={18} /> Proses Pengiriman Barang
//         </button>
//       </div>

//       {/* TABEL RIWAYAT PENGIRIMAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari No. Referensi atau Pelanggan..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-purple-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-16 text-center">ID</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tanggal SO</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi SO</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pelanggan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredDeliveries.length === 0 ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Belum ada barang yang dikirim.</td></tr>
//               ) : (
//                 filteredDeliveries.map((del) => (
//                   <tr key={del.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm text-center font-bold text-slate-400">#{del.id}</td>
//                     <td className="p-4 text-sm text-slate-700">{new Date(del.date).toLocaleDateString('id-ID')}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{del.reference_no || '-'}</td>
//                     <td className="p-4 text-sm font-medium text-indigo-700">{del.contact.name}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold flex items-center justify-center gap-1 w-max mx-auto">
//                         <PackageMinus size={14} /> Terkirim
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL PROSES PENGIRIMAN */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[95vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Kirim Barang Pesanan (Delivery Order)</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <div className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                
//                 <div className="bg-indigo-50/50 p-4 rounded-lg border border-indigo-100">
//                   <label className="block text-sm font-bold text-indigo-900 mb-2">Pilih Pesanan (SO) yang Akan Dikirim</label>
//                   <select 
//                     className="w-full border border-indigo-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500 bg-white font-medium"
//                     value={selectedSO?.id || ""} onChange={handleSelectSO}
//                   >
//                     <option value="" disabled>-- Pilih Dokumen SO yang berstatus 'Pesanan' --</option>
//                     {pendingOrders.map(so => (
//                       <option key={so.id} value={so.id}>
//                         {so.reference_no ? `[${so.reference_no}] ` : `[SO #${so.id}] `} 
//                         - {so.contact.name} (Tgl: {new Date(so.date).toLocaleDateString('id-ID')})
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {selectedSO && (
//                   <div>
//                     <h4 className="font-bold text-slate-800 mb-3 border-b pb-2">Rincian Barang yang Keluar dari Gudang</h4>
//                     <table className="w-full text-left border-collapse border border-slate-300">
//                       <thead className="bg-slate-100">
//                         <tr>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center">No</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold">SKU / Nama Produk</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-center">Kuantitas</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Harga Jual</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {selectedSO.items.map((item, idx) => (
//                           <tr key={idx} className="bg-red-50/30">
//                             <td className="p-2 border border-slate-300 text-center text-sm">{idx + 1}</td>
//                             <td className="p-2 border border-slate-300 text-sm">
//                               <span className="font-mono font-bold text-slate-600 mr-2">[{item.product_sku}]</span>
//                               {item.product?.name || 'Unknown Product'}
//                             </td>
//                             <td className="p-2 border border-slate-300 text-center text-sm font-bold text-red-600">
//                               - {item.quantity} {item.product?.unit}
//                             </td>
//                             <td className="p-2 border border-slate-300 text-right text-sm">
//                               {formatRupiah(item.price)}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
                    
//                     <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-800 flex gap-2">
//                       <div className="font-bold">Info Sistem:</div>
//                       <div>
//                         Menyelesaikan proses ini akan otomatis <b>mengurangi Stok Gudang</b> Anda. Transaksi ini belum menghasilkan jurnal piutang hingga Anda menerbitkan Tagihan (Invoice).
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
//                 <button 
//                   onClick={handleProcessDelivery} 
//                   disabled={isProcessing || !selectedSO} 
//                   className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
//                 >
//                   {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <><Send size={18} /> Kirim & Kurangi Stok</>}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesDeliveryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Truck, Send, Eye, CornerDownLeft, X } from "lucide-react";

// type SaleItem = {
//   id: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string };
// };
// type Sale = {
//   id: number;
//   date: string;
//   reference_no: string;
//   status: string;
//   total: number;
//   notes: string;
//   contact?: { name: string };
//   items?: SaleItem[];
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<Sale[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<Sale[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [detailSale, setDetailSale] = useState<Sale | null>(null);
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [selectedSoId, setSelectedSoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<Sale | null>(null);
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
//         fetch(`${API_BASE}/sales?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/sales?status=Pesanan`, { headers: authHeaders() }),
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

//   const handleDeliver = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;
//     if (!window.confirm("Proses pengiriman dan potong stok otomatis?")) return;

//     const res = await fetch(`${API_BASE}/sales/${selectedSoId}/deliver`, {
//       method: "PUT",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses pengiriman");
//     alert(json.message);
//     setShowDeliverModal(false);
//     setSelectedSoId("");
//     await fetchData();
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !returnReason.trim()) return;
//     if (!window.confirm("Proses retur penjualan dan buat jurnal pembalik?")) return;

//     const res = await fetch(`${API_BASE}/sales/${returnTarget.id}/return`, {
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
//             <Truck className="text-purple-600 w-7 h-7" /> Pengiriman Penjualan
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Pengiriman barang dan pencatatan otomatis Surat Jalan (SJ) &amp; HPP.
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowDeliverModal(true)}
//           className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm"
//         >
//           <Send className="w-4 h-4" /> Proses Pengiriman
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-32 font-semibold text-slate-600 text-sm">Tanggal SO</th>
//                 <th className="p-4 w-48 font-semibold text-slate-600 text-sm">Pelanggan</th>
//                 <th className="p-4 font-semibold text-slate-600 text-sm">Catatan Rincian Pengiriman</th>
//                 <th className="p-4 w-32 text-center font-semibold text-slate-600 text-sm">Status</th>
//                 <th className="p-4 text-center font-semibold text-slate-600 text-sm">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data pengiriman...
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
//                       <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold border border-purple-200">
//                         Terkirim
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(del)}
//                           title="Lihat Detail Barang"
//                           className="text-purple-600 hover:bg-purple-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           title="Retur Barang (Credit Note)"
//                           className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg"
//                         >
//                           <CornerDownLeft className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500">
//                     Belum ada riwayat pengiriman.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL PROSES PENGIRIMAN */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Kirim Barang ke Pelanggan</h3>
//               <button type="button" onClick={() => setShowDeliverModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleDeliver} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Pilih Dokumen Pesanan (SO)
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => setSelectedSoId(e.target.value)}
//                   className="w-full border border-purple-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">-- Pilih SO yang Akan Dikirim --</option>
//                   {pendingOrders.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name} - {formatRp(so.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Send className="w-4 h-4" /> Proses Pengiriman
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
//                 <CornerDownLeft className="w-5 h-5" /> Retur Penjualan (Credit Note)
//               </h3>
//               <button type="button" onClick={() => setReturnTarget(null)} className="text-slate-400 hover:text-rose-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border">
//                 Pelanggan: <b className="text-slate-800">{returnTarget.contact?.name}</b>
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">Alasan Retur</label>
//                 <textarea
//                   required
//                   rows={3}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder="Cth: Barang rusak saat pengiriman..."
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
//                   Proses Retur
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
//             className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Rincian Pengiriman: {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailSale(null)} className="text-slate-400 hover:text-slate-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">Produk</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">Qty Keluar</th>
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

// src/pages/SalesDeliveryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Truck, Send, Eye, CornerDownLeft, X } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type SaleItem = {
//   id: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string };
// };
// type Sale = {
//   id: number;
//   date: string;
//   reference_no: string;
//   status: string;
//   total: number;
//   notes: string;
//   contact?: { name: string };
//   items?: SaleItem[];
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesDeliveryPage() {
//   const { locale, t } = useLanguage();
//   const [deliveries, setDeliveries] = useState<Sale[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<Sale[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [detailSale, setDetailSale] = useState<Sale | null>(null);
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [selectedSoId, setSelectedSoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<Sale | null>(null);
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
//         fetch(`${API_BASE}/sales?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/sales?status=Pesanan`, { headers: authHeaders() }),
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

//   const handleDeliver = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;
//     if (!window.confirm(t("salesDelivery.confirmDeliver"))) return;

//     const res = await fetch(`${API_BASE}/sales/${selectedSoId}/deliver`, {
//       method: "PUT",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || t("salesDelivery.errDeliver"));
//     alert(json.message);
//     setShowDeliverModal(false);
//     setSelectedSoId("");
//     await fetchData();
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !returnReason.trim()) return;
//     if (!window.confirm(t("salesDelivery.confirmReturn"))) return;

//     const res = await fetch(`${API_BASE}/sales/${returnTarget.id}/return`, {
//       method: "POST",
//       headers: authHeaders(),
//       body: JSON.stringify({ reason: returnReason }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || t("salesDelivery.errReturn"));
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
//             <Truck className="text-purple-600 w-7 h-7" /> {t("salesDelivery.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("salesDelivery.subtitle")}</p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowDeliverModal(true)}
//           className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm"
//         >
//           <Send className="w-4 h-4" /> {t("salesDelivery.processBtn")}
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-32 font-semibold text-slate-600 text-sm">{t("salesDelivery.colSoDate")}</th>
//                 <th className="p-4 w-48 font-semibold text-slate-600 text-sm">{t("salesDelivery.colCustomer")}</th>
//                 <th className="p-4 font-semibold text-slate-600 text-sm">{t("salesDelivery.colNotes")}</th>
//                 <th className="p-4 w-32 text-center font-semibold text-slate-600 text-sm">{t("salesDelivery.colStatus")}</th>
//                 <th className="p-4 text-center font-semibold text-slate-600 text-sm">{t("salesDelivery.colAction")}</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500 animate-pulse">
//                     {t("salesDelivery.loading")}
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
//                       {del.notes || t("salesDelivery.noNotes")}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold border border-purple-200">
//                         {t("salesDelivery.statusDelivered")}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(del)}
//                           title={t("salesDelivery.viewDetail")}
//                           className="text-purple-600 hover:bg-purple-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           title={t("salesDelivery.returnItem")}
//                           className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg"
//                         >
//                           <CornerDownLeft className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500">
//                     {t("salesDelivery.empty")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL PROSES PENGIRIMAN */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">{t("salesDelivery.modalDeliverTitle")}</h3>
//               <button type="button" onClick={() => setShowDeliverModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleDeliver} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("salesDelivery.selectSoLabel")}
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => setSelectedSoId(e.target.value)}
//                   className="w-full border border-purple-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">{t("salesDelivery.selectSoPlaceholder")}</option>
//                   {pendingOrders.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name} - {formatRp(so.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Send className="w-4 h-4" /> {t("salesDelivery.processBtn")}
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
//                 <CornerDownLeft className="w-5 h-5" /> {t("salesDelivery.modalReturnTitle")}
//               </h3>
//               <button type="button" onClick={() => setReturnTarget(null)} className="text-slate-400 hover:text-rose-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border">
//                 {t("salesDelivery.colCustomer")}: <b className="text-slate-800">{returnTarget.contact?.name}</b>
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   {t("salesDelivery.returnReasonLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={3}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder={t("salesDelivery.returnReasonPlaceholder")}
//                   className="w-full border border-slate-300 rounded-lg p-3 text-sm"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold"
//                 >
//                   {t("salesDelivery.processReturnBtn")}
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
//             className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {t("salesDelivery.detailTitle")} {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailSale(null)} className="text-slate-400 hover:text-slate-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">{t("salesOrder.colProduct")}</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">{t("salesDelivery.colQtyOut")}</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">{t("salesOrder.colSellPrice")}</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">{t("salesOrder.colSubtotal")}</th>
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

// src/pages/sales/SalesDeliveryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Truck, Send, Eye, CornerDownLeft, X } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type Warehouse = { id: number; code?: string; name: string };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SaleDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: SaleItem[];
// };

// const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) => (s ? new Date(s).toLocaleDateString("id-ID") : "-");

// export default function SalesDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<SaleDoc[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<SaleDoc[]>([]);
//   const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [deliverSoId, setDeliverSoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<SaleDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/sales/deliveries");
//       const d = res.data?.data;
//       setDeliveries(d?.deliveries ?? []);
//       setPendingOrders(d?.pendingOrders ?? []);
//       setWarehouses(d?.warehouses ?? []);
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memuat data pengiriman.") });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleDeliver = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!deliverSoId || !window.confirm("Kirim barang sekarang dan potong stok otomatis (FIFO)?")) return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${deliverSoId}/deliver`);
//       setFeedback({ type: "success", msg: res.data?.message || "Pengiriman berhasil diproses." });
//       setShowDeliverModal(false);
//       setDeliverSoId("");
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memproses pengiriman.") });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !window.confirm("Proses retur barang ini? Tindakan tidak dapat dibatalkan.")) return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${returnTarget.id}/return`, {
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
//             <Truck className="text-purple-600 w-7 h-7" /> Pengiriman Penjualan
//           </h1>
//           <p className="text-slate-500 mt-1">Sistem menggunakan alokasi FIFO (First-In, First-Out) lintas gudang.</p>
//         </div>
//         <button
//           onClick={() => setShowDeliverModal(true)}
//           className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center"
//         >
//           <Send className="w-4 h-4" /> Proses Pengiriman
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b text-sm text-slate-600">
//               <tr>
//                 <th className="p-4 w-32 font-semibold">Tanggal SO</th>
//                 <th className="p-4 w-48 font-semibold">Pelanggan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Catatan Pengambilan Gudang (FIFO)</th>
//                 <th className="p-4 w-32 text-center font-semibold">Status</th>
//                 <th className="p-4 text-center font-semibold">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr><td colSpan={6} className="p-10 text-center text-slate-500">Memuat data...</td></tr>
//               ) : deliveries.length === 0 ? (
//                 <tr><td colSpan={6} className="p-10 text-center text-slate-500">Belum ada riwayat pengiriman.</td></tr>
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
//                               <span className="text-[10px] font-bold text-purple-600 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")} {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </td>
//                     <td className="p-4 text-xs text-slate-600 whitespace-pre-wrap">{del.notes || "Tidak ada catatan"}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold border border-purple-200">Terkirim</span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button onClick={() => setDetailDoc(del)} className="text-purple-600 hover:bg-purple-50 p-2 rounded-lg" title="Lihat Detail">
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button onClick={() => setReturnTarget(del)} className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg" title="Retur Barang">
//                           <CornerDownLeft className="w-4 h-4" />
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
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600" onClick={(e) => e.stopPropagation()}>
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Rincian Pengiriman: {detailDoc.reference_no || `#${detailDoc.id}`}</h3>
//               <button onClick={() => setDetailDoc(null)}><X className="w-5 h-5 text-slate-400" /></button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border border-slate-200 text-sm">
//                 <thead className="bg-slate-100">
//                   <tr>
//                     <th className="p-3">Produk</th>
//                     <th className="p-3 text-center">Qty Keluar</th>
//                     <th className="p-3 text-right">Harga Jual</th>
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
//                     <th className="p-3 text-right font-black text-purple-700 text-lg">{formatRp(detailDoc.total)}</th>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL PROSES PENGIRIMAN */}
//       {showDeliverModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600 shadow-2xl">
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Kirim Barang ke Pelanggan</h3>
//               <button onClick={() => setShowDeliverModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
//             </div>
//             <form onSubmit={handleDeliver} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold mb-1">Pilih Dokumen Pesanan (SO)</label>
//                 <select required value={deliverSoId} onChange={(e) => setDeliverSoId(e.target.value)} className="w-full border border-purple-200 rounded-lg p-3 font-semibold">
//                   <option value="" disabled>-- Pilih SO yang Akan Dikirim --</option>
//                   {pendingOrders.map((so) => (
//                     <option key={so.id} value={so.id}>[{so.reference_no || `SO #${so.id}`}] {so.contact?.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-900">
//                 <b>Info Sistem Stok:</b> Sistem akan memotong stok secara otomatis (FIFO) dan mencatat Jurnal Piutang + HPP.
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button type="button" onClick={() => setShowDeliverModal(false)} className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Batal</button>
//                 <button type="submit" disabled={submitting} className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <Send className="w-4 h-4" /> Proses Pengiriman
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
//                 <CornerDownLeft className="w-5 h-5" /> Retur Penjualan (Credit Note)
//               </h3>
//               <button onClick={() => setReturnTarget(null)}><X className="w-5 h-5 text-slate-400" /></button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm bg-slate-50 p-3 rounded-lg border">
//                 Pelanggan: <b>{returnTarget.contact?.name}</b> ({returnTarget.reference_no || `SO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold mb-1">Kembalikan Stok ke Gudang</label>
//                 <select required value={returnWhId} onChange={(e) => setReturnWhId(e.target.value)} className="w-full border rounded-lg p-3">
//                   <option value="" disabled>-- Pilih Gudang Penyimpanan Retur --</option>
//                   {warehouses.map((w) => (
//                     <option key={w.id} value={w.id}>{w.code ? `[${w.code}] ` : ""}{w.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold mb-1">Alasan Retur</label>
//                 <textarea required rows={2} value={returnReason} onChange={(e) => setReturnReason(e.target.value)} placeholder="Cth: Barang rusak saat pengiriman..." className="w-full border rounded-lg p-3" />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button type="button" onClick={() => setReturnTarget(null)} className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Batal</button>
//                 <button type="submit" disabled={submitting} className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <CornerDownLeft className="w-4 h-4" /> Proses Retur
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/sales/SalesDeliveryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Truck, Send, Eye, CornerDownLeft, X } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type Warehouse = { id: number; code?: string; name: string };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SaleDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: SaleItem[];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// export default function SalesDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<SaleDoc[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<SaleDoc[]>([]);
//   const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [deliverSoId, setDeliverSoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<SaleDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/sales/deliveries");
//       const d = res.data?.data;
//       setDeliveries(d?.deliveries ?? []);
//       setPendingOrders(d?.pendingOrders ?? []);
//       setWarehouses(d?.warehouses ?? []);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data pengiriman."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleDeliver = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !deliverSoId ||
//       !window.confirm("Kirim barang sekarang dan potong stok otomatis (FIFO)?")
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${deliverSoId}/deliver`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pengiriman berhasil diproses.",
//       });
//       setShowDeliverModal(false);
//       setDeliverSoId("");
//       await fetchData();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses pengiriman."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !returnTarget ||
//       !window.confirm("Proses retur barang ini? Tindakan tidak dapat dibatalkan.")
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${returnTarget.id}/return`, {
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
//             <Truck className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
//             Pengiriman Penjualan
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Sistem menggunakan alokasi FIFO (First-In, First-Out) lintas gudang.
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowDeliverModal(true)}
//           className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <Send className="w-4 h-4" /> Proses Pengiriman
//         </button>
//       </div>

//       {/* TABEL PENGIRIMAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-32 font-semibold">Tanggal SO</th>
//                 <th className="p-4 w-48 font-semibold">Pelanggan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">
//                   Catatan Pengambilan Gudang (FIFO)
//                 </th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-56" />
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
//                     Belum ada riwayat pengiriman.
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
//                               <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 shrink-0">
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
//                       <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-xs font-bold border border-purple-200 dark:border-purple-800/40">
//                         Terkirim
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 p-2 rounded-lg transition-colors"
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
//                           <CornerDownLeft className="w-4 h-4" />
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
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Pengiriman: {detailDoc.reference_no || `#${detailDoc.id}`}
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
//                       <th className="p-3 text-center">Qty Keluar</th>
//                       <th className="p-3 text-right">Harga Jual</th>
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
//                       <th className="p-3 text-right font-black text-purple-700 dark:text-purple-400 text-lg">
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

//       {/* MODAL PROSES PENGIRIMAN */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Kirim Barang ke Pelanggan
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowDeliverModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleDeliver} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Pilih Dokumen Pesanan (SO)
//                 </label>
//                 <select
//                   required
//                   value={deliverSoId}
//                   onChange={(e) => setDeliverSoId(e.target.value)}
//                   className="w-full border border-purple-200 dark:border-purple-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-purple-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih SO yang Akan Dikirim --
//                   </option>
//                   {pendingOrders.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>Info Sistem Stok:</b> Sistem akan memotong stok secara
//                 otomatis (FIFO) dan mencatat Jurnal Piutang + HPP.
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Send className="w-4 h-4" />{" "}
//                   {submitting ? "Memproses..." : "Proses Pengiriman"}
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
//                 <CornerDownLeft className="w-5 h-5" /> Retur Penjualan (Credit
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
//                 Pelanggan:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `SO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Kembalikan Stok ke Gudang
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Gudang Penyimpanan Retur --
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
//                   placeholder="Cth: Barang rusak saat pengiriman..."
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
//                   <CornerDownLeft className="w-4 h-4" />{" "}
//                   {submitting ? "Memproses..." : "Proses Retur"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesDeliveryPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { Truck, Send, Eye, CornerDownLeft, X } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type Warehouse = { id: number; code?: string; name: string };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SaleDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: SaleItem[];
// };

// type DeliveryCache = {
//   deliveries: SaleDoc[];
//   pendingOrders: SaleDoc[];
//   warehouses: Warehouse[];
// };

// const CACHE_KEY = "bmp_sales_deliveries_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// export default function SalesDeliveryPage() {
//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [pendingOrders, setPendingOrders] = useState<SaleDoc[]>(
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

//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [deliverSoId, setDeliverSoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<SaleDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales/deliveries", {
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
//         msg: extractApiError(err, "Gagal memuat data pengiriman."),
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

//   const handleDeliver = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !deliverSoId ||
//       !window.confirm("Kirim barang sekarang dan potong stok otomatis (FIFO)?")
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${deliverSoId}/deliver`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pengiriman berhasil diproses.",
//       });
//       setShowDeliverModal(false);
//       setDeliverSoId("");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses pengiriman."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !returnTarget ||
//       !window.confirm("Proses retur barang ini? Tindakan tidak dapat dibatalkan.")
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${returnTarget.id}/return`, {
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
//       clearSwrCacheByPrefix("bmp_sales_");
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
//             <Truck className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
//             Pengiriman Penjualan
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Sistem menggunakan alokasi FIFO (First-In, First-Out) lintas gudang.
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowDeliverModal(true)}
//           className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <Send className="w-4 h-4" /> Proses Pengiriman
//         </button>
//       </div>

//       {/* TABEL PENGIRIMAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-32 font-semibold">Tanggal SO</th>
//                 <th className="p-4 w-48 font-semibold">Pelanggan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">
//                   Catatan Pengambilan Gudang (FIFO)
//                 </th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-56" />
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
//                     Belum ada riwayat pengiriman.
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
//                               <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 shrink-0">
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
//                       <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-xs font-bold border border-purple-200 dark:border-purple-800/40">
//                         Terkirim
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 p-2 rounded-lg transition-colors"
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
//                           <CornerDownLeft className="w-4 h-4" />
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
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Pengiriman: {detailDoc.reference_no || `#${detailDoc.id}`}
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
//                       <th className="p-3 text-center">Qty Keluar</th>
//                       <th className="p-3 text-right">Harga Jual</th>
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
//                       <th className="p-3 text-right font-black text-purple-700 dark:text-purple-400 text-lg">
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

//       {/* MODAL PROSES PENGIRIMAN */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Kirim Barang ke Pelanggan
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowDeliverModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleDeliver} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Pilih Dokumen Pesanan (SO)
//                 </label>
//                 <select
//                   required
//                   value={deliverSoId}
//                   onChange={(e) => setDeliverSoId(e.target.value)}
//                   className="w-full border border-purple-200 dark:border-purple-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-purple-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih SO yang Akan Dikirim --
//                   </option>
//                   {pendingOrders.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>Info Sistem Stok:</b> Sistem akan memotong stok secara
//                 otomatis (FIFO) dan mencatat Jurnal Piutang + HPP.
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Send className="w-4 h-4" />{" "}
//                   {submitting ? "Memproses..." : "Proses Pengiriman"}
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
//                 <CornerDownLeft className="w-5 h-5" /> Retur Penjualan (Credit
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
//                 Pelanggan:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `SO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Kembalikan Stok ke Gudang
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Gudang Penyimpanan Retur --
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
//                   placeholder="Cth: Barang rusak saat pengiriman..."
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
//                   <CornerDownLeft className="w-4 h-4" />{" "}
//                   {submitting ? "Memproses..." : "Proses Retur"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesDeliveryPage.tsx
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
//   Send,
//   Eye,
//   CornerDownLeft,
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
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SaleDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: SaleItem[];
// };

// type DeliveryCache = {
//   deliveries: SaleDoc[];
//   pendingOrders: SaleDoc[];
//   warehouses: Warehouse[];
// };

// type DelivTextCol = "customer" | "product" | "notes" | "status";
// type DelivSortCol = DelivTextCol | "date";

// const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
//   "customer",
//   "product",
//   "notes",
//   "status",
// ];

// const DELIV_COL_LABELS: Record<DelivSortCol, string> = {
//   date: "Tanggal SO",
//   customer: "Pelanggan",
//   product: "Produk",
//   notes: "Catatan Gudang (FIFO)",
//   status: "Status",
// };

// const CACHE_KEY = "bmp_sales_deliveries_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const getItemsSummary = (items: SaleItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesDeliveryPage() {
//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [pendingOrders, setPendingOrders] = useState<SaleDoc[]>(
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

//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [deliverSoId, setDeliverSoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<SaleDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales/deliveries", {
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
//         msg: extractApiError(err, "Gagal memuat data pengiriman."),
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
//     (del: SaleDoc, col: DelivTextCol): string => {
//       switch (col) {
//         case "customer":
//           return del.contact?.name || "";
//         case "product":
//           return getFirstProductName(del.items);
//         case "notes":
//           return del.notes || "";
//         case "status":
//           return "Terkirim";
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
//           "terkirim",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(del.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(del.notes, columnFilters.notes))
//         return false;
//       if (!matchesTextColumnFilter("Terkirim", columnFilters.status))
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

//   const handleDeliver = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !deliverSoId ||
//       !window.confirm("Kirim barang sekarang dan potong stok otomatis (FIFO)?")
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${deliverSoId}/deliver`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pengiriman berhasil diproses.",
//       });
//       setShowDeliverModal(false);
//       setDeliverSoId("");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses pengiriman."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !returnTarget ||
//       !window.confirm("Proses retur barang ini? Tindakan tidak dapat dibatalkan.")
//     )
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${returnTarget.id}/return`, {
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
//       clearSwrCacheByPrefix("bmp_sales_");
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
//             <Truck className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
//             Pengiriman Penjualan
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Sistem menggunakan alokasi FIFO (First-In, First-Out) lintas gudang.
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowDeliverModal(true)}
//           className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <Send className="w-4 h-4" /> Proses Pengiriman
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
//               placeholder="Cari pelanggan, produk, no. surat jalan, atau catatan gudang (real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-purple-500 font-medium text-sm"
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
//               pengiriman
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {DELIV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-semibold"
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

//       {/* TABEL PENGIRIMAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label="Tanggal SO"
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-48">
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
//                   <TextColumnHeader
//                     label="Catatan Pengambilan Gudang (FIFO)"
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-56" />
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
//                       ? "Tidak ada data pengiriman yang cocok dengan pencarian atau filter."
//                       : "Belum ada riwayat pengiriman."}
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
//                               <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 shrink-0">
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
//                       <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-xs font-bold border border-purple-200 dark:border-purple-800/40">
//                         Terkirim
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 p-2 rounded-lg transition-colors"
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
//                           <CornerDownLeft className="w-4 h-4" />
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
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Pengiriman: {detailDoc.reference_no || `#${detailDoc.id}`}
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
//                       <th className="p-3 text-center">Qty Keluar</th>
//                       <th className="p-3 text-right">Harga Jual</th>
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
//                       <th className="p-3 text-right font-black text-purple-700 dark:text-purple-400 text-lg">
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

//       {/* MODAL PROSES PENGIRIMAN */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Kirim Barang ke Pelanggan
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowDeliverModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleDeliver} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Pilih Dokumen Pesanan (SO)
//                 </label>
//                 <select
//                   required
//                   value={deliverSoId}
//                   onChange={(e) => setDeliverSoId(e.target.value)}
//                   className="w-full border border-purple-200 dark:border-purple-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-purple-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih SO yang Akan Dikirim --
//                   </option>
//                   {pendingOrders.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>Info Sistem Stok:</b> Sistem akan memotong stok secara
//                 otomatis (FIFO) dan mencatat Jurnal Piutang + HPP.
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Send className="w-4 h-4" />{" "}
//                   {submitting ? "Memproses..." : "Proses Pengiriman"}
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
//                 <CornerDownLeft className="w-5 h-5" /> Retur Penjualan (Credit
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
//                 Pelanggan:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `SO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   Kembalikan Stok ke Gudang
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Gudang Penyimpanan Retur --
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
//                   placeholder="Cth: Barang rusak saat pengiriman..."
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
//                   <CornerDownLeft className="w-4 h-4" />{" "}
//                   {submitting ? "Memproses..." : "Proses Retur"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesDeliveryPage.tsx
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
//   Send,
//   Eye,
//   CornerDownLeft,
//   X,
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

// type Warehouse = { id: number; code?: string; name: string };
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SaleDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: { name: string };
//   items: SaleItem[];
// };

// type DeliveryCache = {
//   deliveries: SaleDoc[];
//   pendingOrders: SaleDoc[];
//   warehouses: Warehouse[];
// };

// type DelivTextCol = "customer" | "product" | "notes" | "status";
// type DelivSortCol = DelivTextCol | "date";

// const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
//   "customer",
//   "product",
//   "notes",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_deliveries_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const getItemsSummary = (items: SaleItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesDeliveryPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//     [dateLocale]
//   );

//   const deliveredLabel = t("salesDelivery.statusDelivered");

//   const colLabels = useMemo<Record<DelivSortCol, string>>(
//     () => ({
//       date: t("salesDelivery.colSoDate"),
//       customer: t("salesDelivery.colCustomer"),
//       product: t("salesOrder.colProduct"),
//       notes: t("salesDelivery.colNotes"),
//       status: t("salesDelivery.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [pendingOrders, setPendingOrders] = useState<SaleDoc[]>(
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

//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [deliverSoId, setDeliverSoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<SaleDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/sales/deliveries", {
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
//           msg: extractApiError(err, t("salesDelivery.errLoad")),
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
//     (del: SaleDoc, col: DelivTextCol): string => {
//       switch (col) {
//         case "customer":
//           return del.contact?.name || "";
//         case "product":
//           return getFirstProductName(del.items);
//         case "notes":
//           return del.notes || "";
//         case "status":
//           return deliveredLabel;
//       }
//     },
//     [deliveredLabel]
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
//           deliveredLabel,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(del.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(del.notes, columnFilters.notes))
//         return false;
//       if (!matchesTextColumnFilter(deliveredLabel, columnFilters.status))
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
//     deliveredLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleDeliver = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!deliverSoId || !window.confirm(t("salesDelivery.confirmDeliver")))
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${deliverSoId}/deliver`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesDelivery.deliverSuccess"),
//       });
//       setShowDeliverModal(false);
//       setDeliverSoId("");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesDelivery.errDeliver")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !window.confirm(t("salesDelivery.confirmReturn")))
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${returnTarget.id}/return`, {
//         warehouse_id: Number(returnWhId),
//         reason: returnReason,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesDelivery.returnSuccess"),
//       });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesDelivery.errReturn")),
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
//             <Truck className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
//             {t("salesDelivery.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesDelivery.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowDeliverModal(true)}
//           className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <Send className="w-4 h-4" /> {t("salesDelivery.processBtn")}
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
//               placeholder={t("salesDelivery.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-purple-500 font-medium text-sm"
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
//               {t("salesDelivery.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {DELIV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-semibold"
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

//       {/* TABEL PENGIRIMAN */}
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
//                   {t("salesDelivery.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-56" />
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
//                       ? t("salesDelivery.emptyFiltered")
//                       : t("salesDelivery.empty")}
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
//                               <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </td>
//                     <td className="p-4 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {del.notes || t("salesDelivery.noNotes")}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-xs font-bold border border-purple-200 dark:border-purple-800/40">
//                         {deliveredLabel}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesDelivery.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesDelivery.returnItem")}
//                         >
//                           <CornerDownLeft className="w-4 h-4" />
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
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesDelivery.detailTitle")}{" "}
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
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesDelivery.colQtyOut")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSellPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSubtotal")}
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
//                         Grand Total
//                       </th>
//                       <th className="p-3 text-right font-black text-purple-700 dark:text-purple-400 text-lg">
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

//       {/* MODAL PROSES PENGIRIMAN */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesDelivery.modalDeliverTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowDeliverModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleDeliver} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesDelivery.selectSoLabel")}
//                 </label>
//                 <select
//                   required
//                   value={deliverSoId}
//                   onChange={(e) => setDeliverSoId(e.target.value)}
//                   className="w-full border border-purple-200 dark:border-purple-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-purple-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesDelivery.selectSoPlaceholder")}
//                   </option>
//                   {pendingOrders.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>{t("salesDelivery.stockInfoTitle")}</b>{" "}
//                 {t("salesDelivery.stockInfoDesc")}
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Send className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.processBtn")}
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
//                 <CornerDownLeft className="w-5 h-5" />{" "}
//                 {t("salesDelivery.modalReturnTitle")}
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
//                 {t("salesDelivery.colCustomer")}:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `SO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesDelivery.returnWhLabel")}
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesDelivery.returnWhPlaceholder")}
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
//                   {t("salesDelivery.returnReasonLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder={t("salesDelivery.returnReasonPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CornerDownLeft className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.processReturnBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SalesDeliveryPage.tsx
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
//   Send,
//   Eye,
//   CornerDownLeft,
//   X,
//   Search,
//   RotateCcw,
//   Printer,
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
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SaleDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: {
//     name: string;
//     address?: string | null;
//     phone?: string | null;
//   };
//   items: SaleItem[];
// };

// type DeliveryCache = {
//   deliveries: SaleDoc[];
//   pendingOrders: SaleDoc[];
//   warehouses: Warehouse[];
// };

// type CompanySettingsCache = {
//   setting?: {
//     name?: string;
//     address?: string;
//     phone?: string;
//     email?: string;
//   };
// };

// type DelivTextCol = "customer" | "product" | "notes" | "status";
// type DelivSortCol = DelivTextCol | "date";

// const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
//   "customer",
//   "product",
//   "notes",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_deliveries_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const getItemsSummary = (items: SaleItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// const extractSjNumber = (notes?: string): string => {
//   if (!notes) return "-";
//   const match = notes.match(/\[No\. SJ:\s*(.*?)\]/i);
//   return match?.[1]?.trim() || "-";
// };

// export default function SalesDeliveryPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//     [dateLocale]
//   );

//   const deliveredLabel = t("salesDelivery.statusDelivered");

//   const colLabels = useMemo<Record<DelivSortCol, string>>(
//     () => ({
//       date: t("salesDelivery.colSoDate"),
//       customer: t("salesDelivery.colCustomer"),
//       product: t("salesOrder.colProduct"),
//       notes: t("salesDelivery.colNotes"),
//       status: t("salesDelivery.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [pendingOrders, setPendingOrders] = useState<SaleDoc[]>(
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

//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [printSjDoc, setPrintSjDoc] = useState<SaleDoc | null>(null);
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [deliverSoId, setDeliverSoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<SaleDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   // Ambil identitas perusahaan dari cache SettingPage (fallback ke default kop Surat Jalan)
//   const companyInfo = useMemo(() => {
//     const cached = readSwrCache<CompanySettingsCache>(
//       "bmp_settings_general_v1"
//     );
//     return {
//       name: cached?.setting?.name || "PT. BERLIAN MANDIRI PERKASA",
//       address:
//         cached?.setting?.address ||
//         "Jl. Contoh Alamat Perusahaan No. 123, Kota Anda",
//       phone: cached?.setting?.phone || "(021) 1234-5678",
//       email: cached?.setting?.email || "admin@berlianmandiri.com",
//     };
//   }, []);

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/sales/deliveries", {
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
//           msg: extractApiError(err, t("salesDelivery.errLoad")),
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
//     (del: SaleDoc, col: DelivTextCol): string => {
//       switch (col) {
//         case "customer":
//           return del.contact?.name || "";
//         case "product":
//           return getFirstProductName(del.items);
//         case "notes":
//           return del.notes || "";
//         case "status":
//           return deliveredLabel;
//       }
//     },
//     [deliveredLabel]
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
//           deliveredLabel,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(del.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(del.notes, columnFilters.notes))
//         return false;
//       if (!matchesTextColumnFilter(deliveredLabel, columnFilters.status))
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
//     deliveredLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleDeliver = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!deliverSoId || !window.confirm(t("salesDelivery.confirmDeliver")))
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${deliverSoId}/deliver`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesDelivery.deliverSuccess"),
//       });
//       setShowDeliverModal(false);
//       setDeliverSoId("");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesDelivery.errDeliver")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !window.confirm(t("salesDelivery.confirmReturn")))
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${returnTarget.id}/return`, {
//         warehouse_id: Number(returnWhId),
//         reason: returnReason,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesDelivery.returnSuccess"),
//       });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesDelivery.errReturn")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const shipDateFormatted = new Date().toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });

//   return (
//     <div className="space-y-6 pb-10 print:space-y-0 print:pb-0 text-slate-800 dark:text-slate-200 transition-colors">
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center print:hidden transition-colors ${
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
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <Truck className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
//             {t("salesDelivery.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesDelivery.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowDeliverModal(true)}
//           className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <Send className="w-4 h-4" /> {t("salesDelivery.processBtn")}
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 print:hidden transition-colors">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("salesDelivery.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-purple-500 font-medium text-sm"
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
//               {t("salesDelivery.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {DELIV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-semibold"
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

//       {/* TABEL PENGIRIMAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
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
//                   {t("salesDelivery.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-56" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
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
//                       ? t("salesDelivery.emptyFiltered")
//                       : t("salesDelivery.empty")}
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
//                               <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </td>
//                     <td className="p-4 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {del.notes || t("salesDelivery.noNotes")}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-xs font-bold border border-purple-200 dark:border-purple-800/40">
//                         {deliveredLabel}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setPrintSjDoc(del)}
//                           className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesDelivery.printSj")}
//                         >
//                           <Printer className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesDelivery.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesDelivery.returnItem")}
//                         >
//                           <CornerDownLeft className="w-4 h-4" />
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
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesDelivery.detailTitle")}{" "}
//                 {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     const doc = detailDoc;
//                     setDetailDoc(null);
//                     setPrintSjDoc(doc);
//                   }}
//                   className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
//                 >
//                   <Printer className="w-3.5 h-3.5" />{" "}
//                   {t("salesDelivery.printSj")}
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
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse text-sm">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                     <tr>
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesDelivery.colQtyOut")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSellPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSubtotal")}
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
//                         Grand Total
//                       </th>
//                       <th className="p-3 text-right font-black text-purple-700 dark:text-purple-400 text-lg">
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

//       {/* MODAL PROSES PENGIRIMAN */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesDelivery.modalDeliverTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowDeliverModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleDeliver} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesDelivery.selectSoLabel")}
//                 </label>
//                 <select
//                   required
//                   value={deliverSoId}
//                   onChange={(e) => setDeliverSoId(e.target.value)}
//                   className="w-full border border-purple-200 dark:border-purple-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-purple-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesDelivery.selectSoPlaceholder")}
//                   </option>
//                   {pendingOrders.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>{t("salesDelivery.stockInfoTitle")}</b>{" "}
//                 {t("salesDelivery.stockInfoDesc")}
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Send className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.processBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR */}
//       {returnTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setReturnTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600 dark:border-rose-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-lg font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <CornerDownLeft className="w-5 h-5" />{" "}
//                 {t("salesDelivery.modalReturnTitle")}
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
//                 {t("salesDelivery.colCustomer")}:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `SO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesDelivery.returnWhLabel")}
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesDelivery.returnWhPlaceholder")}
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
//                   {t("salesDelivery.returnReasonLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder={t("salesDelivery.returnReasonPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CornerDownLeft className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.processReturnBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL / PRINT PREVIEW SURAT JALAN (A5 LANDSCAPE) */}
//       {printSjDoc && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0 print:block"
//           onClick={() => setPrintSjDoc(null)}
//         >
//           <style>{`@media print { @page { size: A5 landscape; margin: 10mm; } }`}</style>
//           <div
//             className="bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 {t("salesDelivery.sjPreviewTitle")} —{" "}
//                 {printSjDoc.reference_no || `#${printSjDoc.id}`}
//               </span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" />{" "}
//                   {t("salesDelivery.printA5Btn")}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setPrintSjDoc(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Konten Kertas Surat Jalan A5 Landscape */}
//             <div className="p-7 print:p-0 text-[#333] font-sans text-[11px] leading-normal">
//               {/* Header */}
//               <div className="border-b-2 border-[#333] pb-2 mb-4 flex justify-between items-end">
//                 <div>
//                   <div className="text-[16px] font-black tracking-tight uppercase">
//                     {companyInfo.name}
//                   </div>
//                   <div className="text-[10px] mt-0.5 leading-snug">
//                     <div>{companyInfo.address}</div>
//                     <div>
//                       Telp: {companyInfo.phone} | Email: {companyInfo.email}
//                     </div>
//                   </div>
//                 </div>
//                 <div className="text-right leading-tight">
//                   <div className="text-[18px] font-bold tracking-[2px]">
//                     SURAT JALAN
//                   </div>
//                   <div className="text-[11px] font-normal tracking-[1px]">
//                     (DELIVERY NOTE)
//                   </div>
//                 </div>
//               </div>

//               {/* Info Pelanggan & Nomor Dokumen */}
//               <div className="flex justify-between mb-4 gap-4">
//                 <div className="w-[48%] leading-relaxed">
//                   <p className="m-0 mb-0.5">
//                     <strong className="inline-block w-[100px]">
//                       Kepada Yth,
//                     </strong>
//                   </p>
//                   <p className="m-0 text-[13px] font-bold">
//                     {printSjDoc.contact?.name || "-"}
//                   </p>
//                   <p className="my-0.5">
//                     {printSjDoc.contact?.address || "Alamat tidak tercatat"}
//                   </p>
//                   <p className="m-0">
//                     Telp: {printSjDoc.contact?.phone || "-"}
//                   </p>
//                 </div>

//                 <div className="w-[48%] text-right leading-relaxed">
//                   <div>
//                     <strong className="inline-block mr-1">
//                       No. Pesanan (SO):
//                     </strong>{" "}
//                     {printSjDoc.reference_no || `#${printSjDoc.id}`}
//                   </div>
//                   <div>
//                     <strong className="inline-block mr-1">
//                       No. Surat Jalan:
//                     </strong>{" "}
//                     <b>{extractSjNumber(printSjDoc.notes)}</b>
//                   </div>
//                   <div>
//                     <strong className="inline-block mr-1">
//                       Tanggal Kirim:
//                     </strong>{" "}
//                     {shipDateFormatted}
//                   </div>
//                 </div>
//               </div>

//               <p className="mb-2 font-bold">
//                 Harap diterima dengan baik barang-barang di bawah ini:
//               </p>

//               {/* Tabel Barang */}
//               <table className="w-full border-collapse mb-4">
//                 <thead>
//                   <tr className="bg-[#f1f5f9] text-[10px] uppercase">
//                     <th className="border border-[#333] py-1.5 px-2 text-center w-[5%]">
//                       No.
//                     </th>
//                     <th className="border border-[#333] py-1.5 px-2 text-center w-[22%]">
//                       Kode SKU
//                     </th>
//                     <th className="border border-[#333] py-1.5 px-2 text-center w-[53%]">
//                       Nama Barang / Deskripsi
//                     </th>
//                     <th className="border border-[#333] py-1.5 px-2 text-center w-[10%]">
//                       Qty
//                     </th>
//                     <th className="border border-[#333] py-1.5 px-2 text-center w-[10%]">
//                       Satuan
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printSjDoc.items.map((item, idx) => (
//                     <tr key={idx}>
//                       <td className="border border-[#333] py-1.5 px-2 text-center">
//                         {idx + 1}
//                       </td>
//                       <td className="border border-[#333] py-1.5 px-2 text-center font-mono">
//                         {item.product_sku}
//                       </td>
//                       <td className="border border-[#333] py-1.5 px-2 font-bold">
//                         {item.product?.name || "Produk tidak dikenal"}
//                       </td>
//                       <td className="border border-[#333] py-1.5 px-2 text-center text-[13px] font-bold">
//                         {item.quantity.toLocaleString("id-ID")}
//                       </td>
//                       <td className="border border-[#333] py-1.5 px-2 text-center">
//                         {item.product?.unit || "Pcs"}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>

//               {/* Catatan Hukum */}
//               <div className="text-[9.5px] italic text-[#555] leading-snug">
//                 Catatan: Surat Jalan ini merupakan bukti sah penyerahan fisik
//                 barang. Barang yang sudah dibeli dan diterima dengan baik tidak
//                 dapat ditukar atau dikembalikan. Risiko kerusakan/kehilangan
//                 setelah serah terima menjadi tanggung jawab pembeli sepenuhnya.
//               </div>

//               {/* Tanda Tangan */}
//               <div className="flex justify-between mt-6 text-center">
//                 <div className="w-[28%]">
//                   <p className="m-0">Penerima / Pelanggan,</p>
//                   <div className="border-t border-[#333] mt-12 w-[90%] mx-auto pt-1 font-bold text-[10px]">
//                     ( Tanda Tangan &amp; Cap )
//                   </div>
//                 </div>
//                 <div className="w-[28%]">
//                   <p className="m-0">Pengirim / Supir,</p>
//                   <div className="border-t border-[#333] mt-12 w-[90%] mx-auto pt-1 font-bold text-[10px]">
//                     ( Nama Terang / Nomor Polisi )
//                   </div>
//                 </div>
//                 <div className="w-[28%]">
//                   <p className="m-0">Hormat Kami,</p>
//                   <div className="border-t border-[#333] mt-12 w-[90%] mx-auto pt-1 font-bold text-[10px]">
//                     PT. Berlian Mandiri Perkasa
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesDeliveryPage.tsx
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
//   Send,
//   Eye,
//   CornerDownLeft,
//   X,
//   Search,
//   RotateCcw,
//   Printer,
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
// type SaleItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type SaleDoc = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   total: number;
//   notes?: string;
//   contact?: {
//     name: string;
//     address?: string | null;
//     phone?: string | null;
//   };
//   items: SaleItem[];
// };

// type CompanyInfo = {
//   name: string;
//   address: string;
//   phone: string;
//   email: string;
// };

// type DeliveryCache = {
//   deliveries: SaleDoc[];
//   pendingOrders: SaleDoc[];
//   warehouses: Warehouse[];
//   company?: Partial<CompanyInfo> | null;
// };

// type CompanySettingsCache = {
//   setting?: Partial<CompanyInfo>;
// };

// type DelivTextCol = "customer" | "product" | "notes" | "status";
// type DelivSortCol = DelivTextCol | "date";

// const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
//   "customer",
//   "product",
//   "notes",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_deliveries_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const getItemsSummary = (items: SaleItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// const extractSjNumber = (notes?: string): string => {
//   if (!notes) return "-";
//   const match = notes.match(/\[No\. SJ:\s*(.*?)\]/i);
//   return match?.[1]?.trim() || "-";
// };

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildSuratJalanHtml = (doc: SaleDoc, company: CompanyInfo): string => {
//   const refNo = doc.reference_no || `#${doc.id}`;
//   const sjNumber = extractSjNumber(doc.notes);
//   const shipDate = new Date().toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });

//   const rowsHtml = doc.items
//     .map(
//       (item, index) => `
//         <tr>
//           <td class="center">${index + 1}</td>
//           <td class="center font-mono">${escapeHtml(item.product_sku)}</td>
//           <td style="font-weight: bold;">${escapeHtml(
//             item.product?.name || "Produk tidak dikenal"
//           )}</td>
//           <td class="center" style="font-size: 13px; font-weight: bold;">${Math.round(
//             Number(item.quantity || 0)
//           ).toLocaleString("id-ID")}</td>
//           <td class="center">${escapeHtml(item.product?.unit || "Pcs")}</td>
//         </tr>`
//     )
//     .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Surat Jalan - ${escapeHtml(refNo)}</title>
//   <style>
//     @page { size: A5 landscape; margin: 10mm; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #333; margin: 0; padding: 0; }
//     .header { border-bottom: 2px solid #333; padding-bottom: 8px; margin-bottom: 15px; display: flex; justify-content: space-between; align-items: flex-end; }
//     .company-name { font-size: 16px; font-weight: bold; font-family: 'Arial Black', 'Arial', sans-serif; text-transform: uppercase; }
//     .company-info { font-size: 10px; margin-top: 3px; line-height: 1.4; }
//     .doc-title { font-size: 18px; font-weight: bold; letter-spacing: 2px; color: #333; text-align: right; line-height: 1.2; }
//     .doc-subtitle { font-size: 11px; font-weight: normal; letter-spacing: 1px; }
//     .info-grid { display: flex; justify-content: space-between; margin-bottom: 15px; }
//     .info-box { width: 48%; line-height: 1.5; }
//     .info-box strong { display: inline-block; width: 100px; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
//     th, td { border: 1px solid #333; padding: 6px 8px; }
//     th { background-color: #f1f5f9; text-align: center; font-size: 10px; text-transform: uppercase; }
//     .center { text-align: center; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
//     .notes-area { font-size: 9.5px; font-style: italic; color: #555; line-height: 1.4; }
//     .signatures { display: flex; justify-content: space-between; margin-top: 25px; text-align: center; }
//     .sign-box { width: 28%; }
//     .sign-line { border-top: 1px solid #333; margin-top: 50px; width: 90%; margin-left: auto; margin-right: auto; padding-top: 4px; font-weight: bold; font-size: 10px; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div>
//       <div class="company-name">${escapeHtml(company.name)}</div>
//       <div class="company-info">${escapeHtml(
//         company.address
//       )}<br />Telp: ${escapeHtml(company.phone)} | Email: ${escapeHtml(
//     company.email
//   )}</div>
//     </div>
//     <div class="doc-title">SURAT JALAN<br /><span class="doc-subtitle">(DELIVERY NOTE)</span></div>
//   </div>

//   <div class="info-grid">
//     <div class="info-box">
//       <p style="margin: 0 0 3px 0;"><strong>Kepada Yth,</strong></p>
//       <p style="margin: 0; font-size: 13px;"><b>${escapeHtml(
//         doc.contact?.name || "-"
//       )}</b></p>
//       <p style="margin: 3px 0;">${escapeHtml(
//         doc.contact?.address || "Alamat tidak tercatat"
//       )}</p>
//       <p style="margin: 0;">Telp: ${escapeHtml(doc.contact?.phone || "-")}</p>
//     </div>
//     <div class="info-box" style="text-align: right;">
//       <p style="margin: 0;">
//         <strong>No. Pesanan (SO):</strong> ${escapeHtml(refNo)}<br />
//         <strong>No. Surat Jalan:</strong> <b>${escapeHtml(sjNumber)}</b><br />
//         <strong>Tanggal Kirim:</strong> ${escapeHtml(shipDate)}
//       </p>
//     </div>
//   </div>

//   <p style="margin-bottom: 8px; font-weight: bold;">Harap diterima dengan baik barang-barang di bawah ini:</p>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 5%;">No.</th>
//         <th style="width: 22%;">Kode SKU</th>
//         <th style="width: 53%;">Nama Barang / Deskripsi</th>
//         <th style="width: 10%;">Qty</th>
//         <th style="width: 10%;">Satuan</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//   </table>

//   <div class="notes-area">
//     Catatan: Surat Jalan ini merupakan bukti sah penyerahan fisik barang. Barang yang sudah dibeli dan diterima dengan baik tidak dapat ditukar atau dikembalikan. Risiko kerusakan/kehilangan setelah serah terima menjadi tanggung jawab pembeli sepenuhnya.
//   </div>

//   <div class="signatures">
//     <div class="sign-box">
//       <p style="margin: 0;">Penerima / Pelanggan,</p>
//       <div class="sign-line">( Tanda Tangan &amp; Cap )</div>
//     </div>
//     <div class="sign-box">
//       <p style="margin: 0;">Pengirim / Supir,</p>
//       <div class="sign-line">( Nama Terang / Nomor Polisi )</div>
//     </div>
//     <div class="sign-box">
//       <p style="margin: 0;">Hormat Kami,</p>
//       <div class="sign-line">${escapeHtml(company.name)}</div>
//     </div>
//   </div>
// </body>
// </html>`;
// };

// const printSuratJalanDirect = (doc: SaleDoc, company: CompanyInfo) => {
//   const html = buildSuratJalanHtml(doc, company);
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
//   const refNo = doc.reference_no || `#${doc.id}`;
//   document.title = `Surat Jalan - ${refNo}`;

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

//   // Tunggu render selesai singkat lalu langsung panggil dialog Print / PDF Chrome
//   setTimeout(() => {
//     win.focus();
//     win.print();
//     setTimeout(cleanup, 60000);
//   }, 150);
// };

// export default function SalesDeliveryPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//     [dateLocale]
//   );

//   const deliveredLabel = t("salesDelivery.statusDelivered");

//   const colLabels = useMemo<Record<DelivSortCol, string>>(
//     () => ({
//       date: t("salesDelivery.colSoDate"),
//       customer: t("salesDelivery.colCustomer"),
//       product: t("salesOrder.colProduct"),
//       notes: t("salesDelivery.colNotes"),
//       status: t("salesDelivery.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [pendingOrders, setPendingOrders] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.pendingOrders ?? []
//   );
//   const [warehouses, setWarehouses] = useState<Warehouse[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
//   const [apiCompany, setApiCompany] = useState<Partial<CompanyInfo> | null>(
//     () => initialCacheRef.current?.company ?? null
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

//   const [detailDoc, setDetailDoc] = useState<SaleDoc | null>(null);
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [deliverSoId, setDeliverSoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<SaleDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   // Identitas perusahaan: prioritas dari API /sales/deliveries -> cache Pengaturan -> default
//   const companyInfo = useMemo<CompanyInfo>(() => {
//     const settingsCache = readSwrCache<CompanySettingsCache>(
//       "bmp_settings_general_v1"
//     );
//     const src = apiCompany ?? settingsCache?.setting;
//     return {
//       name: src?.name || "PT. BERLIAN MANDIRI PERKASA",
//       address:
//         src?.address || "Jl. Contoh Alamat Perusahaan No. 123, Kota Anda",
//       phone: src?.phone || "(021) 1234-5678",
//       email: src?.email || "admin@berlianmandiri.com",
//     };
//   }, [apiCompany]);

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/sales/deliveries", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: DeliveryCache = {
//           deliveries: d?.deliveries ?? [],
//           pendingOrders: d?.pendingOrders ?? [],
//           warehouses: d?.warehouses ?? [],
//           company: d?.company ?? null,
//         };
//         setDeliveries(fresh.deliveries);
//         setPendingOrders(fresh.pendingOrders);
//         setWarehouses(fresh.warehouses);
//         if (fresh.company) setApiCompany(fresh.company);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesDelivery.errLoad")),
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
//     (del: SaleDoc, col: DelivTextCol): string => {
//       switch (col) {
//         case "customer":
//           return del.contact?.name || "";
//         case "product":
//           return getFirstProductName(del.items);
//         case "notes":
//           return del.notes || "";
//         case "status":
//           return deliveredLabel;
//       }
//     },
//     [deliveredLabel]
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
//           deliveredLabel,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(del.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(del.notes, columnFilters.notes))
//         return false;
//       if (!matchesTextColumnFilter(deliveredLabel, columnFilters.status))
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
//     deliveredLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleDeliver = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!deliverSoId || !window.confirm(t("salesDelivery.confirmDeliver")))
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${deliverSoId}/deliver`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesDelivery.deliverSuccess"),
//       });
//       setShowDeliverModal(false);
//       setDeliverSoId("");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesDelivery.errDeliver")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !window.confirm(t("salesDelivery.confirmReturn")))
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(`/sales/${returnTarget.id}/return`, {
//         warehouse_id: Number(returnWhId),
//         reason: returnReason,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesDelivery.returnSuccess"),
//       });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesDelivery.errReturn")),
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
//             <Truck className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
//             {t("salesDelivery.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesDelivery.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowDeliverModal(true)}
//           className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <Send className="w-4 h-4" /> {t("salesDelivery.processBtn")}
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
//               placeholder={t("salesDelivery.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-purple-500 font-medium text-sm"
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
//               {t("salesDelivery.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {DELIV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-semibold"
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

//       {/* TABEL PENGIRIMAN */}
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
//                   {t("salesDelivery.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-56" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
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
//                       ? t("salesDelivery.emptyFiltered")
//                       : t("salesDelivery.empty")}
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
//                               <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </td>
//                     <td className="p-4 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {del.notes || t("salesDelivery.noNotes")}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-xs font-bold border border-purple-200 dark:border-purple-800/40">
//                         {deliveredLabel}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() =>
//                             printSuratJalanDirect(del, companyInfo)
//                           }
//                           className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesDelivery.printSj")}
//                         >
//                           <Printer className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(del)}
//                           className="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesDelivery.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesDelivery.returnItem")}
//                         >
//                           <CornerDownLeft className="w-4 h-4" />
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
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesDelivery.detailTitle")}{" "}
//                 {detailDoc.reference_no || `#${detailDoc.id}`}
//               </h3>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => printSuratJalanDirect(detailDoc, companyInfo)}
//                   className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
//                 >
//                   <Printer className="w-3.5 h-3.5" />{" "}
//                   {t("salesDelivery.printSj")}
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
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse text-sm">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                     <tr>
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesDelivery.colQtyOut")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSellPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSubtotal")}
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
//                         Grand Total
//                       </th>
//                       <th className="p-3 text-right font-black text-purple-700 dark:text-purple-400 text-lg">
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

//       {/* MODAL PROSES PENGIRIMAN */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesDelivery.modalDeliverTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowDeliverModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleDeliver} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesDelivery.selectSoLabel")}
//                 </label>
//                 <select
//                   required
//                   value={deliverSoId}
//                   onChange={(e) => setDeliverSoId(e.target.value)}
//                   className="w-full border border-purple-200 dark:border-purple-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-purple-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesDelivery.selectSoPlaceholder")}
//                   </option>
//                   {pendingOrders.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-sm text-orange-900 dark:text-orange-300">
//                 <b>{t("salesDelivery.stockInfoTitle")}</b>{" "}
//                 {t("salesDelivery.stockInfoDesc")}
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Send className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.processBtn")}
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
//                 <CornerDownLeft className="w-5 h-5" />{" "}
//                 {t("salesDelivery.modalReturnTitle")}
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
//                 {t("salesDelivery.colCustomer")}:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.reference_no || `SO #${returnTarget.id}`})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesDelivery.returnWhLabel")}
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesDelivery.returnWhPlaceholder")}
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
//                   {t("salesDelivery.returnReasonLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder={t("salesDelivery.returnReasonPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CornerDownLeft className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.processReturnBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SalesDeliveryPage.tsx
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
//   Send,
//   Eye,
//   CornerDownLeft,
//   X,
//   Search,
//   RotateCcw,
//   Printer,
//   CheckSquare,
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

// type DeliveryItemRow = {
//   id: number;
//   sale_id: number;
//   sale_item_id: number;
//   product_sku: string;
//   quantity: number;
//   warehouse_log?: string | null;
//   product?: { sku?: string; name: string; unit?: string };
//   sale?: { id: number; reference_no?: string | null; date?: string; payment_status?: string };
// };

// type SaleDeliveryDoc = {
//   id: number;
//   sj_number: string;
//   contact_id: number;
//   delivery_date: string;
//   driver_info?: string | null;
//   notes?: string | null;
//   status: string;
//   contact?: {
//     id: number;
//     name: string;
//     address?: string | null;
//     phone?: string | null;
//   };
//   items: DeliveryItemRow[];
// };

// type EligibleInvoiceItem = {
//   id: number;
//   sale_id: number;
//   product_sku: string;
//   quantity: number;
//   delivered_qty: number;
//   price: number;
//   sub_total: number;
//   product?: { sku?: string; name: string; unit?: string };
// };

// type EligibleInvoice = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   contact_id: number;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   payment_status?: string;
//   delivery_status?: string;
//   contact?: {
//     id: number;
//     name: string;
//     address?: string | null;
//     phone?: string | null;
//   };
//   items: EligibleInvoiceItem[];
// };

// type CompanyInfo = {
//   name: string;
//   address: string;
//   phone: string;
//   email: string;
// };

// type DeliveryCache = {
//   deliveries: SaleDeliveryDoc[];
//   eligibleInvoices: EligibleInvoice[];
//   warehouses: Warehouse[];
//   company?: Partial<CompanyInfo> | null;
// };

// type CompanySettingsCache = {
//   setting?: Partial<CompanyInfo>;
// };

// type DelivTextCol = "sj_number" | "customer" | "invoices" | "product" | "status";
// type DelivSortCol = DelivTextCol | "delivery_date";

// const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
//   "sj_number",
//   "customer",
//   "invoices",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_deliveries_v2";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getUniqueInvoiceRefs = (items: DeliveryItemRow[]): string[] => {
//   const seen = new Set<string>();
//   const out: string[] = [];
//   for (const it of items) {
//     const label = it.sale?.reference_no || `SO #${it.sale_id}`;
//     if (!seen.has(label)) {
//       seen.add(label);
//       out.push(label);
//     }
//   }
//   return out;
// };

// const getItemsSummary = (items: DeliveryItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: DeliveryItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// // const buildSuratJalanHtml = (
// //   doc: SaleDeliveryDoc,
// //   company: CompanyInfo
// // ): string => {
// //   const invoiceRefs = getUniqueInvoiceRefs(doc.items);
// //   const invoicesStr = invoiceRefs.length > 0 ? invoiceRefs.join(", ") : "-";
// //   const shipDate = doc.delivery_date
// //     ? new Date(doc.delivery_date).toLocaleDateString("id-ID", {
// //         day: "2-digit",
// //         month: "long",
// //         year: "numeric",
// //       })
// //     : "-";

// //   const rowsHtml = doc.items
// //     .map(
// //       (item, index) => `
// //         <tr>
// //           <td class="center">${index + 1}</td>
// //           <td class="center font-mono">${escapeHtml(
// //             item.sale?.reference_no || `SO #${item.sale_id}`
// //           )}</td>
// //           <td class="center font-mono">${escapeHtml(item.product_sku)}</td>
// //           <td style="font-weight: bold;">${escapeHtml(
// //             item.product?.name || "Produk tidak dikenal"
// //           )}</td>
// //           <td class="center" style="font-size: 13px; font-weight: bold;">${Math.round(
// //             Number(item.quantity || 0)
// //           ).toLocaleString("id-ID")}</td>
// //           <td class="center">${escapeHtml(item.product?.unit || "Pcs")}</td>
// //         </tr>`
// //     )
// //     .join("");

// //   return `<!DOCTYPE html>
// // <html lang="id">
// // <head>
// //   <meta charset="UTF-8" />
// //   <title>Surat Jalan - ${escapeHtml(doc.sj_number)}</title>
// //   <style>
// //     @page { size: A5 landscape; margin: 10mm; }
// //     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #333; margin: 0; padding: 0; }
// //     .header { border-bottom: 2px solid #333; padding-bottom: 8px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: flex-end; }
// //     .company-name { font-size: 16px; font-weight: bold; font-family: 'Arial Black', 'Arial', sans-serif; text-transform: uppercase; }
// //     .company-info { font-size: 10px; margin-top: 3px; line-height: 1.4; }
// //     .doc-title { font-size: 18px; font-weight: bold; letter-spacing: 2px; color: #333; text-align: right; line-height: 1.2; }
// //     .doc-subtitle { font-size: 11px; font-weight: normal; letter-spacing: 1px; }
// //     .info-grid { display: flex; justify-content: space-between; margin-bottom: 12px; gap: 12px; }
// //     .info-box { width: 49%; line-height: 1.45; }
// //     table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
// //     th, td { border: 1px solid #333; padding: 5px 7px; }
// //     th { background-color: #f1f5f9; text-align: center; font-size: 10px; text-transform: uppercase; }
// //     .center { text-align: center; }
// //     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
// //     .notes-area { font-size: 9.5px; font-style: italic; color: #555; line-height: 1.4; }
// //     .signatures { display: flex; justify-content: space-between; margin-top: 22px; text-align: center; }
// //     .sign-box { width: 28%; }
// //     .sign-line { border-top: 1px solid #333; margin-top: 46px; width: 92%; margin-left: auto; margin-right: auto; padding-top: 4px; font-weight: bold; font-size: 10px; }
// //   </style>
// // </head>
// // <body>
// //   <div class="header">
// //     <div>
// //       <div class="company-name">${escapeHtml(company.name)}</div>
// //       <div class="company-info">${escapeHtml(
// //         company.address
// //       )}<br />Telp: ${escapeHtml(company.phone)} | Email: ${escapeHtml(
// //     company.email
// //   )}</div>
// //     </div>
// //     <div class="doc-title">SURAT JALAN<br /><span class="doc-subtitle">(DELIVERY NOTE)</span></div>
// //   </div>

// //   <div class="info-grid">
// //     <div class="info-box">
// //       <p style="margin: 0 0 2px 0;"><strong>Kepada Yth,</strong></p>
// //       <p style="margin: 0; font-size: 13px;"><b>${escapeHtml(
// //         doc.contact?.name || "-"
// //       )}</b></p>
// //       <p style="margin: 2px 0;">${escapeHtml(
// //         doc.contact?.address || "Alamat tidak tercatat"
// //       )}</p>
// //       <p style="margin: 0;">Telp: ${escapeHtml(doc.contact?.phone || "-")}</p>
// //     </div>
// //     <div class="info-box" style="text-align: right;">
// //       <div><strong>No. Surat Jalan:</strong> <b>${escapeHtml(
// //         doc.sj_number
// //       )}</b></div>
// //       <div><strong>No. Invoice / SO:</strong> ${escapeHtml(invoicesStr)}</div>
// //       <div><strong>Tanggal Kirim:</strong> ${escapeHtml(shipDate)}</div>
// //       ${
// //         doc.driver_info
// //           ? `<div><strong>Supir / Nopol:</strong> ${escapeHtml(
// //               doc.driver_info
// //             )}</div>`
// //           : ""
// //       }
// //     </div>
// //   </div>

// //   <p style="margin-bottom: 6px; font-weight: bold;">Harap diterima dengan baik barang-barang di bawah ini:</p>

// //   <table>
// //     <thead>
// //       <tr>
// //         <th style="width: 5%;">No.</th>
// //         <th style="width: 22%;">No. Invoice</th>
// //         <th style="width: 15%;">Kode SKU</th>
// //         <th style="width: 38%;">Nama Barang / Deskripsi</th>
// //         <th style="width: 10%;">Qty</th>
// //         <th style="width: 10%;">Satuan</th>
// //       </tr>
// //     </thead>
// //     <tbody>
// //       ${rowsHtml}
// //     </tbody>
// //   </table>

// //   <div class="notes-area">
// //     Catatan: Surat Jalan ini merupakan bukti sah penyerahan fisik barang. Barang yang sudah dibeli dan diterima dengan baik tidak dapat ditukar atau dikembalikan. Risiko kerusakan/kehilangan setelah serah terima menjadi tanggung jawab pembeli sepenuhnya.
// //   </div>

// //   <div class="signatures">
// //     <div class="sign-box">
// //       <p style="margin: 0;">Penerima / Pelanggan,</p>
// //       <div class="sign-line">( Tanda Tangan &amp; Cap )</div>
// //     </div>
// //     <div class="sign-box">
// //       <p style="margin: 0;">Pengirim / Supir,</p>
// //       <div class="sign-line">${escapeHtml(
// //         doc.driver_info || "( Nama Terang / Nomor Polisi )"
// //       )}</div>
// //     </div>
// //     <div class="sign-box">
// //       <p style="margin: 0;">Hormat Kami,</p>
// //       <div class="sign-line">${escapeHtml(company.name)}</div>
// //     </div>
// //   </div>
// // </body>
// // </html>`;
// // };

// const buildSuratJalanHtml = (
//   doc: SaleDeliveryDoc,
//   company: CompanyInfo
// ): string => {
//   const invoiceRefs = getUniqueInvoiceRefs(doc.items);
//   const invoicesStr = invoiceRefs.length > 0 ? invoiceRefs.join(", ") : "-";
//   const shipDate = doc.delivery_date
//     ? new Date(doc.delivery_date).toLocaleDateString("id-ID", {
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//       })
//     : "-";

//   const rowsHtml = doc.items
//     .map(
//       (item, index) => `
//         <tr>
//           <td class="center">${index + 1}</td>
//           <td class="center font-mono">${escapeHtml(
//             item.sale?.reference_no || `SO #${item.sale_id}`
//           )}</td>
//           <td class="center font-mono">${escapeHtml(item.product_sku)}</td>
//           <td style="font-weight: bold;">${escapeHtml(
//             item.product?.name || "Produk tidak dikenal"
//           )}</td>
//           <td class="center" style="font-size: 13px; font-weight: bold;">${Math.round(
//             Number(item.quantity || 0)
//           ).toLocaleString("id-ID")}</td>
//           <td class="center">${escapeHtml(item.product?.unit || "Pcs")}</td>
//         </tr>`
//     )
//     .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Surat Jalan - ${escapeHtml(doc.sj_number)}</title>
//   <style>
//     /* margin: 0 menghilangkan header (tanggal & judul) serta footer (URL & 1/1) bawaan browser */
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
//       font-family: 'Helvetica', 'Arial', sans-serif;
//       font-size: 11px;
//       color: #000000;
//       padding: 8mm 10mm;
//     }
//     .header { border-bottom: 2px solid #000000; padding-bottom: 8px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: flex-end; }
//     .company-name { font-size: 16px; font-weight: bold; font-family: 'Arial Black', 'Arial', sans-serif; text-transform: uppercase; }
//     .company-info { font-size: 10px; margin-top: 3px; line-height: 1.4; }
//     .doc-title { font-size: 18px; font-weight: bold; letter-spacing: 2px; color: #000000; text-align: right; line-height: 1.2; }
//     .doc-subtitle { font-size: 11px; font-weight: normal; letter-spacing: 1px; }
//     .info-grid { display: flex; justify-content: space-between; margin-bottom: 12px; gap: 12px; }
//     .info-box { width: 49%; line-height: 1.45; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
//     th, td { border: 1px solid #000000; padding: 5px 7px; }
//     th { background-color: #ffffff; color: #000000; text-align: center; font-size: 10px; font-weight: bold; text-transform: uppercase; border-bottom: 1.5px solid #000000; }
//     .center { text-align: center; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//     .notes-area { font-size: 9.5px; font-style: italic; color: #333333; line-height: 1.4; }
//     .signatures {
//       display: flex;
//       justify-content: space-between;
//       margin-top: 20px;
//       text-align: center;
//       page-break-inside: avoid;
//     }
//     .sign-box { width: 30%; font-size: 11.5px; font-weight: 600; }
//     .sign-line {
//       border-top: 1.2px solid #000000;
//       margin-top: 78px;
//       width: 94%;
//       margin-left: auto;
//       margin-right: auto;
//       padding-top: 5px;
//       font-weight: bold;
//       font-size: 11.5px;
//     }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div>
//       <div class="company-name">${escapeHtml(company.name)}</div>
//       <div class="company-info">${escapeHtml(
//         company.address
//       )}<br />Telp: ${escapeHtml(company.phone)} | Email: ${escapeHtml(
//     company.email
//   )}</div>
//     </div>
//     <div class="doc-title">SURAT JALAN<br /><span class="doc-subtitle">(DELIVERY NOTE)</span></div>
//   </div>

//   <div class="info-grid">
//     <div class="info-box">
//       <p style="margin: 0 0 2px 0;"><strong>Kepada Yth,</strong></p>
//       <p style="margin: 0; font-size: 13px;"><b>${escapeHtml(
//         doc.contact?.name || "-"
//       )}</b></p>
//       <p style="margin: 2px 0;">${escapeHtml(
//         doc.contact?.address || "Alamat tidak tercatat"
//       )}</p>
//       <p style="margin: 0;">Telp: ${escapeHtml(doc.contact?.phone || "-")}</p>
//     </div>
//     <div class="info-box" style="text-align: right;">
//       <div><strong>No. Surat Jalan:</strong> <b>${escapeHtml(
//         doc.sj_number
//       )}</b></div>
//       <div><strong>No. Invoice / SO:</strong> ${escapeHtml(invoicesStr)}</div>
//       <div><strong>Tanggal Kirim:</strong> ${escapeHtml(shipDate)}</div>
//       ${
//         doc.driver_info
//           ? `<div><strong>Supir / Nopol:</strong> ${escapeHtml(
//               doc.driver_info
//             )}</div>`
//           : ""
//       }
//     </div>
//   </div>

//   <p style="margin-bottom: 6px; font-weight: bold;">Harap diterima dengan baik barang-barang di bawah ini:</p>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 5%;">No.</th>
//         <th style="width: 22%;">No. Invoice</th>
//         <th style="width: 15%;">Kode SKU</th>
//         <th style="width: 38%;">Nama Barang / Deskripsi</th>
//         <th style="width: 10%;">Qty</th>
//         <th style="width: 10%;">Satuan</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//   </table>

//   <div class="notes-area">
//     Catatan: Surat Jalan ini merupakan bukti sah penyerahan fisik barang. Barang yang sudah dibeli dan diterima dengan baik tidak dapat ditukar atau dikembalikan. Risiko kerusakan/kehilangan setelah serah terima menjadi tanggung jawab pembeli sepenuhnya.
//   </div>

//   <div class="signatures">
//     <div class="sign-box">
//       <p style="margin: 0;">Penerima / Pelanggan,</p>
//       <div class="sign-line">( Tanda Tangan &amp; Cap )</div>
//     </div>
//     <div class="sign-box">
//       <p style="margin: 0;">Pengirim / Supir,</p>
//       <div class="sign-line">${escapeHtml(
//         doc.driver_info || "( Nama Terang / Nomor Polisi )"
//       )}</div>
//     </div>
//     <div class="sign-box">
//       <p style="margin: 0;">Hormat Kami,</p>
//       <div class="sign-line">${escapeHtml(company.name)}</div>
//     </div>
//   </div>
// </body>
// </html>`;
// };

// const printSuratJalanDirect = (doc: SaleDeliveryDoc, company: CompanyInfo) => {
//   const html = buildSuratJalanHtml(doc, company);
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
//   document.title = `Surat Jalan - ${doc.sj_number}`;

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

// export default function SalesDeliveryPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//     [dateLocale]
//   );

//   const getDeliveryStatusLabel = useCallback(
//     (status: string) =>
//       status === "Diretur"
//         ? t("salesOrder.statusReturned")
//         : t("salesDelivery.statusDelivered"),
//     [t]
//   );

//   const colLabels = useMemo<Record<DelivSortCol, string>>(
//     () => ({
//       delivery_date: t("salesDelivery.colDeliveryDate"),
//       sj_number: t("salesDelivery.colSjNo"),
//       customer: t("salesDelivery.colCustomer"),
//       invoices: t("salesDelivery.colInvoices"),
//       product: t("salesOrder.colProduct"),
//       status: t("salesDelivery.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<SaleDeliveryDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [eligibleInvoices, setEligibleInvoices] = useState<EligibleInvoice[]>(
//     () => initialCacheRef.current?.eligibleInvoices ?? []
//   );
//   const [warehouses, setWarehouses] = useState<Warehouse[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
//   const [apiCompany, setApiCompany] = useState<Partial<CompanyInfo> | null>(
//     () => initialCacheRef.current?.company ?? null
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

//   // Detail & Return Modals
//   const [detailDoc, setDetailDoc] = useState<SaleDeliveryDoc | null>(null);
//   const [returnTarget, setReturnTarget] = useState<SaleDeliveryDoc | null>(null);
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   // Modal Edit Surat Jalan
//   const [editTarget, setEditTarget] = useState<SaleDeliveryDoc | null>(null);
//   const [editDate, setEditDate] = useState(todayStr());
//   const [editDriver, setEditDriver] = useState("");
//   const [editNotes, setEditNotes] = useState("");

//   // Modal Buat Surat Jalan (1 Pelanggan -> Multi-Invoice -> Partial Qty)
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");
//   const [onlyPaidInvoices, setOnlyPaidInvoices] = useState<boolean>(false);
//   const [selectedInvoiceIds, setSelectedInvoiceIds] = useState<number[]>([]);
//   const [qtyBySaleItemId, setQtyBySaleItemId] = useState<Record<number, number>>(
//     {}
//   );
//   const [deliveryDate, setDeliveryDate] = useState(todayStr());
//   const [driverInfo, setDriverInfo] = useState("");
//   const [deliveryNotes, setDeliveryNotes] = useState("");

//   const companyInfo = useMemo<CompanyInfo>(() => {
//     const settingsCache = readSwrCache<CompanySettingsCache>(
//       "bmp_settings_general_v1"
//     );
//     const src = apiCompany ?? settingsCache?.setting;
//     return {
//       name: src?.name || "PT. BERLIAN MANDIRI PERKASA",
//       address:
//         src?.address || "Jl. Contoh Alamat Perusahaan No. 123, Kota Anda",
//       phone: src?.phone || "(021) 1234-5678",
//       email: src?.email || "admin@berlianmandiri.com",
//     };
//   }, [apiCompany]);

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/sales/deliveries", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: DeliveryCache = {
//           deliveries: d?.deliveries ?? [],
//           eligibleInvoices: d?.eligibleInvoices ?? [],
//           warehouses: d?.warehouses ?? [],
//           company: d?.company ?? null,
//         };
//         setDeliveries(fresh.deliveries);
//         setEligibleInvoices(fresh.eligibleInvoices);
//         setWarehouses(fresh.warehouses);
//         if (fresh.company) setApiCompany(fresh.company);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesDelivery.errLoad")),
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

//   // Daftar pelanggan unik yang memiliki Invoice siap kirim
//   const customerOptions = useMemo(() => {
//     const map = new Map<number, { id: number; name: string; count: number }>();
//     for (const inv of eligibleInvoices) {
//       if (
//         onlyPaidInvoices &&
//         inv.payment_status !== "Lunas" &&
//         inv.payment_status !== "Dibayar Sebagian"
//       ) {
//         continue;
//       }
//       const existing = map.get(inv.contact_id);
//       if (existing) {
//         existing.count += 1;
//       } else {
//         map.set(inv.contact_id, {
//           id: inv.contact_id,
//           name: inv.contact?.name || `Customer #${inv.contact_id}`,
//           count: 1,
//         });
//       }
//     }
//     return Array.from(map.values()).sort((a, b) =>
//       a.name.localeCompare(b.name, "id")
//     );
//   }, [eligibleInvoices, onlyPaidInvoices]);

//   // Daftar Invoice milik pelanggan yang dipilih
//   const customerInvoices = useMemo(() => {
//     if (!selectedCustomerId) return [];
//     const cid = Number(selectedCustomerId);
//     return eligibleInvoices.filter((inv) => {
//       if (inv.contact_id !== cid) return false;
//       if (
//         onlyPaidInvoices &&
//         inv.payment_status !== "Lunas" &&
//         inv.payment_status !== "Dibayar Sebagian"
//       ) {
//         return false;
//       }
//       return true;
//     });
//   }, [eligibleInvoices, selectedCustomerId, onlyPaidInvoices]);

//   // Gabungan item dari semua Invoice yang dicentang
//   const selectedInvoiceObjects = useMemo(
//     () =>
//       customerInvoices.filter((inv) => selectedInvoiceIds.includes(inv.id)),
//     [customerInvoices, selectedInvoiceIds]
//   );

//   const handleSelectCustomer = (cidStr: string) => {
//     setSelectedCustomerId(cidStr);
//     if (!cidStr) {
//       setSelectedInvoiceIds([]);
//       setQtyBySaleItemId({});
//       return;
//     }
//     const cid = Number(cidStr);
//     const matching = eligibleInvoices.filter((inv) => {
//       if (inv.contact_id !== cid) return false;
//       if (
//         onlyPaidInvoices &&
//         inv.payment_status !== "Lunas" &&
//         inv.payment_status !== "Dibayar Sebagian"
//       ) {
//         return false;
//       }
//       return true;
//     });

//     // Secara default centang semua invoice milik pelanggan tersebut & isi default sisa kuantitas
//     const ids = matching.map((m) => m.id);
//     const nextQty: Record<number, number> = {};
//     for (const inv of matching) {
//       for (const it of inv.items) {
//         nextQty[it.id] = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
//       }
//     }
//     setSelectedInvoiceIds(ids);
//     setQtyBySaleItemId(nextQty);
//   };

//   const toggleInvoiceSelection = (inv: EligibleInvoice) => {
//     setSelectedInvoiceIds((prev) => {
//       const exists = prev.includes(inv.id);
//       if (exists) {
//         return prev.filter((id) => id !== inv.id);
//       }
//       setQtyBySaleItemId((qPrev) => {
//         const copy = { ...qPrev };
//         for (const it of inv.items) {
//           if (copy[it.id] === undefined) {
//             copy[it.id] = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
//           }
//         }
//         return copy;
//       });
//       return [...prev, inv.id];
//     });
//   };

//   const fillAllRemaining = () => {
//     const nextQty: Record<number, number> = { ...qtyBySaleItemId };
//     for (const inv of selectedInvoiceObjects) {
//       for (const it of inv.items) {
//         nextQty[it.id] = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
//       }
//     }
//     setQtyBySaleItemId(nextQty);
//   };

//   const clearAllQuantities = () => {
//     const nextQty: Record<number, number> = { ...qtyBySaleItemId };
//     for (const inv of selectedInvoiceObjects) {
//       for (const it of inv.items) {
//         nextQty[it.id] = 0;
//       }
//     }
//     setQtyBySaleItemId(nextQty);
//   };

//   const openCreateModal = () => {
//     setSelectedCustomerId("");
//     setSelectedInvoiceIds([]);
//     setQtyBySaleItemId({});
//     setDeliveryDate(todayStr());
//     setDriverInfo("");
//     setDeliveryNotes("");
//     setShowDeliverModal(true);
//   };

//   const handleDeliverSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedCustomerId) return;

//     const payloadItems: {
//       sale_id: number;
//       sale_item_id: number;
//       quantity: number;
//     }[] = [];

//     for (const inv of selectedInvoiceObjects) {
//       for (const it of inv.items) {
//         const rem = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
//         const val = Math.min(rem, Math.max(0, Number(qtyBySaleItemId[it.id] ?? 0)));
//         if (val > 0) {
//           payloadItems.push({
//             sale_id: inv.id,
//             sale_item_id: it.id,
//             quantity: val,
//           });
//         }
//       }
//     }

//     if (payloadItems.length === 0) {
//       alert(t("salesDelivery.errNoQty"));
//       return;
//     }

//     const totalUnits = payloadItems.reduce((s, r) => s + r.quantity, 0);
//     if (
//       !window.confirm(
//         t("salesDelivery.confirmCreateSj", {
//           count: payloadItems.length,
//           qty: totalUnits.toLocaleString("id-ID"),
//         })
//       )
//     ) {
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/sales/deliveries", {
//         contact_id: Number(selectedCustomerId),
//         delivery_date: deliveryDate,
//         driver_info: driverInfo.trim() || null,
//         notes: deliveryNotes.trim() || null,
//         items: payloadItems,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesDelivery.deliverSuccess"),
//       });
//       setShowDeliverModal(false);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesDelivery.errDeliver")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !window.confirm(t("salesDelivery.confirmReturn")))
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(
//         `/sales/deliveries/${returnTarget.id}/return`,
//         {
//           warehouse_id: Number(returnWhId),
//           reason: returnReason,
//         }
//       );
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesDelivery.returnSuccess"),
//       });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesDelivery.errReturn")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditDeliveryModal = (del: SaleDeliveryDoc) => {
//     setEditTarget(del);
//     setEditDate(del.delivery_date ? del.delivery_date.split("T")[0] : todayStr());
//     setEditDriver(del.driver_info || "");
//     setEditNotes(del.notes || "");
//   };

//   const handleUpdateDelivery = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editTarget) return;
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.put(`/sales/deliveries/${editTarget.id}`, {
//         delivery_date: editDate,
//         driver_info: editDriver.trim() || null,
//         notes: editNotes.trim() || null,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Surat Jalan berhasil diperbarui.",
//       });
//       setEditTarget(null);
//       clearSwrCacheByPrefix("bmp_sales_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memperbarui Surat Jalan."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteDelivery = async (del: SaleDeliveryDoc) => {
//     if (!window.confirm(t("salesDelivery.confirmDelete", { sj: del.sj_number }))) {
//       return;
//     }
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/sales/deliveries/${del.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Surat Jalan berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       clearSwrCacheByPrefix("bmp_products_");
//       clearSwrCacheByPrefix("bmp_inventory_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, "Gagal menghapus Surat Jalan.");
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // --- TABLE SEARCH & COLUMN FILTER/SORT ---
//   const extractTextCol = useCallback(
//     (del: SaleDeliveryDoc, col: DelivTextCol): string => {
//       switch (col) {
//         case "sj_number":
//           return del.sj_number || "";
//         case "customer":
//           return del.contact?.name || "";
//         case "invoices":
//           return getUniqueInvoiceRefs(del.items).join(", ");
//         case "product":
//           return getFirstProductName(del.items);
//         case "status":
//           return getDeliveryStatusLabel(del.status);
//       }
//     },
//     [getDeliveryStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(deliveries, DELIV_TEXT_COLS, extractTextCol),
//     [deliveries, extractTextCol]
//   );

//   const displayedDeliveries = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = deliveries.filter((del) => {
//       const invSummary = getUniqueInvoiceRefs(del.items).join(", ");
//       const statusText = getDeliveryStatusLabel(del.status);

//       if (q !== "") {
//         const haystack = [
//           del.sj_number,
//           del.contact?.name || "",
//           invSummary,
//           del.driver_info || "",
//           del.notes || "",
//           formatDate(del.delivery_date),
//           getItemsSummary(del.items),
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(del.sj_number, columnFilters.sj_number))
//         return false;
//       if (!matchesTextColumnFilter(del.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(invSummary, columnFilters.invoices))
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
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
//         key === "delivery_date"
//           ? compareDateStrings(a.delivery_date, b.delivery_date)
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
//     getDeliveryStatusLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const totalDraftSendQty = useMemo(() => {
//     let total = 0;
//     for (const inv of selectedInvoiceObjects) {
//       for (const it of inv.items) {
//         const rem = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
//         total += Math.min(rem, Math.max(0, Number(qtyBySaleItemId[it.id] ?? 0)));
//       }
//     }
//     return total;
//   }, [selectedInvoiceObjects, qtyBySaleItemId]);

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
//             <Truck className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
//             {t("salesDelivery.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesDelivery.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={openCreateModal}
//           className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <Send className="w-4 h-4" /> {t("salesDelivery.processBtn")}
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
//               placeholder={t("salesDelivery.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-purple-500 font-medium text-sm"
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
//               onClick={() => {
//                 setSearch("");
//                 resetAllColumnControls();
//               }}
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
//               {t("salesDelivery.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {DELIV_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-semibold"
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

//       {/* TABEL SURAT JALAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label={colLabels.delivery_date}
//                     colKey="delivery_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-44">
//                   <TextColumnHeader
//                     label={colLabels.sj_number}
//                     colKey="sj_number"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.sj_number}
//                     isOpen={openFilterCol?.key === "sj_number"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-44">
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
//                 <th className="p-4 w-48">
//                   <TextColumnHeader
//                     label={colLabels.invoices}
//                     colKey="invoices"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.invoices}
//                     isOpen={openFilterCol?.key === "invoices"}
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
//                   {t("salesDelivery.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedDeliveries.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesDelivery.emptyFiltered")
//                       : t("salesDelivery.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedDeliveries.map((del) => {
//                   const invRefs = getUniqueInvoiceRefs(del.items);
//                   return (
//                     <tr
//                       key={del.id}
//                       className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                         {formatDate(del.delivery_date)}
//                       </td>
//                       <td className="p-4 text-sm font-mono font-bold text-purple-700 dark:text-purple-400">
//                         {del.sj_number}
//                         {del.driver_info && (
//                           <div className="text-[11px] font-sans font-normal text-slate-500 dark:text-slate-400 mt-0.5">
//                             {del.driver_info}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {del.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs">
//                         <div className="flex flex-wrap gap-1">
//                           {invRefs.map((ref) => (
//                             <span
//                               key={ref}
//                               className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-mono font-bold text-[11px]"
//                             >
//                               {ref}
//                             </span>
//                           ))}
//                         </div>
//                       </td>
//                       <td className="p-4 text-xs max-w-[260px]">
//                         <ul className="space-y-1">
//                           {del.items.map((item) => (
//                             <li
//                               key={item.id}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       </td>
//                       <td className="p-4 text-center">
//                         {del.status === "Diretur" ? (
//                           <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded-full text-xs font-bold border border-rose-200 dark:border-rose-800/40">
//                             {t("salesOrder.statusReturned")}
//                           </span>
//                         ) : (
//                           <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-xs font-bold border border-purple-200 dark:border-purple-800/40">
//                             {t("salesDelivery.statusDelivered")}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() =>
//                               printSuratJalanDirect(del, companyInfo)
//                             }
//                             className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesDelivery.printSj")}
//                           >
//                             <Printer className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(del)}
//                             className="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesDelivery.viewDetail")}
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => openEditDeliveryModal(del)}
//                             className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesDelivery.editTitle")}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteDelivery(del)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesDelivery.deleteTitle")}
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                           {del.status !== "Diretur" && (
//                             <button
//                               type="button"
//                               onClick={() => setReturnTarget(del)}
//                               className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesDelivery.returnItem")}
//                             >
//                               <CornerDownLeft className="w-4 h-4" />
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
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

//       {/* MODAL DETAIL SURAT JALAN */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                   {t("salesDelivery.detailTitle")} {detailDoc.sj_number}
//                 </h3>
//                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
//                   {detailDoc.contact?.name} •{" "}
//                   {formatDate(detailDoc.delivery_date)}
//                 </p>
//               </div>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => printSuratJalanDirect(detailDoc, companyInfo)}
//                   className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
//                 >
//                   <Printer className="w-3.5 h-3.5" />{" "}
//                   {t("salesDelivery.printSj")}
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
//             <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse text-sm">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                     <tr>
//                       <th className="p-3">{t("salesInvoice.colRefNo")}</th>
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesDelivery.colQtyOut")}
//                       </th>
//                       <th className="p-3">Log Gudang (FIFO)</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailDoc.items.map((item) => (
//                       <tr
//                         key={item.id}
//                         className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                       >
//                         <td className="p-3 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-400">
//                           {item.sale?.reference_no || `SO #${item.sale_id}`}
//                         </td>
//                         <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                           {item.product?.name || item.product_sku}
//                         </td>
//                         <td className="p-3 text-center font-bold text-slate-800 dark:text-white">
//                           {item.quantity.toLocaleString("id-ID")}{" "}
//                           {item.product?.unit || "Unit"}
//                         </td>
//                         <td className="p-3 text-xs text-slate-500 dark:text-slate-400">
//                           {item.warehouse_log || "-"}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//               {detailDoc.notes && (
//                 <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 whitespace-pre-wrap">
//                   {detailDoc.notes}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SURAT JALAN (1 PELANGGAN -> MULTI-INVOICE -> PARTIAL QTY) */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesDelivery.modalDeliverTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowDeliverModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleDeliverSubmit}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-5 flex-1">
//                 {/* LANGKAH 1: PILIH PELANGGAN & FILTER LUNAS */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
//                   <div className="md:col-span-2">
//                     <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
//                       <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
//                         {t("salesDelivery.selectCustomer")}
//                       </label>
//                       <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 cursor-pointer">
//                         <input
//                           type="checkbox"
//                           checked={onlyPaidInvoices}
//                           onChange={(e) => {
//                             setOnlyPaidInvoices(e.target.checked);
//                             setSelectedCustomerId("");
//                             setSelectedInvoiceIds([]);
//                             setQtyBySaleItemId({});
//                           }}
//                           className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
//                         />
//                         {t("salesDelivery.onlyPaidToggle")}
//                       </label>
//                     </div>
//                     <select
//                       required
//                       value={selectedCustomerId}
//                       onChange={(e) => handleSelectCustomer(e.target.value)}
//                       className="w-full border border-purple-200 dark:border-purple-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-purple-500"
//                     >
//                       <option value="" disabled>
//                         {t("salesDelivery.selectCustomerPlaceholder")}
//                       </option>
//                       {customerOptions.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name} ({c.count} Invoice)
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
//                       {t("salesDelivery.colDeliveryDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={deliveryDate}
//                       onChange={(e) => setDeliveryDate(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark]"
//                     />
//                   </div>
//                 </div>

//                 {/* LANGKAH 2: CENTANG INVOICE MILIK PELANGGAN (BISA BANYAK INVOICE) */}
//                 {selectedCustomerId && (
//                   <div className="space-y-2">
//                     <div className="flex items-center justify-between">
//                       <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
//                         {t("salesDelivery.selectInvoices")}
//                       </label>
//                       {customerInvoices.length > 1 && (
//                         <button
//                           type="button"
//                           onClick={() =>
//                             handleSelectCustomer(selectedCustomerId)
//                           }
//                           className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
//                         >
//                           <CheckSquare className="w-3.5 h-3.5" />{" "}
//                           {t("salesDelivery.selectAllInvoices")}
//                         </button>
//                       )}
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
//                       {customerInvoices.map((inv) => {
//                         const checked = selectedInvoiceIds.includes(inv.id);
//                         const payBadge = inv.payment_status || "Belum Dibayar";
//                         return (
//                           <label
//                             key={inv.id}
//                             className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
//                               checked
//                                 ? "bg-purple-50/70 dark:bg-purple-900/20 border-purple-400 dark:border-purple-600"
//                                 : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/40"
//                             }`}
//                           >
//                             <input
//                               type="checkbox"
//                               checked={checked}
//                               onChange={() => toggleInvoiceSelection(inv)}
//                               className="mt-1 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
//                             />
//                             <div className="flex-1 min-w-0">
//                               <div className="flex items-center justify-between gap-2">
//                                 <span className="font-mono font-bold text-sm text-slate-800 dark:text-white truncate">
//                                   {inv.reference_no || `SO #${inv.id}`}
//                                 </span>
//                                 <span
//                                   className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
//                                     payBadge === "Lunas"
//                                       ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
//                                       : payBadge === "Dibayar Sebagian"
//                                       ? "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"
//                                       : "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300"
//                                   }`}
//                                 >
//                                   {payBadge}
//                                 </span>
//                               </div>
//                               <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex justify-between">
//                                 <span>{formatDate(inv.date)}</span>
//                                 <span className="font-semibold text-slate-700 dark:text-slate-300">
//                                   {formatRp(inv.total)}
//                                 </span>
//                               </div>
//                             </div>
//                           </label>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 )}

//                 {/* LANGKAH 3: INPUT KUANTITAS PARSIAL PER ITEM */}
//                 {selectedInvoiceObjects.length > 0 && (
//                   <div className="space-y-2">
//                     <div className="flex flex-wrap items-center justify-between gap-2">
//                       <h4 className="text-sm font-bold text-slate-800 dark:text-white">
//                         {t("salesDelivery.itemsPartialTitle")}
//                       </h4>
//                       <div className="flex items-center gap-2">
//                         <button
//                           type="button"
//                           onClick={fillAllRemaining}
//                           className="text-xs font-bold px-2.5 py-1 rounded bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 hover:bg-purple-100"
//                         >
//                           {t("salesDelivery.fillAllRemaining")}
//                         </button>
//                         <button
//                           type="button"
//                           onClick={clearAllQuantities}
//                           className="text-xs font-bold px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
//                         >
//                           {t("salesDelivery.clearAllQty")}
//                         </button>
//                       </div>
//                     </div>

//                     <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
//                       <table className="w-full text-left border-collapse text-sm">
//                         <thead className="bg-slate-100 dark:bg-slate-700/60 text-xs uppercase text-slate-600 dark:text-slate-300">
//                           <tr>
//                             <th className="p-3">
//                               {t("salesInvoice.colRefNo")}
//                             </th>
//                             <th className="p-3">
//                               {t("salesOrder.colProduct")}
//                             </th>
//                             <th className="p-3 text-center">
//                               {t("salesDelivery.colOrdered")}
//                             </th>
//                             <th className="p-3 text-center">
//                               {t("salesDelivery.colDelivered")}
//                             </th>
//                             <th className="p-3 text-center">
//                               {t("salesDelivery.colRemaining")}
//                             </th>
//                             <th className="p-3 text-center w-36">
//                               {t("salesDelivery.colSendNow")}
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {selectedInvoiceObjects.flatMap((inv) =>
//                             inv.items.map((it) => {
//                               const delivered = Number(it.delivered_qty ?? 0);
//                               const remaining = Math.max(
//                                 0,
//                                 Number(it.quantity) - delivered
//                               );
//                               const currentVal = qtyBySaleItemId[it.id] ?? 0;

//                               return (
//                                 <tr
//                                   key={it.id}
//                                   className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                                 >
//                                   <td className="p-3 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-400 whitespace-nowrap">
//                                     {inv.reference_no || `SO #${inv.id}`}
//                                   </td>
//                                   <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
//                                     [{it.product_sku}]{" "}
//                                     {it.product?.name || it.product_sku}
//                                   </td>
//                                   <td className="p-3 text-center text-slate-600 dark:text-slate-400">
//                                     {it.quantity.toLocaleString("id-ID")}
//                                   </td>
//                                   <td className="p-3 text-center text-emerald-600 dark:text-emerald-400 font-semibold">
//                                     {delivered.toLocaleString("id-ID")}
//                                   </td>
//                                   <td className="p-3 text-center font-bold text-amber-600 dark:text-amber-400">
//                                     {remaining.toLocaleString("id-ID")}{" "}
//                                     {it.product?.unit || ""}
//                                   </td>
//                                   <td className="p-2 text-center">
//                                     {remaining <= 0 ? (
//                                       <span className="text-[11px] font-bold text-emerald-600">
//                                         {t("salesDelivery.statusFull")}
//                                       </span>
//                                     ) : (
//                                       <input
//                                         type="number"
//                                         min={0}
//                                         max={remaining}
//                                         value={currentVal}
//                                         onChange={(e) => {
//                                           const raw = Math.floor(
//                                             Number(e.target.value) || 0
//                                           );
//                                           const clamped = Math.min(
//                                             remaining,
//                                             Math.max(0, raw)
//                                           );
//                                           setQtyBySaleItemId((prev) => ({
//                                             ...prev,
//                                             [it.id]: clamped,
//                                           }));
//                                         }}
//                                         className="w-28 border border-purple-300 dark:border-purple-700 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg px-2.5 py-1.5 text-center font-black outline-none focus:ring-2 focus:ring-purple-500"
//                                       />
//                                     )}
//                                   </td>
//                                 </tr>
//                               );
//                             })
//                           )}
//                         </tbody>
//                       </table>
//                     </div>

//                     <div className="flex justify-between items-center px-4 py-2.5 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800/40 text-sm font-bold text-purple-800 dark:text-purple-300">
//                       <span>{t("salesDelivery.totalSendSummary")}</span>
//                       <span>
//                         {totalDraftSendQty.toLocaleString("id-ID")} Unit
//                       </span>
//                     </div>
//                   </div>
//                 )}

//                 {/* INFO SUPIR & CATATAN */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
//                       {t("salesDelivery.driverLabel")}
//                     </label>
//                     <input
//                       type="text"
//                       value={driverInfo}
//                       onChange={(e) => setDriverInfo(e.target.value)}
//                       placeholder={t("salesDelivery.driverPlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
//                       {t("salesDelivery.notesOptional")}
//                     </label>
//                     <input
//                       type="text"
//                       value={deliveryNotes}
//                       onChange={(e) => setDeliveryNotes(e.target.value)}
//                       placeholder={t("salesDelivery.notesPlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                 </div>

//                 <div className="p-3.5 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-xs text-orange-900 dark:text-orange-300">
//                   <b>{t("salesDelivery.stockInfoTitle")}</b>{" "}
//                   {t("salesDelivery.stockInfoDesc")}
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting || totalDraftSendQty <= 0}
//                   className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Send className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.processBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR SURAT JALAN */}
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
//                 <CornerDownLeft className="w-5 h-5" />{" "}
//                 {t("salesDelivery.modalReturnTitle")}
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
//                 {t("salesDelivery.colCustomer")}:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.sj_number})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesDelivery.returnWhLabel")}
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesDelivery.returnWhPlaceholder")}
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
//                   {t("salesDelivery.returnReasonLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder={t("salesDelivery.returnReasonPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CornerDownLeft className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.processReturnBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//       {/* MODAL EDIT SURAT JALAN */}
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
//                   {t("salesDelivery.modalEditTitle")}
//                 </h3>
//                 <p className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 mt-0.5">
//                   {editTarget.sj_number} • {editTarget.contact?.name}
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
//                   {t("salesDelivery.colDeliveryDate")}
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
//                   {t("salesDelivery.driverLabel")}
//                 </label>
//                 <input
//                   type="text"
//                   maxLength={150}
//                   value={editDriver}
//                   onChange={(e) => setEditDriver(e.target.value)}
//                   placeholder={t("salesDelivery.driverPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesDelivery.notesOptional")}
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={editNotes}
//                   onChange={(e) => setEditNotes(e.target.value)}
//                   placeholder={t("salesDelivery.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesDeliveryPage.tsx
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
//   Send,
//   Eye,
//   CornerDownLeft,
//   X,
//   Search,
//   RotateCcw,
//   Printer,
//   CheckSquare,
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

// type DeliveryItemRow = {
//   id: number;
//   sale_id: number;
//   sale_item_id: number;
//   product_sku: string;
//   quantity: number;
//   warehouse_log?: string | null;
//   product?: { sku?: string; name: string; unit?: string };
//   sale?: {
//     id: number;
//     reference_no?: string | null;
//     date?: string;
//     payment_status?: string;
//   };
// };

// type SaleDeliveryDoc = {
//   id: number;
//   sj_number: string;
//   contact_id: number;
//   delivery_date: string;
//   driver_info?: string | null;
//   notes?: string | null;
//   status: string;
//   contact?: {
//     id: number;
//     name: string;
//     address?: string | null;
//     phone?: string | null;
//   };
//   items: DeliveryItemRow[];
// };

// type EligibleInvoiceItem = {
//   id: number;
//   sale_id: number;
//   product_sku: string;
//   quantity: number;
//   delivered_qty: number;
//   price: number;
//   sub_total: number;
//   product?: { sku?: string; name: string; unit?: string };
// };

// type EligibleInvoice = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   contact_id: number;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   payment_status?: string;
//   delivery_status?: string;
//   contact?: {
//     id: number;
//     name: string;
//     address?: string | null;
//     phone?: string | null;
//   };
//   items: EligibleInvoiceItem[];
// };

// type CompanyInfo = {
//   name: string;
//   address: string;
//   phone: string;
//   email: string;
// };

// type DeliveryCache = {
//   deliveries: SaleDeliveryDoc[];
//   eligibleInvoices: EligibleInvoice[];
//   warehouses: Warehouse[];
//   company?: Partial<CompanyInfo> | null;
// };

// type CompanySettingsCache = {
//   setting?: Partial<CompanyInfo>;
// };

// type DelivTextCol = "sj_number" | "customer" | "invoices" | "product" | "status";
// type DelivSortCol = DelivTextCol | "delivery_date";

// const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
//   "sj_number",
//   "customer",
//   "invoices",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_deliveries_v2";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getUniqueInvoiceRefs = (items: DeliveryItemRow[]): string[] => {
//   const seen = new Set<string>();
//   const out: string[] = [];
//   for (const it of items) {
//     const label = it.sale?.reference_no || `SO #${it.sale_id}`;
//     if (!seen.has(label)) {
//       seen.add(label);
//       out.push(label);
//     }
//   }
//   return out;
// };

// const getItemsSummary = (items: DeliveryItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: DeliveryItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildSuratJalanHtml = (
//   doc: SaleDeliveryDoc,
//   company: CompanyInfo
// ): string => {
//   const invoiceRefs = getUniqueInvoiceRefs(doc.items);
//   const invoicesStr = invoiceRefs.length > 0 ? invoiceRefs.join(", ") : "-";
//   const shipDate = doc.delivery_date
//     ? new Date(doc.delivery_date).toLocaleDateString("id-ID", {
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//       })
//     : "-";

//   const rowsHtml = doc.items
//     .map(
//       (item, index) => `
//         <tr>
//           <td class="center">${index + 1}</td>
//           <td class="center font-mono">${escapeHtml(
//             item.sale?.reference_no || `SO #${item.sale_id}`
//           )}</td>
//           <td class="center font-mono">${escapeHtml(item.product_sku)}</td>
//           <td style="font-weight: bold;">${escapeHtml(
//             item.product?.name || "Produk tidak dikenal"
//           )}</td>
//           <td class="center" style="font-size: 13px; font-weight: bold;">${Math.round(
//             Number(item.quantity || 0)
//           ).toLocaleString("id-ID")}</td>
//           <td class="center">${escapeHtml(item.product?.unit || "Pcs")}</td>
//         </tr>`
//     )
//     .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Surat Jalan - ${escapeHtml(doc.sj_number)}</title>
//   <style>
//     /* margin: 0 menghilangkan header (tanggal & judul) serta footer (URL & 1/1) bawaan browser */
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
//       font-family: 'Helvetica', 'Arial', sans-serif;
//       font-size: 11px;
//       color: #000000;
//       padding: 8mm 10mm;
//     }
//     .header { border-bottom: 2px solid #000000; padding-bottom: 8px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: flex-end; }
//     .company-name { font-size: 16px; font-weight: bold; font-family: 'Arial Black', 'Arial', sans-serif; text-transform: uppercase; }
//     .company-info { font-size: 10px; margin-top: 3px; line-height: 1.4; }
//     .doc-title { font-size: 18px; font-weight: bold; letter-spacing: 2px; color: #000000; text-align: right; line-height: 1.2; }
//     .doc-subtitle { font-size: 11px; font-weight: normal; letter-spacing: 1px; }
//     .info-grid { display: flex; justify-content: space-between; margin-bottom: 12px; gap: 12px; }
//     .info-box { width: 49%; line-height: 1.45; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
//     th, td { border: 1px solid #000000; padding: 5px 7px; }
//     th { background-color: #ffffff; color: #000000; text-align: center; font-size: 10px; font-weight: bold; text-transform: uppercase; border-bottom: 1.5px solid #000000; }
//     .center { text-align: center; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//     .notes-area { font-size: 9.5px; font-style: italic; color: #333333; line-height: 1.4; }
//     .signatures {
//       display: flex;
//       justify-content: space-between;
//       margin-top: 20px;
//       text-align: center;
//       page-break-inside: avoid;
//     }
//     .sign-box { width: 30%; font-size: 11.5px; font-weight: 600; }
//     .sign-line {
//       border-top: 1.2px solid #000000;
//       margin-top: 78px;
//       width: 94%;
//       margin-left: auto;
//       margin-right: auto;
//       padding-top: 5px;
//       font-weight: bold;
//       font-size: 11.5px;
//     }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div>
//       <div class="company-name">${escapeHtml(company.name)}</div>
//       <div class="company-info">${escapeHtml(
//         company.address
//       )}<br />Telp: ${escapeHtml(company.phone)} | Email: ${escapeHtml(
//     company.email
//   )}</div>
//     </div>
//     <div class="doc-title">SURAT JALAN<br /><span class="doc-subtitle">(DELIVERY NOTE)</span></div>
//   </div>

//   <div class="info-grid">
//     <div class="info-box">
//       <p style="margin: 0 0 2px 0;"><strong>Kepada Yth,</strong></p>
//       <p style="margin: 0; font-size: 13px;"><b>${escapeHtml(
//         doc.contact?.name || "-"
//       )}</b></p>
//       <p style="margin: 2px 0;">${escapeHtml(
//         doc.contact?.address || "Alamat tidak tercatat"
//       )}</p>
//       <p style="margin: 0;">Telp: ${escapeHtml(doc.contact?.phone || "-")}</p>
//     </div>
//     <div class="info-box" style="text-align: right;">
//       <div><strong>No. Surat Jalan:</strong> <b>${escapeHtml(
//         doc.sj_number
//       )}</b></div>
//       <div><strong>No. Invoice / SO:</strong> ${escapeHtml(invoicesStr)}</div>
//       <div><strong>Tanggal Kirim:</strong> ${escapeHtml(shipDate)}</div>
//       ${
//         doc.driver_info
//           ? `<div><strong>Supir / Nopol:</strong> ${escapeHtml(
//               doc.driver_info
//             )}</div>`
//           : ""
//       }
//     </div>
//   </div>

//   <p style="margin-bottom: 6px; font-weight: bold;">Harap diterima dengan baik barang-barang di bawah ini:</p>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 5%;">No.</th>
//         <th style="width: 22%;">No. Invoice</th>
//         <th style="width: 15%;">Kode SKU</th>
//         <th style="width: 38%;">Nama Barang / Deskripsi</th>
//         <th style="width: 10%;">Qty</th>
//         <th style="width: 10%;">Satuan</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//   </table>

//   <div class="notes-area">
//     Catatan: Surat Jalan ini merupakan bukti sah penyerahan fisik barang. Barang yang sudah dibeli dan diterima dengan baik tidak dapat ditukar atau dikembalikan. Risiko kerusakan/kehilangan setelah serah terima menjadi tanggung jawab pembeli sepenuhnya.
//   </div>

//   <div class="signatures">
//     <div class="sign-box">
//       <p style="margin: 0;">Penerima / Pelanggan,</p>
//       <div class="sign-line">( Tanda Tangan &amp; Cap )</div>
//     </div>
//     <div class="sign-box">
//       <p style="margin: 0;">Pengirim / Supir,</p>
//       <div class="sign-line">${escapeHtml(
//         doc.driver_info || "( Nama Terang / Nomor Polisi )"
//       )}</div>
//     </div>
//     <div class="sign-box">
//       <p style="margin: 0;">Hormat Kami,</p>
//       <div class="sign-line">${escapeHtml(company.name)}</div>
//     </div>
//   </div>
// </body>
// </html>`;
// };

// const printSuratJalanDirect = (doc: SaleDeliveryDoc, company: CompanyInfo) => {
//   const html = buildSuratJalanHtml(doc, company);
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
//   document.title = `Surat Jalan - ${doc.sj_number}`;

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

// export default function SalesDeliveryPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getDeliveryStatusLabel = useCallback(
//     (status: string) =>
//       status === "Diretur"
//         ? t("salesOrder.statusReturned")
//         : t("salesDelivery.statusDelivered"),
//     [t]
//   );

//   const colLabels = useMemo<Record<DelivSortCol, string>>(
//     () => ({
//       delivery_date: t("salesDelivery.colDeliveryDate"),
//       sj_number: t("salesDelivery.colSjNo"),
//       customer: t("salesDelivery.colCustomer"),
//       invoices: t("salesDelivery.colInvoices"),
//       product: t("salesOrder.colProduct"),
//       status: t("salesDelivery.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<DeliveryCache | null>(
//     readSwrCache<DeliveryCache>(CACHE_KEY)
//   );

//   const [deliveries, setDeliveries] = useState<SaleDeliveryDoc[]>(
//     () => initialCacheRef.current?.deliveries ?? []
//   );
//   const [eligibleInvoices, setEligibleInvoices] = useState<EligibleInvoice[]>(
//     () => initialCacheRef.current?.eligibleInvoices ?? []
//   );
//   const [warehouses, setWarehouses] = useState<Warehouse[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
//   const [apiCompany, setApiCompany] = useState<Partial<CompanyInfo> | null>(
//     () => initialCacheRef.current?.company ?? null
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

//   // Detail & Return Modals
//   const [detailDoc, setDetailDoc] = useState<SaleDeliveryDoc | null>(null);
//   const [returnTarget, setReturnTarget] = useState<SaleDeliveryDoc | null>(
//     null
//   );
//   const [returnWhId, setReturnWhId] = useState("");
//   const [returnReason, setReturnReason] = useState("");

//   // Modal Edit Surat Jalan
//   const [editTarget, setEditTarget] = useState<SaleDeliveryDoc | null>(null);
//   const [editDate, setEditDate] = useState(todayStr());
//   const [editDriver, setEditDriver] = useState("");
//   const [editNotes, setEditNotes] = useState("");

//   // Modal Buat Surat Jalan (1 Pelanggan -> Multi-Invoice -> Partial Qty)
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");
//   const [onlyPaidInvoices, setOnlyPaidInvoices] = useState<boolean>(false);
//   const [selectedInvoiceIds, setSelectedInvoiceIds] = useState<number[]>([]);
//   const [qtyBySaleItemId, setQtyBySaleItemId] = useState<
//     Record<number, number>
//   >({});
//   const [deliveryDate, setDeliveryDate] = useState(todayStr());
//   const [driverInfo, setDriverInfo] = useState("");
//   const [deliveryNotes, setDeliveryNotes] = useState("");

//   const companyInfo = useMemo<CompanyInfo>(() => {
//     const settingsCache = readSwrCache<CompanySettingsCache>(
//       "bmp_settings_general_v1"
//     );
//     const src = apiCompany ?? settingsCache?.setting;
//     return {
//       name: src?.name || "PT. BERLIAN MANDIRI PERKASA",
//       address:
//         src?.address || "Jl. Contoh Alamat Perusahaan No. 123, Kota Anda",
//       phone: src?.phone || "(021) 1234-5678",
//       email: src?.email || "admin@berlianmandiri.com",
//     };
//   }, [apiCompany]);

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/sales/deliveries", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: DeliveryCache = {
//           deliveries: d?.deliveries ?? [],
//           eligibleInvoices: d?.eligibleInvoices ?? [],
//           warehouses: d?.warehouses ?? [],
//           company: d?.company ?? null,
//         };
//         setDeliveries(fresh.deliveries);
//         setEligibleInvoices(fresh.eligibleInvoices);
//         setWarehouses(fresh.warehouses);
//         if (fresh.company) setApiCompany(fresh.company);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesDelivery.errLoad")),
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

//   // Daftar pelanggan unik yang memiliki Invoice siap kirim
//   const customerOptions = useMemo(() => {
//     const map = new Map<number, { id: number; name: string; count: number }>();
//     for (const inv of eligibleInvoices) {
//       if (
//         onlyPaidInvoices &&
//         inv.payment_status !== "Lunas" &&
//         inv.payment_status !== "Dibayar Sebagian"
//       ) {
//         continue;
//       }
//       const existing = map.get(inv.contact_id);
//       if (existing) {
//         existing.count += 1;
//       } else {
//         map.set(inv.contact_id, {
//           id: inv.contact_id,
//           name: inv.contact?.name || `Customer #${inv.contact_id}`,
//           count: 1,
//         });
//       }
//     }
//     return Array.from(map.values()).sort((a, b) =>
//       a.name.localeCompare(b.name, "id")
//     );
//   }, [eligibleInvoices, onlyPaidInvoices]);

//   // Daftar Invoice milik pelanggan yang dipilih
//   const customerInvoices = useMemo(() => {
//     if (!selectedCustomerId) return [];
//     const cid = Number(selectedCustomerId);
//     return eligibleInvoices.filter((inv) => {
//       if (inv.contact_id !== cid) return false;
//       if (
//         onlyPaidInvoices &&
//         inv.payment_status !== "Lunas" &&
//         inv.payment_status !== "Dibayar Sebagian"
//       ) {
//         return false;
//       }
//       return true;
//     });
//   }, [eligibleInvoices, selectedCustomerId, onlyPaidInvoices]);

//   // Gabungan item dari semua Invoice yang dicentang
//   const selectedInvoiceObjects = useMemo(
//     () =>
//       customerInvoices.filter((inv) => selectedInvoiceIds.includes(inv.id)),
//     [customerInvoices, selectedInvoiceIds]
//   );

//   const handleSelectCustomer = (cidStr: string) => {
//     setSelectedCustomerId(cidStr);
//     if (!cidStr) {
//       setSelectedInvoiceIds([]);
//       setQtyBySaleItemId({});
//       return;
//     }
//     const cid = Number(cidStr);
//     const matching = eligibleInvoices.filter((inv) => {
//       if (inv.contact_id !== cid) return false;
//       if (
//         onlyPaidInvoices &&
//         inv.payment_status !== "Lunas" &&
//         inv.payment_status !== "Dibayar Sebagian"
//       ) {
//         return false;
//       }
//       return true;
//     });

//     // Secara default centang semua invoice milik pelanggan tersebut & isi default sisa kuantitas
//     const ids = matching.map((m) => m.id);
//     const nextQty: Record<number, number> = {};
//     for (const inv of matching) {
//       for (const it of inv.items) {
//         nextQty[it.id] = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
//       }
//     }
//     setSelectedInvoiceIds(ids);
//     setQtyBySaleItemId(nextQty);
//   };

//   const toggleInvoiceSelection = (inv: EligibleInvoice) => {
//     setSelectedInvoiceIds((prev) => {
//       const exists = prev.includes(inv.id);
//       if (exists) {
//         return prev.filter((id) => id !== inv.id);
//       }
//       setQtyBySaleItemId((qPrev) => {
//         const copy = { ...qPrev };
//         for (const it of inv.items) {
//           if (copy[it.id] === undefined) {
//             copy[it.id] = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
//           }
//         }
//         return copy;
//       });
//       return [...prev, inv.id];
//     });
//   };

//   const fillAllRemaining = () => {
//     const nextQty: Record<number, number> = { ...qtyBySaleItemId };
//     for (const inv of selectedInvoiceObjects) {
//       for (const it of inv.items) {
//         nextQty[it.id] = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
//       }
//     }
//     setQtyBySaleItemId(nextQty);
//   };

//   const clearAllQuantities = () => {
//     const nextQty: Record<number, number> = { ...qtyBySaleItemId };
//     for (const inv of selectedInvoiceObjects) {
//       for (const it of inv.items) {
//         nextQty[it.id] = 0;
//       }
//     }
//     setQtyBySaleItemId(nextQty);
//   };

//   const openCreateModal = () => {
//     setSelectedCustomerId("");
//     setSelectedInvoiceIds([]);
//     setQtyBySaleItemId({});
//     setDeliveryDate(todayStr());
//     setDriverInfo("");
//     setDeliveryNotes("");
//     setShowDeliverModal(true);
//   };

//   const handleDeliverSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedCustomerId) return;

//     const payloadItems: {
//       sale_id: number;
//       sale_item_id: number;
//       quantity: number;
//     }[] = [];

//     for (const inv of selectedInvoiceObjects) {
//       for (const it of inv.items) {
//         const rem = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
//         const val = Math.min(
//           rem,
//           Math.max(0, Number(qtyBySaleItemId[it.id] ?? 0))
//         );
//         if (val > 0) {
//           payloadItems.push({
//             sale_id: inv.id,
//             sale_item_id: it.id,
//             quantity: val,
//           });
//         }
//       }
//     }

//     if (payloadItems.length === 0) {
//       alert(t("salesDelivery.errNoQty"));
//       return;
//     }

//     const totalUnits = payloadItems.reduce((s, r) => s + r.quantity, 0);
//     if (
//       !window.confirm(
//         t("salesDelivery.confirmCreateSj", {
//           count: payloadItems.length,
//           qty: totalUnits.toLocaleString("id-ID"),
//         })
//       )
//     ) {
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/sales/deliveries", {
//         contact_id: Number(selectedCustomerId),
//         delivery_date: deliveryDate,
//         driver_info: driverInfo.trim() || null,
//         notes: deliveryNotes.trim() || null,
//         items: payloadItems,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesDelivery.deliverSuccess"),
//       });
//       setShowDeliverModal(false);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesDelivery.errDeliver")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !window.confirm(t("salesDelivery.confirmReturn")))
//       return;
//     setSubmitting(true);
//     try {
//       const res = await api.post(
//         `/sales/deliveries/${returnTarget.id}/return`,
//         {
//           warehouse_id: Number(returnWhId),
//           reason: returnReason,
//         }
//       );
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesDelivery.returnSuccess"),
//       });
//       setReturnTarget(null);
//       setReturnWhId("");
//       setReturnReason("");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesDelivery.errReturn")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditDeliveryModal = (del: SaleDeliveryDoc) => {
//     setEditTarget(del);
//     setEditDate(
//       del.delivery_date ? del.delivery_date.split("T")[0] : todayStr()
//     );
//     setEditDriver(del.driver_info || "");
//     setEditNotes(del.notes || "");
//   };

//   const handleUpdateDelivery = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editTarget) return;
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.put(`/sales/deliveries/${editTarget.id}`, {
//         delivery_date: editDate,
//         driver_info: editDriver.trim() || null,
//         notes: editNotes.trim() || null,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Surat Jalan berhasil diperbarui.",
//       });
//       setEditTarget(null);
//       clearSwrCacheByPrefix("bmp_sales_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memperbarui Surat Jalan."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteDelivery = async (del: SaleDeliveryDoc) => {
//     if (
//       !window.confirm(t("salesDelivery.confirmDelete", { sj: del.sj_number }))
//     ) {
//       return;
//     }
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/sales/deliveries/${del.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Surat Jalan berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       clearSwrCacheByPrefix("bmp_products_");
//       clearSwrCacheByPrefix("bmp_inventory_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, "Gagal menghapus Surat Jalan.");
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // --- TABLE SEARCH, DATE FILTER, PAGINATION & COLUMN FILTER/SORT ---
//   const extractTextCol = useCallback(
//     (del: SaleDeliveryDoc, col: DelivTextCol): string => {
//       switch (col) {
//         case "sj_number":
//           return del.sj_number || "";
//         case "customer":
//           return del.contact?.name || "";
//         case "invoices":
//           return getUniqueInvoiceRefs(del.items).join(", ");
//         case "product":
//           return getFirstProductName(del.items);
//         case "status":
//           return getDeliveryStatusLabel(del.status);
//       }
//     },
//     [getDeliveryStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(deliveries, DELIV_TEXT_COLS, extractTextCol),
//     [deliveries, extractTextCol]
//   );

//   const displayedDeliveries = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = deliveries.filter((del) => {
//       const docDate = (del.delivery_date || "").slice(0, 10);
//       if (startDate && (!docDate || docDate < startDate)) return false;
//       if (endDate && (!docDate || docDate > endDate)) return false;

//       const invSummary = getUniqueInvoiceRefs(del.items).join(", ");
//       const statusText = getDeliveryStatusLabel(del.status);

//       if (q !== "") {
//         const haystack = [
//           del.sj_number,
//           del.contact?.name || "",
//           invSummary,
//           del.driver_info || "",
//           del.notes || "",
//           formatDate(del.delivery_date),
//           getItemsSummary(del.items),
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(del.sj_number, columnFilters.sj_number))
//         return false;
//       if (!matchesTextColumnFilter(del.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(invSummary, columnFilters.invoices))
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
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
//         key === "delivery_date"
//           ? compareDateStrings(a.delivery_date, b.delivery_date)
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
//     getDeliveryStatusLabel,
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

//   const totalDraftSendQty = useMemo(() => {
//     let total = 0;
//     for (const inv of selectedInvoiceObjects) {
//       for (const it of inv.items) {
//         const rem = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
//         total += Math.min(
//           rem,
//           Math.max(0, Number(qtyBySaleItemId[it.id] ?? 0))
//         );
//       }
//     }
//     return total;
//   }, [selectedInvoiceObjects, qtyBySaleItemId]);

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
//             <Truck className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
//             {t("salesDelivery.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesDelivery.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={openCreateModal}
//           className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm w-full sm:w-auto justify-center transition-colors"
//         >
//           <Send className="w-4 h-4" /> {t("salesDelivery.processBtn")}
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
//           {/* Filter Rentang Tanggal */}
//           <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
//               <Calendar className="w-4 h-4 text-purple-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-purple-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-purple-500 dark:[color-scheme:dark]"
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
//               placeholder={t("salesDelivery.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-purple-500 font-medium text-sm"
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
//               {t("salesDelivery.docUnit")}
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
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-semibold"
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

//       {/* TABEL SURAT JALAN */}
//       <div
//         ref={tableTopRef}
//         className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
//       >
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label={colLabels.delivery_date}
//                     colKey="delivery_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-44">
//                   <TextColumnHeader
//                     label={colLabels.sj_number}
//                     colKey="sj_number"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.sj_number}
//                     isOpen={openFilterCol?.key === "sj_number"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-44">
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
//                 <th className="p-4 w-48">
//                   <TextColumnHeader
//                     label={colLabels.invoices}
//                     colKey="invoices"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.invoices}
//                     isOpen={openFilterCol?.key === "invoices"}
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
//                   {t("salesDelivery.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedDeliveries.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesDelivery.emptyFiltered")
//                       : t("salesDelivery.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedDeliveries.map((del) => {
//                   const invRefs = getUniqueInvoiceRefs(del.items);
//                   return (
//                     <tr
//                       key={del.id}
//                       className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                         {formatDate(del.delivery_date)}
//                       </td>
//                       <td className="p-4 text-sm font-mono font-bold text-purple-700 dark:text-purple-400">
//                         {del.sj_number}
//                         {del.driver_info && (
//                           <div className="text-[11px] font-sans font-normal text-slate-500 dark:text-slate-400 mt-0.5">
//                             {del.driver_info}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {del.contact?.name || "-"}
//                       </td>
//                       <td className="p-4 text-xs">
//                         <div className="flex flex-wrap gap-1">
//                           {invRefs.map((ref) => (
//                             <span
//                               key={ref}
//                               className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-mono font-bold text-[11px]"
//                             >
//                               {ref}
//                             </span>
//                           ))}
//                         </div>
//                       </td>
//                       <td className="p-4 text-xs max-w-[260px]">
//                         <ul className="space-y-1">
//                           {del.items.map((item) => (
//                             <li
//                               key={item.id}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       </td>
//                       <td className="p-4 text-center">
//                         {del.status === "Diretur" ? (
//                           <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded-full text-xs font-bold border border-rose-200 dark:border-rose-800/40">
//                             {t("salesOrder.statusReturned")}
//                           </span>
//                         ) : (
//                           <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-xs font-bold border border-purple-200 dark:border-purple-800/40">
//                             {t("salesDelivery.statusDelivered")}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() =>
//                               printSuratJalanDirect(del, companyInfo)
//                             }
//                             className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesDelivery.printSj")}
//                           >
//                             <Printer className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(del)}
//                             className="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesDelivery.viewDetail")}
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => openEditDeliveryModal(del)}
//                             className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesDelivery.editTitle")}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteDelivery(del)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesDelivery.deleteTitle")}
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                           {del.status !== "Diretur" && (
//                             <button
//                               type="button"
//                               onClick={() => setReturnTarget(del)}
//                               className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesDelivery.returnItem")}
//                             >
//                               <CornerDownLeft className="w-4 h-4" />
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {!loading && (
//           <PaginationBar
//             currentPage={safePage}
//             totalItems={displayedDeliveries.length}
//             pageSize={pageSize}
//             itemUnit={t("salesDelivery.docUnit")}
//             accent="purple"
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

//       {/* MODAL DETAIL SURAT JALAN */}
//       {detailDoc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailDoc(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                   {t("salesDelivery.detailTitle")} {detailDoc.sj_number}
//                 </h3>
//                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
//                   {detailDoc.contact?.name} •{" "}
//                   {formatDate(detailDoc.delivery_date)}
//                 </p>
//               </div>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => printSuratJalanDirect(detailDoc, companyInfo)}
//                   className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
//                 >
//                   <Printer className="w-3.5 h-3.5" />{" "}
//                   {t("salesDelivery.printSj")}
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
//             <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse text-sm">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                     <tr>
//                       <th className="p-3">{t("salesInvoice.colRefNo")}</th>
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesDelivery.colQtyOut")}
//                       </th>
//                       <th className="p-3">Log Gudang (FIFO)</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailDoc.items.map((item) => (
//                       <tr
//                         key={item.id}
//                         className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                       >
//                         <td className="p-3 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-400">
//                           {item.sale?.reference_no || `SO #${item.sale_id}`}
//                         </td>
//                         <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
//                           {item.product?.name || item.product_sku}
//                         </td>
//                         <td className="p-3 text-center font-bold text-slate-800 dark:text-white">
//                           {item.quantity.toLocaleString("id-ID")}{" "}
//                           {item.product?.unit || "Unit"}
//                         </td>
//                         <td className="p-3 text-xs text-slate-500 dark:text-slate-400">
//                           {item.warehouse_log || "-"}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//               {detailDoc.notes && (
//                 <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 whitespace-pre-wrap">
//                   {detailDoc.notes}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SURAT JALAN (1 PELANGGAN -> MULTI-INVOICE -> PARTIAL QTY) */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesDelivery.modalDeliverTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowDeliverModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleDeliverSubmit}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-5 flex-1">
//                 {/* LANGKAH 1: PILIH PELANGGAN & FILTER LUNAS */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
//                   <div className="md:col-span-2">
//                     <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
//                       <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
//                         {t("salesDelivery.selectCustomer")}
//                       </label>
//                       <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 cursor-pointer">
//                         <input
//                           type="checkbox"
//                           checked={onlyPaidInvoices}
//                           onChange={(e) => {
//                             setOnlyPaidInvoices(e.target.checked);
//                             setSelectedCustomerId("");
//                             setSelectedInvoiceIds([]);
//                             setQtyBySaleItemId({});
//                           }}
//                           className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
//                         />
//                         {t("salesDelivery.onlyPaidToggle")}
//                       </label>
//                     </div>
//                     <select
//                       required
//                       value={selectedCustomerId}
//                       onChange={(e) => handleSelectCustomer(e.target.value)}
//                       className="w-full border border-purple-200 dark:border-purple-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-purple-500"
//                     >
//                       <option value="" disabled>
//                         {t("salesDelivery.selectCustomerPlaceholder")}
//                       </option>
//                       {customerOptions.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name} ({c.count} Invoice)
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
//                       {t("salesDelivery.colDeliveryDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={deliveryDate}
//                       onChange={(e) => setDeliveryDate(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark]"
//                     />
//                   </div>
//                 </div>

//                 {/* LANGKAH 2: CENTANG INVOICE MILIK PELANGGAN (BISA BANYAK INVOICE) */}
//                 {selectedCustomerId && (
//                   <div className="space-y-2">
//                     <div className="flex items-center justify-between">
//                       <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
//                         {t("salesDelivery.selectInvoices")}
//                       </label>
//                       {customerInvoices.length > 1 && (
//                         <button
//                           type="button"
//                           onClick={() =>
//                             handleSelectCustomer(selectedCustomerId)
//                           }
//                           className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
//                         >
//                           <CheckSquare className="w-3.5 h-3.5" />{" "}
//                           {t("salesDelivery.selectAllInvoices")}
//                         </button>
//                       )}
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
//                       {customerInvoices.map((inv) => {
//                         const checked = selectedInvoiceIds.includes(inv.id);
//                         const payBadge = inv.payment_status || "Belum Dibayar";
//                         return (
//                           <label
//                             key={inv.id}
//                             className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
//                               checked
//                                 ? "bg-purple-50/70 dark:bg-purple-900/20 border-purple-400 dark:border-purple-600"
//                                 : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/40"
//                             }`}
//                           >
//                             <input
//                               type="checkbox"
//                               checked={checked}
//                               onChange={() => toggleInvoiceSelection(inv)}
//                               className="mt-1 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
//                             />
//                             <div className="flex-1 min-w-0">
//                               <div className="flex items-center justify-between gap-2">
//                                 <span className="font-mono font-bold text-sm text-slate-800 dark:text-white truncate">
//                                   {inv.reference_no || `SO #${inv.id}`}
//                                 </span>
//                                 <span
//                                   className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
//                                     payBadge === "Lunas"
//                                       ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
//                                       : payBadge === "Dibayar Sebagian"
//                                       ? "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"
//                                       : "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300"
//                                   }`}
//                                 >
//                                   {payBadge}
//                                 </span>
//                               </div>
//                               <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex justify-between">
//                                 <span>{formatDate(inv.date)}</span>
//                                 <span className="font-semibold text-slate-700 dark:text-slate-300">
//                                   {formatRp(inv.total)}
//                                 </span>
//                               </div>
//                             </div>
//                           </label>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 )}

//                 {/* LANGKAH 3: INPUT KUANTITAS PARSIAL PER ITEM */}
//                 {selectedInvoiceObjects.length > 0 && (
//                   <div className="space-y-2">
//                     <div className="flex flex-wrap items-center justify-between gap-2">
//                       <h4 className="text-sm font-bold text-slate-800 dark:text-white">
//                         {t("salesDelivery.itemsPartialTitle")}
//                       </h4>
//                       <div className="flex items-center gap-2">
//                         <button
//                           type="button"
//                           onClick={fillAllRemaining}
//                           className="text-xs font-bold px-2.5 py-1 rounded bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 hover:bg-purple-100"
//                         >
//                           {t("salesDelivery.fillAllRemaining")}
//                         </button>
//                         <button
//                           type="button"
//                           onClick={clearAllQuantities}
//                           className="text-xs font-bold px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
//                         >
//                           {t("salesDelivery.clearAllQty")}
//                         </button>
//                       </div>
//                     </div>

//                     <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
//                       <table className="w-full text-left border-collapse text-sm">
//                         <thead className="bg-slate-100 dark:bg-slate-700/60 text-xs uppercase text-slate-600 dark:text-slate-300">
//                           <tr>
//                             <th className="p-3">
//                               {t("salesInvoice.colRefNo")}
//                             </th>
//                             <th className="p-3">
//                               {t("salesOrder.colProduct")}
//                             </th>
//                             <th className="p-3 text-center">
//                               {t("salesDelivery.colOrdered")}
//                             </th>
//                             <th className="p-3 text-center">
//                               {t("salesDelivery.colDelivered")}
//                             </th>
//                             <th className="p-3 text-center">
//                               {t("salesDelivery.colRemaining")}
//                             </th>
//                             <th className="p-3 text-center w-36">
//                               {t("salesDelivery.colSendNow")}
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {selectedInvoiceObjects.flatMap((inv) =>
//                             inv.items.map((it) => {
//                               const delivered = Number(it.delivered_qty ?? 0);
//                               const remaining = Math.max(
//                                 0,
//                                 Number(it.quantity) - delivered
//                               );
//                               const currentVal = qtyBySaleItemId[it.id] ?? 0;

//                               return (
//                                 <tr
//                                   key={it.id}
//                                   className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                                 >
//                                   <td className="p-3 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-400 whitespace-nowrap">
//                                     {inv.reference_no || `SO #${inv.id}`}
//                                   </td>
//                                   <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
//                                     [{it.product_sku}]{" "}
//                                     {it.product?.name || it.product_sku}
//                                   </td>
//                                   <td className="p-3 text-center text-slate-600 dark:text-slate-400">
//                                     {it.quantity.toLocaleString("id-ID")}
//                                   </td>
//                                   <td className="p-3 text-center text-emerald-600 dark:text-emerald-400 font-semibold">
//                                     {delivered.toLocaleString("id-ID")}
//                                   </td>
//                                   <td className="p-3 text-center font-bold text-amber-600 dark:text-amber-400">
//                                     {remaining.toLocaleString("id-ID")}{" "}
//                                     {it.product?.unit || ""}
//                                   </td>
//                                   <td className="p-2 text-center">
//                                     {remaining <= 0 ? (
//                                       <span className="text-[11px] font-bold text-emerald-600">
//                                         {t("salesDelivery.statusFull")}
//                                       </span>
//                                     ) : (
//                                       <input
//                                         type="number"
//                                         min={0}
//                                         max={remaining}
//                                         value={currentVal}
//                                         onChange={(e) => {
//                                           const raw = Math.floor(
//                                             Number(e.target.value) || 0
//                                           );
//                                           const clamped = Math.min(
//                                             remaining,
//                                             Math.max(0, raw)
//                                           );
//                                           setQtyBySaleItemId((prev) => ({
//                                             ...prev,
//                                             [it.id]: clamped,
//                                           }));
//                                         }}
//                                         className="w-28 border border-purple-300 dark:border-purple-700 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg px-2.5 py-1.5 text-center font-black outline-none focus:ring-2 focus:ring-purple-500"
//                                       />
//                                     )}
//                                   </td>
//                                 </tr>
//                               );
//                             })
//                           )}
//                         </tbody>
//                       </table>
//                     </div>

//                     <div className="flex justify-between items-center px-4 py-2.5 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800/40 text-sm font-bold text-purple-800 dark:text-purple-300">
//                       <span>{t("salesDelivery.totalSendSummary")}</span>
//                       <span>
//                         {totalDraftSendQty.toLocaleString("id-ID")} Unit
//                       </span>
//                     </div>
//                   </div>
//                 )}

//                 {/* INFO SUPIR & CATATAN */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
//                       {t("salesDelivery.driverLabel")}
//                     </label>
//                     <input
//                       type="text"
//                       value={driverInfo}
//                       onChange={(e) => setDriverInfo(e.target.value)}
//                       placeholder={t("salesDelivery.driverPlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
//                       {t("salesDelivery.notesOptional")}
//                     </label>
//                     <input
//                       type="text"
//                       value={deliveryNotes}
//                       onChange={(e) => setDeliveryNotes(e.target.value)}
//                       placeholder={t("salesDelivery.notesPlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500"
//                     />
//                   </div>
//                 </div>

//                 <div className="p-3.5 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-xs text-orange-900 dark:text-orange-300">
//                   <b>{t("salesDelivery.stockInfoTitle")}</b>{" "}
//                   {t("salesDelivery.stockInfoDesc")}
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting || totalDraftSendQty <= 0}
//                   className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Send className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.processBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR SURAT JALAN */}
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
//                 <CornerDownLeft className="w-5 h-5" />{" "}
//                 {t("salesDelivery.modalReturnTitle")}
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
//                 {t("salesDelivery.colCustomer")}:{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {returnTarget.contact?.name}
//                 </b>{" "}
//                 ({returnTarget.sj_number})
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesDelivery.returnWhLabel")}
//                 </label>
//                 <select
//                   required
//                   value={returnWhId}
//                   onChange={(e) => setReturnWhId(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
//                 >
//                   <option value="" disabled>
//                     {t("salesDelivery.returnWhPlaceholder")}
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
//                   {t("salesDelivery.returnReasonLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder={t("salesDelivery.returnReasonPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CornerDownLeft className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.processReturnBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL EDIT SURAT JALAN */}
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
//                   {t("salesDelivery.modalEditTitle")}
//                 </h3>
//                 <p className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 mt-0.5">
//                   {editTarget.sj_number} • {editTarget.contact?.name}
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
//                   {t("salesDelivery.colDeliveryDate")}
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
//                   {t("salesDelivery.driverLabel")}
//                 </label>
//                 <input
//                   type="text"
//                   maxLength={150}
//                   value={editDriver}
//                   onChange={(e) => setEditDriver(e.target.value)}
//                   placeholder={t("salesDelivery.driverPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesDelivery.notesOptional")}
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={editNotes}
//                   onChange={(e) => setEditNotes(e.target.value)}
//                   placeholder={t("salesDelivery.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditTarget(null)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("header.processing")
//                     : t("salesDelivery.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SalesDeliveryPage.tsx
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
  Send,
  Eye,
  CornerDownLeft,
  X,
  Search,
  RotateCcw,
  Printer,
  Download,
  ChevronDown,
  CheckSquare,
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

type Warehouse = { id: number; code?: string; name: string };

type DeliveryItemRow = {
  id: number;
  sale_id: number;
  sale_item_id: number;
  product_sku: string;
  quantity: number;
  warehouse_log?: string | null;
  product?: { sku?: string; name: string; unit?: string };
  sale?: {
    id: number;
    reference_no?: string | null;
    date?: string;
    payment_status?: string;
  };
};

type SaleDeliveryDoc = {
  id: number;
  sj_number: string;
  contact_id: number;
  delivery_date: string;
  driver_info?: string | null;
  notes?: string | null;
  status: string;
  contact?: {
    id: number;
    name: string;
    address?: string | null;
    phone?: string | null;
  };
  items: DeliveryItemRow[];
};

type EligibleInvoiceItem = {
  id: number;
  sale_id: number;
  product_sku: string;
  quantity: number;
  delivered_qty: number;
  price: number;
  sub_total: number;
  product?: { sku?: string; name: string; unit?: string };
};

type EligibleInvoice = {
  id: number;
  date: string;
  due_date?: string | null;
  reference_no?: string | null;
  contact_id: number;
  total: number;
  paid_amount?: number;
  status: string;
  payment_status?: string;
  delivery_status?: string;
  contact?: {
    id: number;
    name: string;
    address?: string | null;
    phone?: string | null;
  };
  items: EligibleInvoiceItem[];
};

type CompanyInfo = {
  name: string;
  address: string;
  phone: string;
  email: string;
};

type DeliveryCache = {
  deliveries: SaleDeliveryDoc[];
  eligibleInvoices: EligibleInvoice[];
  warehouses: Warehouse[];
  company?: Partial<CompanyInfo> | null;
};

type CompanySettingsCache = { setting?: Partial<CompanyInfo> };

type DelivTextCol = "sj_number" | "customer" | "invoices" | "product" | "status";
type DelivSortCol = DelivTextCol | "delivery_date";

const DELIV_TEXT_COLS: readonly DelivTextCol[] = [
  "sj_number",
  "customer",
  "invoices",
  "product",
  "status",
];

const CACHE_KEY = "bmp_sales_deliveries_v2";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;
const todayStr = () => new Date().toISOString().split("T")[0];

const getUniqueInvoiceRefs = (items: DeliveryItemRow[]): string[] => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const it of items) {
    const label = it.sale?.reference_no || `SO #${it.sale_id}`;
    if (!seen.has(label)) {
      seen.add(label);
      out.push(label);
    }
  }
  return out;
};

const getItemsSummary = (items: DeliveryItemRow[]) =>
  items
    .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
    .join(", ");

const getFirstProductName = (items: DeliveryItemRow[]) =>
  items[0]?.product?.name || items[0]?.product_sku || "";

const buildSuratJalanHtml = (
  doc: SaleDeliveryDoc,
  company: CompanyInfo
): string => {
  const invoiceRefs = getUniqueInvoiceRefs(doc.items);
  const invoicesStr = invoiceRefs.length > 0 ? invoiceRefs.join(", ") : "-";
  const shipDate = doc.delivery_date
    ? new Date(doc.delivery_date).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "-";

  const rowsHtml = doc.items
    .map(
      (item, index) => `
        <tr>
          <td class="center">${index + 1}</td>
          <td class="center font-mono">${escapeExportHtml(
            item.sale?.reference_no || `SO #${item.sale_id}`
          )}</td>
          <td class="center font-mono">${escapeExportHtml(item.product_sku)}</td>
          <td style="font-weight: bold;">${escapeExportHtml(
            item.product?.name || "Produk tidak dikenal"
          )}</td>
          <td class="center" style="font-size: 13px; font-weight: bold;">${Math.round(
            Number(item.quantity || 0)
          ).toLocaleString("id-ID")}</td>
          <td class="center">${escapeExportHtml(item.product?.unit || "Pcs")}</td>
        </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Surat Jalan - ${escapeExportHtml(doc.sj_number)}</title>
  <style>
    @page { size: 210mm 148mm; margin: 0; }
    * { box-sizing: border-box; }
    html, body { width: 100%; margin: 0; padding: 0; background: #ffffff; color: #000000; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #000000; padding: 8mm 10mm; }
    .header { border-bottom: 2px solid #000000; padding-bottom: 8px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: flex-end; }
    .company-name { font-size: 16px; font-weight: bold; font-family: 'Arial Black', 'Arial', sans-serif; text-transform: uppercase; }
    .company-info { font-size: 10px; margin-top: 3px; line-height: 1.4; }
    .doc-title { font-size: 18px; font-weight: bold; letter-spacing: 2px; color: #000000; text-align: right; line-height: 1.2; }
    .doc-subtitle { font-size: 11px; font-weight: normal; letter-spacing: 1px; }
    .info-grid { display: flex; justify-content: space-between; margin-bottom: 12px; gap: 12px; }
    .info-box { width: 49%; line-height: 1.45; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
    th, td { border: 1px solid #000000; padding: 5px 7px; }
    th { background-color: #ffffff; color: #000000; text-align: center; font-size: 10px; font-weight: bold; text-transform: uppercase; border-bottom: 1.5px solid #000000; }
    .center { text-align: center; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
    .notes-area { font-size: 9.5px; font-style: italic; color: #333333; line-height: 1.4; }
    .signatures { display: flex; justify-content: space-between; margin-top: 20px; text-align: center; page-break-inside: avoid; }
    .sign-box { width: 30%; font-size: 11.5px; font-weight: 600; }
    .sign-line { border-top: 1.2px solid #000000; margin-top: 78px; width: 94%; margin-left: auto; margin-right: auto; padding-top: 5px; font-weight: bold; font-size: 11.5px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company-name">${escapeExportHtml(company.name)}</div>
      <div class="company-info">${escapeExportHtml(
        company.address
      )}<br />Telp: ${escapeExportHtml(company.phone)} | Email: ${escapeExportHtml(
    company.email
  )}</div>
    </div>
    <div class="doc-title">SURAT JALAN<br /><span class="doc-subtitle">(DELIVERY NOTE)</span></div>
  </div>
  <div class="info-grid">
    <div class="info-box">
      <p style="margin: 0 0 2px 0;"><strong>Kepada Yth,</strong></p>
      <p style="margin: 0; font-size: 13px;"><b>${escapeExportHtml(
        doc.contact?.name || "-"
      )}</b></p>
      <p style="margin: 2px 0;">${escapeExportHtml(
        doc.contact?.address || "Alamat tidak tercatat"
      )}</p>
      <p style="margin: 0;">Telp: ${escapeExportHtml(doc.contact?.phone || "-")}</p>
    </div>
    <div class="info-box" style="text-align: right;">
      <div><strong>No. Surat Jalan:</strong> <b>${escapeExportHtml(doc.sj_number)}</b></div>
      <div><strong>No. Invoice / SO:</strong> ${escapeExportHtml(invoicesStr)}</div>
      <div><strong>Tanggal Kirim:</strong> ${escapeExportHtml(shipDate)}</div>
      ${
        doc.driver_info
          ? `<div><strong>Supir / Nopol:</strong> ${escapeExportHtml(doc.driver_info)}</div>`
          : ""
      }
    </div>
  </div>
  <p style="margin-bottom: 6px; font-weight: bold;">Harap diterima dengan baik barang-barang di bawah ini:</p>
  <table>
    <thead>
      <tr>
        <th style="width: 5%;">No.</th>
        <th style="width: 22%;">No. Invoice</th>
        <th style="width: 15%;">Kode SKU</th>
        <th style="width: 38%;">Nama Barang / Deskripsi</th>
        <th style="width: 10%;">Qty</th>
        <th style="width: 10%;">Satuan</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <div class="notes-area">
    Catatan: Surat Jalan ini merupakan bukti sah penyerahan fisik barang. Barang yang sudah dibeli dan diterima dengan baik tidak dapat ditukar atau dikembalikan. Risiko kerusakan/kehilangan setelah serah terima menjadi tanggung jawab pembeli sepenuhnya.
  </div>
  <div class="signatures">
    <div class="sign-box">
      <p style="margin: 0;">Penerima / Pelanggan,</p>
      <div class="sign-line">( Tanda Tangan &amp; Cap )</div>
    </div>
    <div class="sign-box">
      <p style="margin: 0;">Pengirim / Supir,</p>
      <div class="sign-line">${escapeExportHtml(
        doc.driver_info || "( Nama Terang / Nomor Polisi )"
      )}</div>
    </div>
    <div class="sign-box">
      <p style="margin: 0;">Hormat Kami,</p>
      <div class="sign-line">${escapeExportHtml(company.name)}</div>
    </div>
  </div>
</body>
</html>`;
};

const printSuratJalanDirect = (doc: SaleDeliveryDoc, company: CompanyInfo) => {
  const html = buildSuratJalanHtml(doc, company);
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
  document.title = `Surat Jalan - ${doc.sj_number}`;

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

export default function SalesDeliveryPage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string | null) =>
      s ? new Date(s).toLocaleDateString(dateLocale) : "-",
    [dateLocale]
  );

  const getDeliveryStatusLabel = useCallback(
    (status: string) =>
      status === "Diretur"
        ? t("salesOrder.statusReturned")
        : t("salesDelivery.statusDelivered"),
    [t]
  );

  const colLabels = useMemo<Record<DelivSortCol, string>>(
    () => ({
      delivery_date: t("salesDelivery.colDeliveryDate"),
      sj_number: t("salesDelivery.colSjNo"),
      customer: t("salesDelivery.colCustomer"),
      invoices: t("salesDelivery.colInvoices"),
      product: t("salesOrder.colProduct"),
      status: t("salesDelivery.colStatus"),
    }),
    [t]
  );

  const initialCacheRef = useRef<DeliveryCache | null>(
    readSwrCache<DeliveryCache>(CACHE_KEY)
  );

  const [deliveries, setDeliveries] = useState<SaleDeliveryDoc[]>(
    () => initialCacheRef.current?.deliveries ?? []
  );
  const [eligibleInvoices, setEligibleInvoices] = useState<EligibleInvoice[]>(
    () => initialCacheRef.current?.eligibleInvoices ?? []
  );
  const [warehouses, setWarehouses] = useState<Warehouse[]>(
    () => initialCacheRef.current?.warehouses ?? []
  );
  const [apiCompany, setApiCompany] = useState<Partial<CompanyInfo> | null>(
    () => initialCacheRef.current?.company ?? null
  );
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
  } = useTableColumnControls<DelivTextCol, DelivSortCol>(DELIV_TEXT_COLS);

  const [detailDoc, setDetailDoc] = useState<SaleDeliveryDoc | null>(null);
  const [returnTarget, setReturnTarget] = useState<SaleDeliveryDoc | null>(null);
  const [returnWhId, setReturnWhId] = useState("");
  const [returnReason, setReturnReason] = useState("");

  const [editTarget, setEditTarget] = useState<SaleDeliveryDoc | null>(null);
  const [editDate, setEditDate] = useState(todayStr());
  const [editDriver, setEditDriver] = useState("");
  const [editNotes, setEditNotes] = useState("");

  const [showDeliverModal, setShowDeliverModal] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");
  const [onlyPaidInvoices, setOnlyPaidInvoices] = useState<boolean>(false);
  const [selectedInvoiceIds, setSelectedInvoiceIds] = useState<number[]>([]);
  const [qtyBySaleItemId, setQtyBySaleItemId] = useState<Record<number, number>>(
    {}
  );
  const [deliveryDate, setDeliveryDate] = useState(todayStr());
  const [driverInfo, setDriverInfo] = useState("");
  const [deliveryNotes, setDeliveryNotes] = useState("");

  const companyInfo = useMemo<CompanyInfo>(() => {
    const settingsCache = readSwrCache<CompanySettingsCache>(
      "bmp_settings_general_v1"
    );
    const src = apiCompany ?? settingsCache?.setting;
    return {
      name: src?.name || "PT. BERLIAN MANDIRI PERKASA",
      address: src?.address || "Jl. Contoh Alamat Perusahaan No. 123, Kota Anda",
      phone: src?.phone || "(021) 1234-5678",
      email: src?.email || "admin@berlianmandiri.com",
    };
  }, [apiCompany]);

  const fetchData = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/sales/deliveries", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: DeliveryCache = {
          deliveries: d?.deliveries ?? [],
          eligibleInvoices: d?.eligibleInvoices ?? [],
          warehouses: d?.warehouses ?? [],
          company: d?.company ?? null,
        };
        setDeliveries(fresh.deliveries);
        setEligibleInvoices(fresh.eligibleInvoices);
        setWarehouses(fresh.warehouses);
        if (fresh.company) setApiCompany(fresh.company);
        writeSwrCache(CACHE_KEY, fresh);
      } catch (err) {
        void swalError(extractApiError(err, t("salesDelivery.errLoad")), { isEn });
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

  const customerOptions = useMemo(() => {
    const map = new Map<number, { id: number; name: string; count: number }>();
    for (const inv of eligibleInvoices) {
      if (
        onlyPaidInvoices &&
        inv.payment_status !== "Lunas" &&
        inv.payment_status !== "Dibayar Sebagian"
      ) {
        continue;
      }
      const existing = map.get(inv.contact_id);
      if (existing) existing.count += 1;
      else
        map.set(inv.contact_id, {
          id: inv.contact_id,
          name: inv.contact?.name || `Customer #${inv.contact_id}`,
          count: 1,
        });
    }
    return Array.from(map.values()).sort((a, b) =>
      a.name.localeCompare(b.name, "id")
    );
  }, [eligibleInvoices, onlyPaidInvoices]);

  const customerInvoices = useMemo(() => {
    if (!selectedCustomerId) return [];
    const cid = Number(selectedCustomerId);
    return eligibleInvoices.filter((inv) => {
      if (inv.contact_id !== cid) return false;
      if (
        onlyPaidInvoices &&
        inv.payment_status !== "Lunas" &&
        inv.payment_status !== "Dibayar Sebagian"
      ) {
        return false;
      }
      return true;
    });
  }, [eligibleInvoices, selectedCustomerId, onlyPaidInvoices]);

  const selectedInvoiceObjects = useMemo(
    () =>
      customerInvoices.filter((inv) => selectedInvoiceIds.includes(inv.id)),
    [customerInvoices, selectedInvoiceIds]
  );

  const handleSelectCustomer = (cidStr: string) => {
    setSelectedCustomerId(cidStr);
    if (!cidStr) {
      setSelectedInvoiceIds([]);
      setQtyBySaleItemId({});
      return;
    }
    const cid = Number(cidStr);
    const matching = eligibleInvoices.filter((inv) => {
      if (inv.contact_id !== cid) return false;
      if (
        onlyPaidInvoices &&
        inv.payment_status !== "Lunas" &&
        inv.payment_status !== "Dibayar Sebagian"
      ) {
        return false;
      }
      return true;
    });

    const ids = matching.map((m) => m.id);
    const nextQty: Record<number, number> = {};
    for (const inv of matching) {
      for (const it of inv.items) {
        nextQty[it.id] = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
      }
    }
    setSelectedInvoiceIds(ids);
    setQtyBySaleItemId(nextQty);
  };

  const toggleInvoiceSelection = (inv: EligibleInvoice) => {
    setSelectedInvoiceIds((prev) => {
      if (prev.includes(inv.id)) return prev.filter((id) => id !== inv.id);
      setQtyBySaleItemId((qPrev) => {
        const copy = { ...qPrev };
        for (const it of inv.items) {
          if (copy[it.id] === undefined) {
            copy[it.id] = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
          }
        }
        return copy;
      });
      return [...prev, inv.id];
    });
  };

  const fillAllRemaining = () => {
    const nextQty: Record<number, number> = { ...qtyBySaleItemId };
    for (const inv of selectedInvoiceObjects) {
      for (const it of inv.items) {
        nextQty[it.id] = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
      }
    }
    setQtyBySaleItemId(nextQty);
  };

  const clearAllQuantities = () => {
    const nextQty: Record<number, number> = { ...qtyBySaleItemId };
    for (const inv of selectedInvoiceObjects) {
      for (const it of inv.items) nextQty[it.id] = 0;
    }
    setQtyBySaleItemId(nextQty);
  };

  const openCreateModal = () => {
    setSelectedCustomerId("");
    setSelectedInvoiceIds([]);
    setQtyBySaleItemId({});
    setDeliveryDate(todayStr());
    setDriverInfo("");
    setDeliveryNotes("");
    setShowDeliverModal(true);
  };

  const handleDeliverSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedCustomerId) return;

    const payloadItems: {
      sale_id: number;
      sale_item_id: number;
      quantity: number;
    }[] = [];

    for (const inv of selectedInvoiceObjects) {
      for (const it of inv.items) {
        const rem = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
        const val = Math.min(rem, Math.max(0, Number(qtyBySaleItemId[it.id] ?? 0)));
        if (val > 0) {
          payloadItems.push({ sale_id: inv.id, sale_item_id: it.id, quantity: val });
        }
      }
    }

    if (payloadItems.length === 0) {
      void swalInfo(t("salesDelivery.errNoQty"), { icon: "warning", isEn });
      return;
    }

    const totalUnits = payloadItems.reduce((s, r) => s + r.quantity, 0);
    const confirmed = await swalConfirm({
      icon: "question",
      variant: "primary",
      title: isEn ? "Create Delivery Note?" : "Buat Surat Jalan?",
      text: t("salesDelivery.confirmCreateSj", {
        count: payloadItems.length,
        qty: totalUnits.toLocaleString("id-ID"),
      }),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.post("/sales/deliveries", {
        contact_id: Number(selectedCustomerId),
        delivery_date: deliveryDate,
        driver_info: driverInfo.trim() || null,
        notes: deliveryNotes.trim() || null,
        items: payloadItems,
      });

      setShowDeliverModal(false);
      clearSwrCacheByPrefix("bmp_sales_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(res.data?.message || t("salesDelivery.deliverSuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("salesDelivery.errDeliver")), {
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
      title: isEn ? "Return Delivery?" : "Retur Surat Jalan?",
      text: t("salesDelivery.confirmReturn"),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.post(`/sales/deliveries/${returnTarget.id}/return`, {
        warehouse_id: Number(returnWhId),
        reason: returnReason,
      });
      setReturnTarget(null);
      setReturnWhId("");
      setReturnReason("");
      clearSwrCacheByPrefix("bmp_sales_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(res.data?.message || t("salesDelivery.returnSuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("salesDelivery.errReturn")), {
        isEn,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const openEditDeliveryModal = (del: SaleDeliveryDoc) => {
    setEditTarget(del);
    setEditDate(del.delivery_date ? del.delivery_date.split("T")[0] : todayStr());
    setEditDriver(del.driver_info || "");
    setEditNotes(del.notes || "");
  };

  const handleUpdateDelivery = async (e: FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    setSubmitting(true);
    try {
      const res = await api.put(`/sales/deliveries/${editTarget.id}`, {
        delivery_date: editDate,
        driver_info: editDriver.trim() || null,
        notes: editNotes.trim() || null,
      });
      setEditTarget(null);
      clearSwrCacheByPrefix("bmp_sales_");
      clearSwrCacheByPrefix("bmp_journals_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(
        res.data?.message ||
          (isEn
            ? "Delivery note updated successfully."
            : "Surat Jalan berhasil diperbarui."),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn ? "Failed to update delivery note." : "Gagal memperbarui Surat Jalan."
        ),
        { isEn }
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteDelivery = async (del: SaleDeliveryDoc) => {
    const confirmed = await swalConfirmDelete({
      title: isEn ? "Delete Delivery Note?" : "Hapus Surat Jalan?",
      text: t("salesDelivery.confirmDelete", { sj: del.sj_number }),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.delete(`/sales/deliveries/${del.id}`);
      clearSwrCacheByPrefix("bmp_sales_");
      clearSwrCacheByPrefix("bmp_products_");
      clearSwrCacheByPrefix("bmp_inventory_");
      clearSwrCacheByPrefix("bmp_journals_");
      clearSwrCacheByPrefix("bmp_accounts_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(
        res.data?.message ||
          (isEn
            ? "Delivery note deleted successfully."
            : "Surat Jalan berhasil dihapus."),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn ? "Failed to delete delivery note." : "Gagal menghapus Surat Jalan."
        ),
        { isEn }
      );
    } finally {
      setSubmitting(false);
    }
  };

  const extractTextCol = useCallback(
    (del: SaleDeliveryDoc, col: DelivTextCol): string => {
      switch (col) {
        case "sj_number":
          return del.sj_number || "";
        case "customer":
          return del.contact?.name || "";
        case "invoices":
          return getUniqueInvoiceRefs(del.items).join(", ");
        case "product":
          return getFirstProductName(del.items);
        case "status":
          return getDeliveryStatusLabel(del.status);
      }
    },
    [getDeliveryStatusLabel]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(deliveries, DELIV_TEXT_COLS, extractTextCol),
    [deliveries, extractTextCol]
  );

  const displayedDeliveries = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = deliveries.filter((del) => {
      const docDate = (del.delivery_date || "").slice(0, 10);
      if (startDate && (!docDate || docDate < startDate)) return false;
      if (endDate && (!docDate || docDate > endDate)) return false;

      const invSummary = getUniqueInvoiceRefs(del.items).join(", ");
      const statusText = getDeliveryStatusLabel(del.status);

      if (q !== "") {
        const haystack = [
          del.sj_number,
          del.contact?.name || "",
          invSummary,
          del.driver_info || "",
          del.notes || "",
          formatDate(del.delivery_date),
          getItemsSummary(del.items),
          statusText,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(del.sj_number, columnFilters.sj_number))
        return false;
      if (!matchesTextColumnFilter(del.contact?.name, columnFilters.customer))
        return false;
      if (!matchesTextColumnFilter(invSummary, columnFilters.invoices))
        return false;
      if (!matchesTextColumnFilter(statusText, columnFilters.status))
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
        key === "delivery_date"
          ? compareDateStrings(a.delivery_date, b.delivery_date)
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
    getDeliveryStatusLabel,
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
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const paginatedDeliveries = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return displayedDeliveries.slice(start, start + pageSize);
  }, [displayedDeliveries, safePage, pageSize]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    tableTopRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleExportData = (format: "excel" | "pdf") => {
    if (displayedDeliveries.length === 0) {
      void swalInfo(
        isEn
          ? "No delivery note data to export."
          : "Tidak ada data Surat Jalan untuk diekspor.",
        { icon: "warning", isEn }
      );
      return;
    }

    const totalQty = displayedDeliveries.reduce(
      (sum, d) =>
        sum + d.items.reduce((s, it) => s + Number(it.quantity || 0), 0),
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
        ? "SALES DELIVERY NOTE LIST REPORT"
        : "LAPORAN DAFTAR PENGIRIMAN BARANG / SURAT JALAN",
      filenamePrefix: "Surat_Jalan_Penjualan",
      periodLabel,
      printDate,
      lang: (isEn ? "en" : "id") as "id" | "en",
      accentColor: "#7e22ce",
      orientation: "landscape" as const,
      isFiltered: hasAnyFilterOrSort,
      filteredNote: isEn
        ? `Exported ${displayedDeliveries.length} of ${deliveries.length} delivery notes based on active filters.`
        : `Mengekspor ${displayedDeliveries.length} dari ${deliveries.length} Surat Jalan sesuai filter aktif.`,
      emptyText: t("salesDelivery.empty"),
      companyName: companyInfo.name,
      columns: [
        { header: "No.", width: "36px", align: "center" as const },
        { header: colLabels.delivery_date, width: "90px", align: "center" as const },
        { header: colLabels.sj_number, width: "130px", align: "center" as const },
        { header: isEn ? "Driver / Vehicle" : "Supir / Nopol", width: "120px", align: "left" as const },
        { header: colLabels.customer, width: "145px", align: "left" as const },
        { header: colLabels.invoices, width: "130px", align: "left" as const },
        { header: colLabels.product, align: "left" as const },
        { header: colLabels.status, width: "95px", align: "center" as const },
      ],
      rows: displayedDeliveries.map((del, idx) => {
        const invRefs = getUniqueInvoiceRefs(del.items);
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
          { text: formatDate(del.delivery_date), align: "center" as const, nowrap: true },
          {
            text: del.sj_number,
            align: "center" as const,
            bold: true,
            mono: true,
            asText: true,
          },
          { text: del.driver_info || "-" },
          { text: del.contact?.name || "-", bold: true },
          { text: invRefs.join(", ") || "-", mono: true, asText: true },
          { html: itemsHtml },
          {
            text: getDeliveryStatusLabel(del.status),
            align: "center" as const,
            bold: true,
          },
        ];
      }),
      footerCells: [
        {
          colSpan: 6,
          text: isEn
            ? `TOTAL DELIVERIES: ${displayedDeliveries.length} Documents`
            : `TOTAL SURAT JALAN: ${displayedDeliveries.length} Dokumen`,
          align: "right" as const,
        },
        {
          colSpan: 2,
          text: `${totalQty.toLocaleString("id-ID")} Unit`,
          align: "right" as const,
        },
      ],
    };

    if (format === "excel") {
      exportTableToExcel(config);
      void swalSuccess(
        isEn
          ? "Delivery notes Excel file downloaded."
          : "File Excel daftar Surat Jalan berhasil diunduh.",
        { isEn }
      );
    } else {
      exportTableToPdf(config);
    }
  };

  const totalDraftSendQty = useMemo(() => {
    let total = 0;
    for (const inv of selectedInvoiceObjects) {
      for (const it of inv.items) {
        const rem = Math.max(0, it.quantity - (it.delivered_qty ?? 0));
        total += Math.min(rem, Math.max(0, Number(qtyBySaleItemId[it.id] ?? 0)));
      }
    }
    return total;
  }, [selectedInvoiceObjects, qtyBySaleItemId]);

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
            <Truck className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
            {t("salesDelivery.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
            {t("salesDelivery.subtitle")}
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
                  <Printer className="w-4 h-4 text-purple-600" />
                  {isEn ? "Print / Save PDF" : "Cetak / Simpan PDF"}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="flex-1 sm:flex-none bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm justify-center transition-colors"
          >
            <Send className="w-4 h-4" /> {t("salesDelivery.processBtn")}
          </button>
        </div>
      </div>

      {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
              <Calendar className="w-4 h-4 text-purple-500" />
              {isEn ? "Period:" : "Periode:"}
            </span>
            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-purple-500 dark:[color-scheme:dark]"
            />
            <span className="text-slate-400 font-bold">-</span>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-purple-500 dark:[color-scheme:dark]"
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
              placeholder={t("salesDelivery.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-purple-500 font-medium text-sm"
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
              {t("salesDelivery.docUnit")}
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
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-semibold"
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

      {/* TABEL SURAT JALAN */}
      <div
        ref={tableTopRef}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[980px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 w-36">
                  <NumericColumnHeader
                    label={colLabels.delivery_date}
                    colKey="delivery_date"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="left"
                  />
                </th>
                <th className="p-4 w-44">
                  <TextColumnHeader
                    label={colLabels.sj_number}
                    colKey="sj_number"
                    sortConfig={sortConfig}
                    filter={columnFilters.sj_number}
                    isOpen={openFilterCol?.key === "sj_number"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 w-44">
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
                <th className="p-4 w-48">
                  <TextColumnHeader
                    label={colLabels.invoices}
                    colKey="invoices"
                    sortConfig={sortConfig}
                    filter={columnFilters.invoices}
                    isOpen={openFilterCol?.key === "invoices"}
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
                  {t("salesDelivery.colAction")}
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
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" /></td>
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" /></td>
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" /></td>
                    <td className="p-4"><div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-36" /></td>
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" /></td>
                    <td className="p-4"><div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" /></td>
                    <td className="p-4"><div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" /></td>
                  </tr>
                ))
              ) : displayedDeliveries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-10 text-center text-slate-500 dark:text-slate-400">
                    {hasAnyFilterOrSort
                      ? t("salesDelivery.emptyFiltered")
                      : t("salesDelivery.empty")}
                  </td>
                </tr>
              ) : (
                paginatedDeliveries.map((del) => {
                  const invRefs = getUniqueInvoiceRefs(del.items);
                  return (
                    <tr
                      key={del.id}
                      className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                        {formatDate(del.delivery_date)}
                      </td>
                      <td className="p-4 text-sm font-mono font-bold text-purple-700 dark:text-purple-400">
                        {del.sj_number}
                        {del.driver_info && (
                          <div className="text-[11px] font-sans font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                            {del.driver_info}
                          </div>
                        )}
                      </td>
                      <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
                        {del.contact?.name || "-"}
                      </td>
                      <td className="p-4 text-xs">
                        <div className="flex flex-wrap gap-1">
                          {invRefs.map((ref) => (
                            <span
                              key={ref}
                              className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-mono font-bold text-[11px]"
                            >
                              {ref}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-4 text-xs max-w-[260px]">
                        <ul className="space-y-1">
                          {del.items.map((item) => (
                            <li
                              key={item.id}
                              className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
                            >
                              <span className="truncate text-slate-700 dark:text-slate-200">
                                &bull; {item.product?.name || item.product_sku}
                              </span>
                              <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400 shrink-0">
                                {item.quantity.toLocaleString("id-ID")} {item.product?.unit || ""}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-4 text-center">
                        {del.status === "Diretur" ? (
                          <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded-full text-xs font-bold border border-rose-200 dark:border-rose-800/40">
                            {t("salesOrder.statusReturned")}
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-xs font-bold border border-purple-200 dark:border-purple-800/40">
                            {t("salesDelivery.statusDelivered")}
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => printSuratJalanDirect(del, companyInfo)}
                            className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
                            title={t("salesDelivery.printSj")}
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDetailDoc(del)}
                            className="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 p-2 rounded-lg transition-colors"
                            title={t("salesDelivery.viewDetail")}
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditDeliveryModal(del)}
                            className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                            title={t("salesDelivery.editTitle")}
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteDelivery(del)}
                            className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                            title={t("salesDelivery.deleteTitle")}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          {del.status !== "Diretur" && (
                            <button
                              type="button"
                              onClick={() => setReturnTarget(del)}
                              className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
                              title={t("salesDelivery.returnItem")}
                            >
                              <CornerDownLeft className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {!loading && (
          <PaginationBar
            currentPage={safePage}
            totalItems={displayedDeliveries.length}
            pageSize={pageSize}
            itemUnit={t("salesDelivery.docUnit")}
            accent="purple"
            isEn={isEn}
            onPageChange={handlePageChange}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
          />
        )}
      </div>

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

      {/* MODAL DETAIL SURAT JALAN */}
      {detailDoc && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setDetailDoc(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                  {t("salesDelivery.detailTitle")} {detailDoc.sj_number}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {detailDoc.contact?.name} • {formatDate(detailDoc.delivery_date)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => printSuratJalanDirect(detailDoc, companyInfo)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" /> {t("salesDelivery.printSj")}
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
            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
                    <tr>
                      <th className="p-3">{t("salesInvoice.colRefNo")}</th>
                      <th className="p-3">{t("salesOrder.colProduct")}</th>
                      <th className="p-3 text-center">{t("salesDelivery.colQtyOut")}</th>
                      <th className="p-3">Log Gudang (FIFO)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailDoc.items.map((item) => (
                      <tr
                        key={item.id}
                        className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
                      >
                        <td className="p-3 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-400">
                          {item.sale?.reference_no || `SO #${item.sale_id}`}
                        </td>
                        <td className="p-3 font-medium text-slate-800 dark:text-slate-200">
                          {item.product?.name || item.product_sku}
                        </td>
                        <td className="p-3 text-center font-bold text-slate-800 dark:text-white">
                          {item.quantity.toLocaleString("id-ID")}{" "}
                          {item.product?.unit || "Unit"}
                        </td>
                        <td className="p-3 text-xs text-slate-500 dark:text-slate-400">
                          {item.warehouse_log || "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {detailDoc.notes && (
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 whitespace-pre-wrap">
                  {detailDoc.notes}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL BUAT SURAT JALAN (1 PELANGGAN -> MULTI-INVOICE -> PARTIAL QTY) */}
      {showDeliverModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowDeliverModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border-t-4 border-purple-600 dark:border-purple-500 shadow-2xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {t("salesDelivery.modalDeliverTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowDeliverModal(false)}
                className="text-slate-400 dark:text-slate-500 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleDeliverSubmit}
              className="flex flex-col flex-1 overflow-hidden"
            >
              <div className="p-6 overflow-y-auto space-y-5 flex-1">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="md:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                        {t("salesDelivery.selectCustomer")}
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={onlyPaidInvoices}
                          onChange={(e) => {
                            setOnlyPaidInvoices(e.target.checked);
                            setSelectedCustomerId("");
                            setSelectedInvoiceIds([]);
                            setQtyBySaleItemId({});
                          }}
                          className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        {t("salesDelivery.onlyPaidToggle")}
                      </label>
                    </div>
                    <select
                      required
                      value={selectedCustomerId}
                      onChange={(e) => handleSelectCustomer(e.target.value)}
                      className="w-full border border-purple-200 dark:border-purple-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="" disabled>
                        {t("salesDelivery.selectCustomerPlaceholder")}
                      </option>
                      {customerOptions.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.count} Invoice)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t("salesDelivery.colDeliveryDate")}
                    </label>
                    <input
                      type="date"
                      required
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark]"
                    />
                  </div>
                </div>

                {selectedCustomerId && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                        {t("salesDelivery.selectInvoices")}
                      </label>
                      {customerInvoices.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleSelectCustomer(selectedCustomerId)}
                          className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
                        >
                          <CheckSquare className="w-3.5 h-3.5" />{" "}
                          {t("salesDelivery.selectAllInvoices")}
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {customerInvoices.map((inv) => {
                        const checked = selectedInvoiceIds.includes(inv.id);
                        const payBadge = inv.payment_status || "Belum Dibayar";
                        return (
                          <label
                            key={inv.id}
                            className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                              checked
                                ? "bg-purple-50/70 dark:bg-purple-900/20 border-purple-400 dark:border-purple-600"
                                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/40"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleInvoiceSelection(inv)}
                              className="mt-1 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono font-bold text-sm text-slate-800 dark:text-white truncate">
                                  {inv.reference_no || `SO #${inv.id}`}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                                    payBadge === "Lunas"
                                      ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
                                      : payBadge === "Dibayar Sebagian"
                                      ? "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"
                                      : "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300"
                                  }`}
                                >
                                  {payBadge}
                                </span>
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex justify-between">
                                <span>{formatDate(inv.date)}</span>
                                <span className="font-semibold text-slate-700 dark:text-slate-300">
                                  {formatRp(inv.total)}
                                </span>
                              </div>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {selectedInvoiceObjects.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-800 dark:text-white">
                        {t("salesDelivery.itemsPartialTitle")}
                      </h4>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={fillAllRemaining}
                          className="text-xs font-bold px-2.5 py-1 rounded bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 hover:bg-purple-100"
                        >
                          {t("salesDelivery.fillAllRemaining")}
                        </button>
                        <button
                          type="button"
                          onClick={clearAllQuantities}
                          className="text-xs font-bold px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                        >
                          {t("salesDelivery.clearAllQty")}
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead className="bg-slate-100 dark:bg-slate-700/60 text-xs uppercase text-slate-600 dark:text-slate-300">
                          <tr>
                            <th className="p-3">{t("salesInvoice.colRefNo")}</th>
                            <th className="p-3">{t("salesOrder.colProduct")}</th>
                            <th className="p-3 text-center">{t("salesDelivery.colOrdered")}</th>
                            <th className="p-3 text-center">{t("salesDelivery.colDelivered")}</th>
                            <th className="p-3 text-center">{t("salesDelivery.colRemaining")}</th>
                            <th className="p-3 text-center w-36">{t("salesDelivery.colSendNow")}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedInvoiceObjects.flatMap((inv) =>
                            inv.items.map((it) => {
                              const delivered = Number(it.delivered_qty ?? 0);
                              const remaining = Math.max(0, Number(it.quantity) - delivered);
                              const currentVal = qtyBySaleItemId[it.id] ?? 0;

                              return (
                                <tr
                                  key={it.id}
                                  className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
                                >
                                  <td className="p-3 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-400 whitespace-nowrap">
                                    {inv.reference_no || `SO #${inv.id}`}
                                  </td>
                                  <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                                    [{it.product_sku}] {it.product?.name || it.product_sku}
                                  </td>
                                  <td className="p-3 text-center text-slate-600 dark:text-slate-400">
                                    {it.quantity.toLocaleString("id-ID")}
                                  </td>
                                  <td className="p-3 text-center text-emerald-600 dark:text-emerald-400 font-semibold">
                                    {delivered.toLocaleString("id-ID")}
                                  </td>
                                  <td className="p-3 text-center font-bold text-amber-600 dark:text-amber-400">
                                    {remaining.toLocaleString("id-ID")} {it.product?.unit || ""}
                                  </td>
                                  <td className="p-2 text-center">
                                    {remaining <= 0 ? (
                                      <span className="text-[11px] font-bold text-emerald-600">
                                        {t("salesDelivery.statusFull")}
                                      </span>
                                    ) : (
                                      <input
                                        type="number"
                                        min={0}
                                        max={remaining}
                                        value={currentVal}
                                        onChange={(e) => {
                                          const raw = Math.floor(Number(e.target.value) || 0);
                                          const clamped = Math.min(remaining, Math.max(0, raw));
                                          setQtyBySaleItemId((prev) => ({
                                            ...prev,
                                            [it.id]: clamped,
                                          }));
                                        }}
                                        className="w-28 border border-purple-300 dark:border-purple-700 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg px-2.5 py-1.5 text-center font-black outline-none focus:ring-2 focus:ring-purple-500"
                                      />
                                    )}
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex justify-between items-center px-4 py-2.5 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800/40 text-sm font-bold text-purple-800 dark:text-purple-300">
                      <span>{t("salesDelivery.totalSendSummary")}</span>
                      <span>{totalDraftSendQty.toLocaleString("id-ID")} Unit</span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                      {t("salesDelivery.driverLabel")}
                    </label>
                    <input
                      type="text"
                      value={driverInfo}
                      onChange={(e) => setDriverInfo(e.target.value)}
                      placeholder={t("salesDelivery.driverPlaceholder")}
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                      {t("salesDelivery.notesOptional")}
                    </label>
                    <input
                      type="text"
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder={t("salesDelivery.notesPlaceholder")}
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>

                <div className="p-3.5 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 rounded-lg text-xs text-orange-900 dark:text-orange-300">
                  <b>{t("salesDelivery.stockInfoTitle")}</b> {t("salesDelivery.stockInfoDesc")}
                </div>
              </div>

              <div className="flex justify-end gap-3 p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <button
                  type="button"
                  onClick={() => setShowDeliverModal(false)}
                  className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("salesOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting || totalDraftSendQty <= 0}
                  className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" />{" "}
                  {submitting ? t("header.processing") : t("salesDelivery.processBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL RETUR SURAT JALAN */}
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
                <CornerDownLeft className="w-5 h-5" /> {t("salesDelivery.modalReturnTitle")}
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
                {t("salesDelivery.colCustomer")}:{" "}
                <b className="text-slate-800 dark:text-white">
                  {returnTarget.contact?.name}
                </b>{" "}
                ({returnTarget.sj_number})
              </p>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("salesDelivery.returnWhLabel")}
                </label>
                <select
                  required
                  value={returnWhId}
                  onChange={(e) => setReturnWhId(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500"
                >
                  <option value="" disabled>
                    {t("salesDelivery.returnWhPlaceholder")}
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
                  {t("salesDelivery.returnReasonLabel")}
                </label>
                <textarea
                  required
                  rows={2}
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  placeholder={t("salesDelivery.returnReasonPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setReturnTarget(null)}
                  className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("salesOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <CornerDownLeft className="w-4 h-4" />{" "}
                  {submitting ? t("header.processing") : t("salesDelivery.processReturnBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT SURAT JALAN */}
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
                  {t("salesDelivery.modalEditTitle")}
                </h3>
                <p className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 mt-0.5">
                  {editTarget.sj_number} • {editTarget.contact?.name}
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
                  {t("salesDelivery.colDeliveryDate")}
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
                  {t("salesDelivery.driverLabel")}
                </label>
                <input
                  type="text"
                  maxLength={150}
                  value={editDriver}
                  onChange={(e) => setEditDriver(e.target.value)}
                  placeholder={t("salesDelivery.driverPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("salesDelivery.notesOptional")}
                </label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder={t("salesDelivery.notesPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setEditTarget(null)}
                  className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("salesOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? t("header.processing") : t("salesDelivery.saveEditBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}