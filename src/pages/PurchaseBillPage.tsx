// // src/pages/PurchaseBill.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { 
//   FileText, Search, PlusCircle, X, Loader2, CheckCircle2 
// } from "lucide-react";

// type Supplier = { id: number; name: string; };
// type PurchaseItem = { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product: { name: string; unit: string; } };
// type Purchase = { id: number; date: string; due_date: string; reference_no: string; contact: Supplier; total: number; status: string; items: PurchaseItem[] };

// export default function PurchaseBillPage() {
//   const [bills, setBills] = useState<Purchase[]>([]);
//   const [readyDeliveries, setReadyDeliveries] = useState<Purchase[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [selectedDelivery, setSelectedDelivery] = useState<Purchase | null>(null);
//   const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [billRes, delRes] = await Promise.all([
//         api.get('/purchases?status=Tagihan'),     // Ambil data yang sudah jadi Tagihan
//         api.get('/purchases?status=Pengiriman')   // Ambil data yang siap ditagih (status Pengiriman)
//       ]);
//       setBills(billRes.data.data || []);
//       setReadyDeliveries(delRes.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data tagihan:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectDelivery = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const id = Number(e.target.value);
//     const found = readyDeliveries.find(d => d.id === id);
//     setSelectedDelivery(found || null);
//   };

//   const handleCreateBill = async () => {
//     if (!selectedDelivery) return;

//     setIsProcessing(true);
//     try {
//       await api.put(`/purchases/${selectedDelivery.id}/bill`, { due_date: dueDate });
//       alert("Tagihan Pembelian berhasil dibuat dan Jurnal Akuntansi tercatat otomatis!");
//       setIsModalOpen(false);
//       setSelectedDelivery(null);
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal membuat tagihan");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const filteredBills = bills.filter(b => 
//     b.reference_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     b.contact.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10 relative">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-blue-600" size={28} /> Tagihan Pembelian (Bills)
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola tagihan utang dari supplier dan jurnal akuntansi otomatis</p>
//         </div>
//         <button 
//           onClick={() => { setSelectedDelivery(null); setIsModalOpen(true); }}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <PlusCircle size={18} /> Buat Tagihan Baru
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari No. Referensi atau Supplier..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Supplier</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tgl Tagihan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Jatuh Tempo</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Tagihan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={6} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredBills.length === 0 ? (
//                 <tr><td colSpan={6} className="p-8 text-center text-slate-500">Belum ada tagihan pembelian.</td></tr>
//               ) : (
//                 filteredBills.map((bill) => (
//                   <tr key={bill.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm font-bold text-slate-800">{bill.reference_no || `PO #${bill.id}`}</td>
//                     <td className="p-4 text-sm font-medium text-blue-700">{bill.contact.name}</td>
//                     <td className="p-4 text-sm text-slate-600">{new Date(bill.date).toLocaleDateString('id-ID')}</td>
//                     <td className="p-4 text-sm text-red-600 font-medium">{new Date(bill.due_date).toLocaleDateString('id-ID')}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">{formatRupiah(bill.total)}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold flex items-center justify-center gap-1 w-max mx-auto">
//                         <CheckCircle2 size={14} /> Tagihan Aktif
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL BUAT TAGIHAN */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[95vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Terbitkan Tagihan Pembelian (Bill)</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>

//             <div className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                   <div className="md:col-span-2">
//                     <label className="block text-sm font-bold text-slate-700 mb-2">Pilih Penerimaan Barang (Status: Pengiriman)</label>
//                     <select 
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
//                       value={selectedDelivery?.id || ""} onChange={handleSelectDelivery}
//                     >
//                       <option value="" disabled>-- Pilih Dokumen Pengiriman Barang --</option>
//                       {readyDeliveries.map(d => (
//                         <option key={d.id} value={d.id}>
//                           {d.reference_no ? `[${d.reference_no}]` : `[PO #${d.id}]`} - {d.contact.name} (Total: {formatRupiah(d.total)})
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal Jatuh Tempo</label>
//                     <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                       value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
//                   </div>
//                 </div>

//                 {selectedDelivery && (
//                   <div>
//                     <h4 className="font-bold text-slate-800 mb-3 border-b pb-2">Rincian Tagihan Barang</h4>
//                     <table className="w-full text-left border-collapse border border-slate-300">
//                       <thead className="bg-slate-100">
//                         <tr>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center">No</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold">Nama Produk</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-center">Qty</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Harga Satuan</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Subtotal</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {selectedDelivery.items.map((item, idx) => (
//                           <tr key={idx}>
//                             <td className="p-2 border border-slate-300 text-center text-sm">{idx + 1}</td>
//                             <td className="p-2 border border-slate-300 text-sm">{item.product?.name}</td>
//                             <td className="p-2 border border-slate-300 text-center text-sm">{item.quantity} {item.product?.unit}</td>
//                             <td className="p-2 border border-slate-300 text-right text-sm">{formatRupiah(item.price)}</td>
//                             <td className="p-2 border border-slate-300 text-right text-sm font-bold">{formatRupiah(item.sub_total)}</td>
//                           </tr>
//                         ))}
//                       </tbody>
//                       <tfoot className="bg-slate-50 font-bold">
//                         <tr>
//                           <td colSpan={4} className="p-3 border border-slate-300 text-right">TOTAL UTANG:</td>
//                           <td className="p-3 border border-slate-300 text-right text-blue-700 text-lg">{formatRupiah(selectedDelivery.total)}</td>
//                         </tr>
//                       </tfoot>
//                     </table>
//                   </div>
//                 )}
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
//                 <button 
//                   onClick={handleCreateBill} 
//                   disabled={isProcessing || !selectedDelivery} 
//                   className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
//                 >
//                   {isProcessing ? <Loader2 size={18} className="animate-spin" /> : "Terbitkan Tagihan & Jurnal"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/PurchaseBill.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { 
//   FileText, Search, PlusCircle, X, Loader2, CheckCircle2 
// } from "lucide-react";

// type Supplier = { id: number; name: string; };
// type PurchaseItem = { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product: { name: string; unit: string; } };
// type Purchase = { id: number; date: string; due_date: string; reference_no: string; contact: Supplier; total: number; status: string; items: PurchaseItem[]; payment_account?: { name: string; }; };
// type Bank = { id: string; nama: string; };

// export default function PurchaseBillPage() {
//   const [bills, setBills] = useState<Purchase[]>([]);
//   const [readyDeliveries, setReadyDeliveries] = useState<Purchase[]>([]);
//   const [banks, setBanks] = useState<Bank[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [selectedDelivery, setSelectedDelivery] = useState<Purchase | null>(null);
//   const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
//   const [paymentAccount, setPaymentAccount] = useState("");

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [billRes, delRes, bankRes] = await Promise.all([
//         api.get('/purchases?status=Tagihan'),     
//         api.get('/purchases?status=Pengiriman'),   
//         api.get('/banks') // Tarik data rekening bank
//       ]);
//       setBills(billRes.data.data || []);
//       setReadyDeliveries(delRes.data.data || []);
//       setBanks(bankRes.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data tagihan:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectDelivery = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const id = Number(e.target.value);
//     const found = readyDeliveries.find(d => d.id === id);
//     setSelectedDelivery(found || null);
//   };

//   const handleCreateBill = async () => {
//     if (!selectedDelivery) return;
//     if (!paymentAccount) {
//       alert("Harap pilih Akun Bank Pembayaran!");
//       return;
//     }

//     setIsProcessing(true);
//     try {
//       await api.put(`/purchases/${selectedDelivery.id}/bill`, { 
//         due_date: dueDate,
//         payment_account: paymentAccount 
//       });
//       alert("Tagihan berhasil diproses! Dana telah dipotong dari rekening Bank terpilih.");
//       setIsModalOpen(false);
//       setSelectedDelivery(null);
//       setPaymentAccount("");
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal membuat tagihan");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const filteredBills = bills.filter(b => 
//     b.reference_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     b.contact.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10 relative">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-blue-600" size={28} /> Tagihan & Pembayaran
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola tagihan supplier dan potong saldo bank otomatis</p>
//         </div>
//         <button 
//           onClick={() => { setSelectedDelivery(null); setPaymentAccount(""); setIsModalOpen(true); }}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <PlusCircle size={18} /> Proses Pembayaran Tagihan
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari No. Referensi atau Supplier..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Supplier</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tgl Lunas</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Bank Pembayar</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Dibayar</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredBills.length === 0 ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Belum ada riwayat tagihan terbayar.</td></tr>
//               ) : (
//                 filteredBills.map((bill) => (
//                   <tr key={bill.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm font-bold text-slate-800">{bill.reference_no || `PO #${bill.id}`}</td>
//                     <td className="p-4 text-sm font-medium text-blue-700">{bill.contact.name}</td>
//                     <td className="p-4 text-sm text-slate-600">{new Date(bill.due_date).toLocaleDateString('id-ID')}</td>
//                     {/* TAMBAHKAN DATA BANK INI */}
//                     <td className="p-4 text-sm font-bold text-slate-700">
//                       {bill.payment_account ? bill.payment_account.name : <span className="text-slate-400 italic">Tidak Tercatat</span>}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">{formatRupiah(bill.total)}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center justify-center gap-1 w-max mx-auto">
//                         <CheckCircle2 size={14} /> Lunas
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[95vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Proses Pembayaran Tagihan</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>

//             <div className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">

//                 <div className="bg-blue-50 p-5 rounded-lg border border-blue-100 space-y-4">
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 mb-2">Pilih Penerimaan Barang (Belum Lunas)</label>
//                     <select 
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
//                       value={selectedDelivery?.id || ""} onChange={handleSelectDelivery}
//                     >
//                       <option value="" disabled>-- Pilih Dokumen Pengiriman Barang --</option>
//                       {readyDeliveries.map(d => (
//                         <option key={d.id} value={d.id}>
//                           {d.reference_no ? `[${d.reference_no}]` : `[PO #${d.id}]`} - {d.contact.name} (Tagihan: {formatRupiah(d.total)})
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-bold text-slate-700 mb-2">Bayar Dari Rekening (Kas/Bank)</label>
//                       <select 
//                         required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
//                         value={paymentAccount} onChange={(e) => setPaymentAccount(e.target.value)}
//                       >
//                         <option value="" disabled>-- Pilih Sumber Dana --</option>
//                         {banks.map(b => (
//                           <option key={b.id} value={b.id}>[{b.id}] {b.nama}</option>
//                         ))}
//                       </select>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-semibold text-slate-700 mb-2">Tanggal Pembayaran</label>
//                       <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                         value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
//                     </div>
//                   </div>
//                 </div>

//                 {selectedDelivery && (
//                   <div>
//                     <h4 className="font-bold text-slate-800 mb-3 border-b pb-2">Rincian Tagihan Barang</h4>
//                     <table className="w-full text-left border-collapse border border-slate-300">
//                       <thead className="bg-slate-100">
//                         <tr>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center">No</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold">Nama Produk</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-center">Qty</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Harga Satuan</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Subtotal</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {selectedDelivery.items.map((item, idx) => (
//                           <tr key={idx}>
//                             <td className="p-2 border border-slate-300 text-center text-sm">{idx + 1}</td>
//                             <td className="p-2 border border-slate-300 text-sm">{item.product?.name}</td>
//                             <td className="p-2 border border-slate-300 text-center text-sm">{item.quantity} {item.product?.unit}</td>
//                             <td className="p-2 border border-slate-300 text-right text-sm">{formatRupiah(item.price)}</td>
//                             <td className="p-2 border border-slate-300 text-right text-sm font-bold">{formatRupiah(item.sub_total)}</td>
//                           </tr>
//                         ))}
//                       </tbody>
//                       <tfoot className="bg-slate-50 font-bold">
//                         <tr>
//                           <td colSpan={4} className="p-3 border border-slate-300 text-right">TOTAL DIBAYAR:</td>
//                           <td className="p-3 border border-slate-300 text-right text-blue-700 text-lg">{formatRupiah(selectedDelivery.total)}</td>
//                         </tr>
//                       </tfoot>
//                     </table>
//                   </div>
//                 )}
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
//                 <button 
//                   onClick={handleCreateBill} 
//                   disabled={isProcessing || !selectedDelivery || !paymentAccount} 
//                   className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
//                 >
//                   {isProcessing ? <Loader2 size={18} className="animate-spin" /> : "Bayar Tagihan Sekarang"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseBillPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { FileText, PlusCircle, DollarSign, Eye, CheckCircle, X } from "lucide-react";

// type Purchase = {
//   id: number;
//   reference_no: string;
//   due_date: string;
//   status: string;
//   total: number;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items?: { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product?: { name: string } }[];
// };
// type Bank = { id: string; code?: string; nama: string; name?: string };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function PurchaseBillPage() {
//   const [unpaid, setUnpaid] = useState<Purchase[]>([]);
//   const [paid, setPaid] = useState<Purchase[]>([]);
//   const [banks, setBanks] = useState<Bank[]>([]);
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState(true);

//   const [showBillModal, setShowBillModal] = useState(false);
//   const [selectedPoId, setSelectedPoId] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [dueDate, setDueDate] = useState(() => new Date().toISOString().split("T")[0]);
//   const [detailPo, setDetailPo] = useState<Purchase | null>(null);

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
//         fetch(`${API_BASE}/purchases?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/purchases?status=Tagihan`, { headers: authHeaders() }),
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

//   const openBillModal = (poId?: number) => {
//     setSelectedPoId(poId ? String(poId) : "");
//     setPaymentAccount("");
//     setDueDate(new Date().toISOString().split("T")[0]);
//     setShowBillModal(true);
//   };

//   const handleSubmitBill = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId || !paymentAccount) return;
//     if (!window.confirm("Catat pelunasan hutang dan potong saldo bank?")) return;

//     const res = await fetch(`${API_BASE}/purchases/${selectedPoId}/bill`, {
//       method: "PUT",
//       headers: authHeaders(),
//       body: JSON.stringify({ payment_account: paymentAccount, due_date: dueDate }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses pembayaran");
//     alert(json.message);
//     setShowBillModal(false);
//     await fetchData();
//   };

//   const visibleUnpaid = filter === "all" || filter === "unpaid" ? unpaid : [];
//   const visiblePaid = filter === "all" || filter === "paid" ? paid : [];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-blue-600 w-7 h-7" /> Tagihan &amp; Pembayaran (Bill)
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola tagihan dari Pemasok dan potong saldo bank otomatis
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openBillModal()}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
//         >
//           <PlusCircle className="w-4 h-4" /> Proses Pembayaran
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
//                 ? "bg-blue-600 text-white shadow-sm"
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
//                 <th className="p-4 text-sm font-semibold text-slate-600">Supplier</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tgl Lunas / Tempo</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Bank Pembayar</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Tagihan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data tagihan...
//                   </td>
//                 </tr>
//               ) : visibleUnpaid.length === 0 && visiblePaid.length === 0 ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500">
//                     Tidak ada data tagihan untuk filter ini.
//                   </td>
//                 </tr>
//               ) : (
//                 <>
//                   {visibleUnpaid.map((po) => (
//                     <tr key={`u-${po.id}`} className="border-b bg-amber-50/40 hover:bg-amber-50">
//                       <td className="p-4 font-bold text-sm">{po.reference_no || `PO #${po.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-blue-700">{po.contact?.name || "-"}</td>
//                       <td className="p-4 text-sm italic text-slate-400">
//                         {po.due_date ? new Date(po.due_date).toLocaleDateString("id-ID") : "-"}
//                       </td>
//                       <td className="p-4 text-sm italic text-slate-400">Menunggu Pembayaran</td>
//                       <td className="p-4 font-black text-sm text-amber-700 text-right">{formatRp(po.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
//                           Belum Dibayar
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => openBillModal(po.id)}
//                             className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" /> Bayar
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailPo(po)}
//                             className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                   {visiblePaid.map((bill) => (
//                     <tr key={`p-${bill.id}`} className="border-b hover:bg-slate-50">
//                       <td className="p-4 font-bold text-sm">{bill.reference_no || `PO #${bill.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-blue-700">{bill.contact?.name || "-"}</td>
//                       <td className="p-4 text-sm font-medium text-slate-700">
//                         {bill.due_date ? new Date(bill.due_date).toLocaleDateString("id-ID") : "-"}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-600">
//                         {bill.payment_account?.name || "Tidak Tercatat"}
//                       </td>
//                       <td className="p-4 font-black text-sm text-right">{formatRp(bill.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-bold">
//                           Lunas
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(bill)}
//                           className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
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

//       {/* MODAL BAYAR TAGIHAN */}
//       {showBillModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowBillModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Proses Pembayaran Tagihan</h3>
//               <button type="button" onClick={() => setShowBillModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSubmitBill} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-2">
//                   Pilih Penerimaan Barang (Hutang Belum Lunas)
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => setSelectedPoId(e.target.value)}
//                   className="w-full border border-blue-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">-- Pilih Dokumen Penerimaan Barang --</option>
//                   {unpaid.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name} - {formatRp(po.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-2">
//                     Bayar Dari Rekening
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 bg-slate-50 rounded-lg p-3 font-bold text-slate-800"
//                   >
//                     <option value="">-- Pilih Sumber Dana --</option>
//                     {banks.map((b) => (
//                       <option key={b.code || b.id} value={b.code || b.id}>
//                         [{b.code || b.id}] {b.name || b.nama}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-2">
//                     Tanggal Lunas
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={dueDate}
//                     onChange={(e) => setDueDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white rounded-lg p-3 font-medium text-slate-800"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowBillModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <CheckCircle className="w-4 h-4" /> Bayar Tagihan Sekarang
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
//             className="bg-white rounded-xl w-full max-w-3xl overflow-hidden border-t-4 border-blue-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Rincian Tagihan: {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">Produk</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">Qty</th>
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

// src/pages/PurchaseBillPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { FileText, PlusCircle, DollarSign, Eye, CheckCircle, X } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type Purchase = {
//   id: number;
//   reference_no: string;
//   due_date: string;
//   status: string;
//   total: number;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items?: { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product?: { name: string } }[];
// };
// type Bank = { id: string; code?: string; nama: string; name?: string };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function PurchaseBillPage() {
//   const { locale, t } = useLanguage();
//   const [unpaid, setUnpaid] = useState<Purchase[]>([]);
//   const [paid, setPaid] = useState<Purchase[]>([]);
//   const [banks, setBanks] = useState<Bank[]>([]);
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState(true);

//   const [showBillModal, setShowBillModal] = useState(false);
//   const [selectedPoId, setSelectedPoId] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [dueDate, setDueDate] = useState(() => new Date().toISOString().split("T")[0]);
//   const [detailPo, setDetailPo] = useState<Purchase | null>(null);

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
//         fetch(`${API_BASE}/purchases?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/purchases?status=Tagihan`, { headers: authHeaders() }),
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

//   const openBillModal = (poId?: number) => {
//     setSelectedPoId(poId ? String(poId) : "");
//     setPaymentAccount("");
//     setDueDate(new Date().toISOString().split("T")[0]);
//     setShowBillModal(true);
//   };

//   const handleSubmitBill = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId || !paymentAccount) return;
//     if (!window.confirm(t("purchaseBill.confirmPayment"))) return;

//     const res = await fetch(`${API_BASE}/purchases/${selectedPoId}/bill`, {
//       method: "PUT",
//       headers: authHeaders(),
//       body: JSON.stringify({ payment_account: paymentAccount, due_date: dueDate }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || t("purchaseBill.errPayment"));
//     alert(json.message);
//     setShowBillModal(false);
//     await fetchData();
//   };

//   const visibleUnpaid = filter === "all" || filter === "unpaid" ? unpaid : [];
//   const visiblePaid = filter === "all" || filter === "paid" ? paid : [];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-blue-600 w-7 h-7" /> {t("purchaseBill.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("purchaseBill.subtitle")}</p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openBillModal()}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
//         >
//           <PlusCircle className="w-4 h-4" /> {t("purchaseBill.processBtn")}
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         {(
//           [
//             { key: "all", label: t("purchaseBill.filterAll"), count: unpaid.length + paid.length },
//             { key: "unpaid", label: t("purchaseBill.filterUnpaid"), count: unpaid.length },
//             { key: "paid", label: t("purchaseBill.filterPaid"), count: paid.length },
//           ] as const
//         ).map((tab) => (
//           <button
//             key={tab.key}
//             type="button"
//             onClick={() => setFilter(tab.key)}
//             className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//               filter === tab.key
//                 ? "bg-blue-600 text-white shadow-sm"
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
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseBill.colRefNo")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseBill.colSupplier")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseBill.colPaidDueDate")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseBill.colBank")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">{t("purchaseBill.colTotalBill")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("purchaseBill.colStatus")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("purchaseBill.colAction")}</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500 animate-pulse">
//                     {t("purchaseBill.loading")}
//                   </td>
//                 </tr>
//               ) : visibleUnpaid.length === 0 && visiblePaid.length === 0 ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500">
//                     {t("purchaseBill.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 <>
//                   {visibleUnpaid.map((po) => (
//                     <tr key={`u-${po.id}`} className="border-b bg-amber-50/40 hover:bg-amber-50">
//                       <td className="p-4 font-bold text-sm">{po.reference_no || `PO #${po.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-blue-700">{po.contact?.name || "-"}</td>
//                       <td className="p-4 text-sm italic text-slate-400">
//                         {po.due_date ? new Date(po.due_date).toLocaleDateString(locale === "id" ? "id-ID" : "en-GB") : "-"}
//                       </td>
//                       <td className="p-4 text-sm italic text-slate-400">{t("purchaseBill.waitingPayment")}</td>
//                       <td className="p-4 font-black text-sm text-amber-700 text-right">{formatRp(po.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
//                           {t("purchaseBill.statusUnpaid")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => openBillModal(po.id)}
//                             className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" /> {t("purchaseBill.payBtn")}
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailPo(po)}
//                             className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                   {visiblePaid.map((bill) => (
//                     <tr key={`p-${bill.id}`} className="border-b hover:bg-slate-50">
//                       <td className="p-4 font-bold text-sm">{bill.reference_no || `PO #${bill.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-blue-700">{bill.contact?.name || "-"}</td>
//                       <td className="p-4 text-sm font-medium text-slate-700">
//                         {bill.due_date ? new Date(bill.due_date).toLocaleDateString(locale === "id" ? "id-ID" : "en-GB") : "-"}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-600">
//                         {bill.payment_account?.name || t("purchaseBill.notRecorded")}
//                       </td>
//                       <td className="p-4 font-black text-sm text-right">{formatRp(bill.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-bold">
//                           {t("purchaseBill.statusPaid")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(bill)}
//                           className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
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

//       {/* MODAL BAYAR TAGIHAN */}
//       {showBillModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowBillModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">{t("purchaseBill.modalPayTitle")}</h3>
//               <button type="button" onClick={() => setShowBillModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSubmitBill} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-2">
//                   {t("purchaseBill.selectReceiptLabel")}
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => setSelectedPoId(e.target.value)}
//                   className="w-full border border-blue-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">{t("purchaseBill.selectReceiptPlaceholder")}</option>
//                   {unpaid.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name} - {formatRp(po.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-2">
//                     {t("purchaseBill.payFromLabel")}
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 bg-slate-50 rounded-lg p-3 font-bold text-slate-800"
//                   >
//                     <option value="">{t("purchaseBill.payFromPlaceholder")}</option>
//                     {banks.map((b) => (
//                       <option key={b.code || b.id} value={b.code || b.id}>
//                         [{b.code || b.id}] {b.name || b.nama}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-2">
//                     {t("purchaseBill.paidDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={dueDate}
//                     onChange={(e) => setDueDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white rounded-lg p-3 font-medium text-slate-800"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowBillModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <CheckCircle className="w-4 h-4" /> {t("purchaseBill.submitPayBtn")}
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
//             className="bg-white rounded-xl w-full max-w-3xl overflow-hidden border-t-4 border-blue-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {t("purchaseBill.modalDetailTitle")} {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">{t("purchaseOrder.colProduct")}</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">{t("purchaseOrder.colQty")}</th>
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

// // src/pages/purchases/PurchaseBillPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { FileText, PlusCircle, DollarSign, Eye, X, CheckCircle } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type BankAccount = { code: string; name: string };
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchasePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
// };
// type PurchaseDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: PurchaseItem[];
//   payments?: PurchasePayment[];
// };

// const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) => (s ? new Date(s).toLocaleDateString("id-ID") : "-");
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function PurchaseBillPage() {
//   const [readyDeliveries, setReadyDeliveries] = useState<PurchaseDoc[]>([]);
//   const [bills, setBills] = useState<PurchaseDoc[]>([]);
//   const [banks, setBanks] = useState<BankAccount[]>([]);
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Form Payment
//   const [selectedPoId, setSelectedPoId] = useState("");
//   const [paymentType, setPaymentType] = useState<"DP" | "Cicilan" | "Pelunasan">("Pelunasan");
//   const [amount, setAmount] = useState<number>(0);
//   const [remainingHint, setRemainingHint] = useState<number>(0);
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(todayStr());
//   const [paymentNotes, setPaymentNotes] = useState("");

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/purchases/bills");
//       const d = res.data?.data;
//       setReadyDeliveries(d?.readyDeliveries ?? []);
//       setBills(d?.bills ?? []);
//       setBanks(d?.banks ?? []);
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memuat data tagihan pembelian.") });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectPo = (idStr: string) => {
//     setSelectedPoId(idStr);
//     const found = readyDeliveries.find((p) => String(p.id) === idStr);
//     if (found) {
//       const rem = Math.max(0, Number(found.total) - Number(found.paid_amount ?? 0));
//       setRemainingHint(rem);
//       setAmount(Math.round(rem));
//     } else {
//       setRemainingHint(0);
//       setAmount(0);
//     }
//   };

//   const openPayModal = (poId?: number) => {
//     if (poId) handleSelectPo(String(poId));
//     else {
//       setSelectedPoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId) return;
//     if (!window.confirm(`Bayar ${paymentType} sebesar ${formatRp(amount)} ke Supplier?`)) return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/purchases/${selectedPoId}/bill`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({ type: "success", msg: res.data?.message || "Pembayaran hutang berhasil dicatat." });
//       setShowPayModal(false);
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memproses pembayaran hutang.") });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderProducts = (items: PurchaseItem[], bgClass: string) => {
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
//               <span className="text-[10px] font-bold text-blue-600 shrink-0">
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
//   const visibleCount = (showUnpaid ? readyDeliveries.length : 0) + (showPaid ? bills.length : 0);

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
//             <FileText className="text-blue-600 w-7 h-7" /> Tagihan & Pembayaran (Bill)
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola DP, cicilan multi-bank, dan pelunasan hutang ke Pemasok</p>
//         </div>
//         <button
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm"
//         >
//           <PlusCircle className="w-4 h-4" /> Proses Pembayaran / DP
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 ${
//             filter === "all" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//           }`}
//         >
//           Semua <span className="px-2 py-0.5 text-xs rounded-full bg-black/10">{readyDeliveries.length + bills.length}</span>
//         </button>
//         <button
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 ${
//             filter === "unpaid" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//           }`}
//         >
//           Belum Lunas / DP <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 text-amber-700">{readyDeliveries.length}</span>
//         </button>
//         <button
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 ${
//             filter === "paid" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//           }`}
//         >
//           Lunas <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 text-green-700">{bills.length}</span>
//         </button>
//       </div>

//       {/* TABEL */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 border-b text-sm text-slate-600">
//               <tr>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Supplier</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Tgl Lunas / Tempo</th>
//                 <th className="p-4 font-semibold text-right">Total Tagihan</th>
//                 <th className="p-4 font-semibold text-right">Sudah Dibayar</th>
//                 <th className="p-4 font-semibold text-right">Sisa Hutang</th>
//                 <th className="p-4 font-semibold text-center">Status</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr key={i} className="border-b animate-pulse">
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-28" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-28" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-36" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-24" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-24 ml-auto" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-20 ml-auto" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-24 ml-auto" /></td>
//                     <td className="p-4"><div className="h-6 bg-slate-200 rounded-full w-20 mx-auto" /></td>
//                     <td className="p-4"><div className="h-7 bg-slate-200 rounded w-20 mx-auto" /></td>
//                   </tr>
//                 ))
//               ) : visibleCount === 0 ? (
//                 <tr><td colSpan={9} className="p-10 text-center text-slate-500">Tidak ada data tagihan untuk filter ini.</td></tr>
//               ) : (
//                 <>
//                   {showUnpaid && readyDeliveries.map((po) => {
//                     const paid = Number(po.paid_amount ?? 0);
//                     const rem = Math.max(0, Number(po.total) - paid);
//                     return (
//                       <tr key={`u-${po.id}`} className="border-b bg-amber-50/40 hover:bg-amber-50">
//                         <td className="p-4 font-bold text-sm">{po.reference_no || `PO #${po.id}`}</td>
//                         <td className="p-4 font-bold text-sm text-blue-700">{po.contact?.name || "-"}</td>
//                         <td className="p-4 text-xs max-w-[230px]">{renderProducts(po.items, "bg-white/70")}</td>
//                         <td className="p-4 text-sm italic text-slate-400">{po.due_date ? `Tempo: ${formatDate(po.due_date)}` : "-"}</td>
//                         <td className="p-4 font-bold text-sm text-right">{formatRp(po.total)}</td>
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
//                               onClick={() => openPayModal(po.id)}
//                               className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
//                             >
//                               <DollarSign className="w-3.5 h-3.5" /> {paid > 0 ? "Cicil / Lunasi" : "Bayar / DP"}
//                             </button>
//                             <button onClick={() => setDetailDoc(po)} className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg">
//                               <Eye className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}

//                   {showPaid && bills.map((bill) => (
//                     <tr key={`p-${bill.id}`} className="border-b hover:bg-slate-50">
//                       <td className="p-4 font-bold text-sm">{bill.reference_no || `PO #${bill.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-blue-700">{bill.contact?.name || "-"}</td>
//                       <td className="p-4 text-xs max-w-[230px]">{renderProducts(bill.items, "bg-slate-50")}</td>
//                       <td className="p-4 text-sm font-medium text-slate-700">{formatDate(bill.due_date)}</td>
//                       <td className="p-4 font-bold text-sm text-right">{formatRp(bill.total)}</td>
//                       <td className="p-4 font-bold text-sm text-emerald-600 text-right">{formatRp(bill.total)}</td>
//                       <td className="p-4 font-bold text-sm text-slate-400 text-right">Rp 0</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-bold">Lunas</span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button onClick={() => setDetailDoc(bill)} className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg">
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
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600" onClick={(e) => e.stopPropagation()}>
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
//                       <th className="p-3 text-right">Harga Beli</th>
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
//                       <th className="p-3 text-right font-black text-blue-700 text-lg">{formatRp(detailDoc.total)}</th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Riwayat Pembayaran ke Supplier (Multi-Bank)</h4>
//                 <table className="w-full text-left border border-slate-200 text-sm">
//                   <thead className="bg-slate-100 text-xs">
//                     <tr>
//                       <th className="p-3">Tanggal</th>
//                       <th className="p-3">Tipe</th>
//                       <th className="p-3">Rekening Pembayar</th>
//                       <th className="p-3">No. Ref</th>
//                       <th className="p-3 text-right">Nominal Keluar</th>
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
//                           <td className="p-3 text-right font-bold text-rose-600">{formatRp(pay.amount)}</td>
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

//       {/* MODAL BAYAR TAGIHAN */}
//       {showPayModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 shadow-2xl">
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Proses Pembayaran / DP Tagihan</h3>
//               <button onClick={() => setShowPayModal(false)} className="text-slate-400 hover:text-red-500"><X className="w-5 h-5" /></button>
//             </div>
//             <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold mb-1">Pilih Penerimaan Barang (Hutang Belum Lunas)</label>
//                 <select required value={selectedPoId} onChange={(e) => handleSelectPo(e.target.value)} className="w-full border border-blue-200 rounded-lg p-3 font-semibold">
//                   <option value="" disabled>-- Pilih Dokumen Pengiriman --</option>
//                   {readyDeliveries.map((po) => {
//                     const rem = Math.max(0, Number(po.total) - Number(po.paid_amount ?? 0));
//                     return (
//                       <option key={po.id} value={po.id}>
//                         [{po.reference_no || `PO #${po.id}`}] {po.contact?.name} - Sisa: {formatRp(rem)}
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
//                   <label className="block text-sm font-bold mb-1">Nominal Dibayar (Rp)</label>
//                   <input type="number" required min={1} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full border rounded-lg p-3 font-black text-right" />
//                   <p className="text-[11px] text-slate-500 mt-1 text-right">Sisa hutang: {formatRp(remainingHint)}</p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold mb-1">Bayar Dari Rekening (Kas/Bank)</label>
//                   <select required value={paymentAccount} onChange={(e) => setPaymentAccount(e.target.value)} className="w-full border rounded-lg p-3 font-bold bg-slate-50">
//                     <option value="" disabled>-- Pilih Sumber Dana --</option>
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
//                 <input type="text" value={paymentNotes} onChange={(e) => setPaymentNotes(e.target.value)} placeholder="Cth: Transfer DP tahap 1 via Mandiri..." className="w-full border rounded-lg p-2.5 text-sm" />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button type="button" onClick={() => setShowPayModal(false)} className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Batal</button>
//                 <button type="submit" disabled={submitting} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <CheckCircle className="w-4 h-4" /> Bayar & Catat Jurnal
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/purchases/PurchaseBillPage.tsx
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
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchasePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
// };
// type PurchaseDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: PurchaseItem[];
//   payments?: PurchasePayment[];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function PurchaseBillPage() {
//   const [readyDeliveries, setReadyDeliveries] = useState<PurchaseDoc[]>([]);
//   const [bills, setBills] = useState<PurchaseDoc[]>([]);
//   const [banks, setBanks] = useState<BankAccount[]>([]);
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Form Payment
//   const [selectedPoId, setSelectedPoId] = useState("");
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
//       const res = await api.get("/purchases/bills");
//       const d = res.data?.data;
//       setReadyDeliveries(d?.readyDeliveries ?? []);
//       setBills(d?.bills ?? []);
//       setBanks(d?.banks ?? []);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data tagihan pembelian."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectPo = (idStr: string) => {
//     setSelectedPoId(idStr);
//     const found = readyDeliveries.find((p) => String(p.id) === idStr);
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

//   const openPayModal = (poId?: number) => {
//     if (poId) handleSelectPo(String(poId));
//     else {
//       setSelectedPoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId) return;
//     if (
//       !window.confirm(
//         `Bayar ${paymentType} sebesar ${formatRp(amount)} ke Supplier?`
//       )
//     )
//       return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/purchases/${selectedPoId}/bill`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pembayaran hutang berhasil dicatat.",
//       });
//       setShowPayModal(false);
//       await fetchData();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses pembayaran hutang."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderProducts = (items: PurchaseItem[], bgClass: string) => {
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
//               <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 shrink-0">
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
//     (showUnpaid ? readyDeliveries.length : 0) + (showPaid ? bills.length : 0);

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
//             <FileText className="text-blue-600 dark:text-blue-400 w-7 h-7" />{" "}
//             Tagihan &amp; Pembayaran (Bill)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Kelola DP, cicilan multi-bank, dan pelunasan hutang ke Pemasok
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> Proses Pembayaran / DP
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "all"
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Semua{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + bills.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "unpaid"
//               ? "bg-blue-600 text-white shadow-sm"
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
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Lunas{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : bills.length}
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
//                 <th className="p-4 font-semibold">Supplier</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Tgl Lunas / Tempo</th>
//                 <th className="p-4 font-semibold text-right">Total Tagihan</th>
//                 <th className="p-4 font-semibold text-right">Sudah Dibayar</th>
//                 <th className="p-4 font-semibold text-right">Sisa Hutang</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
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
//                     Tidak ada data tagihan untuk filter ini.
//                   </td>
//                 </tr>
//               ) : (
//                 <>
//                   {showUnpaid &&
//                     readyDeliveries.map((po) => {
//                       const paid = Number(po.paid_amount ?? 0);
//                       const rem = Math.max(0, Number(po.total) - paid);
//                       return (
//                         <tr
//                           key={`u-${po.id}`}
//                           className="border-b border-slate-100 dark:border-slate-700 bg-amber-50/40 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
//                         >
//                           <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                             {po.reference_no || `PO #${po.id}`}
//                           </td>
//                           <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
//                             {po.contact?.name || "-"}
//                           </td>
//                           <td className="p-4 text-xs max-w-[230px]">
//                             {renderProducts(
//                               po.items,
//                               "bg-white/70 dark:bg-slate-700/50"
//                             )}
//                           </td>
//                           <td className="p-4 text-sm italic text-slate-400 dark:text-slate-500">
//                             {po.due_date
//                               ? `Tempo: ${formatDate(po.due_date)}`
//                               : "-"}
//                           </td>
//                           <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                             {formatRp(po.total)}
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
//                                 onClick={() => openPayModal(po.id)}
//                                 className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                               >
//                                 <DollarSign className="w-3.5 h-3.5" />{" "}
//                                 {paid > 0 ? "Cicil / Lunasi" : "Bayar / DP"}
//                               </button>
//                               <button
//                                 type="button"
//                                 onClick={() => setDetailDoc(po)}
//                                 className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                               >
//                                 <Eye className="w-4 h-4" />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       );
//                     })}

//                   {showPaid &&
//                     bills.map((bill) => (
//                       <tr
//                         key={`p-${bill.id}`}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                           {bill.reference_no || `PO #${bill.id}`}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
//                           {bill.contact?.name || "-"}
//                         </td>
//                         <td className="p-4 text-xs max-w-[230px]">
//                           {renderProducts(
//                             bill.items,
//                             "bg-slate-50 dark:bg-slate-700/50"
//                           )}
//                         </td>
//                         <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                           {formatDate(bill.due_date)}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                           {formatRp(bill.total)}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                           {formatRp(bill.total)}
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
//                             onClick={() => setDetailDoc(bill)}
//                             className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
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
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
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
//                         <th className="p-3 text-right">Harga Beli</th>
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
//                         <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   Riwayat Pembayaran ke Supplier (Multi-Bank)
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">Tanggal</th>
//                         <th className="p-3">Tipe</th>
//                         <th className="p-3">Rekening Pembayar</th>
//                         <th className="p-3">No. Ref</th>
//                         <th className="p-3 text-right">Nominal Keluar</th>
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
//                             <td className="p-3 text-right font-bold text-rose-600 dark:text-rose-400">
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

//       {/* MODAL BAYAR TAGIHAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Proses Pembayaran / DP Tagihan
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
//                   Pilih Penerimaan Barang (Hutang Belum Lunas)
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => handleSelectPo(e.target.value)}
//                   className="w-full border border-blue-200 dark:border-blue-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Dokumen Pengiriman --
//                   </option>
//                   {readyDeliveries.map((po) => {
//                     const rem = Math.max(
//                       0,
//                       Number(po.total) - Number(po.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={po.id} value={po.id}>
//                         [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}{" "}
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
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="DP">DP / Uang Muka</option>
//                     <option value="Cicilan">Cicilan / Termin</option>
//                     <option value="Pelunasan">Pelunasan</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Nominal Dibayar (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     Sisa hutang: {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Bayar Dari Rekening (Kas/Bank)
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Sumber Dana --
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
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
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
//                   placeholder="Cth: Transfer DP tahap 1 via Mandiri..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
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
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Bayar & Catat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseBillPage.tsx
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
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchasePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
// };
// type PurchaseDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: PurchaseItem[];
//   payments?: PurchasePayment[];
// };

// type BillCache = {
//   readyDeliveries: PurchaseDoc[];
//   bills: PurchaseDoc[];
//   banks: BankAccount[];
// };

// const CACHE_KEY = "bmp_purchase_bills_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function PurchaseBillPage() {
//   const initialCacheRef = useRef<BillCache | null>(
//     readSwrCache<BillCache>(CACHE_KEY)
//   );

//   const [readyDeliveries, setReadyDeliveries] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.readyDeliveries ?? []
//   );
//   const [bills, setBills] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.bills ?? []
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

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Form Payment
//   const [selectedPoId, setSelectedPoId] = useState("");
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
//       const res = await api.get("/purchases/bills", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: BillCache = {
//         readyDeliveries: d?.readyDeliveries ?? [],
//         bills: d?.bills ?? [],
//         banks: d?.banks ?? [],
//       };
//       setReadyDeliveries(fresh.readyDeliveries);
//       setBills(fresh.bills);
//       setBanks(fresh.banks);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data tagihan pembelian."),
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

//   const handleSelectPo = (idStr: string) => {
//     setSelectedPoId(idStr);
//     const found = readyDeliveries.find((p) => String(p.id) === idStr);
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

//   const openPayModal = (poId?: number) => {
//     if (poId) handleSelectPo(String(poId));
//     else {
//       setSelectedPoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId) return;
//     if (
//       !window.confirm(
//         `Bayar ${paymentType} sebesar ${formatRp(amount)} ke Supplier?`
//       )
//     )
//       return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/purchases/${selectedPoId}/bill`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pembayaran hutang berhasil dicatat.",
//       });
//       setShowPayModal(false);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses pembayaran hutang."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderProducts = (items: PurchaseItem[], bgClass: string) => {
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
//               <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 shrink-0">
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
//     (showUnpaid ? readyDeliveries.length : 0) + (showPaid ? bills.length : 0);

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
//             <FileText className="text-blue-600 dark:text-blue-400 w-7 h-7" />{" "}
//             Tagihan &amp; Pembayaran (Bill)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Kelola DP, cicilan multi-bank, dan pelunasan hutang ke Pemasok
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> Proses Pembayaran / DP
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "all"
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Semua{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + bills.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "unpaid"
//               ? "bg-blue-600 text-white shadow-sm"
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
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Lunas{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : bills.length}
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
//                 <th className="p-4 font-semibold">Supplier</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Tgl Lunas / Tempo</th>
//                 <th className="p-4 font-semibold text-right">Total Tagihan</th>
//                 <th className="p-4 font-semibold text-right">Sudah Dibayar</th>
//                 <th className="p-4 font-semibold text-right">Sisa Hutang</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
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
//                     Tidak ada data tagihan untuk filter ini.
//                   </td>
//                 </tr>
//               ) : (
//                 <>
//                   {showUnpaid &&
//                     readyDeliveries.map((po) => {
//                       const paid = Number(po.paid_amount ?? 0);
//                       const rem = Math.max(0, Number(po.total) - paid);
//                       return (
//                         <tr
//                           key={`u-${po.id}`}
//                           className="border-b border-slate-100 dark:border-slate-700 bg-amber-50/40 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
//                         >
//                           <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                             {po.reference_no || `PO #${po.id}`}
//                           </td>
//                           <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
//                             {po.contact?.name || "-"}
//                           </td>
//                           <td className="p-4 text-xs max-w-[230px]">
//                             {renderProducts(
//                               po.items,
//                               "bg-white/70 dark:bg-slate-700/50"
//                             )}
//                           </td>
//                           <td className="p-4 text-sm italic text-slate-400 dark:text-slate-500">
//                             {po.due_date
//                               ? `Tempo: ${formatDate(po.due_date)}`
//                               : "-"}
//                           </td>
//                           <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                             {formatRp(po.total)}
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
//                                 onClick={() => openPayModal(po.id)}
//                                 className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                               >
//                                 <DollarSign className="w-3.5 h-3.5" />{" "}
//                                 {paid > 0 ? "Cicil / Lunasi" : "Bayar / DP"}
//                               </button>
//                               <button
//                                 type="button"
//                                 onClick={() => setDetailDoc(po)}
//                                 className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                               >
//                                 <Eye className="w-4 h-4" />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       );
//                     })}

//                   {showPaid &&
//                     bills.map((bill) => (
//                       <tr
//                         key={`p-${bill.id}`}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                           {bill.reference_no || `PO #${bill.id}`}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
//                           {bill.contact?.name || "-"}
//                         </td>
//                         <td className="p-4 text-xs max-w-[230px]">
//                           {renderProducts(
//                             bill.items,
//                             "bg-slate-50 dark:bg-slate-700/50"
//                           )}
//                         </td>
//                         <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
//                           {formatDate(bill.due_date)}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-slate-800 dark:text-white text-right">
//                           {formatRp(bill.total)}
//                         </td>
//                         <td className="p-4 font-bold text-sm text-emerald-600 dark:text-emerald-400 text-right">
//                           {formatRp(bill.total)}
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
//                             onClick={() => setDetailDoc(bill)}
//                             className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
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
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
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
//                         <th className="p-3 text-right">Harga Beli</th>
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
//                         <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   Riwayat Pembayaran ke Supplier (Multi-Bank)
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">Tanggal</th>
//                         <th className="p-3">Tipe</th>
//                         <th className="p-3">Rekening Pembayar</th>
//                         <th className="p-3">No. Ref</th>
//                         <th className="p-3 text-right">Nominal Keluar</th>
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
//                             <td className="p-3 text-right font-bold text-rose-600 dark:text-rose-400">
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

//       {/* MODAL BAYAR TAGIHAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Proses Pembayaran / DP Tagihan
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
//                   Pilih Penerimaan Barang (Hutang Belum Lunas)
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => handleSelectPo(e.target.value)}
//                   className="w-full border border-blue-200 dark:border-blue-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Dokumen Pengiriman --
//                   </option>
//                   {readyDeliveries.map((po) => {
//                     const rem = Math.max(
//                       0,
//                       Number(po.total) - Number(po.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={po.id} value={po.id}>
//                         [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}{" "}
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
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="DP">DP / Uang Muka</option>
//                     <option value="Cicilan">Cicilan / Termin</option>
//                     <option value="Pelunasan">Pelunasan</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Nominal Dibayar (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     Sisa hutang: {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Bayar Dari Rekening (Kas/Bank)
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Sumber Dana --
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
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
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
//                   placeholder="Cth: Transfer DP tahap 1 via Mandiri..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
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
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Bayar & Catat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseBillPage.tsx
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
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchasePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
// };
// type PurchaseDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: PurchaseItem[];
//   payments?: PurchasePayment[];
// };

// type UnifiedBillRow = PurchaseDoc & {
//   isPaid: boolean;
//   paidCalc: number;
//   remainingCalc: number;
//   displayStatus: string;
// };

// type BillCache = {
//   readyDeliveries: PurchaseDoc[];
//   bills: PurchaseDoc[];
//   banks: BankAccount[];
// };

// type BillTextCol = "reference_no" | "supplier" | "product" | "status";
// type BillSortCol =
//   | BillTextCol
//   | "due_date"
//   | "total"
//   | "paid_amount"
//   | "remaining_amount";

// const BILL_TEXT_COLS: readonly BillTextCol[] = [
//   "reference_no",
//   "supplier",
//   "product",
//   "status",
// ];

// const BILL_COL_LABELS: Record<BillSortCol, string> = {
//   reference_no: "No. Referensi",
//   supplier: "Supplier",
//   product: "Produk",
//   due_date: "Tgl Lunas / Tempo",
//   total: "Total Tagihan",
//   paid_amount: "Sudah Dibayar",
//   remaining_amount: "Sisa Hutang",
//   status: "Status",
// };

// const CACHE_KEY = "bmp_purchase_bills_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: PurchaseItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseBillPage() {
//   const initialCacheRef = useRef<BillCache | null>(
//     readSwrCache<BillCache>(CACHE_KEY)
//   );

//   const [readyDeliveries, setReadyDeliveries] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.readyDeliveries ?? []
//   );
//   const [bills, setBills] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.bills ?? []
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
//   } = useTableColumnControls<BillTextCol, BillSortCol>(BILL_TEXT_COLS);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Form Payment
//   const [selectedPoId, setSelectedPoId] = useState("");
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
//       const res = await api.get("/purchases/bills", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: BillCache = {
//         readyDeliveries: d?.readyDeliveries ?? [],
//         bills: d?.bills ?? [],
//         banks: d?.banks ?? [],
//       };
//       setReadyDeliveries(fresh.readyDeliveries);
//       setBills(fresh.bills);
//       setBanks(fresh.banks);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data tagihan pembelian."),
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

//   // Gabungkan data sesuai tab filter aktif untuk pencarian & sortir 0ms
//   const unifiedRows = useMemo<UnifiedBillRow[]>(() => {
//     const out: UnifiedBillRow[] = [];

//     if (filter === "all" || filter === "unpaid") {
//       for (const po of readyDeliveries) {
//         const paid = Number(po.paid_amount ?? 0);
//         const rem = Math.max(0, Number(po.total) - paid);
//         out.push({
//           ...po,
//           isPaid: false,
//           paidCalc: paid,
//           remainingCalc: rem,
//           displayStatus: paid > 0 ? "Dibayar Sebagian" : "Belum Dibayar",
//         });
//       }
//     }

//     if (filter === "all" || filter === "paid") {
//       for (const bill of bills) {
//         const totalNum = Number(bill.total);
//         out.push({
//           ...bill,
//           isPaid: true,
//           paidCalc: totalNum,
//           remainingCalc: 0,
//           displayStatus: "Lunas",
//         });
//       }
//     }

//     return out;
//   }, [filter, readyDeliveries, bills]);

//   const extractTextCol = useCallback(
//     (row: UnifiedBillRow, col: BillTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return row.reference_no || `PO #${row.id}`;
//         case "supplier":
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
//     () => collectFirstLetters(unifiedRows, BILL_TEXT_COLS, extractTextCol),
//     [unifiedRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = unifiedRows.filter((row) => {
//       const refLabel = row.reference_no || `PO #${row.id}`;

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
//       if (!matchesTextColumnFilter(row.contact?.name, columnFilters.supplier))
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

//   const handleSelectPo = (idStr: string) => {
//     setSelectedPoId(idStr);
//     const found = readyDeliveries.find((p) => String(p.id) === idStr);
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

//   const openPayModal = (poId?: number) => {
//     if (poId) handleSelectPo(String(poId));
//     else {
//       setSelectedPoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId) return;
//     if (
//       !window.confirm(
//         `Bayar ${paymentType} sebesar ${formatRp(amount)} ke Supplier?`
//       )
//     )
//       return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/purchases/${selectedPoId}/bill`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pembayaran hutang berhasil dicatat.",
//       });
//       setShowPayModal(false);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses pembayaran hutang."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderProducts = (items: PurchaseItem[], bgClass: string) => {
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
//               <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 shrink-0">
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
//             <FileText className="text-blue-600 dark:text-blue-400 w-7 h-7" />{" "}
//             Tagihan &amp; Pembayaran (Bill)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Kelola DP, cicilan multi-bank, dan pelunasan hutang ke Pemasok
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> Proses Pembayaran / DP
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "all"
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Semua{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + bills.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "unpaid"
//               ? "bg-blue-600 text-white shadow-sm"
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
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           Lunas{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : bills.length}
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
//               placeholder="Cari no. referensi, supplier, produk, atau status pembayaran (real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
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
//                 {BILL_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                     >
//                       {BILL_COL_LABELS[col]}:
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
//                     Urut: {BILL_COL_LABELS[sortConfig.key]} (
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
//                     label="Sisa Hutang"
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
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
//                       ? "Tidak ada data tagihan yang cocok dengan pencarian atau filter."
//                       : "Tidak ada data tagihan untuk filter ini."}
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
//                         {row.reference_no || `PO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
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
//                             className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" />{" "}
//                             {row.paidCalc > 0 ? "Cicil / Lunasi" : "Bayar / DP"}
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(row)}
//                             className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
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
//                         {row.reference_no || `PO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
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
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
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
//         columnLabels={BILL_COL_LABELS}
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
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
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
//                         <th className="p-3 text-right">Harga Beli</th>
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
//                         <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   Riwayat Pembayaran ke Supplier (Multi-Bank)
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">Tanggal</th>
//                         <th className="p-3">Tipe</th>
//                         <th className="p-3">Rekening Pembayar</th>
//                         <th className="p-3">No. Ref</th>
//                         <th className="p-3 text-right">Nominal Keluar</th>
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
//                             <td className="p-3 text-right font-bold text-rose-600 dark:text-rose-400">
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

//       {/* MODAL BAYAR TAGIHAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Proses Pembayaran / DP Tagihan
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
//                   Pilih Penerimaan Barang (Hutang Belum Lunas)
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => handleSelectPo(e.target.value)}
//                   className="w-full border border-blue-200 dark:border-blue-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Dokumen Pengiriman --
//                   </option>
//                   {readyDeliveries.map((po) => {
//                     const rem = Math.max(
//                       0,
//                       Number(po.total) - Number(po.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={po.id} value={po.id}>
//                         [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}{" "}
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
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="DP">DP / Uang Muka</option>
//                     <option value="Cicilan">Cicilan / Termin</option>
//                     <option value="Pelunasan">Pelunasan</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Nominal Dibayar (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     Sisa hutang: {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Bayar Dari Rekening (Kas/Bank)
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Sumber Dana --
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
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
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
//                   placeholder="Cth: Transfer DP tahap 1 via Mandiri..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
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
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Bayar & Catat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseBillPage.tsx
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
//   Edit,
//   Trash2,
//   Save,
//   Calendar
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
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchasePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
//   notes?: string | null;
// };
// type PurchaseDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: PurchaseItem[];
//   payments?: PurchasePayment[];
//   notes?: string | null;
// };

// type UnifiedBillRow = PurchaseDoc & {
//   isPaid: boolean;
//   paidCalc: number;
//   remainingCalc: number;
//   displayStatus: string;
// };

// type BillCache = {
//   readyDeliveries: PurchaseDoc[];
//   bills: PurchaseDoc[];
//   banks: BankAccount[];
// };

// type BillTextCol = "reference_no" | "supplier" | "product" | "status";
// type BillSortCol =
//   | BillTextCol
//   | "due_date"
//   | "total"
//   | "paid_amount"
//   | "remaining_amount";

// const BILL_TEXT_COLS: readonly BillTextCol[] = [
//   "reference_no",
//   "supplier",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_purchase_bills_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: PurchaseItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseBillPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";
//   // const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const colLabels = useMemo<Record<BillSortCol, string>>(
//     () => ({
//       reference_no: t("purchaseBill.colRefNo"),
//       supplier: t("purchaseBill.colSupplier"),
//       product: t("purchaseOrder.colProduct"),
//       due_date: t("purchaseBill.colPaidDueDate"),
//       total: t("purchaseBill.colTotalBill"),
//       paid_amount: t("purchaseBill.colPaidAmount"),
//       remaining_amount: t("purchaseBill.colRemaining"),
//       status: t("purchaseBill.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<BillCache | null>(
//     readSwrCache<BillCache>(CACHE_KEY)
//   );

//   const [readyDeliveries, setReadyDeliveries] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.readyDeliveries ?? []
//   );
//   const [bills, setBills] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.bills ?? []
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
//   } = useTableColumnControls<BillTextCol, BillSortCol>(BILL_TEXT_COLS);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Modal Edit Jatuh Tempo & Catatan Tagihan
//   const [editBillTarget, setEditBillTarget] = useState<PurchaseDoc | null>(null);
//   const [editBillDueDate, setEditBillDueDate] = useState(todayStr());
//   const [editBillNotes, setEditBillNotes] = useState("");

//   // Modal Edit Pembayaran Hutang
//   const [editPayTarget, setEditPayTarget] = useState<{
//     purchase: PurchaseDoc;
//     payment: PurchasePayment;
//   } | null>(null);
//   const [editPayDate, setEditPayDate] = useState(todayStr());
//   const [editPayType, setEditPayType] = useState<"DP" | "Cicilan" | "Pelunasan">("Pelunasan");
//   const [editPayAccount, setEditPayAccount] = useState("");
//   const [editPayAmount, setEditPayAmount] = useState<number>(0);
//   const [editPayNotes, setEditPayNotes] = useState("");

//   // Form Payment
//   const [selectedPoId, setSelectedPoId] = useState("");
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
//         const res = await api.get("/purchases/bills", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: BillCache = {
//           readyDeliveries: d?.readyDeliveries ?? [],
//           bills: d?.bills ?? [],
//           banks: d?.banks ?? [],
//         };
//         setReadyDeliveries(fresh.readyDeliveries);
//         setBills(fresh.bills);
//         setBanks(fresh.banks);
//         writeSwrCache(CACHE_KEY, fresh);
//         setDetailDoc((prev) => {
//           if (!prev) return prev;
//           const allDocs = [...fresh.readyDeliveries, ...fresh.bills];
//           return allDocs.find((item) => item.id === prev.id) ?? null;
//         });
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("purchaseBill.errLoad")),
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

//   // Gabungkan data sesuai tab filter aktif untuk pencarian & sortir 0ms
//   const unifiedRows = useMemo<UnifiedBillRow[]>(() => {
//     const out: UnifiedBillRow[] = [];

//     if (filter === "all" || filter === "unpaid") {
//       for (const po of readyDeliveries) {
//         const paid = Number(po.paid_amount ?? 0);
//         const rem = Math.max(0, Number(po.total) - paid);
//         out.push({
//           ...po,
//           isPaid: false,
//           paidCalc: paid,
//           remainingCalc: rem,
//           displayStatus:
//             paid > 0
//               ? t("purchaseBill.statusPartial")
//               : t("purchaseBill.statusUnpaid"),
//         });
//       }
//     }

//     if (filter === "all" || filter === "paid") {
//       for (const bill of bills) {
//         const totalNum = Number(bill.total);
//         out.push({
//           ...bill,
//           isPaid: true,
//           paidCalc: totalNum,
//           remainingCalc: 0,
//           displayStatus: t("purchaseBill.statusPaid"),
//         });
//       }
//     }

//     return out;
//   }, [filter, readyDeliveries, bills, t]);

//   const extractTextCol = useCallback(
//     (row: UnifiedBillRow, col: BillTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return row.reference_no || `PO #${row.id}`;
//         case "supplier":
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
//     () => collectFirstLetters(unifiedRows, BILL_TEXT_COLS, extractTextCol),
//     [unifiedRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = unifiedRows.filter((row) => {
//       const targetDate = (row.due_date || "").slice(0, 10);
//       if (startDate && (!targetDate || targetDate < startDate)) return false;
//       if (endDate && (!targetDate || targetDate > endDate)) return false;

//       const refLabel = row.reference_no || `PO #${row.id}`;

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
//       if (!matchesTextColumnFilter(row.contact?.name, columnFilters.supplier))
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

//   const handleSelectPo = (idStr: string) => {
//     setSelectedPoId(idStr);
//     const found = readyDeliveries.find((p) => String(p.id) === idStr);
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

//   const openPayModal = (poId?: number) => {
//     if (poId) handleSelectPo(String(poId));
//     else {
//       setSelectedPoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const getPaymentTypeLabel = (type: string) => {
//     if (type === "DP") return t("purchaseBill.payTypeDp");
//     if (type === "Cicilan") return t("purchaseBill.payTypeInstallment");
//     if (type === "Pelunasan") return t("purchaseBill.payTypeFull");
//     return type;
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId) return;
//     if (
//       !window.confirm(
//         t("purchaseBill.confirmPayType", {
//           type: getPaymentTypeLabel(paymentType),
//           amount: formatRp(amount),
//         })
//       )
//     )
//       return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/purchases/${selectedPoId}/bill`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseBill.paySuccess"),
//       });
//       setShowPayModal(false);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("purchaseBill.errPayment")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditBillModal = (doc: PurchaseDoc) => {
//     setEditBillTarget(doc);
//     setEditBillDueDate(
//       doc.due_date ? doc.due_date.split("T")[0] : todayStr()
//     );
//     setEditBillNotes(doc.notes || "");
//   };

//   const handleEditBillSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editBillTarget) return;
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.put(`/purchases/${editBillTarget.id}`, {
//         due_date: editBillDueDate,
//         notes: editBillNotes.trim(),
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Tagihan pembelian berhasil diperbarui.",
//       });
//       setEditBillTarget(null);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memperbarui tagihan pembelian."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteBill = async (doc: PurchaseDoc) => {
//     const refLabel = doc.reference_no || `PO #${doc.id}`;
//     if (!window.confirm(t("purchaseBill.confirmDeleteBill", { ref: refLabel }))) {
//       return;
//     }
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/purchases/${doc.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Dokumen tagihan berhasil dihapus.",
//       });
//       if (detailDoc?.id === doc.id) setDetailDoc(null);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, "Gagal menghapus dokumen tagihan.");
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditPayModal = (purchase: PurchaseDoc, payment: PurchasePayment) => {
//     setEditPayTarget({ purchase, payment });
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
//         `/purchases/payments/${editPayTarget.payment.id}`,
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
//         msg: res.data?.message || "Pembayaran hutang berhasil diperbarui.",
//       });
//       setEditPayTarget(null);
//       clearSwrCacheByPrefix("bmp_purchase_");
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

//   const handleDeletePayment = async (pay: PurchasePayment) => {
//     if (
//       !window.confirm(
//         t("purchaseBill.confirmDeletePay", {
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
//       const res = await api.delete(`/purchases/payments/${pay.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Pembayaran berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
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

//   const renderProducts = (items: PurchaseItem[], bgClass: string) => {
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
//               <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 shrink-0">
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
//               ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
//               : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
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
//             <FileText className="text-blue-600 dark:text-blue-400 w-7 h-7" />{" "}
//             {t("purchaseBill.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("purchaseBill.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> {t("purchaseBill.processDpBtn")}
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           onClick={() => setFilter("all")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${filter === "all"
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//             }`}
//         >
//           {t("purchaseBill.filterAll")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + bills.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${filter === "unpaid"
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//             }`}
//         >
//           {t("purchaseBill.filterUnpaidDp")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
//             {loading ? "..." : readyDeliveries.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${filter === "paid"
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//             }`}
//         >
//           {t("purchaseBill.filterPaid")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : bills.length}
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
//               placeholder={t("purchaseBill.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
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
//               <Calendar className="w-4 h-4 text-blue-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 dark:[color-scheme:dark]"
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
//               placeholder={t("purchaseBill.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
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
//               {t("purchaseBill.docUnit")}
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
//                 {BILL_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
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
//                   {t("purchaseBill.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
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
//                       ? t("purchaseBill.emptyFiltered")
//                       : t("purchaseBill.empty")}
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
//                       <td className="p-4 font-bold text-sm text-slate-800 dark:text-white">
//                         {row.reference_no || `PO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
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
//                           ? `${t("purchaseBill.duePrefix")} ${formatDate(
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
//                         <span
//                           className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${row.paidCalc > 0
//                               ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40"
//                               : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40"
//                             }`}
//                         >
//                           {row.displayStatus}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => openPayModal(row.id)}
//                             className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" />{" "}
//                             {row.paidCalc > 0
//                               ? t("purchaseBill.payPartialBtn")
//                               : t("purchaseBill.payDpBtn")}
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(row)}
//                             className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => openEditBillModal(row)}
//                             title={t("purchaseBill.editTitle")}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteBill(row)}
//                             title={t("purchaseBill.deleteTitle")}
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
//                         {row.reference_no || `PO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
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
//                           {t("purchaseBill.statusPaid")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(row)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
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
//         {!loading && (
//           <PaginationBar
//             currentPage={safePage}
//             totalItems={displayedRows.length}
//             pageSize={pageSize}
//             itemUnit={t("purchaseBill.docUnit")}
//             accent="blue"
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
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseBill.modalDetailTitle")}{" "}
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
//                   {t("purchaseBill.itemsSection")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3">{t("purchaseOrder.colProduct")}</th>
//                         <th className="p-3 text-center">
//                           {t("purchaseOrder.colQty")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("purchaseOrder.colBuyPrice")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("purchaseOrder.discountShort")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("purchaseOrder.colSubtotal")}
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
//                           {t("purchaseOrder.grandTotalAll")}
//                         </th>
//                         <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("purchaseBill.paymentHistoryTitle")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">{t("purchaseOrder.colDate")}</th>
//                         <th className="p-3">{t("purchaseBill.colPayType")}</th>
//                         <th className="p-3">{t("purchaseBill.colPayBank")}</th>
//                         <th className="p-3">{t("purchaseBill.colPayRef")}</th>
//                         <th className="p-3 text-right">
//                           {t("purchaseBill.colAmountOut")}
//                         </th>
//                         <th className="p-3 text-center">
//                           {t("purchaseBill.colAction")}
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
//                             <td className="p-3 text-right font-bold text-rose-600 dark:text-rose-400">
//                               {formatRp(pay.amount)}
//                             </td>
//                             <td className="p-3 text-center">
//                               <div className="flex items-center justify-center gap-1">
//                                 <button
//                                   type="button"
//                                   onClick={() => openEditPayModal(detailDoc, pay)}
//                                   title={t("purchaseBill.editPayTitle")}
//                                   className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-1.5 rounded-lg transition-colors"
//                                 >
//                                   <Edit className="w-3.5 h-3.5" />
//                                 </button>
//                                 <button
//                                   type="button"
//                                   disabled={submitting}
//                                   onClick={() => handleDeletePayment(pay)}
//                                   title={t("purchaseBill.deletePayTitle")}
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
//                             {t("purchaseBill.emptyPayments")}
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

//       {/* MODAL BAYAR TAGIHAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseBill.modalPayDpTitle")}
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
//                   {t("purchaseBill.selectReceiptLabel")}
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => handleSelectPo(e.target.value)}
//                   className="w-full border border-blue-200 dark:border-blue-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option value="" disabled>
//                     {t("purchaseBill.selectReceiptPlaceholder")}
//                   </option>
//                   {readyDeliveries.map((po) => {
//                     const rem = Math.max(
//                       0,
//                       Number(po.total) - Number(po.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={po.id} value={po.id}>
//                         [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}{" "}
//                         - {t("purchaseBill.remainingHint")} {formatRp(rem)}
//                       </option>
//                     );
//                   })}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("purchaseBill.payTypeLabel")}
//                   </label>
//                   <select
//                     value={paymentType}
//                     onChange={(e) =>
//                       setPaymentType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="DP">{t("purchaseBill.payTypeDp")}</option>
//                     <option value="Cicilan">
//                       {t("purchaseBill.payTypeInstallment")}
//                     </option>
//                     <option value="Pelunasan">
//                       {t("purchaseBill.payTypeFull")}
//                     </option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("purchaseBill.amountPaidLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     {t("purchaseBill.remainingHint")} {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("purchaseBill.payFromLabel")}
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       {t("purchaseBill.payFromPlaceholder")}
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
//                     {t("purchaseBill.payDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseBill.notesOptional")}
//                 </label>
//                 <input
//                   type="text"
//                   value={paymentNotes}
//                   onChange={(e) => setPaymentNotes(e.target.value)}
//                   placeholder={t("purchaseBill.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("purchaseOrder.saving")
//                     : t("purchaseBill.payJournalBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//       {/* MODAL EDIT JATUH TEMPO & CATATAN TAGIHAN */}
//       {editBillTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setEditBillTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                   <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
//                   {t("purchaseBill.modalEditBillTitle")}
//                 </h3>
//                 <p className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 mt-0.5">
//                   {editBillTarget.reference_no || `PO #${editBillTarget.id}`} •{" "}
//                   {editBillTarget.contact?.name}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setEditBillTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleEditBillSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseOrder.colDueDate")}
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={editBillDueDate}
//                   onChange={(e) => setEditBillDueDate(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseBill.notesOptional")}
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={editBillNotes}
//                   onChange={(e) => setEditBillNotes(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditBillTarget(null)}
//                   className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("purchaseOrder.saving")
//                     : t("purchaseBill.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//       {/* MODAL EDIT PEMBAYARAN HUTANG */}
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
//                   {t("purchaseBill.modalEditPayTitle")}
//                 </h3>
//                 <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
//                   {editPayTarget.purchase.reference_no ||
//                     `PO #${editPayTarget.purchase.id}`}{" "}
//                   • {editPayTarget.payment.reference_no || `#${editPayTarget.payment.id}`}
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
//                     {t("purchaseBill.payTypeLabel")}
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
//                     <option value="DP">{t("purchaseBill.payTypeDp")}</option>
//                     <option value="Cicilan">
//                       {t("purchaseBill.payTypeInstallment")}
//                     </option>
//                     <option value="Pelunasan">
//                       {t("purchaseBill.payTypeFull")}
//                     </option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("purchaseBill.amountPaidLabel")}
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
//                     {t("purchaseBill.payFromLabel")}
//                   </label>
//                   <select
//                     required
//                     value={editPayAccount}
//                     onChange={(e) => setEditPayAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       {t("purchaseBill.payFromPlaceholder")}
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
//                     {t("purchaseBill.payDateLabel")}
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
//                   {t("purchaseBill.notesOptional")}
//                 </label>
//                 <input
//                   type="text"
//                   value={editPayNotes}
//                   onChange={(e) => setEditPayNotes(e.target.value)}
//                   placeholder={t("purchaseBill.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditPayTarget(null)}
//                   className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("purchaseOrder.saving")
//                     : t("purchaseBill.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseBillPage.tsx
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
//   Edit,
//   Trash2,
//   Save,
//   Calendar,
//   Printer,
//   Download,
//   ChevronDown,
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
// type PurchaseItem = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount?: number;
//   sub_total: number;
//   product?: { name: string; unit?: string };
// };
// type PurchasePayment = {
//   id: number;
//   date: string;
//   payment_type: string;
//   payment_account_code: string;
//   amount: number;
//   reference_no?: string;
//   payment_account?: { name: string };
//   notes?: string | null;
// };
// type PurchaseDoc = {
//   id: number;
//   reference_no?: string | null;
//   due_date?: string | null;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items: PurchaseItem[];
//   payments?: PurchasePayment[];
//   notes?: string | null;
// };

// type UnifiedBillRow = PurchaseDoc & {
//   isPaid: boolean;
//   paidCalc: number;
//   remainingCalc: number;
//   displayStatus: string;
// };

// type BillCache = {
//   readyDeliveries: PurchaseDoc[];
//   bills: PurchaseDoc[];
//   banks: BankAccount[];
// };

// type BillTextCol = "reference_no" | "supplier" | "product" | "status";
// type BillSortCol =
//   | BillTextCol
//   | "due_date"
//   | "total"
//   | "paid_amount"
//   | "remaining_amount";

// const BILL_TEXT_COLS: readonly BillTextCol[] = [
//   "reference_no",
//   "supplier",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_purchase_bills_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: PurchaseItem[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItem[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseBillPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const colLabels = useMemo<Record<BillSortCol, string>>(
//     () => ({
//       reference_no: t("purchaseBill.colRefNo"),
//       supplier: t("purchaseBill.colSupplier"),
//       product: t("purchaseOrder.colProduct"),
//       due_date: t("purchaseBill.colPaidDueDate"),
//       total: t("purchaseBill.colTotalBill"),
//       paid_amount: t("purchaseBill.colPaidAmount"),
//       remaining_amount: t("purchaseBill.colRemaining"),
//       status: t("purchaseBill.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<BillCache | null>(
//     readSwrCache<BillCache>(CACHE_KEY)
//   );
//   const skipNextFinanceEventRef = useRef(false);

//   const [readyDeliveries, setReadyDeliveries] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.readyDeliveries ?? []
//   );
//   const [bills, setBills] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.bills ?? []
//   );
//   const [banks, setBanks] = useState<BankAccount[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);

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
//   } = useTableColumnControls<BillTextCol, BillSortCol>(BILL_TEXT_COLS);

//   const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
//   const [showPayModal, setShowPayModal] = useState(false);

//   // Modal Edit Jatuh Tempo & Catatan Tagihan
//   const [editBillTarget, setEditBillTarget] = useState<PurchaseDoc | null>(
//     null
//   );
//   const [editBillDueDate, setEditBillDueDate] = useState(todayStr());
//   const [editBillNotes, setEditBillNotes] = useState("");

//   // Modal Edit Pembayaran Hutang
//   const [editPayTarget, setEditPayTarget] = useState<{
//     purchase: PurchaseDoc;
//     payment: PurchasePayment;
//   } | null>(null);
//   const [editPayDate, setEditPayDate] = useState(todayStr());
//   const [editPayType, setEditPayType] = useState<
//     "DP" | "Cicilan" | "Pelunasan"
//   >("Pelunasan");
//   const [editPayAccount, setEditPayAccount] = useState("");
//   const [editPayAmount, setEditPayAmount] = useState<number>(0);
//   const [editPayNotes, setEditPayNotes] = useState("");

//   // Form Payment
//   const [selectedPoId, setSelectedPoId] = useState("");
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
//         const res = await api.get("/purchases/bills", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: BillCache = {
//           readyDeliveries: d?.readyDeliveries ?? [],
//           bills: d?.bills ?? [],
//           banks: d?.banks ?? [],
//         };
//         setReadyDeliveries(fresh.readyDeliveries);
//         setBills(fresh.bills);
//         setBanks(fresh.banks);
//         writeSwrCache(CACHE_KEY, fresh);
//         setDetailDoc((prev) => {
//           if (!prev) return prev;
//           const allDocs = [...fresh.readyDeliveries, ...fresh.bills];
//           return allDocs.find((item) => item.id === prev.id) ?? null;
//         });
//       } catch (err) {
//         void swalError(extractApiError(err, t("purchaseBill.errLoad")), {
//           isEn,
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t, isEn]
//   );

//   useEffect(() => {
//     void fetchData(false);
//     const handleUpdated = () => {
//       if (skipNextFinanceEventRef.current) {
//         skipNextFinanceEventRef.current = false;
//         return;
//       }
//       void fetchData(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchData]);

//   // Gabungkan data sesuai tab filter aktif untuk pencarian & sortir 0ms
//   const unifiedRows = useMemo<UnifiedBillRow[]>(() => {
//     const out: UnifiedBillRow[] = [];

//     if (filter === "all" || filter === "unpaid") {
//       for (const po of readyDeliveries) {
//         const paid = Number(po.paid_amount ?? 0);
//         const rem = Math.max(0, Number(po.total) - paid);
//         out.push({
//           ...po,
//           isPaid: false,
//           paidCalc: paid,
//           remainingCalc: rem,
//           displayStatus:
//             paid > 0
//               ? t("purchaseBill.statusPartial")
//               : t("purchaseBill.statusUnpaid"),
//         });
//       }
//     }

//     if (filter === "all" || filter === "paid") {
//       for (const bill of bills) {
//         const totalNum = Number(bill.total);
//         out.push({
//           ...bill,
//           isPaid: true,
//           paidCalc: totalNum,
//           remainingCalc: 0,
//           displayStatus: t("purchaseBill.statusPaid"),
//         });
//       }
//     }

//     return out;
//   }, [filter, readyDeliveries, bills, t]);

//   const extractTextCol = useCallback(
//     (row: UnifiedBillRow, col: BillTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return row.reference_no || `PO #${row.id}`;
//         case "supplier":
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
//     () => collectFirstLetters(unifiedRows, BILL_TEXT_COLS, extractTextCol),
//     [unifiedRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = unifiedRows.filter((row) => {
//       const targetDate = (row.due_date || "").slice(0, 10);
//       if (startDate && (!targetDate || targetDate < startDate)) return false;
//       if (endDate && (!targetDate || targetDate > endDate)) return false;

//       const refLabel = row.reference_no || `PO #${row.id}`;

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
//       if (!matchesTextColumnFilter(row.contact?.name, columnFilters.supplier))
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

//   const handleExportData = (format: "excel" | "pdf") => {
//     if (displayedRows.length === 0) {
//       void swalInfo(
//         isEn
//           ? "No Purchase Bill data to export."
//           : "Tidak ada data Tagihan Pembelian untuk diekspor.",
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
//         ? t("purchaseBill.filterUnpaidDp")
//         : filter === "paid"
//         ? t("purchaseBill.filterPaid")
//         : t("purchaseBill.filterAll");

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
//         ? "PURCHASE BILLS & PAYABLES REPORT"
//         : "LAPORAN TAGIHAN PEMBELIAN & HUTANG USAHA",
//       filenamePrefix: `Tagihan_Pembelian_${filter}`,
//       periodLabel,
//       printDate,
//       lang: (isEn ? "en" : "id") as "id" | "en",
//       accentColor: "#2563eb",
//       orientation: "landscape" as const,
//       isFiltered: hasAnyFilterOrSort || filter !== "all",
//       filteredNote: isEn
//         ? `Exported ${displayedRows.length} of ${
//             readyDeliveries.length + bills.length
//           } bills based on active filters.`
//         : `Mengekspor ${displayedRows.length} dari ${
//             readyDeliveries.length + bills.length
//           } tagihan sesuai filter aktif.`,
//       emptyText: t("purchaseBill.empty"),
//       columns: [
//         { header: "No.", width: "34px", align: "center" as const },
//         {
//           header: colLabels.reference_no,
//           width: "125px",
//           align: "center" as const,
//         },
//         { header: colLabels.supplier, width: "145px", align: "left" as const },
//         { header: colLabels.product, align: "left" as const },
//         {
//           header: colLabels.due_date,
//           width: "90px",
//           align: "center" as const,
//         },
//         { header: colLabels.total, width: "115px", align: "right" as const },
//         {
//           header: colLabels.paid_amount,
//           width: "110px",
//           align: "right" as const,
//         },
//         {
//           header: colLabels.remaining_amount,
//           width: "115px",
//           align: "right" as const,
//         },
//         { header: colLabels.status, width: "100px", align: "center" as const },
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
//             text: row.reference_no || `PO #${row.id}`,
//             align: "center" as const,
//             bold: true,
//             mono: true,
//             asText: true,
//           },
//           { text: row.contact?.name || "-", bold: true },
//           { html: itemsHtml },
//           {
//             text: formatDate(row.due_date),
//             align: "center" as const,
//             nowrap: true,
//           },
//           {
//             text: formatRp(row.total),
//             align: "right" as const,
//             bold: true,
//             nowrap: true,
//           },
//           {
//             text: formatRp(row.paidCalc),
//             align: "right" as const,
//             nowrap: true,
//           },
//           {
//             text: formatRp(row.remainingCalc),
//             align: "right" as const,
//             bold: true,
//             nowrap: true,
//           },
//           { text: row.displayStatus, align: "center" as const, bold: true },
//         ];
//       }),
//       footerCells: [
//         {
//           colSpan: 5,
//           text: isEn
//             ? `GRAND TOTAL (${displayedRows.length} Bills)`
//             : `TOTAL KESELURUHAN (${displayedRows.length} Tagihan)`,
//           align: "right" as const,
//         },
//         { colSpan: 1, text: formatRp(totalBillSum), align: "right" as const },
//         { colSpan: 1, text: formatRp(totalPaidSum), align: "right" as const },
//         { colSpan: 1, text: formatRp(totalRemSum), align: "right" as const },
//         { colSpan: 1, text: "-", align: "center" as const },
//       ],
//     };

//     if (format === "excel") {
//       exportTableToExcel(config);
//       void swalSuccess(
//         isEn
//           ? "Purchase Bills Excel file downloaded."
//           : "File Excel Tagihan Pembelian berhasil diunduh.",
//         { isEn }
//       );
//     } else {
//       exportTableToPdf(config);
//     }
//   };

//   const handleSelectPo = (idStr: string) => {
//     setSelectedPoId(idStr);
//     const found = readyDeliveries.find((p) => String(p.id) === idStr);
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

//   const openPayModal = (poId?: number) => {
//     if (poId) handleSelectPo(String(poId));
//     else {
//       setSelectedPoId("");
//       setRemainingHint(0);
//       setAmount(0);
//     }
//     setPaymentDate(todayStr());
//     setPaymentNotes("");
//     setShowPayModal(true);
//   };

//   const getPaymentTypeLabel = (type: string) => {
//     if (type === "DP") return t("purchaseBill.payTypeDp");
//     if (type === "Cicilan") return t("purchaseBill.payTypeInstallment");
//     if (type === "Pelunasan") return t("purchaseBill.payTypeFull");
//     return type;
//   };

//   const handlePaySubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId) return;

//     const confirmed = await swalConfirm({
//       icon: "question",
//       variant: "primary",
//       title: isEn ? "Confirm Bill Payment?" : "Konfirmasi Pembayaran Hutang?",
//       text: t("purchaseBill.confirmPayType", {
//         type: getPaymentTypeLabel(paymentType),
//         amount: formatRp(amount),
//       }),
//       isEn,
//     });
//     if (!confirmed) return;

//     setSubmitting(true);
//     try {
//       const res = await api.post(`/purchases/${selectedPoId}/bill`, {
//         due_date: paymentDate,
//         payment_account: paymentAccount,
//         amount,
//         payment_type: paymentType,
//         payment_notes: paymentNotes,
//       });
//       setShowPayModal(false);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       skipNextFinanceEventRef.current = true;
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(res.data?.message || t("purchaseBill.paySuccess"), {
//         isEn,
//       });
//     } catch (err) {
//       void swalError(extractApiError(err, t("purchaseBill.errPayment")), {
//         isEn,
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditBillModal = (doc: PurchaseDoc) => {
//     setEditBillTarget(doc);
//     setEditBillDueDate(doc.due_date ? doc.due_date.split("T")[0] : todayStr());
//     setEditBillNotes(doc.notes || "");
//   };

//   const handleEditBillSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editBillTarget) return;
//     setSubmitting(true);
//     try {
//       const res = await api.put(`/purchases/${editBillTarget.id}`, {
//         due_date: editBillDueDate,
//         notes: editBillNotes.trim(),
//       });
//       setEditBillTarget(null);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       skipNextFinanceEventRef.current = true;
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(
//         res.data?.message ||
//           (isEn
//             ? "Purchase bill updated successfully."
//             : "Tagihan pembelian berhasil diperbarui."),
//         { isEn }
//       );
//     } catch (err) {
//       void swalError(
//         extractApiError(
//           err,
//           isEn
//             ? "Failed to update purchase bill."
//             : "Gagal memperbarui tagihan pembelian."
//         ),
//         { isEn }
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteBill = async (doc: PurchaseDoc) => {
//     const refLabel = doc.reference_no || `PO #${doc.id}`;
//     const confirmed = await swalConfirmDelete({
//       title: isEn ? "Delete Purchase Bill?" : "Hapus Tagihan Pembelian?",
//       text: t("purchaseBill.confirmDeleteBill", { ref: refLabel }),
//       isEn,
//     });
//     if (!confirmed) return;

//     setSubmitting(true);
//     try {
//       const res = await api.delete(`/purchases/${doc.id}`);
//       if (detailDoc?.id === doc.id) setDetailDoc(null);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       skipNextFinanceEventRef.current = true;
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(
//         res.data?.message ||
//           (isEn
//             ? "Purchase bill deleted successfully."
//             : "Dokumen tagihan berhasil dihapus."),
//         { isEn }
//       );
//     } catch (err) {
//       void swalError(
//         extractApiError(
//           err,
//           isEn
//             ? "Failed to delete purchase bill."
//             : "Gagal menghapus dokumen tagihan."
//         ),
//         { isEn }
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditPayModal = (
//     purchase: PurchaseDoc,
//     payment: PurchasePayment
//   ) => {
//     setEditPayTarget({ purchase, payment });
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
//         `/purchases/payments/${editPayTarget.payment.id}`,
//         {
//           date: editPayDate,
//           payment_account: editPayAccount,
//           amount: editPayAmount,
//           payment_type: editPayType,
//           notes: editPayNotes.trim() || null,
//         }
//       );
//       setEditPayTarget(null);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(true);
//       skipNextFinanceEventRef.current = true;
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(
//         res.data?.message ||
//           (isEn
//             ? "Payment updated successfully."
//             : "Pembayaran hutang berhasil diperbarui."),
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

//   const handleDeletePayment = async (pay: PurchasePayment) => {
//     const confirmed = await swalConfirmDelete({
//       title: isEn ? "Delete Payment?" : "Hapus Pembayaran?",
//       text: t("purchaseBill.confirmDeletePay", {
//         amount: formatRp(pay.amount),
//         ref: pay.reference_no || `#${pay.id}`,
//       }),
//       isEn,
//     });
//     if (!confirmed) return;

//     setSubmitting(true);
//     try {
//       const res = await api.delete(`/purchases/payments/${pay.id}`);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(true);
//       skipNextFinanceEventRef.current = true;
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

//   const renderProducts = (items: PurchaseItem[], bgClass: string) => {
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
//               <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 shrink-0">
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
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <FileText className="text-blue-600 dark:text-blue-400 w-7 h-7" />{" "}
//             {t("purchaseBill.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("purchaseBill.subtitle")}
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
//                   <Printer className="w-4 h-4 text-blue-600" />
//                   {isEn ? "Print / Save PDF" : "Cetak / Simpan PDF"}
//                 </button>
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() => openPayModal()}
//             className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <PlusCircle className="w-4 h-4" /> {t("purchaseBill.processDpBtn")}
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
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("purchaseBill.filterAll")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
//             {loading ? "..." : readyDeliveries.length + bills.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("unpaid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "unpaid"
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("purchaseBill.filterUnpaidDp")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
//             {loading ? "..." : readyDeliveries.length}
//           </span>
//         </button>
//         <button
//           type="button"
//           onClick={() => setFilter("paid")}
//           className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//             filter === "paid"
//               ? "bg-blue-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
//           }`}
//         >
//           {t("purchaseBill.filterPaid")}{" "}
//           <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
//             {loading ? "..." : bills.length}
//           </span>
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
//           {/* Filter Rentang Tanggal */}
//           <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
//               <Calendar className="w-4 h-4 text-blue-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 dark:[color-scheme:dark]"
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
//               placeholder={t("purchaseBill.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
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
//               {t("purchaseBill.docUnit")}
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
//                 {BILL_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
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
//                   {t("purchaseBill.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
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
//                       ? t("purchaseBill.emptyFiltered")
//                       : t("purchaseBill.empty")}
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
//                         {row.reference_no || `PO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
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
//                           ? `${t("purchaseBill.duePrefix")} ${formatDate(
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
//                             className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" />{" "}
//                             {row.paidCalc > 0
//                               ? t("purchaseBill.payPartialBtn")
//                               : t("purchaseBill.payDpBtn")}
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailDoc(row)}
//                             className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => openEditBillModal(row)}
//                             title={t("purchaseBill.editTitle")}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteBill(row)}
//                             title={t("purchaseBill.deleteTitle")}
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
//                         {row.reference_no || `PO #${row.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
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
//                           {t("purchaseBill.statusPaid")}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailDoc(row)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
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
//         {!loading && (
//           <PaginationBar
//             currentPage={safePage}
//             totalItems={displayedRows.length}
//             pageSize={pageSize}
//             itemUnit={t("purchaseBill.docUnit")}
//             accent="blue"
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
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseBill.modalDetailTitle")}{" "}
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
//                   {t("purchaseBill.itemsSection")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3">{t("purchaseOrder.colProduct")}</th>
//                         <th className="p-3 text-center">
//                           {t("purchaseOrder.colQty")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("purchaseOrder.colBuyPrice")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("purchaseOrder.discountShort")}
//                         </th>
//                         <th className="p-3 text-right">
//                           {t("purchaseOrder.colSubtotal")}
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
//                           {t("purchaseOrder.grandTotalAll")}
//                         </th>
//                         <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                           {formatRp(detailDoc.total)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>

//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("purchaseBill.paymentHistoryTitle")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                   <table className="w-full text-left border-collapse text-sm">
//                     <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
//                       <tr>
//                         <th className="p-3">{t("purchaseOrder.colDate")}</th>
//                         <th className="p-3">{t("purchaseBill.colPayType")}</th>
//                         <th className="p-3">{t("purchaseBill.colPayBank")}</th>
//                         <th className="p-3">{t("purchaseBill.colPayRef")}</th>
//                         <th className="p-3 text-right">
//                           {t("purchaseBill.colAmountOut")}
//                         </th>
//                         <th className="p-3 text-center">
//                           {t("purchaseBill.colAction")}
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
//                             <td className="p-3 text-right font-bold text-rose-600 dark:text-rose-400">
//                               {formatRp(pay.amount)}
//                             </td>
//                             <td className="p-3 text-center">
//                               <div className="flex items-center justify-center gap-1">
//                                 <button
//                                   type="button"
//                                   onClick={() => openEditPayModal(detailDoc, pay)}
//                                   title={t("purchaseBill.editPayTitle")}
//                                   className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-1.5 rounded-lg transition-colors"
//                                 >
//                                   <Edit className="w-3.5 h-3.5" />
//                                 </button>
//                                 <button
//                                   type="button"
//                                   disabled={submitting}
//                                   onClick={() => handleDeletePayment(pay)}
//                                   title={t("purchaseBill.deletePayTitle")}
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
//                             {t("purchaseBill.emptyPayments")}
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

//       {/* MODAL BAYAR TAGIHAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseBill.modalPayDpTitle")}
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
//                   {t("purchaseBill.selectReceiptLabel")}
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => handleSelectPo(e.target.value)}
//                   className="w-full border border-blue-200 dark:border-blue-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option value="" disabled>
//                     {t("purchaseBill.selectReceiptPlaceholder")}
//                   </option>
//                   {readyDeliveries.map((po) => {
//                     const rem = Math.max(
//                       0,
//                       Number(po.total) - Number(po.paid_amount ?? 0)
//                     );
//                     return (
//                       <option key={po.id} value={po.id}>
//                         [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}{" "}
//                         - {t("purchaseBill.remainingHint")} {formatRp(rem)}
//                       </option>
//                     );
//                   })}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("purchaseBill.payTypeLabel")}
//                   </label>
//                   <select
//                     value={paymentType}
//                     onChange={(e) =>
//                       setPaymentType(
//                         e.target.value as "DP" | "Cicilan" | "Pelunasan"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="DP">{t("purchaseBill.payTypeDp")}</option>
//                     <option value="Cicilan">
//                       {t("purchaseBill.payTypeInstallment")}
//                     </option>
//                     <option value="Pelunasan">
//                       {t("purchaseBill.payTypeFull")}
//                     </option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("purchaseBill.amountPaidLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={amount}
//                     onChange={(e) => setAmount(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
//                     {t("purchaseBill.remainingHint")} {formatRp(remainingHint)}
//                   </p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("purchaseBill.payFromLabel")}
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       {t("purchaseBill.payFromPlaceholder")}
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
//                     {t("purchaseBill.payDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseBill.notesOptional")}
//                 </label>
//                 <input
//                   type="text"
//                   value={paymentNotes}
//                   onChange={(e) => setPaymentNotes(e.target.value)}
//                   placeholder={t("purchaseBill.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("purchaseOrder.saving")
//                     : t("purchaseBill.payJournalBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL EDIT JATUH TEMPO & CATATAN TAGIHAN */}
//       {editBillTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setEditBillTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                   <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
//                   {t("purchaseBill.modalEditBillTitle")}
//                 </h3>
//                 <p className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 mt-0.5">
//                   {editBillTarget.reference_no || `PO #${editBillTarget.id}`} •{" "}
//                   {editBillTarget.contact?.name}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setEditBillTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleEditBillSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseOrder.colDueDate")}
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={editBillDueDate}
//                   onChange={(e) => setEditBillDueDate(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseBill.notesOptional")}
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={editBillNotes}
//                   onChange={(e) => setEditBillNotes(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditBillTarget(null)}
//                   className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("purchaseOrder.saving")
//                     : t("purchaseBill.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL EDIT PEMBAYARAN HUTANG */}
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
//                   {t("purchaseBill.modalEditPayTitle")}
//                 </h3>
//                 <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
//                   {editPayTarget.purchase.reference_no ||
//                     `PO #${editPayTarget.purchase.id}`}{" "}
//                   •{" "}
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
//                     {t("purchaseBill.payTypeLabel")}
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
//                     <option value="DP">{t("purchaseBill.payTypeDp")}</option>
//                     <option value="Cicilan">
//                       {t("purchaseBill.payTypeInstallment")}
//                     </option>
//                     <option value="Pelunasan">
//                       {t("purchaseBill.payTypeFull")}
//                     </option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("purchaseBill.amountPaidLabel")}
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
//                     {t("purchaseBill.payFromLabel")}
//                   </label>
//                   <select
//                     required
//                     value={editPayAccount}
//                     onChange={(e) => setEditPayAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       {t("purchaseBill.payFromPlaceholder")}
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
//                     {t("purchaseBill.payDateLabel")}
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
//                   {t("purchaseBill.notesOptional")}
//                 </label>
//                 <input
//                   type="text"
//                   value={editPayNotes}
//                   onChange={(e) => setEditPayNotes(e.target.value)}
//                   placeholder={t("purchaseBill.notesPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setEditPayTarget(null)}
//                   className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("purchaseOrder.saving")
//                     : t("purchaseBill.saveEditBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/PurchaseBillPage.tsx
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
  X,
  CheckCircle,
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

type BankAccount = { code: string; name: string };
type PurchaseItem = {
  product_sku: string;
  quantity: number;
  price: number;
  discount?: number;
  sub_total: number;
  product?: { name: string; unit?: string };
};
type PurchasePayment = {
  id: number;
  date: string;
  payment_type: string;
  payment_account_code: string;
  amount: number;
  reference_no?: string;
  payment_account?: { name: string };
  notes?: string | null;
};
type PurchaseDoc = {
  id: number;
  reference_no?: string | null;
  due_date?: string | null;
  total: number;
  paid_amount?: number;
  status: string;
  contact?: { name: string };
  payment_account?: { name: string };
  items: PurchaseItem[];
  payments?: PurchasePayment[];
  notes?: string | null;
};

type UnifiedBillRow = PurchaseDoc & {
  isPaid: boolean;
  paidCalc: number;
  remainingCalc: number;
  displayStatus: string;
};

type BillCache = {
  readyDeliveries: PurchaseDoc[];
  bills: PurchaseDoc[];
  banks: BankAccount[];
};

type BillTextCol = "reference_no" | "supplier" | "product" | "status";
type BillSortCol =
  | BillTextCol
  | "due_date"
  | "total"
  | "paid_amount"
  | "remaining_amount";

const BILL_TEXT_COLS: readonly BillTextCol[] = [
  "reference_no",
  "supplier",
  "product",
  "status",
];

const CACHE_KEY = "bmp_purchase_bills_v1";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;
const todayStr = () => new Date().toISOString().split("T")[0];

const getItemsSummary = (items: PurchaseItem[]) =>
  items
    .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
    .join(", ");

const getFirstProductName = (items: PurchaseItem[]) =>
  items[0]?.product?.name || items[0]?.product_sku || "";

export default function PurchaseBillPage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string | null) =>
      s ? new Date(s).toLocaleDateString(dateLocale) : "-",
    [dateLocale]
  );

  const colLabels = useMemo<Record<BillSortCol, string>>(
    () => ({
      reference_no: t("purchaseBill.colRefNo"),
      supplier: t("purchaseBill.colSupplier"),
      product: t("purchaseOrder.colProduct"),
      due_date: t("purchaseBill.colPaidDueDate"),
      total: t("purchaseBill.colTotalBill"),
      paid_amount: t("purchaseBill.colPaidAmount"),
      remaining_amount: t("purchaseBill.colRemaining"),
      status: t("purchaseBill.colStatus"),
    }),
    [t]
  );

  const initialCacheRef = useRef<BillCache | null>(
    readSwrCache<BillCache>(CACHE_KEY)
  );
  const skipNextFinanceEventRef = useRef(false);

  const [readyDeliveries, setReadyDeliveries] = useState<PurchaseDoc[]>(
    () => initialCacheRef.current?.readyDeliveries ?? []
  );
  const [bills, setBills] = useState<PurchaseDoc[]>(
    () => initialCacheRef.current?.bills ?? []
  );
  const [banks, setBanks] = useState<BankAccount[]>(
    () => initialCacheRef.current?.banks ?? []
  );
  const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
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
  } = useTableColumnControls<BillTextCol, BillSortCol>(BILL_TEXT_COLS);

  const [detailDoc, setDetailDoc] = useState<PurchaseDoc | null>(null);
  const [showPayModal, setShowPayModal] = useState(false);

  // Modal Edit Jatuh Tempo & Catatan Tagihan
  const [editBillTarget, setEditBillTarget] = useState<PurchaseDoc | null>(
    null
  );
  const [editBillDueDate, setEditBillDueDate] = useState(todayStr());
  const [editBillNotes, setEditBillNotes] = useState("");

  // Modal Edit Pembayaran Hutang
  const [editPayTarget, setEditPayTarget] = useState<{
    purchase: PurchaseDoc;
    payment: PurchasePayment;
  } | null>(null);
  const [editPayDate, setEditPayDate] = useState(todayStr());
  const [editPayType, setEditPayType] = useState<
    "DP" | "Cicilan" | "Pelunasan"
  >("Pelunasan");
  const [editPayAccount, setEditPayAccount] = useState("");
  const [editPayAmount, setEditPayAmount] = useState<number>(0);
  const [editPayNotes, setEditPayNotes] = useState("");

  // Form Payment
  const [selectedPoId, setSelectedPoId] = useState("");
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
        const res = await api.get("/purchases/bills", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: BillCache = {
          readyDeliveries: d?.readyDeliveries ?? [],
          bills: d?.bills ?? [],
          banks: d?.banks ?? [],
        };
        setReadyDeliveries(fresh.readyDeliveries);
        setBills(fresh.bills);
        setBanks(fresh.banks);
        writeSwrCache(CACHE_KEY, fresh);
        setDetailDoc((prev) => {
          if (!prev) return prev;
          const allDocs = [...fresh.readyDeliveries, ...fresh.bills];
          return allDocs.find((item) => item.id === prev.id) ?? null;
        });
      } catch (err) {
        void swalError(extractApiError(err, t("purchaseBill.errLoad")), {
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

  // Gabungkan data sesuai tab filter aktif untuk pencarian & sortir 0ms
  const unifiedRows = useMemo<UnifiedBillRow[]>(() => {
    const out: UnifiedBillRow[] = [];

    if (filter === "all" || filter === "unpaid") {
      for (const po of readyDeliveries) {
        const paid = Number(po.paid_amount ?? 0);
        const rem = Math.max(0, Number(po.total) - paid);
        out.push({
          ...po,
          isPaid: false,
          paidCalc: paid,
          remainingCalc: rem,
          displayStatus:
            paid > 0
              ? t("purchaseBill.statusPartial")
              : t("purchaseBill.statusUnpaid"),
        });
      }
    }

    if (filter === "all" || filter === "paid") {
      for (const bill of bills) {
        const totalNum = Number(bill.total);
        out.push({
          ...bill,
          isPaid: true,
          paidCalc: totalNum,
          remainingCalc: 0,
          displayStatus: t("purchaseBill.statusPaid"),
        });
      }
    }

    return out;
  }, [filter, readyDeliveries, bills, t]);

  const extractTextCol = useCallback(
    (row: UnifiedBillRow, col: BillTextCol): string => {
      switch (col) {
        case "reference_no":
          return row.reference_no || `PO #${row.id}`;
        case "supplier":
          return row.contact?.name || "";
        case "product":
          return getFirstProductName(row.items);
        case "status":
          return row.displayStatus;
      }
    },
    []
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(unifiedRows, BILL_TEXT_COLS, extractTextCol),
    [unifiedRows, extractTextCol]
  );

  const displayedRows = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = unifiedRows.filter((row) => {
      const targetDate = (row.due_date || "").slice(0, 10);
      if (startDate && (!targetDate || targetDate < startDate)) return false;
      if (endDate && (!targetDate || targetDate > endDate)) return false;

      const refLabel = row.reference_no || `PO #${row.id}`;

      if (q !== "") {
        const haystack = [
          refLabel,
          row.contact?.name || "",
          row.displayStatus,
          formatDate(row.due_date),
          getItemsSummary(row.items),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(refLabel, columnFilters.reference_no))
        return false;
      if (!matchesTextColumnFilter(row.contact?.name, columnFilters.supplier))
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

  // Total dinamis dari seluruh tagihan yang lolos filter aktif (tanggal, tab status, search, & filter kolom)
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
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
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
          ? "No Purchase Bill data to export."
          : "Tidak ada data Tagihan Pembelian untuk diekspor.",
        { icon: "warning", isEn }
      );
      return;
    }

    const totalBillSum = summaryTotals.totalBill;
    const totalPaidSum = summaryTotals.totalPaid;
    const totalRemSum = summaryTotals.totalRemaining;

    const statusTabLabel =
      filter === "unpaid"
        ? t("purchaseBill.filterUnpaidDp")
        : filter === "paid"
        ? t("purchaseBill.filterPaid")
        : t("purchaseBill.filterAll");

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
        ? "PURCHASE BILLS & PAYABLES REPORT"
        : "LAPORAN TAGIHAN PEMBELIAN & HUTANG USAHA",
      filenamePrefix: `Tagihan_Pembelian_${filter}`,
      periodLabel,
      printDate,
      lang: (isEn ? "en" : "id") as "id" | "en",
      accentColor: "#2563eb",
      orientation: "landscape" as const,
      isFiltered: hasAnyFilterOrSort || filter !== "all",
      filteredNote: isEn
        ? `Exported ${displayedRows.length} of ${
            readyDeliveries.length + bills.length
          } bills based on active filters.`
        : `Mengekspor ${displayedRows.length} dari ${
            readyDeliveries.length + bills.length
          } tagihan sesuai filter aktif.`,
      emptyText: t("purchaseBill.empty"),
      columns: [
        { header: "No.", width: "34px", align: "center" as const },
        {
          header: colLabels.reference_no,
          width: "125px",
          align: "center" as const,
        },
        { header: colLabels.supplier, width: "145px", align: "left" as const },
        { header: colLabels.product, align: "left" as const },
        {
          header: colLabels.due_date,
          width: "90px",
          align: "center" as const,
        },
        { header: colLabels.total, width: "115px", align: "right" as const },
        {
          header: colLabels.paid_amount,
          width: "110px",
          align: "right" as const,
        },
        {
          header: colLabels.remaining_amount,
          width: "115px",
          align: "right" as const,
        },
        { header: colLabels.status, width: "100px", align: "center" as const },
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
            text: row.reference_no || `PO #${row.id}`,
            align: "center" as const,
            bold: true,
            mono: true,
            asText: true,
          },
          { text: row.contact?.name || "-", bold: true },
          { html: itemsHtml },
          {
            text: formatDate(row.due_date),
            align: "center" as const,
            nowrap: true,
          },
          {
            text: formatRp(row.total),
            align: "right" as const,
            bold: true,
            nowrap: true,
          },
          {
            text: formatRp(row.paidCalc),
            align: "right" as const,
            nowrap: true,
          },
          {
            text: formatRp(row.remainingCalc),
            align: "right" as const,
            bold: true,
            nowrap: true,
          },
          { text: row.displayStatus, align: "center" as const, bold: true },
        ];
      }),
      footerCells: [
        {
          colSpan: 5,
          text: isEn
            ? `GRAND TOTAL (${displayedRows.length} Bills)`
            : `TOTAL KESELURUHAN (${displayedRows.length} Tagihan)`,
          align: "right" as const,
        },
        { colSpan: 1, text: formatRp(totalBillSum), align: "right" as const },
        { colSpan: 1, text: formatRp(totalPaidSum), align: "right" as const },
        { colSpan: 1, text: formatRp(totalRemSum), align: "right" as const },
        { colSpan: 1, text: "-", align: "center" as const },
      ],
    };

    if (format === "excel") {
      exportTableToExcel(config);
      void swalSuccess(
        isEn
          ? "Purchase Bills Excel file downloaded."
          : "File Excel Tagihan Pembelian berhasil diunduh.",
        { isEn }
      );
    } else {
      exportTableToPdf(config);
    }
  };

  const handleSelectPo = (idStr: string) => {
    setSelectedPoId(idStr);
    const found = readyDeliveries.find((p) => String(p.id) === idStr);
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

  const openPayModal = (poId?: number) => {
    if (poId) handleSelectPo(String(poId));
    else {
      setSelectedPoId("");
      setRemainingHint(0);
      setAmount(0);
    }
    setPaymentDate(todayStr());
    setPaymentNotes("");
    setShowPayModal(true);
  };

  const getPaymentTypeLabel = (type: string) => {
    if (type === "DP") return t("purchaseBill.payTypeDp");
    if (type === "Cicilan") return t("purchaseBill.payTypeInstallment");
    if (type === "Pelunasan") return t("purchaseBill.payTypeFull");
    return type;
  };

  const handlePaySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedPoId) return;

    const confirmed = await swalConfirm({
      icon: "question",
      variant: "primary",
      title: isEn ? "Confirm Bill Payment?" : "Konfirmasi Pembayaran Hutang?",
      text: t("purchaseBill.confirmPayType", {
        type: getPaymentTypeLabel(paymentType),
        amount: formatRp(amount),
      }),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.post(`/purchases/${selectedPoId}/bill`, {
        due_date: paymentDate,
        payment_account: paymentAccount,
        amount,
        payment_type: paymentType,
        payment_notes: paymentNotes,
      });
      setShowPayModal(false);
      clearSwrCacheByPrefix("bmp_purchase_");
      await fetchData(true);
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(res.data?.message || t("purchaseBill.paySuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("purchaseBill.errPayment")), {
        isEn,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const openEditBillModal = (doc: PurchaseDoc) => {
    setEditBillTarget(doc);
    setEditBillDueDate(doc.due_date ? doc.due_date.split("T")[0] : todayStr());
    setEditBillNotes(doc.notes || "");
  };

  const handleEditBillSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editBillTarget) return;
    setSubmitting(true);
    try {
      const res = await api.put(`/purchases/${editBillTarget.id}`, {
        due_date: editBillDueDate,
        notes: editBillNotes.trim(),
      });
      setEditBillTarget(null);
      clearSwrCacheByPrefix("bmp_purchase_");
      await fetchData(true);
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(
        res.data?.message ||
          (isEn
            ? "Purchase bill updated successfully."
            : "Tagihan pembelian berhasil diperbarui."),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn
            ? "Failed to update purchase bill."
            : "Gagal memperbarui tagihan pembelian."
        ),
        { isEn }
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteBill = async (doc: PurchaseDoc) => {
    const refLabel = doc.reference_no || `PO #${doc.id}`;
    const confirmed = await swalConfirmDelete({
      title: isEn ? "Delete Purchase Bill?" : "Hapus Tagihan Pembelian?",
      text: t("purchaseBill.confirmDeleteBill", { ref: refLabel }),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.delete(`/purchases/${doc.id}`);
      if (detailDoc?.id === doc.id) setDetailDoc(null);
      clearSwrCacheByPrefix("bmp_purchase_");
      await fetchData(true);
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(
        res.data?.message ||
          (isEn
            ? "Purchase bill deleted successfully."
            : "Dokumen tagihan berhasil dihapus."),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn
            ? "Failed to delete purchase bill."
            : "Gagal menghapus dokumen tagihan."
        ),
        { isEn }
      );
    } finally {
      setSubmitting(false);
    }
  };

  const openEditPayModal = (
    purchase: PurchaseDoc,
    payment: PurchasePayment
  ) => {
    setEditPayTarget({ purchase, payment });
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
        `/purchases/payments/${editPayTarget.payment.id}`,
        {
          date: editPayDate,
          payment_account: editPayAccount,
          amount: editPayAmount,
          payment_type: editPayType,
          notes: editPayNotes.trim() || null,
        }
      );
      setEditPayTarget(null);
      clearSwrCacheByPrefix("bmp_purchase_");
      clearSwrCacheByPrefix("bmp_journals_");
      clearSwrCacheByPrefix("bmp_accounts_");
      await fetchData(true);
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(
        res.data?.message ||
          (isEn
            ? "Payment updated successfully."
            : "Pembayaran hutang berhasil diperbarui."),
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

  const handleDeletePayment = async (pay: PurchasePayment) => {
    const confirmed = await swalConfirmDelete({
      title: isEn ? "Delete Payment?" : "Hapus Pembayaran?",
      text: t("purchaseBill.confirmDeletePay", {
        amount: formatRp(pay.amount),
        ref: pay.reference_no || `#${pay.id}`,
      }),
      isEn,
    });
    if (!confirmed) return;

    setSubmitting(true);
    try {
      const res = await api.delete(`/purchases/payments/${pay.id}`);
      clearSwrCacheByPrefix("bmp_purchase_");
      clearSwrCacheByPrefix("bmp_journals_");
      clearSwrCacheByPrefix("bmp_accounts_");
      await fetchData(true);
      skipNextFinanceEventRef.current = true;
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

  const renderProducts = (items: PurchaseItem[], bgClass: string) => {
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
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 shrink-0">
                {item.quantity.toLocaleString("id-ID")}{" "}
                {item.product?.unit || ""}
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
            <FileText className="text-blue-600 dark:text-blue-400 w-7 h-7" />{" "}
            {t("purchaseBill.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
            {t("purchaseBill.subtitle")}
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
                  <Printer className="w-4 h-4 text-blue-600" />
                  {isEn ? "Print / Save PDF" : "Cetak / Simpan PDF"}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openPayModal()}
            className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <PlusCircle className="w-4 h-4" /> {t("purchaseBill.processDpBtn")}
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
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
          }`}
        >
          {t("purchaseBill.filterAll")}{" "}
          <span className="px-2 py-0.5 text-xs rounded-full bg-black/15 dark:bg-white/15">
            {loading ? "..." : readyDeliveries.length + bills.length}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setFilter("unpaid")}
          className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
            filter === "unpaid"
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
          }`}
        >
          {t("purchaseBill.filterUnpaidDp")}{" "}
          <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
            {loading ? "..." : readyDeliveries.length}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setFilter("paid")}
          className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
            filter === "paid"
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
          }`}
        >
          {t("purchaseBill.filterPaid")}{" "}
          <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400">
            {loading ? "..." : bills.length}
          </span>
        </button>
      </div>

      {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          {/* Filter Rentang Tanggal */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
              <Calendar className="w-4 h-4 text-blue-500" />
              {isEn ? "Period:" : "Periode:"}
            </span>
            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 dark:[color-scheme:dark]"
            />
            <span className="text-slate-400 font-bold">-</span>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 dark:[color-scheme:dark]"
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
              placeholder={t("purchaseBill.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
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
              {t("purchaseBill.docUnit")}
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
                {BILL_TEXT_COLS.map((col) => {
                  const f = columnFilters[col];
                  if (!f.text.trim() && !f.firstLetter) return null;
                  return (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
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

      {/* RINGKASAN TOTAL TAGIHAN, SUDAH DIBAYAR, & SISA HUTANG (MENGIKUTI FILTER AKTIF) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("purchaseBill.colTotalBill")}
            </span>
            <FileText className="w-4 h-4 text-blue-500" />
          </div>
          <div className="mt-2 text-2xl font-black text-slate-800 dark:text-white">
            {loading ? "..." : formatRp(summaryTotals.totalBill)}
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {loading
              ? ""
              : `${displayedRows.length} ${t("purchaseBill.docUnit")}${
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
              {t("purchaseBill.colPaidAmount")}
            </span>
            <CheckCircle className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-black text-emerald-600 dark:text-emerald-400">
            {loading ? "..." : formatRp(summaryTotals.totalPaid)}
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {isEn ? "Total payments made" : "Total pembayaran yang sudah dibayar"}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-amber-500 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("purchaseBill.colRemaining")}
            </span>
            <DollarSign className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-black text-amber-600 dark:text-amber-400">
            {loading ? "..." : formatRp(summaryTotals.totalRemaining)}
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {isEn
              ? "Outstanding payables (filtered)"
              : "Sisa hutang belum lunas (sesuai filter)"}
          </p>
        </div>
      </div>

      {/* TABEL */}
      <div
        ref={tableTopRef}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[980px]">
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
                  {t("purchaseBill.colAction")}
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
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : displayedRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="p-10 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyFilterOrSort
                      ? t("purchaseBill.emptyFiltered")
                      : t("purchaseBill.empty")}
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
                        {row.reference_no || `PO #${row.id}`}
                      </td>
                      <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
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
                          ? `${t("purchaseBill.duePrefix")} ${formatDate(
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
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openPayModal(row.id)}
                            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap transition-colors"
                          >
                            <DollarSign className="w-3.5 h-3.5" />{" "}
                            {row.paidCalc > 0
                              ? t("purchaseBill.payPartialBtn")
                              : t("purchaseBill.payDpBtn")}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDetailDoc(row)}
                            className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditBillModal(row)}
                            title={t("purchaseBill.editTitle")}
                            className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteBill(row)}
                            title={t("purchaseBill.deleteTitle")}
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
                        {row.reference_no || `PO #${row.id}`}
                      </td>
                      <td className="p-4 font-bold text-sm text-blue-700 dark:text-blue-400">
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
                        <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/40 rounded-full text-xs font-bold">
                          {t("purchaseBill.statusPaid")}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          type="button"
                          onClick={() => setDetailDoc(row)}
                          className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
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
                      ? `GRAND TOTAL (${displayedRows.length} Bills)`
                      : `TOTAL KESELURUHAN (${displayedRows.length} Tagihan)`}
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
                  <td colSpan={2} className="p-4" />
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
            itemUnit={t("purchaseBill.docUnit")}
            accent="blue"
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
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {t("purchaseBill.modalDetailTitle")}{" "}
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
            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
                  {t("purchaseBill.itemsSection")}
                </h4>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
                      <tr>
                        <th className="p-3">{t("purchaseOrder.colProduct")}</th>
                        <th className="p-3 text-center">
                          {t("purchaseOrder.colQty")}
                        </th>
                        <th className="p-3 text-right">
                          {t("purchaseOrder.colBuyPrice")}
                        </th>
                        <th className="p-3 text-right">
                          {t("purchaseOrder.discountShort")}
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
                          colSpan={4}
                          className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
                        >
                          {t("purchaseOrder.grandTotalAll")}
                        </th>
                        <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
                          {formatRp(detailDoc.total)}
                        </th>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
                  {t("purchaseBill.paymentHistoryTitle")}
                </h4>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs">
                      <tr>
                        <th className="p-3">{t("purchaseOrder.colDate")}</th>
                        <th className="p-3">{t("purchaseBill.colPayType")}</th>
                        <th className="p-3">{t("purchaseBill.colPayBank")}</th>
                        <th className="p-3">{t("purchaseBill.colPayRef")}</th>
                        <th className="p-3 text-right">
                          {t("purchaseBill.colAmountOut")}
                        </th>
                        <th className="p-3 text-center">
                          {t("purchaseBill.colAction")}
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
                            <td className="p-3 text-right font-bold text-rose-600 dark:text-rose-400">
                              {formatRp(pay.amount)}
                            </td>
                            <td className="p-3 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openEditPayModal(detailDoc, pay)}
                                  title={t("purchaseBill.editPayTitle")}
                                  className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-1.5 rounded-lg transition-colors"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={submitting}
                                  onClick={() => handleDeletePayment(pay)}
                                  title={t("purchaseBill.deletePayTitle")}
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
                            {t("purchaseBill.emptyPayments")}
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

      {/* MODAL BAYAR TAGIHAN */}
      {showPayModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowPayModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 shadow-2xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {t("purchaseBill.modalPayDpTitle")}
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
                  {t("purchaseBill.selectReceiptLabel")}
                </label>
                <select
                  required
                  value={selectedPoId}
                  onChange={(e) => handleSelectPo(e.target.value)}
                  className="w-full border border-blue-200 dark:border-blue-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="" disabled>
                    {t("purchaseBill.selectReceiptPlaceholder")}
                  </option>
                  {readyDeliveries.map((po) => {
                    const rem = Math.max(
                      0,
                      Number(po.total) - Number(po.paid_amount ?? 0)
                    );
                    return (
                      <option key={po.id} value={po.id}>
                        [{po.reference_no || `PO #${po.id}`}] {po.contact?.name}{" "}
                        - {t("purchaseBill.remainingHint")} {formatRp(rem)}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("purchaseBill.payTypeLabel")}
                  </label>
                  <select
                    value={paymentType}
                    onChange={(e) =>
                      setPaymentType(
                        e.target.value as "DP" | "Cicilan" | "Pelunasan"
                      )
                    }
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="DP">{t("purchaseBill.payTypeDp")}</option>
                    <option value="Cicilan">
                      {t("purchaseBill.payTypeInstallment")}
                    </option>
                    <option value="Pelunasan">
                      {t("purchaseBill.payTypeFull")}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("purchaseBill.amountPaidLabel")}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-black text-right outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 text-right">
                    {t("purchaseBill.remainingHint")} {formatRp(remainingHint)}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("purchaseBill.payFromLabel")}
                  </label>
                  <select
                    required
                    value={paymentAccount}
                    onChange={(e) => setPaymentAccount(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="" disabled>
                      {t("purchaseBill.payFromPlaceholder")}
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
                    {t("purchaseBill.payDateLabel")}
                  </label>
                  <input
                    type="date"
                    required
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("purchaseBill.notesOptional")}
                </label>
                <input
                  type="text"
                  value={paymentNotes}
                  onChange={(e) => setPaymentNotes(e.target.value)}
                  placeholder={t("purchaseBill.notesPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowPayModal(false)}
                  className="px-5 py-2.5 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />{" "}
                  {submitting
                    ? t("purchaseOrder.saving")
                    : t("purchaseBill.payJournalBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT JATUH TEMPO & CATATAN TAGIHAN */}
      {editBillTarget && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
          onClick={() => setEditBillTarget(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 shadow-2xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {t("purchaseBill.modalEditBillTitle")}
                </h3>
                <p className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 mt-0.5">
                  {editBillTarget.reference_no || `PO #${editBillTarget.id}`} •{" "}
                  {editBillTarget.contact?.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditBillTarget(null)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleEditBillSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("purchaseOrder.colDueDate")}
                </label>
                <input
                  type="date"
                  required
                  value={editBillDueDate}
                  onChange={(e) => setEditBillDueDate(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("purchaseBill.notesOptional")}
                </label>
                <textarea
                  rows={3}
                  value={editBillNotes}
                  onChange={(e) => setEditBillNotes(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setEditBillTarget(null)}
                  className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting
                    ? t("purchaseOrder.saving")
                    : t("purchaseBill.saveEditBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT PEMBAYARAN HUTANG */}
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
                  {t("purchaseBill.modalEditPayTitle")}
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                  {editPayTarget.purchase.reference_no ||
                    `PO #${editPayTarget.purchase.id}`}{" "}
                  •{" "}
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
                    {t("purchaseBill.payTypeLabel")}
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
                    <option value="DP">{t("purchaseBill.payTypeDp")}</option>
                    <option value="Cicilan">
                      {t("purchaseBill.payTypeInstallment")}
                    </option>
                    <option value="Pelunasan">
                      {t("purchaseBill.payTypeFull")}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("purchaseBill.amountPaidLabel")}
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
                    {t("purchaseBill.payFromLabel")}
                  </label>
                  <select
                    required
                    value={editPayAccount}
                    onChange={(e) => setEditPayAccount(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 font-bold bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="" disabled>
                      {t("purchaseBill.payFromPlaceholder")}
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
                    {t("purchaseBill.payDateLabel")}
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
                  {t("purchaseBill.notesOptional")}
                </label>
                <input
                  type="text"
                  value={editPayNotes}
                  onChange={(e) => setEditPayNotes(e.target.value)}
                  placeholder={t("purchaseBill.notesPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setEditPayTarget(null)}
                  className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting
                    ? t("purchaseOrder.saving")
                    : t("purchaseBill.saveEditBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}