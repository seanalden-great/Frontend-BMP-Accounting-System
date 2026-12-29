// // src/pages/PurchaseOrder.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { 
//   Plus, Search, Trash2, ShoppingCart, X, Loader2, Save 
// } from "lucide-react";

// // Tipe Data
// type Supplier = { id: number; name: string; };
// type Product = { sku: string; name: string; unit: string; buyPrice: number; };
// type PurchaseItem = { product_sku: string; quantity: number; price: number; sub_total: number; product?: Product };
// type Purchase = { id: number; date: string; reference_no: string; contact: Supplier; total: number; status: string; items: PurchaseItem[] };

// export default function PurchaseOrderPage() {
//   const [purchases, setPurchases] = useState<Purchase[]>([]);
//   const [suppliers, setSuppliers] = useState<Supplier[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);

//   // Form State
//   const [formData, setFormData] = useState({
//     date: new Date().toISOString().split('T')[0],
//     due_date: "",
//     reference_no: "",
//     contact_id: "",
//     notes: ""
//   });

//   // State khusus untuk tabel keranjang barang
//   const [formItems, setFormItems] = useState<PurchaseItem[]>([]);

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [purRes, supRes, prodRes] = await Promise.all([
//         api.get('/purchases?status=Pesanan'), // Hanya ambil yang statusnya Pesanan
//         api.get('/contacts?type=Supplier'),   // Hanya ambil Pemasok
//         api.get('/products')                  // Ambil semua produk
//       ]);
//       setPurchases(purRes.data.data || []);
//       setSuppliers(supRes.data.data || []);
//       setProducts(prodRes.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // Fungsi untuk menambah baris kosong di tabel keranjang
//   const handleAddItem = () => {
//     setFormItems([...formItems, { product_sku: "", quantity: 1, price: 0, sub_total: 0 }]);
//   };

//   // Fungsi untuk menghapus baris di keranjang
//   const handleRemoveItem = (index: number) => {
//     const newItems = [...formItems];
//     newItems.splice(index, 1);
//     setFormItems(newItems);
//   };

//   // Fungsi dinamis saat input di tabel keranjang berubah
//   const handleItemChange = (index: number, field: keyof PurchaseItem, value: any) => {
//     const newItems = [...formItems];
//     const item = newItems[index];

//     if (field === "product_sku") {
//       item.product_sku = value;
//       // Otomatis isi harga beli dari master produk
//       const selectedProduct = products.find(p => p.sku === value);
//       if (selectedProduct) {
//         item.price = selectedProduct.buyPrice;
//       }
//     } else if (field === "quantity" || field === "price") {
//       item[field] = Number(value);
//     }

//     // Kalkulasi subtotal per baris
//     item.sub_total = item.quantity * item.price;
//     setFormItems(newItems);
//   };

//   const grandTotal = formItems.reduce((sum, item) => sum + item.sub_total, 0);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!formData.contact_id) return alert("Pilih Supplier terlebih dahulu!");
//     if (formItems.length === 0) return alert("Keranjang pesanan masih kosong!");
//     if (formItems.some(item => !item.product_sku || item.quantity < 1)) return alert("Pastikan semua baris barang telah terisi dengan benar!");

//     setIsSaving(true);
//     try {
//       const payload = {
//         ...formData,
//         contact_id: Number(formData.contact_id),
//         items: formItems.map(item => ({
//           product_sku: item.product_sku,
//           quantity: item.quantity,
//           price: item.price
//         }))
//       };

//       await api.post('/purchases', payload);
//       setIsModalOpen(false);

//       // Reset Form
//       setFormData({ date: new Date().toISOString().split('T')[0], due_date: "", reference_no: "", contact_id: "", notes: "" });
//       setFormItems([]);
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal menyimpan Pesanan Pembelian");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const filteredPurchases = purchases.filter(p => 
//     p.reference_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     p.contact.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10 relative">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <ShoppingCart className="text-orange-500" size={28} /> Pesanan Pembelian (PO)
//           </h1>
//           <p className="text-slate-500 mt-1">Buat dokumen pemesanan barang ke Pemasok/Supplier</p>
//         </div>
//         <button 
//           onClick={() => { setFormItems([]); setIsModalOpen(true); }}
//           className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> Buat PO Baru
//         </button>
//       </div>

//       {/* TABEL LIST PO */}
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
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tanggal</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Supplier</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Transaksi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredPurchases.length === 0 ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Belum ada pesanan pembelian.</td></tr>
//               ) : (
//                 filteredPurchases.map((po) => (
//                   <tr key={po.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm text-slate-700">{new Date(po.date).toLocaleDateString('id-ID')}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{po.reference_no || '-'}</td>
//                     <td className="p-4 text-sm font-medium text-blue-700">{po.contact.name}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">{formatRupiah(po.total)}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">
//                         {po.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL BUAT PO BARU */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col max-h-[95vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Buat Pesanan Pembelian Baru</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>

//             <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">

//                 {/* Bagian Header Form */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Pilih Supplier</label>
//                     <select required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                       value={formData.contact_id} onChange={(e) => setFormData({...formData, contact_id: e.target.value})}>
//                       <option value="" disabled>-- Pilih Pemasok --</option>
//                       {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal Pesanan</label>
//                     <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                       value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">No. Referensi (Opsional)</label>
//                     <input type="text" placeholder="PO-2026-001" className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                       value={formData.reference_no} onChange={(e) => setFormData({...formData, reference_no: e.target.value})} />
//                   </div>
//                 </div>

//                 {/* Tabel Keranjang Barang */}
//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800">Detail Pesanan Barang</h4>
//                     <button type="button" onClick={handleAddItem} className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors">
//                       <Plus size={16} /> Tambah Baris
//                     </button>
//                   </div>

//                   <table className="w-full text-left border-collapse border border-slate-300">
//                     <thead className="bg-slate-100">
//                       <tr>
//                         <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center">No</th>
//                         <th className="p-2 border border-slate-300 text-sm font-semibold">Pilih Produk</th>
//                         <th className="p-2 border border-slate-300 text-sm font-semibold w-24 text-center">Kuantitas</th>
//                         <th className="p-2 border border-slate-300 text-sm font-semibold w-40 text-right">Harga Satuan</th>
//                         <th className="p-2 border border-slate-300 text-sm font-semibold w-48 text-right">Subtotal</th>
//                         <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center"></th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {formItems.length === 0 ? (
//                         <tr><td colSpan={6} className="p-6 text-center text-slate-400 text-sm italic border border-slate-300">Belum ada barang yang ditambahkan. Klik tombol "Tambah Baris".</td></tr>
//                       ) : (
//                         formItems.map((item, idx) => (
//                           <tr key={idx}>
//                             <td className="p-2 border border-slate-300 text-center text-sm">{idx + 1}</td>
//                             <td className="p-1 border border-slate-300">
//                               <select required className="w-full p-1.5 text-sm outline-none bg-transparent"
//                                 value={item.product_sku} onChange={(e) => handleItemChange(idx, "product_sku", e.target.value)}>
//                                 <option value="" disabled>Pilih Produk...</option>
//                                 {products.map(p => <option key={p.sku} value={p.sku}>[{p.sku}] {p.name}</option>)}
//                               </select>
//                             </td>
//                             <td className="p-1 border border-slate-300">
//                               <input type="number" min="1" required className="w-full p-1.5 text-sm text-center outline-none bg-transparent"
//                                 value={item.quantity || ''} onChange={(e) => handleItemChange(idx, "quantity", e.target.value)} />
//                             </td>
//                             <td className="p-1 border border-slate-300">
//                               <input type="number" min="0" required className="w-full p-1.5 text-sm text-right outline-none bg-transparent"
//                                 value={item.price || ''} onChange={(e) => handleItemChange(idx, "price", e.target.value)} />
//                             </td>
//                             <td className="p-2 border border-slate-300 text-right text-sm font-semibold bg-slate-50">
//                               {formatRupiah(item.sub_total)}
//                             </td>
//                             <td className="p-1 border border-slate-300 text-center">
//                               <button type="button" onClick={() => handleRemoveItem(idx)} className="text-red-500 hover:text-red-700 p-1 rounded"><Trash2 size={16} /></button>
//                             </td>
//                           </tr>
//                         ))
//                       )}
//                     </tbody>
//                     <tfoot className="bg-slate-50 font-bold">
//                       <tr>
//                         <td colSpan={4} className="p-3 border border-slate-300 text-right text-slate-700">GRAND TOTAL</td>
//                         <td className="p-3 border border-slate-300 text-right text-blue-700 text-lg">{formatRupiah(grandTotal)}</td>
//                         <td className="border border-slate-300"></td>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>

//                 {/* Catatan Tambahan */}
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Catatan Pesanan</label>
//                   <textarea rows={2} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//                     value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} placeholder="Instruksi khusus untuk pemasok..." />
//                 </div>
//               </div>

//               {/* FOOTER ACTION */}
//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
//                 <button type="submit" disabled={isSaving} className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors">
//                   {isSaving ? <Loader2 size={18} className="animate-spin" /> : <><Save size={18} /> Simpan Pesanan (PO)</>}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseOrderPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   Eye,
//   CheckCircle,
//   XCircle,
//   ArrowRightCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
// } from "lucide-react";

// type Contact = { id: number; name: string; type?: string };
// type Product = { sku: string; name: string; buy_price: number; stock: number };
// type PurchaseItem = {
//   id: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   tax_rate: number;
//   sub_total: number;
//   product?: Product;
// };
// type Purchase = {
//   id: number;
//   date: string;
//   due_date: string;
//   reference_no: string;
//   status: string;
//   total: number;
//   total_tax: number;
//   notes: string;
//   contact?: Contact;
//   items?: PurchaseItem[];
// };
// type RowForm = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   tax_rate: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;
// const formatDate = (s: string) => {
//   const d = new Date(s);
//   return Number.isNaN(d.getTime()) ? s : d.toLocaleDateString("id-ID");
// };

// export default function PurchaseOrderPage() {
//   const [purchases, setPurchases] = useState<Purchase[]>([]);
//   const [nextDocNumber, setNextDocNumber] = useState("");
//   const [suppliers, setSuppliers] = useState<Contact[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [detailPo, setDetailPo] = useState<Purchase | null>(null);
//   const [showPoModal, setShowPoModal] = useState(false);

//   const today = new Date().toISOString().split("T")[0];
//   const [contactId, setContactId] = useState("");
//   const [date, setDate] = useState(today);
//   const [dueDate, setDueDate] = useState(today);
//   const [rows, setRows] = useState<RowForm[]>([
//     { product_sku: "", quantity: 1, price: 0, tax_rate: 12 },
//   ]);
//   const [submitting, setSubmitting] = useState(false);

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchAll = useCallback(async () => {
//     setLoading(true);
//     try {
//       const [pRes, cRes, prodRes] = await Promise.all([
//         fetch(`${API_BASE}/purchases`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/contacts`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/products`, { headers: authHeaders() }),
//       ]);
//       const pJson = await pRes.json();
//       const cJson = await cRes.json();
//       const prodJson = await prodRes.json();

//       setPurchases(pJson.data || []);
//       setNextDocNumber(pJson.nextDocNumber || "");
//       const allContacts: Contact[] = cJson.data || [];
//       setSuppliers(allContacts.filter((c) => !c.type || c.type === "Supplier"));
//       setProducts(prodJson.data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAll();
//   }, [fetchAll]);

//   const updateRow = (idx: number, patch: Partial<RowForm>) => {
//     setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
//   };

//   const calcRowSub = (r: RowForm) => {
//     const dpp = r.quantity * r.price;
//     return dpp + dpp * (r.tax_rate / 100);
//   };

//   const grandTotal = rows.reduce((sum, r) => sum + calcRowSub(r), 0);

//   const handleSavePurchase = async (e: FormEvent, action: "po" | "quotation") => {
//     e.preventDefault();
//     if (!contactId || rows.some((r) => !r.product_sku)) {
//       alert("Lengkapi supplier dan produk terlebih dahulu.");
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const res = await fetch(`${API_BASE}/purchases`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date,
//           due_date: dueDate,
//           contact_id: Number(contactId),
//           action,
//           items: rows,
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) throw new Error(json.error || "Gagal menyimpan PO");
//       alert(json.message);
//       setShowPoModal(false);
//       setContactId("");
//       setRows([{ product_sku: "", quantity: 1, price: 0, tax_rate: 12 }]);
//       await fetchAll();
//     } catch (err) {
//       alert(err instanceof Error ? err.message : "Terjadi kesalahan");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleAction = async (
//     id: number,
//     endpoint: "convert" | "approve" | "reject",
//     confirmMsg: string
//   ) => {
//     if (!window.confirm(confirmMsg)) return;
//     const res = await fetch(`${API_BASE}/purchases/${id}/${endpoint}`, {
//       method: "POST",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses aksi");
//     alert(json.message);
//     await fetchAll();
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <ShoppingCart className="text-orange-500 w-7 h-7" /> Pesanan Pembelian (PO)
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Buat dokumen pemesanan barang ke Pemasok/Supplier
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => setShowPoModal(true)}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//         >
//           <Plus className="w-4 h-4" /> Buat PO Baru
//         </button>
//       </div>

//       {/* TABEL PO */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tanggal</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Supplier</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Jatuh Tempo</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Transaksi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data pesanan pembelian...
//                   </td>
//                 </tr>
//               ) : purchases.length > 0 ? (
//                 purchases.map((po) => (
//                   <tr key={po.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm text-slate-700">{formatDate(po.date)}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{po.reference_no || "-"}</td>
//                     <td className="p-4 text-sm font-medium text-blue-700">{po.contact?.name || "-"}</td>
//                     <td className="p-4 text-sm">
//                       <span className="px-2 py-1 rounded bg-slate-100 text-slate-700 font-medium border border-slate-200">
//                         {po.due_date ? formatDate(po.due_date) : "-"}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">
//                       {formatRp(po.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" ? (
//                         <span className="px-3 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <FileText className="w-3 h-3" /> Draf RFQ
//                         </span>
//                       ) : po.status === "Menunggu Persetujuan" ? (
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <Clock className="w-3 h-3" /> Menunggu
//                         </span>
//                       ) : po.status === "Pesanan" ? (
//                         <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <Check className="w-3 h-3" /> Disetujui
//                         </span>
//                       ) : po.status === "Ditolak" ? (
//                         <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold line-through">
//                           Ditolak
//                         </span>
//                       ) : po.status === "Diretur" ? (
//                         <span className="px-3 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <CornerUpRight className="w-3 h-3" /> Diretur
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
//                           {po.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(po)}
//                           title="Lihat Detail Barang"
//                           className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>

//                         {po.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleAction(
//                                 po.id,
//                                 "convert",
//                                 "Konversi draf RFQ ini menjadi Pesanan Pembelian (PO) resmi?"
//                               )
//                             }
//                             title="Konversi ke PO"
//                             className="text-orange-600 hover:bg-orange-50 p-2 rounded-lg"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}

//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleAction(po.id, "approve", "Setujui Pesanan Pembelian (PO) ini?")
//                               }
//                               title="Setujui PO"
//                               className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleAction(po.id, "reject", "Tolak Pesanan Pembelian (PO) ini?")
//                               }
//                               title="Tolak PO"
//                               className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500">
//                     Belum ada pesanan pembelian.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL DETAIL */}
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] border-t-4 border-orange-500"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Rincian Dokumen: {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 font-semibold mb-1">Supplier / Pemasok</p>
//                   <p className="font-bold text-slate-800 text-lg">{detailPo.contact?.name || "-"}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 font-semibold mb-1">Tanggal Terbit</p>
//                   <p className="font-bold text-slate-800 text-lg">{formatDate(detailPo.date)}</p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-300 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 text-slate-700">
//                     <tr>
//                       <th className="p-3 border-b text-sm font-semibold">Produk</th>
//                       <th className="p-3 border-b text-sm font-semibold text-center">Qty</th>
//                       <th className="p-3 border-b text-sm font-semibold text-right">Harga Beli</th>
//                       <th className="p-3 border-b text-sm font-semibold text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {(detailPo.items || []).map((item) => (
//                       <tr key={item.id} className="border-b border-slate-100">
//                         <td className="p-3 text-sm font-medium text-slate-800">
//                           {item.product?.name || item.product_sku}
//                         </td>
//                         <td className="p-3 text-sm text-center font-bold text-slate-700">
//                           {item.quantity.toLocaleString("id-ID")}
//                         </td>
//                         <td className="p-3 text-sm text-right text-slate-600">{formatRp(item.price)}</td>
//                         <td className="p-3 text-sm text-right font-bold text-slate-800">
//                           {formatRp(item.sub_total)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot>
//                     <tr className="bg-slate-50">
//                       <th colSpan={3} className="p-3 text-right font-bold text-slate-600 uppercase">
//                         Grand Total Keseluruhan
//                       </th>
//                       <th className="p-3 text-right font-black text-blue-700 text-lg">
//                         {formatRp(detailPo.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT PO BARU */}
//       {showPoModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPoModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col max-h-[95vh] border-t-4 border-orange-500"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Buat Pesanan Pembelian Baru</h3>
//               <button type="button" onClick={() => setShowPoModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto flex-1 space-y-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       Pilih Supplier
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-800"
//                     >
//                       <option value="">-- Pilih Pemasok --</option>
//                       {suppliers.map((s) => (
//                         <option key={s.id} value={s.id}>
//                           {s.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal</label>
//                     <input
//                       type="date"
//                       required
//                       value={date}
//                       onChange={(e) => setDate(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-800"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Jatuh Tempo</label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => setDueDate(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-800"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">No. Referensi / PO</label>
//                     <input
//                       type="text"
//                       value={nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-slate-100 text-slate-500 font-bold text-center"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800">Detail Pesanan Barang</h4>
//                     <button
//                       type="button"
//                       onClick={() =>
//                         setRows((prev) => [
//                           ...prev,
//                           { product_sku: "", quantity: 1, price: 0, tax_rate: 12 },
//                         ])
//                       }
//                       className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1"
//                     >
//                       <Plus className="w-3.5 h-3.5" /> Tambah Baris
//                     </button>
//                   </div>

//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 min-w-[700px]">
//                       <thead className="bg-slate-100 text-slate-700">
//                         <tr>
//                           <th className="p-2 border text-sm font-semibold">Produk</th>
//                           <th className="p-2 border text-sm font-semibold w-24">Qty</th>
//                           <th className="p-2 border text-sm font-semibold w-36">Harga Satuan</th>
//                           <th className="p-2 border text-sm font-semibold w-24 text-center">PPN</th>
//                           <th className="p-2 border text-sm font-semibold w-36 text-right">Subtotal</th>
//                           <th className="p-2 border w-12"></th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {rows.map((r, idx) => (
//                           <tr key={idx} className="hover:bg-slate-50">
//                             <td className="p-1.5 border">
//                               <select
//                                 required
//                                 value={r.product_sku}
//                                 onChange={(e) => {
//                                   const prod = products.find((p) => p.sku === e.target.value);
//                                   updateRow(idx, {
//                                     product_sku: e.target.value,
//                                     price: prod ? prod.buy_price : 0,
//                                   });
//                                 }}
//                                 className="w-full p-1.5 text-sm bg-white text-slate-800 outline-none"
//                               >
//                                 <option value="">Pilih Produk...</option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} (Stok: {p.stock})
//                                   </option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-1.5 border">
//                               <input
//                                 type="number"
//                                 min={1}
//                                 value={r.quantity}
//                                 onChange={(e) =>
//                                   updateRow(idx, { quantity: Math.max(1, Number(e.target.value)) })
//                                 }
//                                 className="w-full p-1.5 text-sm text-center font-bold outline-none"
//                               />
//                             </td>
//                             <td className="p-1.5 border">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={r.price}
//                                 onChange={(e) => updateRow(idx, { price: Number(e.target.value) })}
//                                 className="w-full p-1.5 text-sm text-right outline-none"
//                               />
//                             </td>
//                             <td className="p-1.5 border text-center">
//                               <select
//                                 value={r.tax_rate}
//                                 onChange={(e) => updateRow(idx, { tax_rate: Number(e.target.value) })}
//                                 className="w-full p-1.5 text-xs font-bold text-orange-600 text-center outline-none"
//                               >
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border text-right text-sm font-bold bg-slate-50 text-slate-800">
//                               {formatRp(calcRowSub(r))}
//                             </td>
//                             <td className="p-1 border text-center bg-red-50">
//                               {rows.length > 1 && (
//                                 <button
//                                   type="button"
//                                   onClick={() => setRows((prev) => prev.filter((_, i) => i !== idx))}
//                                   className="text-red-500 hover:text-red-700"
//                                 >
//                                   <Trash2 className="w-4 h-4 mx-auto" />
//                                 </button>
//                               )}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>

//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 p-4 bg-blue-50 rounded-lg border border-blue-100">
//                     GRAND TOTAL: {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowPoModal(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-200 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSavePurchase(e, "quotation")}
//                   className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 px-5 py-2.5 rounded-lg font-bold shadow-sm"
//                 >
//                   Simpan Draf (RFQ)
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSavePurchase(e, "po")}
//                   className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm flex items-center gap-2"
//                 >
//                   <Check className="w-4 h-4" /> Simpan Pesanan (PO)
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/PurchaseOrderPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   Eye,
//   CheckCircle,
//   XCircle,
//   ArrowRightCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
// } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type Contact = { id: number; name: string; type?: string };
// type Product = { sku: string; name: string; buy_price: number; stock: number };
// type PurchaseItem = {
//   id: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   tax_rate: number;
//   sub_total: number;
//   product?: Product;
// };
// type Purchase = {
//   id: number;
//   date: string;
//   due_date: string;
//   reference_no: string;
//   status: string;
//   total: number;
//   total_tax: number;
//   notes: string;
//   contact?: Contact;
//   items?: PurchaseItem[];
// };
// type RowForm = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   tax_rate: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function PurchaseOrderPage() {
//   const { locale, t } = useLanguage();
//   const [purchases, setPurchases] = useState<Purchase[]>([]);
//   const [nextDocNumber, setNextDocNumber] = useState("");
//   const [suppliers, setSuppliers] = useState<Contact[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [detailPo, setDetailPo] = useState<Purchase | null>(null);
//   const [showPoModal, setShowPoModal] = useState(false);

//   const today = new Date().toISOString().split("T")[0];
//   const [contactId, setContactId] = useState("");
//   const [date, setDate] = useState(today);
//   const [dueDate, setDueDate] = useState(today);
//   const [rows, setRows] = useState<RowForm[]>([
//     { product_sku: "", quantity: 1, price: 0, tax_rate: 12 },
//   ]);
//   const [submitting, setSubmitting] = useState(false);

//   const formatDate = (s: string) => {
//     const d = new Date(s);
//     return Number.isNaN(d.getTime())
//       ? s
//       : d.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB");
//   };

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchAll = useCallback(async () => {
//     setLoading(true);
//     try {
//       const [pRes, cRes, prodRes] = await Promise.all([
//         fetch(`${API_BASE}/purchases`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/contacts`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/products`, { headers: authHeaders() }),
//       ]);
//       const pJson = await pRes.json();
//       const cJson = await cRes.json();
//       const prodJson = await prodRes.json();

//       setPurchases(pJson.data || []);
//       setNextDocNumber(pJson.nextDocNumber || "");
//       const allContacts: Contact[] = cJson.data || [];
//       setSuppliers(allContacts.filter((c) => !c.type || c.type === "Supplier"));
//       setProducts(prodJson.data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAll();
//   }, [fetchAll]);

//   const updateRow = (idx: number, patch: Partial<RowForm>) => {
//     setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
//   };

//   const calcRowSub = (r: RowForm) => {
//     const dpp = r.quantity * r.price;
//     return dpp + dpp * (r.tax_rate / 100);
//   };

//   const grandTotal = rows.reduce((sum, r) => sum + calcRowSub(r), 0);

//   const handleSavePurchase = async (e: FormEvent, action: "po" | "quotation") => {
//     e.preventDefault();
//     if (!contactId || rows.some((r) => !r.product_sku)) {
//       alert(t("purchaseOrder.errFillForm"));
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const res = await fetch(`${API_BASE}/purchases`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date,
//           due_date: dueDate,
//           contact_id: Number(contactId),
//           action,
//           items: rows,
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) throw new Error(json.error || t("purchaseOrder.errSave"));
//       alert(json.message);
//       setShowPoModal(false);
//       setContactId("");
//       setRows([{ product_sku: "", quantity: 1, price: 0, tax_rate: 12 }]);
//       await fetchAll();
//     } catch (err) {
//       alert(err instanceof Error ? err.message : t("purchaseOrder.errGeneral"));
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleAction = async (
//     id: number,
//     endpoint: "convert" | "approve" | "reject",
//     confirmMsg: string
//   ) => {
//     if (!window.confirm(confirmMsg)) return;
//     const res = await fetch(`${API_BASE}/purchases/${id}/${endpoint}`, {
//       method: "POST",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || t("purchaseOrder.errAction"));
//     alert(json.message);
//     await fetchAll();
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <ShoppingCart className="text-orange-500 w-7 h-7" /> {t("purchaseOrder.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("purchaseOrder.subtitle")}</p>
//         </div>

//         <button
//           type="button"
//           onClick={() => setShowPoModal(true)}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//         >
//           <Plus className="w-4 h-4" /> {t("purchaseOrder.createNew")}
//         </button>
//       </div>

//       {/* TABEL PO */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseOrder.colDate")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseOrder.colRefNo")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseOrder.colSupplier")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseOrder.colDueDate")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">{t("purchaseOrder.colTotal")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("purchaseOrder.colStatus")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("purchaseOrder.colAction")}</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500 animate-pulse">
//                     {t("purchaseOrder.loading")}
//                   </td>
//                 </tr>
//               ) : purchases.length > 0 ? (
//                 purchases.map((po) => (
//                   <tr key={po.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm text-slate-700">{formatDate(po.date)}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{po.reference_no || "-"}</td>
//                     <td className="p-4 text-sm font-medium text-blue-700">{po.contact?.name || "-"}</td>
//                     <td className="p-4 text-sm">
//                       <span className="px-2 py-1 rounded bg-slate-100 text-slate-700 font-medium border border-slate-200">
//                         {po.due_date ? formatDate(po.due_date) : "-"}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">
//                       {formatRp(po.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" ? (
//                         <span className="px-3 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <FileText className="w-3 h-3" /> {t("purchaseOrder.statusRfq")}
//                         </span>
//                       ) : po.status === "Menunggu Persetujuan" ? (
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <Clock className="w-3 h-3" /> {t("purchaseOrder.statusPending")}
//                         </span>
//                       ) : po.status === "Pesanan" ? (
//                         <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <Check className="w-3 h-3" /> {t("purchaseOrder.statusApproved")}
//                         </span>
//                       ) : po.status === "Ditolak" ? (
//                         <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold line-through">
//                           {t("purchaseOrder.statusRejected")}
//                         </span>
//                       ) : po.status === "Diretur" ? (
//                         <span className="px-3 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <CornerUpRight className="w-3 h-3" /> {t("purchaseOrder.statusReturned")}
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
//                           {po.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(po)}
//                           title={t("purchaseOrder.viewDetail")}
//                           className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>

//                         {po.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleAction(po.id, "convert", t("purchaseOrder.confirmConvert"))
//                             }
//                             title={t("purchaseOrder.convertToPo")}
//                             className="text-orange-600 hover:bg-orange-50 p-2 rounded-lg"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}

//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleAction(po.id, "approve", t("purchaseOrder.confirmApprove"))
//                               }
//                               title={t("purchaseOrder.approvePo")}
//                               className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleAction(po.id, "reject", t("purchaseOrder.confirmReject"))
//                               }
//                               title={t("purchaseOrder.rejectPo")}
//                               className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500">
//                     {t("purchaseOrder.empty")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL DETAIL */}
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] border-t-4 border-orange-500"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {t("purchaseOrder.detailTitle")} {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 font-semibold mb-1">{t("purchaseOrder.supplierLabel")}</p>
//                   <p className="font-bold text-slate-800 text-lg">{detailPo.contact?.name || "-"}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 font-semibold mb-1">{t("purchaseOrder.issueDateLabel")}</p>
//                   <p className="font-bold text-slate-800 text-lg">{formatDate(detailPo.date)}</p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-300 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 text-slate-700">
//                     <tr>
//                       <th className="p-3 border-b text-sm font-semibold">{t("purchaseOrder.colProduct")}</th>
//                       <th className="p-3 border-b text-sm font-semibold text-center">{t("purchaseOrder.colQty")}</th>
//                       <th className="p-3 border-b text-sm font-semibold text-right">{t("purchaseOrder.colBuyPrice")}</th>
//                       <th className="p-3 border-b text-sm font-semibold text-right">{t("purchaseOrder.colSubtotal")}</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {(detailPo.items || []).map((item) => (
//                       <tr key={item.id} className="border-b border-slate-100">
//                         <td className="p-3 text-sm font-medium text-slate-800">
//                           {item.product?.name || item.product_sku}
//                         </td>
//                         <td className="p-3 text-sm text-center font-bold text-slate-700">
//                           {item.quantity.toLocaleString("id-ID")}
//                         </td>
//                         <td className="p-3 text-sm text-right text-slate-600">{formatRp(item.price)}</td>
//                         <td className="p-3 text-sm text-right font-bold text-slate-800">
//                           {formatRp(item.sub_total)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot>
//                     <tr className="bg-slate-50">
//                       <th colSpan={3} className="p-3 text-right font-bold text-slate-600 uppercase">
//                         {t("purchaseOrder.grandTotalAll")}
//                       </th>
//                       <th className="p-3 text-right font-black text-blue-700 text-lg">
//                         {formatRp(detailPo.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT PO BARU */}
//       {showPoModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPoModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col max-h-[95vh] border-t-4 border-orange-500"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">{t("purchaseOrder.modalCreateTitle")}</h3>
//               <button type="button" onClick={() => setShowPoModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto flex-1 space-y-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       {t("purchaseOrder.selectSupplier")}
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-800"
//                     >
//                       <option value="">{t("purchaseOrder.selectSupplierPlaceholder")}</option>
//                       {suppliers.map((s) => (
//                         <option key={s.id} value={s.id}>
//                           {s.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">{t("purchaseOrder.colDate")}</label>
//                     <input
//                       type="date"
//                       required
//                       value={date}
//                       onChange={(e) => setDate(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-800"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">{t("purchaseOrder.colDueDate")}</label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => setDueDate(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-800"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">{t("purchaseOrder.refPoLabel")}</label>
//                     <input
//                       type="text"
//                       value={nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-slate-100 text-slate-500 font-bold text-center"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800">{t("purchaseOrder.itemsTitle")}</h4>
//                     <button
//                       type="button"
//                       onClick={() =>
//                         setRows((prev) => [
//                           ...prev,
//                           { product_sku: "", quantity: 1, price: 0, tax_rate: 12 },
//                         ])
//                       }
//                       className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1"
//                     >
//                       <Plus className="w-3.5 h-3.5" /> {t("purchaseOrder.addRow")}
//                     </button>
//                   </div>

//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 min-w-[700px]">
//                       <thead className="bg-slate-100 text-slate-700">
//                         <tr>
//                           <th className="p-2 border text-sm font-semibold">{t("purchaseOrder.colProduct")}</th>
//                           <th className="p-2 border text-sm font-semibold w-24">{t("purchaseOrder.colQty")}</th>
//                           <th className="p-2 border text-sm font-semibold w-36">{t("purchaseOrder.colUnitPrice")}</th>
//                           <th className="p-2 border text-sm font-semibold w-24 text-center">{t("purchaseOrder.colTax")}</th>
//                           <th className="p-2 border text-sm font-semibold w-36 text-right">{t("purchaseOrder.colSubtotal")}</th>
//                           <th className="p-2 border w-12"></th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {rows.map((r, idx) => (
//                           <tr key={idx} className="hover:bg-slate-50">
//                             <td className="p-1.5 border">
//                               <select
//                                 required
//                                 value={r.product_sku}
//                                 onChange={(e) => {
//                                   const prod = products.find((p) => p.sku === e.target.value);
//                                   updateRow(idx, {
//                                     product_sku: e.target.value,
//                                     price: prod ? prod.buy_price : 0,
//                                   });
//                                 }}
//                                 className="w-full p-1.5 text-sm bg-white text-slate-800 outline-none"
//                               >
//                                 <option value="">{t("purchaseOrder.selectProduct")}</option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} ({t("purchaseOrder.stockLabel")} {p.stock})
//                                   </option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-1.5 border">
//                               <input
//                                 type="number"
//                                 min={1}
//                                 value={r.quantity}
//                                 onChange={(e) =>
//                                   updateRow(idx, { quantity: Math.max(1, Number(e.target.value)) })
//                                 }
//                                 className="w-full p-1.5 text-sm text-center font-bold outline-none"
//                               />
//                             </td>
//                             <td className="p-1.5 border">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={r.price}
//                                 onChange={(e) => updateRow(idx, { price: Number(e.target.value) })}
//                                 className="w-full p-1.5 text-sm text-right outline-none"
//                               />
//                             </td>
//                             <td className="p-1.5 border text-center">
//                               <select
//                                 value={r.tax_rate}
//                                 onChange={(e) => updateRow(idx, { tax_rate: Number(e.target.value) })}
//                                 className="w-full p-1.5 text-xs font-bold text-orange-600 text-center outline-none"
//                               >
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border text-right text-sm font-bold bg-slate-50 text-slate-800">
//                               {formatRp(calcRowSub(r))}
//                             </td>
//                             <td className="p-1 border text-center bg-red-50">
//                               {rows.length > 1 && (
//                                 <button
//                                   type="button"
//                                   onClick={() => setRows((prev) => prev.filter((_, i) => i !== idx))}
//                                   className="text-red-500 hover:text-red-700"
//                                 >
//                                   <Trash2 className="w-4 h-4 mx-auto" />
//                                 </button>
//                               )}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>

//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 p-4 bg-blue-50 rounded-lg border border-blue-100">
//                     {t("purchaseOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowPoModal(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-200 rounded-lg"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSavePurchase(e, "quotation")}
//                   className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 px-5 py-2.5 rounded-lg font-bold shadow-sm"
//                 >
//                   {t("purchaseOrder.saveRfq")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSavePurchase(e, "po")}
//                   className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm flex items-center gap-2"
//                 >
//                   <Check className="w-4 h-4" /> {t("purchaseOrder.savePo")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/purchases/PurchaseOrderPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   Eye,
//   ArrowRightCircle,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   buy_price: number;
//   total_stock?: number;
// };

// type SupplierOption = { id: number; name: string };

// type PurchaseItemRow = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type PurchaseDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: PurchaseItemRow[];
// };

// const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) => (s ? new Date(s).toLocaleDateString("id-ID") : "-");
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function PurchaseOrderPage() {
//   const [purchases, setPurchases] = useState<PurchaseDoc[]>([]);
//   const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
//   const [products, setProducts] = useState<ProductOption[]>([]);
//   const [nextDocNumber, setNextDocNumber] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailPo, setDetailPo] = useState<PurchaseDoc | null>(null);

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [poDate, setPoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<PurchaseItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/purchases");
//       const d = res.data?.data;
//       setPurchases(d?.purchases ?? []);
//       setSuppliers(d?.suppliers ?? []);
//       setProducts(d?.products ?? []);
//       setNextDocNumber(d?.nextDocNumber ?? "");
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memuat data pembelian.") });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setPoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (poDate) {
//       const d = new Date(poDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (poDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(poDate).getTime()) / (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   const addRow = () =>
//     setItems((prev) => [...prev, { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 }]);

//   const removeRow = (idx: number) => setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (idx: number, field: keyof PurchaseItemRow, value: string | number) => {
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return { ...row, product_sku: String(value), price: found ? Number(found.buy_price) : 0 };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: PurchaseItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (e: FormEvent, action: "po" | "quotation") => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/purchases", {
//         contact_id: Number(contactId),
//         date: poDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({ type: "success", msg: res.data?.message || "Dokumen pembelian berhasil dibuat!" });
//       setShowCreateModal(false);
//       setContactId("");
//       setItems([{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 }]);
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal menyimpan dokumen pembelian.") });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleQuickAction = async (endpoint: string, confirmText: string) => {
//     if (!window.confirm(confirmText)) return;
//     try {
//       const res = await api.post(endpoint);
//       setFeedback({ type: "success", msg: res.data?.message || "Aksi berhasil." });
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memproses aksi.") });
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

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold flex items-center gap-3">
//             <ShoppingCart className="text-orange-500 w-7 h-7" /> Pesanan Pembelian (PO)
//           </h1>
//           <p className="text-slate-500 mt-1">Buat dokumen pemesanan barang ke Pemasok / Supplier</p>
//         </div>
//         <button
//           onClick={() => setShowCreateModal(true)}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2"
//         >
//           <Plus className="w-4 h-4" /> Buat PO Baru
//         </button>
//       </div>

//       {/* TABEL PO */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 border-b border-slate-200 text-sm text-slate-600">
//               <tr>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Supplier</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Jatuh Tempo</th>
//                 <th className="p-4 font-semibold text-right">Total Transaksi</th>
//                 <th className="p-4 font-semibold text-center">Status</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr key={i} className="border-b border-slate-100 animate-pulse">
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-20" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-32" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-28" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-40" /></td>
//                     <td className="p-4"><div className="h-6 bg-slate-200 rounded w-24" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 rounded w-24 ml-auto" /></td>
//                     <td className="p-4"><div className="h-6 bg-slate-200 rounded-full w-20 mx-auto" /></td>
//                     <td className="p-4"><div className="h-6 bg-slate-200 rounded w-16 mx-auto" /></td>
//                   </tr>
//                 ))
//               ) : purchases.length === 0 ? (
//                 <tr><td colSpan={8} className="p-10 text-center text-slate-500">Belum ada pesanan pembelian.</td></tr>
//               ) : (
//                 purchases.map((po) => (
//                   <tr key={po.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm text-slate-700">{formatDate(po.date)}</td>
//                     <td className="p-4 text-sm font-bold">{po.reference_no || "-"}</td>
//                     <td className="p-4 text-sm font-medium text-blue-700">{po.contact?.name || "-"}</td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {po.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold truncate">{po.items[0].product?.name || po.items[0].product_sku}</div>
//                           <span className="text-[11px] text-slate-500">
//                             {po.items[0].quantity.toLocaleString("id-ID")} {po.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : po.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {po.items.map((item, i) => (
//                             <li key={i} className="flex justify-between gap-2 bg-slate-50 px-2 py-1 rounded border border-slate-100">
//                               <span className="truncate">• {item.product?.name || item.product_sku}</span>
//                               <span className="text-[10px] font-bold text-orange-600 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")} {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : "-"}
//                     </td>
//                     <td className="p-4 text-sm">
//                       {po.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 text-slate-700 font-medium border border-slate-200">
//                           {formatDate(po.due_date)}
//                         </span>
//                       ) : "-"}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-right">{formatRp(po.total)}</td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 text-slate-600 border rounded-full text-xs font-bold inline-flex items-center gap-1"><FileText className="w-3 h-3" /> Draf RFQ</span>
//                       )}
//                       {po.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold inline-flex items-center gap-1"><Clock className="w-3 h-3" /> Menunggu</span>
//                       )}
//                       {po.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold inline-flex items-center gap-1"><Check className="w-3 h-3" /> Disetujui</span>
//                       )}
//                       {po.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold line-through">Ditolak</span>
//                       )}
//                       {po.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-bold inline-flex items-center gap-1"><CornerUpRight className="w-3 h-3" /> Diretur</span>
//                       )}
//                       {!["Penawaran", "Menunggu Persetujuan", "Pesanan", "Ditolak", "Diretur"].includes(po.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">{po.status}</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button onClick={() => setDetailPo(po)} className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg" title="Lihat Detail">
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {po.status === "Penawaran" && (
//                           <button
//                             onClick={() => handleQuickAction(`/purchases/${po.id}/convert`, "Konversi Draf RFQ ini menjadi PO resmi?")}
//                             className="text-orange-600 hover:bg-orange-50 p-2 rounded-lg"
//                             title="Konversi ke PO"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               onClick={() => handleQuickAction(`/purchases/${po.id}/approve`, "Setujui PO ini?")}
//                               className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg"
//                               title="Setujui PO"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               onClick={() => handleQuickAction(`/purchases/${po.id}/reject`, "Tolak PO ini secara permanen?")}
//                               className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
//                               title="Tolak PO"
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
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
//       {detailPo && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm" onClick={() => setDetailPo(null)}>
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-orange-500" onClick={(e) => e.stopPropagation()}>
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Rincian Dokumen: {detailPo.reference_no || `#${detailPo.id}`}</h3>
//               <button onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-red-500"><X className="w-5 h-5" /></button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 font-semibold">Supplier / Pemasok</p>
//                   <p className="font-bold text-lg">{detailPo.contact?.name}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 font-semibold">Tanggal Terbit</p>
//                   <p className="font-bold text-lg">{formatDate(detailPo.date)}</p>
//                 </div>
//               </div>
//               <table className="w-full text-left border border-slate-200 rounded-lg overflow-hidden">
//                 <thead className="bg-slate-100 text-sm">
//                   <tr>
//                     <th className="p-3">Produk</th>
//                     <th className="p-3 text-center">Qty</th>
//                     <th className="p-3 text-right">Harga Beli</th>
//                     <th className="p-3 text-right">Diskon</th>
//                     <th className="p-3 text-right">Subtotal</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailPo.items.map((item, idx) => (
//                     <tr key={idx} className="border-t text-sm">
//                       <td className="p-3 font-medium">{item.product?.name || item.product_sku}</td>
//                       <td className="p-3 text-center font-bold">{item.quantity.toLocaleString("id-ID")}</td>
//                       <td className="p-3 text-right">{formatRp(item.price)}</td>
//                       <td className="p-3 text-right text-rose-600">{item.discount > 0 ? `-${formatRp(item.discount)}` : "-"}</td>
//                       <td className="p-3 text-right font-bold">{formatRp(item.sub_total ?? calcRowSubtotal(item))}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//                 <tfoot className="bg-slate-50 border-t">
//                   <tr>
//                     <th colSpan={4} className="p-3 text-right uppercase text-slate-600">Grand Total</th>
//                     <th className="p-3 text-right font-black text-blue-700 text-lg">{formatRp(detailPo.total)}</th>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT PO BARU */}
//       {showCreateModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-orange-500">
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Buat Pesanan Pembelian Baru</h3>
//               <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-red-500"><X className="w-5 h-5" /></button>
//             </div>
//             <form className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto space-y-6 flex-1">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 p-4 rounded-lg border">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold mb-1">Pilih Supplier</label>
//                     <select required value={contactId} onChange={(e) => setContactId(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white">
//                       <option value="" disabled>-- Pilih Pemasok --</option>
//                       {suppliers.map((s) => (
//                         <option key={s.id} value={s.id}>{s.name}</option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">Tanggal PO</label>
//                     <input type="date" required value={poDate} onChange={(e) => handleDateChange(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">Tempo (Hari)</label>
//                     <input type="number" min={0} value={dueDays} onChange={(e) => handleDueDaysChange(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm font-bold text-center bg-white" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">Jatuh Tempo</label>
//                     <input type="date" required value={dueDate} onChange={(e) => handleDueDateChange(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">No. Referensi</label>
//                     <input type="text" value={nextDocNumber} disabled className="w-full border rounded-lg p-2.5 text-sm bg-slate-100 text-slate-500 font-bold text-center" />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold">Detail Pesanan Barang</h4>
//                     <button type="button" onClick={addRow} className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1">
//                       <Plus className="w-4 h-4" /> Tambah Baris
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 min-w-[750px]">
//                       <thead className="bg-slate-100 text-sm">
//                         <tr>
//                           <th className="p-2 border">Produk</th>
//                           <th className="p-2 border w-20">Qty</th>
//                           <th className="p-2 border w-32">Harga Satuan</th>
//                           <th className="p-2 border w-28">Diskon (Rp)</th>
//                           <th className="p-2 border w-20 text-center">PPN</th>
//                           <th className="p-2 border w-32 text-right">Subtotal</th>
//                           <th className="p-2 border w-10"></th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => (
//                           <tr key={idx}>
//                             <td className="p-1 border">
//                               <select required value={row.product_sku} onChange={(e) => updateRow(idx, "product_sku", e.target.value)} className="w-full p-1.5 text-sm bg-transparent">
//                                 <option value="" disabled>Pilih Produk...</option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>[{p.sku}] {p.name} (Stok: {p.total_stock ?? 0})</option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-1 border">
//                               <input type="number" min={1} value={row.quantity} onChange={(e) => updateRow(idx, "quantity", e.target.value)} className="w-full p-1.5 text-sm text-center font-bold" />
//                             </td>
//                             <td className="p-1 border">
//                               <input type="number" min={0} value={row.price} onChange={(e) => updateRow(idx, "price", e.target.value)} className="w-full p-1.5 text-sm text-right" />
//                             </td>
//                             <td className="p-1 border">
//                               <input type="number" min={0} value={row.discount} onChange={(e) => updateRow(idx, "discount", e.target.value)} className="w-full p-1.5 text-sm text-right text-rose-600" />
//                             </td>
//                             <td className="p-1 border text-center">
//                               <select value={row.tax_rate} onChange={(e) => updateRow(idx, "tax_rate", e.target.value)} className="w-full p-1.5 text-xs font-bold text-orange-600 text-center">
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border text-right text-sm font-bold bg-slate-50">{formatRp(calcRowSubtotal(row))}</td>
//                             <td className="p-1 border text-center bg-red-50">
//                               <button type="button" onClick={() => removeRow(idx)} disabled={items.length === 1} className="text-red-500 disabled:opacity-30">
//                                 <Trash2 className="w-4 h-4 mx-auto" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 p-4 bg-blue-50 rounded-lg border border-blue-100">
//                     GRAND TOTAL: {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t bg-slate-50 flex justify-end gap-3">
//                 <button type="button" onClick={() => setShowCreateModal(false)} className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-200 rounded-lg">Batal</button>
//                 <button type="button" disabled={submitting} onClick={(e) => handleSubmit(e, "quotation")} className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 px-5 py-2.5 rounded-lg font-bold">
//                   Simpan Draf (RFQ)
//                 </button>
//                 <button type="button" disabled={submitting} onClick={(e) => handleSubmit(e, "po")} className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <Check className="w-4 h-4" /> Simpan Pesanan (PO)
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/purchases/PurchaseOrderPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   Eye,
//   ArrowRightCircle,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   buy_price: number;
//   total_stock?: number;
// };

// type SupplierOption = { id: number; name: string };

// type PurchaseItemRow = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type PurchaseDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: PurchaseItemRow[];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function PurchaseOrderPage() {
//   const [purchases, setPurchases] = useState<PurchaseDoc[]>([]);
//   const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
//   const [products, setProducts] = useState<ProductOption[]>([]);
//   const [nextDocNumber, setNextDocNumber] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailPo, setDetailPo] = useState<PurchaseDoc | null>(null);

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [poDate, setPoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<PurchaseItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/purchases");
//       const d = res.data?.data;
//       setPurchases(d?.purchases ?? []);
//       setSuppliers(d?.suppliers ?? []);
//       setProducts(d?.products ?? []);
//       setNextDocNumber(d?.nextDocNumber ?? "");
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data pembelian."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setPoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (poDate) {
//       const d = new Date(poDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (poDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(poDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof PurchaseItemRow,
//     value: string | number
//   ) => {
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.buy_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: PurchaseItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (e: FormEvent, action: "po" | "quotation") => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/purchases", {
//         contact_id: Number(contactId),
//         date: poDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Dokumen pembelian berhasil dibuat!",
//       });
//       setShowCreateModal(false);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//       ]);
//       await fetchData();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan dokumen pembelian."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleQuickAction = async (endpoint: string, confirmText: string) => {
//     if (!window.confirm(confirmText)) return;
//     try {
//       const res = await api.post(endpoint);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Aksi berhasil.",
//       });
//       await fetchData();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses aksi."),
//       });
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
//             <ShoppingCart className="text-orange-500 dark:text-orange-400 w-7 h-7" />{" "}
//             Pesanan Pembelian (PO)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Buat dokumen pemesanan barang ke Pemasok / Supplier
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowCreateModal(true)}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Plus className="w-4 h-4" /> Buat PO Baru
//         </button>
//       </div>

//       {/* TABEL PO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Supplier</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Jatuh Tempo</th>
//                 <th className="p-4 font-semibold text-right">
//                   Total Transaksi
//                 </th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : purchases.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada pesanan pembelian.
//                   </td>
//                 </tr>
//               ) : (
//                 purchases.map((po) => (
//                   <tr
//                     key={po.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(po.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {po.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-blue-700 dark:text-blue-400">
//                       {po.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {po.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {po.items[0].product?.name ||
//                               po.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {po.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {po.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : po.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {po.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm">
//                       {po.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(po.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(po.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" /> Draf RFQ
//                         </span>
//                       )}
//                       {po.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" /> Menunggu
//                         </span>
//                       )}
//                       {po.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" /> Disetujui
//                         </span>
//                       )}
//                       {po.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           Ditolak
//                         </span>
//                       )}
//                       {po.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerUpRight className="w-3 h-3" /> Diretur
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(po.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {po.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(po)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title="Lihat Detail"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {po.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/purchases/${po.id}/convert`,
//                                 "Konversi Draf RFQ ini menjadi PO resmi?"
//                               )
//                             }
//                             className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 p-2 rounded-lg transition-colors"
//                             title="Konversi ke PO"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/approve`,
//                                   "Setujui PO ini?"
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title="Setujui PO"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/reject`,
//                                   "Tolak PO ini secara permanen?"
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title="Tolak PO"
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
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
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Dokumen: {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailPo(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Supplier / Pemasok
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailPo.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Tanggal Terbit
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailPo.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">Produk</th>
//                       <th className="p-3 text-center">Qty</th>
//                       <th className="p-3 text-right">Harga Beli</th>
//                       <th className="p-3 text-right">Diskon</th>
//                       <th className="p-3 text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailPo.items.map((item, idx) => (
//                       <tr
//                         key={idx}
//                         className="border-t border-slate-100 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/30"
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
//                         <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                           {item.discount > 0
//                             ? `-${formatRp(item.discount)}`
//                             : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total ?? calcRowSubtotal(item))}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={4}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         Grand Total
//                       </th>
//                       <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                         {formatRp(detailPo.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT PO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Buat Pesanan Pembelian Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowCreateModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto space-y-6 flex-1">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Pilih Supplier
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-orange-500"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Pemasok --
//                       </option>
//                       {suppliers.map((s) => (
//                         <option key={s.id} value={s.id}>
//                           {s.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tanggal PO
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={poDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tempo (Hari)
//                     </label>
//                     <input
//                       type="number"
//                       min={0}
//                       value={dueDays}
//                       onChange={(e) =>
//                         handleDueDaysChange(Number(e.target.value))
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-bold text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Jatuh Tempo
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => handleDueDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       No. Referensi
//                     </label>
//                     <input
//                       type="text"
//                       value={nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       Detail Pesanan Barang
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> Tambah Baris
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             Produk
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             Qty
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             Harga Satuan
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             Diskon (Rp)
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             PPN
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             Subtotal
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => (
//                           <tr
//                             key={idx}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                           >
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <select
//                                 required
//                                 value={row.product_sku}
//                                 onChange={(e) =>
//                                   updateRow(idx, "product_sku", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm bg-transparent dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
//                               >
//                                 <option value="" disabled>
//                                   Pilih Produk...
//                                 </option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} (Stok:{" "}
//                                     {p.total_stock ?? 0})
//                                   </option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={1}
//                                 value={row.quantity}
//                                 onChange={(e) =>
//                                   updateRow(idx, "quantity", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.price}
//                                 onChange={(e) =>
//                                   updateRow(idx, "price", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.discount}
//                                 onChange={(e) =>
//                                   updateRow(idx, "discount", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                               <select
//                                 value={row.tax_rate}
//                                 onChange={(e) =>
//                                   updateRow(idx, "tax_rate", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                               >
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                               {formatRp(calcRowSubtotal(row))}
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                               <button
//                                 type="button"
//                                 onClick={() => removeRow(idx)}
//                                 disabled={items.length === 1}
//                                 className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                               >
//                                 <Trash2 className="w-4 h-4 mx-auto" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 dark:text-blue-400 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
//                     GRAND TOTAL: {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "quotation")}
//                   className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                 >
//                   Simpan Draf (RFQ)
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "po")}
//                   className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Pesanan (PO)"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseOrderPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   Eye,
//   ArrowRightCircle,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   buy_price: number;
//   total_stock?: number;
// };

// type SupplierOption = { id: number; name: string };

// type PurchaseItemRow = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type PurchaseDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: PurchaseItemRow[];
// };

// type PurchaseOrderCache = {
//   purchases: PurchaseDoc[];
//   suppliers: SupplierOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// const CACHE_KEY = "bmp_purchase_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function PurchaseOrderPage() {
//   const initialCacheRef = useRef<PurchaseOrderCache | null>(
//     readSwrCache<PurchaseOrderCache>(CACHE_KEY)
//   );

//   const [purchases, setPurchases] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.purchases ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOption[]>(
//     () => initialCacheRef.current?.suppliers ?? []
//   );
//   const [products, setProducts] = useState<ProductOption[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [nextDocNumber, setNextDocNumber] = useState(
//     () => initialCacheRef.current?.nextDocNumber ?? ""
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailPo, setDetailPo] = useState<PurchaseDoc | null>(null);

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [poDate, setPoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<PurchaseItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/purchases", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: PurchaseOrderCache = {
//         purchases: d?.purchases ?? [],
//         suppliers: d?.suppliers ?? [],
//         products: d?.products ?? [],
//         nextDocNumber: d?.nextDocNumber ?? "",
//       };
//       setPurchases(fresh.purchases);
//       setSuppliers(fresh.suppliers);
//       setProducts(fresh.products);
//       setNextDocNumber(fresh.nextDocNumber);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data pembelian."),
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

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setPoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (poDate) {
//       const d = new Date(poDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (poDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(poDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof PurchaseItemRow,
//     value: string | number
//   ) => {
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.buy_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: PurchaseItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (e: FormEvent, action: "po" | "quotation") => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/purchases", {
//         contact_id: Number(contactId),
//         date: poDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Dokumen pembelian berhasil dibuat!",
//       });
//       setShowCreateModal(false);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//       ]);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan dokumen pembelian."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleQuickAction = async (endpoint: string, confirmText: string) => {
//     if (!window.confirm(confirmText)) return;
//     try {
//       const res = await api.post(endpoint);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Aksi berhasil.",
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses aksi."),
//       });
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
//             <ShoppingCart className="text-orange-500 dark:text-orange-400 w-7 h-7" />{" "}
//             Pesanan Pembelian (PO)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Buat dokumen pemesanan barang ke Pemasok / Supplier
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowCreateModal(true)}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Plus className="w-4 h-4" /> Buat PO Baru
//         </button>
//       </div>

//       {/* TABEL PO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Supplier</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Jatuh Tempo</th>
//                 <th className="p-4 font-semibold text-right">
//                   Total Transaksi
//                 </th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : purchases.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada pesanan pembelian.
//                   </td>
//                 </tr>
//               ) : (
//                 purchases.map((po) => (
//                   <tr
//                     key={po.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(po.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {po.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-blue-700 dark:text-blue-400">
//                       {po.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {po.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {po.items[0].product?.name ||
//                               po.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {po.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {po.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : po.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {po.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm">
//                       {po.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(po.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(po.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" /> Draf RFQ
//                         </span>
//                       )}
//                       {po.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" /> Menunggu
//                         </span>
//                       )}
//                       {po.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" /> Disetujui
//                         </span>
//                       )}
//                       {po.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           Ditolak
//                         </span>
//                       )}
//                       {po.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerUpRight className="w-3 h-3" /> Diretur
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(po.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {po.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(po)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title="Lihat Detail"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {po.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/purchases/${po.id}/convert`,
//                                 "Konversi Draf RFQ ini menjadi PO resmi?"
//                               )
//                             }
//                             className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 p-2 rounded-lg transition-colors"
//                             title="Konversi ke PO"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/approve`,
//                                   "Setujui PO ini?"
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title="Setujui PO"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/reject`,
//                                   "Tolak PO ini secara permanen?"
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title="Tolak PO"
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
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
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Dokumen: {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailPo(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Supplier / Pemasok
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailPo.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Tanggal Terbit
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailPo.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">Produk</th>
//                       <th className="p-3 text-center">Qty</th>
//                       <th className="p-3 text-right">Harga Beli</th>
//                       <th className="p-3 text-right">Diskon</th>
//                       <th className="p-3 text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailPo.items.map((item, idx) => (
//                       <tr
//                         key={idx}
//                         className="border-t border-slate-100 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/30"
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
//                         <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                           {item.discount > 0
//                             ? `-${formatRp(item.discount)}`
//                             : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total ?? calcRowSubtotal(item))}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={4}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         Grand Total
//                       </th>
//                       <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                         {formatRp(detailPo.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT PO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Buat Pesanan Pembelian Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowCreateModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto space-y-6 flex-1">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Pilih Supplier
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-orange-500"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Pemasok --
//                       </option>
//                       {suppliers.map((s) => (
//                         <option key={s.id} value={s.id}>
//                           {s.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tanggal PO
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={poDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tempo (Hari)
//                     </label>
//                     <input
//                       type="number"
//                       min={0}
//                       value={dueDays}
//                       onChange={(e) =>
//                         handleDueDaysChange(Number(e.target.value))
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-bold text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Jatuh Tempo
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => handleDueDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       No. Referensi
//                     </label>
//                     <input
//                       type="text"
//                       value={nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       Detail Pesanan Barang
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> Tambah Baris
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             Produk
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             Qty
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             Harga Satuan
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             Diskon (Rp)
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             PPN
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             Subtotal
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => (
//                           <tr
//                             key={idx}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                           >
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <select
//                                 required
//                                 value={row.product_sku}
//                                 onChange={(e) =>
//                                   updateRow(idx, "product_sku", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm bg-transparent dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
//                               >
//                                 <option value="" disabled>
//                                   Pilih Produk...
//                                 </option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} (Stok:{" "}
//                                     {p.total_stock ?? 0})
//                                   </option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={1}
//                                 value={row.quantity}
//                                 onChange={(e) =>
//                                   updateRow(idx, "quantity", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.price}
//                                 onChange={(e) =>
//                                   updateRow(idx, "price", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.discount}
//                                 onChange={(e) =>
//                                   updateRow(idx, "discount", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                               <select
//                                 value={row.tax_rate}
//                                 onChange={(e) =>
//                                   updateRow(idx, "tax_rate", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                               >
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                               {formatRp(calcRowSubtotal(row))}
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                               <button
//                                 type="button"
//                                 onClick={() => removeRow(idx)}
//                                 disabled={items.length === 1}
//                                 className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                               >
//                                 <Trash2 className="w-4 h-4 mx-auto" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 dark:text-blue-400 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
//                     GRAND TOTAL: {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "quotation")}
//                   className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                 >
//                   Simpan Draf (RFQ)
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "po")}
//                   className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Pesanan (PO)"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseOrderPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   Eye,
//   ArrowRightCircle,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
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

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   buy_price: number;
//   total_stock?: number;
// };

// type SupplierOption = { id: number; name: string };

// type PurchaseItemRow = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type PurchaseDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: PurchaseItemRow[];
// };

// type PurchaseOrderCache = {
//   purchases: PurchaseDoc[];
//   suppliers: SupplierOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type PoTextCol = "reference_no" | "supplier" | "product" | "status";
// type PoSortCol = PoTextCol | "date" | "due_date" | "total";

// const PO_TEXT_COLS: readonly PoTextCol[] = [
//   "reference_no",
//   "supplier",
//   "product",
//   "status",
// ];

// const PO_COL_LABELS: Record<PoSortCol, string> = {
//   date: "Tanggal",
//   reference_no: "No. Referensi",
//   supplier: "Supplier",
//   product: "Produk",
//   due_date: "Jatuh Tempo",
//   total: "Total Transaksi",
//   status: "Status",
// };

// const CACHE_KEY = "bmp_purchase_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getPoStatusLabel = (status: string) => {
//   if (status === "Penawaran") return "Draf RFQ";
//   if (status === "Menunggu Persetujuan") return "Menunggu";
//   if (status === "Pesanan") return "Disetujui";
//   return status || "-";
// };

// const getItemsSummary = (items: PurchaseItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseOrderPage() {
//   const initialCacheRef = useRef<PurchaseOrderCache | null>(
//     readSwrCache<PurchaseOrderCache>(CACHE_KEY)
//   );

//   const [purchases, setPurchases] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.purchases ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOption[]>(
//     () => initialCacheRef.current?.suppliers ?? []
//   );
//   const [products, setProducts] = useState<ProductOption[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [nextDocNumber, setNextDocNumber] = useState(
//     () => initialCacheRef.current?.nextDocNumber ?? ""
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
//   } = useTableColumnControls<PoTextCol, PoSortCol>(PO_TEXT_COLS);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailPo, setDetailPo] = useState<PurchaseDoc | null>(null);

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [poDate, setPoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<PurchaseItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/purchases", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: PurchaseOrderCache = {
//         purchases: d?.purchases ?? [],
//         suppliers: d?.suppliers ?? [],
//         products: d?.products ?? [],
//         nextDocNumber: d?.nextDocNumber ?? "",
//       };
//       setPurchases(fresh.purchases);
//       setSuppliers(fresh.suppliers);
//       setProducts(fresh.products);
//       setNextDocNumber(fresh.nextDocNumber);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data pembelian."),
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
//     (po: PurchaseDoc, col: PoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return po.reference_no || "";
//         case "supplier":
//           return po.contact?.name || "";
//         case "product":
//           return getFirstProductName(po.items);
//         case "status":
//           return getPoStatusLabel(po.status);
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(purchases, PO_TEXT_COLS, extractTextCol),
//     [purchases, extractTextCol]
//   );

//   const displayedPurchases = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = purchases.filter((po) => {
//       const statusLabel = getPoStatusLabel(po.status);

//       if (q !== "") {
//         const haystack = [
//           po.reference_no || "",
//           po.contact?.name || "",
//           po.status || "",
//           statusLabel,
//           formatDate(po.date),
//           formatDate(po.due_date),
//           getItemsSummary(po.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(po.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(po.contact?.name, columnFilters.supplier))
//         return false;
//       if (!matchesTextColumnFilter(statusLabel, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(po.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(po.items), {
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
//       if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [purchases, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setPoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (poDate) {
//       const d = new Date(poDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (poDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(poDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof PurchaseItemRow,
//     value: string | number
//   ) => {
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.buy_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: PurchaseItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (e: FormEvent, action: "po" | "quotation") => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/purchases", {
//         contact_id: Number(contactId),
//         date: poDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Dokumen pembelian berhasil dibuat!",
//       });
//       setShowCreateModal(false);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//       ]);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan dokumen pembelian."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleQuickAction = async (endpoint: string, confirmText: string) => {
//     if (!window.confirm(confirmText)) return;
//     try {
//       const res = await api.post(endpoint);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Aksi berhasil.",
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses aksi."),
//       });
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
//             <ShoppingCart className="text-orange-500 dark:text-orange-400 w-7 h-7" />{" "}
//             Pesanan Pembelian (PO)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Buat dokumen pemesanan barang ke Pemasok / Supplier
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowCreateModal(true)}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Plus className="w-4 h-4" /> Buat PO Baru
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
//               placeholder="Cari no. referensi PO, supplier, produk, atau status (real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 font-medium text-sm"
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
//                 {displayedPurchases.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {purchases.length}
//               </b>{" "}
//               dokumen
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {PO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
//                     >
//                       {PO_COL_LABELS[col]}:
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
//                     Urut: {PO_COL_LABELS[sortConfig.key]} (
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

//       {/* TABEL PO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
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
//                     label="Jatuh Tempo"
//                     colKey="due_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Total Transaksi"
//                     colKey="total"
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedPurchases.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada dokumen pembelian yang cocok dengan pencarian atau filter."
//                       : "Belum ada pesanan pembelian."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedPurchases.map((po) => (
//                   <tr
//                     key={po.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(po.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {po.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-blue-700 dark:text-blue-400">
//                       {po.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {po.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {po.items[0].product?.name ||
//                               po.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {po.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {po.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : po.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {po.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm">
//                       {po.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(po.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(po.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" /> Draf RFQ
//                         </span>
//                       )}
//                       {po.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" /> Menunggu
//                         </span>
//                       )}
//                       {po.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" /> Disetujui
//                         </span>
//                       )}
//                       {po.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           Ditolak
//                         </span>
//                       )}
//                       {po.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerUpRight className="w-3 h-3" /> Diretur
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(po.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {po.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(po)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title="Lihat Detail"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {po.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/purchases/${po.id}/convert`,
//                                 "Konversi Draf RFQ ini menjadi PO resmi?"
//                               )
//                             }
//                             className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 p-2 rounded-lg transition-colors"
//                             title="Konversi ke PO"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/approve`,
//                                   "Setujui PO ini?"
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title="Setujui PO"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/reject`,
//                                   "Tolak PO ini secara permanen?"
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title="Tolak PO"
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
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
//         columnLabels={PO_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL DETAIL */}
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Dokumen: {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailPo(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Supplier / Pemasok
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailPo.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Tanggal Terbit
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailPo.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">Produk</th>
//                       <th className="p-3 text-center">Qty</th>
//                       <th className="p-3 text-right">Harga Beli</th>
//                       <th className="p-3 text-right">Diskon</th>
//                       <th className="p-3 text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailPo.items.map((item, idx) => (
//                       <tr
//                         key={idx}
//                         className="border-t border-slate-100 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/30"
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
//                         <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                           {item.discount > 0
//                             ? `-${formatRp(item.discount)}`
//                             : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total ?? calcRowSubtotal(item))}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={4}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         Grand Total
//                       </th>
//                       <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                         {formatRp(detailPo.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT PO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Buat Pesanan Pembelian Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowCreateModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto space-y-6 flex-1">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Pilih Supplier
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-orange-500"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Pemasok --
//                       </option>
//                       {suppliers.map((s) => (
//                         <option key={s.id} value={s.id}>
//                           {s.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tanggal PO
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={poDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tempo (Hari)
//                     </label>
//                     <input
//                       type="number"
//                       min={0}
//                       value={dueDays}
//                       onChange={(e) =>
//                         handleDueDaysChange(Number(e.target.value))
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-bold text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Jatuh Tempo
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => handleDueDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       No. Referensi
//                     </label>
//                     <input
//                       type="text"
//                       value={nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       Detail Pesanan Barang
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> Tambah Baris
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             Produk
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             Qty
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             Harga Satuan
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             Diskon (Rp)
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             PPN
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             Subtotal
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => (
//                           <tr
//                             key={idx}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                           >
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <select
//                                 required
//                                 value={row.product_sku}
//                                 onChange={(e) =>
//                                   updateRow(idx, "product_sku", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm bg-transparent dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
//                               >
//                                 <option value="" disabled>
//                                   Pilih Produk...
//                                 </option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} (Stok:{" "}
//                                     {p.total_stock ?? 0})
//                                   </option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={1}
//                                 value={row.quantity}
//                                 onChange={(e) =>
//                                   updateRow(idx, "quantity", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.price}
//                                 onChange={(e) =>
//                                   updateRow(idx, "price", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.discount}
//                                 onChange={(e) =>
//                                   updateRow(idx, "discount", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                               <select
//                                 value={row.tax_rate}
//                                 onChange={(e) =>
//                                   updateRow(idx, "tax_rate", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                               >
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                               {formatRp(calcRowSubtotal(row))}
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                               <button
//                                 type="button"
//                                 onClick={() => removeRow(idx)}
//                                 disabled={items.length === 1}
//                                 className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                               >
//                                 <Trash2 className="w-4 h-4 mx-auto" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 dark:text-blue-400 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
//                     GRAND TOTAL: {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "quotation")}
//                   className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                 >
//                   Simpan Draf (RFQ)
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "po")}
//                   className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Pesanan (PO)"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseOrderPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   Eye,
//   ArrowRightCircle,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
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

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   buy_price: number;
//   total_stock?: number;
// };

// type SupplierOption = { id: number; name: string };

// type PurchaseItemRow = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type PurchaseDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: PurchaseItemRow[];
// };

// type PurchaseOrderCache = {
//   purchases: PurchaseDoc[];
//   suppliers: SupplierOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type PoTextCol = "reference_no" | "supplier" | "product" | "status";
// type PoSortCol = PoTextCol | "date" | "due_date" | "total";

// const PO_TEXT_COLS: readonly PoTextCol[] = [
//   "reference_no",
//   "supplier",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_purchase_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: PurchaseItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseOrderPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getPoStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("purchaseOrder.statusRfq");
//       if (status === "Menunggu Persetujuan")
//         return t("purchaseOrder.statusPending");
//       if (status === "Pesanan") return t("purchaseOrder.statusApproved");
//       if (status === "Ditolak") return t("purchaseOrder.statusRejected");
//       if (status === "Diretur") return t("purchaseOrder.statusReturned");
//       return status || "-";
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<PoSortCol, string>>(
//     () => ({
//       date: t("purchaseOrder.colDate"),
//       reference_no: t("purchaseOrder.colRefNo"),
//       supplier: t("purchaseOrder.colSupplier"),
//       product: t("purchaseOrder.colProduct"),
//       due_date: t("purchaseOrder.colDueDate"),
//       total: t("purchaseOrder.colTotal"),
//       status: t("purchaseOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<PurchaseOrderCache | null>(
//     readSwrCache<PurchaseOrderCache>(CACHE_KEY)
//   );

//   const [purchases, setPurchases] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.purchases ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOption[]>(
//     () => initialCacheRef.current?.suppliers ?? []
//   );
//   const [products, setProducts] = useState<ProductOption[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [nextDocNumber, setNextDocNumber] = useState(
//     () => initialCacheRef.current?.nextDocNumber ?? ""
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
//   } = useTableColumnControls<PoTextCol, PoSortCol>(PO_TEXT_COLS);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailPo, setDetailPo] = useState<PurchaseDoc | null>(null);

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [poDate, setPoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<PurchaseItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/purchases", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: PurchaseOrderCache = {
//           purchases: d?.purchases ?? [],
//           suppliers: d?.suppliers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setPurchases(fresh.purchases);
//         setSuppliers(fresh.suppliers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("purchaseOrder.errLoad")),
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
//     (po: PurchaseDoc, col: PoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return po.reference_no || "";
//         case "supplier":
//           return po.contact?.name || "";
//         case "product":
//           return getFirstProductName(po.items);
//         case "status":
//           return getPoStatusLabel(po.status);
//       }
//     },
//     [getPoStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(purchases, PO_TEXT_COLS, extractTextCol),
//     [purchases, extractTextCol]
//   );

//   const displayedPurchases = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = purchases.filter((po) => {
//       const statusLabel = getPoStatusLabel(po.status);

//       if (q !== "") {
//         const haystack = [
//           po.reference_no || "",
//           po.contact?.name || "",
//           po.status || "",
//           statusLabel,
//           formatDate(po.date),
//           formatDate(po.due_date),
//           getItemsSummary(po.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(po.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(po.contact?.name, columnFilters.supplier))
//         return false;
//       if (!matchesTextColumnFilter(statusLabel, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(po.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(po.items), {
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
//       if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     purchases,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getPoStatusLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setPoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (poDate) {
//       const d = new Date(poDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (poDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(poDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof PurchaseItemRow,
//     value: string | number
//   ) => {
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.buy_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: PurchaseItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (e: FormEvent, action: "po" | "quotation") => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/purchases", {
//         contact_id: Number(contactId),
//         date: poDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.savedSuccess"),
//       });
//       setShowCreateModal(false);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//       ]);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("purchaseOrder.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleQuickAction = async (endpoint: string, confirmText: string) => {
//     if (!window.confirm(confirmText)) return;
//     try {
//       const res = await api.post(endpoint);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.actionSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("purchaseOrder.errAction")),
//       });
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
//             <ShoppingCart className="text-orange-500 dark:text-orange-400 w-7 h-7" />{" "}
//             {t("purchaseOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("purchaseOrder.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowCreateModal(true)}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Plus className="w-4 h-4" /> {t("purchaseOrder.createNew")}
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
//               placeholder={t("purchaseOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 font-medium text-sm"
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
//                 shown: displayedPurchases.length,
//                 total: purchases.length,
//               })}{" "}
//               {t("purchaseOrder.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {PO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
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

//       {/* TABEL PO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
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
//                   {t("purchaseOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedPurchases.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("purchaseOrder.emptyFiltered")
//                       : t("purchaseOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedPurchases.map((po) => (
//                   <tr
//                     key={po.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(po.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {po.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-blue-700 dark:text-blue-400">
//                       {po.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {po.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {po.items[0].product?.name ||
//                               po.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {po.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {po.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : po.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {po.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm">
//                       {po.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(po.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(po.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusRfq")}
//                         </span>
//                       )}
//                       {po.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusPending")}
//                         </span>
//                       )}
//                       {po.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusApproved")}
//                         </span>
//                       )}
//                       {po.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("purchaseOrder.statusRejected")}
//                         </span>
//                       )}
//                       {po.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerUpRight className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(po.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {po.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(po)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {po.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/purchases/${po.id}/convert`,
//                                 t("purchaseOrder.confirmConvert")
//                               )
//                             }
//                             className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 p-2 rounded-lg transition-colors"
//                             title={t("purchaseOrder.convertToPo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/approve`,
//                                   t("purchaseOrder.confirmApprove")
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("purchaseOrder.approvePo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/reject`,
//                                   t("purchaseOrder.confirmReject")
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("purchaseOrder.rejectPo")}
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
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
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseOrder.detailTitle")}{" "}
//                 {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailPo(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("purchaseOrder.supplierLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailPo.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("purchaseOrder.issueDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailPo.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("purchaseOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("purchaseOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colBuyPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailPo.items.map((item, idx) => (
//                       <tr
//                         key={idx}
//                         className="border-t border-slate-100 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/30"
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
//                         <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                           {item.discount > 0
//                             ? `-${formatRp(item.discount)}`
//                             : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total ?? calcRowSubtotal(item))}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={4}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         {t("purchaseOrder.grandTotalAll")}
//                       </th>
//                       <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                         {formatRp(detailPo.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT PO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseOrder.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowCreateModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto space-y-6 flex-1">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.selectSupplier")}
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-orange-500"
//                     >
//                       <option value="" disabled>
//                         {t("purchaseOrder.selectSupplierPlaceholder")}
//                       </option>
//                       {suppliers.map((s) => (
//                         <option key={s.id} value={s.id}>
//                           {s.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.poDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={poDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.dueDays")}
//                     </label>
//                     <input
//                       type="number"
//                       min={0}
//                       value={dueDays}
//                       onChange={(e) =>
//                         handleDueDaysChange(Number(e.target.value))
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-bold text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.colDueDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => handleDueDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.colRefNo")}
//                     </label>
//                     <input
//                       type="text"
//                       value={nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       {t("purchaseOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("purchaseOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("purchaseOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("purchaseOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("purchaseOrder.colUnitPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("purchaseOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("purchaseOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("purchaseOrder.colSubtotal")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => (
//                           <tr
//                             key={idx}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                           >
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <select
//                                 required
//                                 value={row.product_sku}
//                                 onChange={(e) =>
//                                   updateRow(idx, "product_sku", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm bg-transparent dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
//                               >
//                                 <option value="" disabled>
//                                   {t("purchaseOrder.selectProduct")}
//                                 </option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} (
//                                     {t("purchaseOrder.stockLabel")}{" "}
//                                     {p.total_stock ?? 0})
//                                   </option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={1}
//                                 value={row.quantity}
//                                 onChange={(e) =>
//                                   updateRow(idx, "quantity", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.price}
//                                 onChange={(e) =>
//                                   updateRow(idx, "price", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.discount}
//                                 onChange={(e) =>
//                                   updateRow(idx, "discount", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                               <select
//                                 value={row.tax_rate}
//                                 onChange={(e) =>
//                                   updateRow(idx, "tax_rate", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                               >
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                               {formatRp(calcRowSubtotal(row))}
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                               <button
//                                 type="button"
//                                 onClick={() => removeRow(idx)}
//                                 disabled={items.length === 1}
//                                 className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                               >
//                                 <Trash2 className="w-4 h-4 mx-auto" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 dark:text-blue-400 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
//                     {t("purchaseOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "quotation")}
//                   className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                 >
//                   {t("purchaseOrder.saveRfq")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "po")}
//                   className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("purchaseOrder.saving")
//                     : t("purchaseOrder.savePo")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseOrderPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
//   type SyntheticEvent,
// } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   UserPlus,
//   Eye,
//   ArrowRightCircle,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
//   Search,
//   RotateCcw,
//   Edit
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

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   buy_price: number;
//   total_stock?: number;
// };

// type SupplierOption = { id: number; name: string };

// type PurchaseItemRow = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// // type PurchaseDoc = {
// //   id: number;
// //   date: string;
// //   due_date?: string | null;
// //   reference_no?: string | null;
// //   total: number;
// //   status: string;
// //   contact?: { name: string };
// //   items: PurchaseItemRow[];
// // };

// type PurchaseDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   contact_id?: number;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   notes?: string | null;
//   contact?: { name: string };
//   items: PurchaseItemRow[];
// };

// type PurchaseOrderCache = {
//   purchases: PurchaseDoc[];
//   suppliers: SupplierOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type PoTextCol = "reference_no" | "supplier" | "product" | "status";
// type PoSortCol = PoTextCol | "date" | "due_date" | "total";

// const PO_TEXT_COLS: readonly PoTextCol[] = [
//   "reference_no",
//   "supplier",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_purchase_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: PurchaseItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseOrderPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getPoStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("purchaseOrder.statusRfq");
//       if (status === "Menunggu Persetujuan")
//         return t("purchaseOrder.statusPending");
//       if (status === "Pesanan") return t("purchaseOrder.statusApproved");
//       if (status === "Ditolak") return t("purchaseOrder.statusRejected");
//       if (status === "Diretur") return t("purchaseOrder.statusReturned");
//       return status || "-";
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<PoSortCol, string>>(
//     () => ({
//       date: t("purchaseOrder.colDate"),
//       reference_no: t("purchaseOrder.colRefNo"),
//       supplier: t("purchaseOrder.colSupplier"),
//       product: t("purchaseOrder.colProduct"),
//       due_date: t("purchaseOrder.colDueDate"),
//       total: t("purchaseOrder.colTotal"),
//       status: t("purchaseOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<PurchaseOrderCache | null>(
//     readSwrCache<PurchaseOrderCache>(CACHE_KEY)
//   );

//   const [purchases, setPurchases] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.purchases ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOption[]>(
//     () => initialCacheRef.current?.suppliers ?? []
//   );
//   const [products, setProducts] = useState<ProductOption[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [nextDocNumber, setNextDocNumber] = useState(
//     () => initialCacheRef.current?.nextDocNumber ?? ""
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
//   } = useTableColumnControls<PoTextCol, PoSortCol>(PO_TEXT_COLS);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [editingPoId, setEditingPoId] = useState<number | null>(null);
//   const [editingRefNo, setEditingRefNo] = useState("");
//   const [detailPo, setDetailPo] = useState<PurchaseDoc | null>(null);

//   // Quick-Add Supplier Pop-up State
//   const [showQuickSupplierModal, setShowQuickSupplierModal] = useState(false);
//   const [quickSupName, setQuickSupName] = useState("");
//   const [quickSupPhone, setQuickSupPhone] = useState("");
//   const [quickSupEmail, setQuickSupEmail] = useState("");
//   const [quickSupAddress, setQuickSupAddress] = useState("");
//   const [savingQuickSup, setSavingQuickSup] = useState(false);
//   const [quickSupError, setQuickSupError] = useState("");

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [poDate, setPoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<PurchaseItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false): Promise<PurchaseOrderCache | null> => {
//       try {
//         const res = await api.get("/purchases", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: PurchaseOrderCache = {
//           purchases: d?.purchases ?? [],
//           suppliers: d?.suppliers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setPurchases(fresh.purchases);
//         setSuppliers(fresh.suppliers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//         return fresh;
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("purchaseOrder.errLoad")),
//         });
//         return null;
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

//   const openQuickSupplierModal = () => {
//     setQuickSupName("");
//     setQuickSupPhone("");
//     setQuickSupEmail("");
//     setQuickSupAddress("");
//     setQuickSupError("");
//     setShowQuickSupplierModal(true);
//   };

//   const handleQuickSupplierSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const trimmedName = quickSupName.trim();
//     if (!trimmedName) return;

//     setSavingQuickSup(true);
//     setQuickSupError("");
//     try {
//       const res = await api.post("/contacts", {
//         name: trimmedName,
//         type: "Supplier",
//         phone: quickSupPhone.trim() || null,
//         email: quickSupEmail.trim() || null,
//         address: quickSupAddress.trim() || null,
//       });

//       const created = res.data?.data as
//         | { id?: number; name?: string }
//         | undefined;

//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_purchase_");

//       if (created?.id) {
//         const newOption: SupplierOption = {
//           id: Number(created.id),
//           name: created.name || trimmedName,
//         };
//         setSuppliers((prev) => {
//           const withoutDup = prev.filter((s) => s.id !== newOption.id);
//           return [...withoutDup, newOption].sort((a, b) =>
//             compareStringsId(a.name, b.name)
//           );
//         });
//         setContactId(String(newOption.id));
//       }

//       const fresh = await fetchData(true);
//       if (!created?.id && fresh) {
//         const matched = fresh.suppliers.find(
//           (s) => s.name.toLowerCase() === trimmedName.toLowerCase()
//         );
//         if (matched) setContactId(String(matched.id));
//       }

//       setShowQuickSupplierModal(false);
//       setFeedback({
//         type: "success",
//         msg: t("purchaseOrder.quickSupplierSuccess", { name: trimmedName }),
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setQuickSupError(extractApiError(err, t("contacts.errSave")));
//     } finally {
//       setSavingQuickSup(false);
//     }
//   };

//   const extractTextCol = useCallback(
//     (po: PurchaseDoc, col: PoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return po.reference_no || "";
//         case "supplier":
//           return po.contact?.name || "";
//         case "product":
//           return getFirstProductName(po.items);
//         case "status":
//           return getPoStatusLabel(po.status);
//       }
//     },
//     [getPoStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(purchases, PO_TEXT_COLS, extractTextCol),
//     [purchases, extractTextCol]
//   );

//   const displayedPurchases = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = purchases.filter((po) => {
//       const statusLabel = getPoStatusLabel(po.status);

//       if (q !== "") {
//         const haystack = [
//           po.reference_no || "",
//           po.contact?.name || "",
//           po.status || "",
//           statusLabel,
//           formatDate(po.date),
//           formatDate(po.due_date),
//           getItemsSummary(po.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(po.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(po.contact?.name, columnFilters.supplier))
//         return false;
//       if (!matchesTextColumnFilter(statusLabel, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(po.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(po.items), {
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
//       if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     purchases,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getPoStatusLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setPoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (poDate) {
//       const d = new Date(poDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (poDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(poDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof PurchaseItemRow,
//     value: string | number
//   ) => {
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.buy_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: PurchaseItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const openCreateModal = () => {
//     setEditingPoId(null);
//     setEditingRefNo("");
//     setContactId("");
//     setPoDate(todayStr());
//     setDueDays(0);
//     setDueDate(todayStr());
//     setItems([
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);
//     setShowCreateModal(true);
//   };

//   const openEditModal = (po: PurchaseDoc) => {
//     const startStr = po.date ? po.date.split("T")[0] : todayStr();
//     const dueStr = po.due_date ? po.due_date.split("T")[0] : startStr;
//     const diff = Math.round(
//       (new Date(dueStr).getTime() - new Date(startStr).getTime()) /
//         (1000 * 60 * 60 * 24)
//     );

//     setEditingPoId(po.id);
//     setEditingRefNo(po.reference_no || `PO #${po.id}`);
//     setContactId(po.contact_id ? String(po.contact_id) : "");
//     setPoDate(startStr);
//     setDueDate(dueStr);
//     setDueDays(diff >= 0 ? diff : 0);
//     setItems(
//       po.items.length > 0
//         ? po.items.map((it) => ({
//             product_sku: it.product_sku,
//             quantity: Number(it.quantity) || 1,
//             price: Number(it.price) || 0,
//             discount: Number(it.discount) || 0,
//             tax_rate: Number(it.tax_rate ?? 0),
//           }))
//         : [{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 }]
//     );
//     setShowCreateModal(true);
//   };

//   const handleDeletePo = async (po: PurchaseDoc) => {
//     const refLabel = po.reference_no || `PO #${po.id}`;
//     if (!window.confirm(t("purchaseOrder.confirmDelete", { ref: refLabel }))) {
//       return;
//     }
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/purchases/${po.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("purchaseOrder.errAction"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     }
//   };

//   // const handleSubmit = async (
//   //   e: SyntheticEvent,
//   //   action: "po" | "quotation"
//   // ) => {
//   //   e.preventDefault();
//   //   setSubmitting(true);
//   //   setFeedback(null);
//   //   try {
//   //     const res = await api.post("/purchases", {
//   //       contact_id: Number(contactId),
//   //       date: poDate,
//   //       due_date: dueDate,
//   //       action,
//   //       items,
//   //     });
//   //     setFeedback({
//   //       type: "success",
//   //       msg: res.data?.message || t("purchaseOrder.savedSuccess"),
//   //     });
//   //     setShowCreateModal(false);
//   //     setContactId("");
//   //     setItems([
//   //       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   //     ]);
//   //     clearSwrCacheByPrefix("bmp_purchase_");
//   //     await fetchData(true);
//   //     window.dispatchEvent(new CustomEvent("finance-updated"));
//   //   } catch (err) {
//   //     setFeedback({
//   //       type: "error",
//   //       msg: extractApiError(err, t("purchaseOrder.errSave")),
//   //     });
//   //   } finally {
//   //     setSubmitting(false);
//   //   }
//   // };

//   const handleSubmit = async (
//     e: SyntheticEvent,
//     action: "po" | "quotation"
//   ) => {
//     e.preventDefault();
//     if (!contactId || items.some((r) => !r.product_sku)) {
//       window.alert("Pastikan Supplier dan seluruh Produk sudah dipilih.");
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = editingPoId
//         ? await api.put(`/purchases/${editingPoId}`, {
//             contact_id: Number(contactId),
//             date: poDate,
//             due_date: dueDate,
//             items,
//           })
//         : await api.post("/purchases", {
//             contact_id: Number(contactId),
//             date: poDate,
//             due_date: dueDate,
//             action,
//             items,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.savedSuccess"),
//       });
//       setShowCreateModal(false);
//       setEditingPoId(null);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//       ]);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("purchaseOrder.errSave"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleQuickAction = async (endpoint: string, confirmText: string) => {
//     if (!window.confirm(confirmText)) return;
//     try {
//       const res = await api.post(endpoint);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.actionSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("purchaseOrder.errAction")),
//       });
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
//             <ShoppingCart className="text-orange-500 dark:text-orange-400 w-7 h-7" />{" "}
//             {t("purchaseOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("purchaseOrder.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           // onClick={() => setShowCreateModal(true)}
//           onClick={openCreateModal}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Plus className="w-4 h-4" /> {t("purchaseOrder.createNew")}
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
//               placeholder={t("purchaseOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 font-medium text-sm"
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
//                 shown: displayedPurchases.length,
//                 total: purchases.length,
//               })}{" "}
//               {t("purchaseOrder.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {PO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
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

//       {/* TABEL PO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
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
//                   {t("purchaseOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedPurchases.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("purchaseOrder.emptyFiltered")
//                       : t("purchaseOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedPurchases.map((po) => (
//                   <tr
//                     key={po.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(po.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {po.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-blue-700 dark:text-blue-400">
//                       {po.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {po.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {po.items[0].product?.name ||
//                               po.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {po.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {po.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : po.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {po.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm">
//                       {po.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(po.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(po.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusRfq")}
//                         </span>
//                       )}
//                       {po.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusPending")}
//                         </span>
//                       )}
//                       {po.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusApproved")}
//                         </span>
//                       )}
//                       {po.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("purchaseOrder.statusRejected")}
//                         </span>
//                       )}
//                       {po.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerUpRight className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(po.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {po.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(po)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(po)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDeletePo(po)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                         {po.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/purchases/${po.id}/convert`,
//                                 t("purchaseOrder.confirmConvert")
//                               )
//                             }
//                             className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 p-2 rounded-lg transition-colors"
//                             title={t("purchaseOrder.convertToPo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/approve`,
//                                   t("purchaseOrder.confirmApprove")
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("purchaseOrder.approvePo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/reject`,
//                                   t("purchaseOrder.confirmReject")
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("purchaseOrder.rejectPo")}
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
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
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseOrder.detailTitle")}{" "}
//                 {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailPo(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("purchaseOrder.supplierLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailPo.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("purchaseOrder.issueDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailPo.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("purchaseOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("purchaseOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colBuyPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailPo.items.map((item, idx) => (
//                       <tr
//                         key={idx}
//                         className="border-t border-slate-100 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/30"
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
//                         <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                           {item.discount > 0
//                             ? `-${formatRp(item.discount)}`
//                             : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total ?? calcRowSubtotal(item))}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={4}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         {t("purchaseOrder.grandTotalAll")}
//                       </th>
//                       <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                         {formatRp(detailPo.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT PO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               {/* <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseOrder.modalCreateTitle")}
//               </h3> */}
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingPoId
//                   ? `${t("purchaseOrder.modalEditTitle")} — ${editingRefNo}`
//                   : t("purchaseOrder.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowCreateModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form
//               onSubmit={(e) => e.preventDefault()}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-6 flex-1">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <div className="flex items-center justify-between gap-2 mb-1">
//                       <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
//                         {t("purchaseOrder.selectSupplier")}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={openQuickSupplierModal}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 hover:underline transition-colors"
//                       >
//                         <UserPlus className="w-3.5 h-3.5" />
//                         {t("purchaseOrder.quickAddSupplier")}
//                       </button>
//                     </div>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-orange-500"
//                     >
//                       <option value="" disabled>
//                         {t("purchaseOrder.selectSupplierPlaceholder")}
//                       </option>
//                       {suppliers.map((s) => (
//                         <option key={s.id} value={s.id}>
//                           {s.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.poDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={poDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.dueDays")}
//                     </label>
//                     <input
//                       type="number"
//                       min={0}
//                       value={dueDays}
//                       onChange={(e) =>
//                         handleDueDaysChange(Number(e.target.value))
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-bold text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.colDueDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => handleDueDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.colRefNo")}
//                     </label>
//                     <input
//                       type="text"
//                       // value={nextDocNumber}
//                       value={editingPoId ? editingRefNo : nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       {t("purchaseOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("purchaseOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("purchaseOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("purchaseOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("purchaseOrder.colUnitPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("purchaseOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("purchaseOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("purchaseOrder.colSubtotal")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => (
//                           <tr
//                             key={idx}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                           >
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <select
//                                 required
//                                 value={row.product_sku}
//                                 onChange={(e) =>
//                                   updateRow(idx, "product_sku", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm bg-transparent dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
//                               >
//                                 <option value="" disabled>
//                                   {t("purchaseOrder.selectProduct")}
//                                 </option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} (
//                                     {t("purchaseOrder.stockLabel")}{" "}
//                                     {p.total_stock ?? 0})
//                                   </option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={1}
//                                 value={row.quantity}
//                                 onChange={(e) =>
//                                   updateRow(idx, "quantity", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.price}
//                                 onChange={(e) =>
//                                   updateRow(idx, "price", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.discount}
//                                 onChange={(e) =>
//                                   updateRow(idx, "discount", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                               <select
//                                 value={row.tax_rate}
//                                 onChange={(e) =>
//                                   updateRow(idx, "tax_rate", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                               >
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                               {formatRp(calcRowSubtotal(row))}
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                               <button
//                                 type="button"
//                                 onClick={() => removeRow(idx)}
//                                 disabled={items.length === 1}
//                                 className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                               >
//                                 <Trash2 className="w-4 h-4 mx-auto" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 dark:text-blue-400 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
//                     {t("purchaseOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "quotation")}
//                   className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                 >
//                   {t("purchaseOrder.saveRfq")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "po")}
//                   className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("purchaseOrder.saving")
//                     : t("purchaseOrder.savePo")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* POP-UP SHORTCUT TAMBAH SUPPLIER BARU */}
//       {showQuickSupplierModal && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickSupplierModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//               <div className="flex items-center gap-2">
//                 <UserPlus className="w-5 h-5 text-orange-500 dark:text-orange-400" />
//                 <h4 className="text-base font-bold text-slate-800 dark:text-white">
//                   {t("purchaseOrder.quickSupplierTitle")}
//                 </h4>
//                 <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300">
//                   Supplier
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickSupplierModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickSupplierSubmit} className="p-5 space-y-4">
//               {quickSupError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {quickSupError}
//                 </div>
//               )}

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseOrder.quickSupplierName")} *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   autoFocus
//                   maxLength={150}
//                   value={quickSupName}
//                   onChange={(e) => setQuickSupName(e.target.value)}
//                   placeholder={t("purchaseOrder.quickSupplierNamePh")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickPhone")}
//                   </label>
//                   <input
//                     type="text"
//                     maxLength={20}
//                     value={quickSupPhone}
//                     onChange={(e) => setQuickSupPhone(e.target.value)}
//                     placeholder="08..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickEmail")}
//                   </label>
//                   <input
//                     type="email"
//                     maxLength={100}
//                     value={quickSupEmail}
//                     onChange={(e) => setQuickSupEmail(e.target.value)}
//                     placeholder="supplier@email.com"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("contacts.quickAddress")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={quickSupAddress}
//                   onChange={(e) => setQuickSupAddress(e.target.value)}
//                   placeholder={t("contacts.addressPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickSupplierModal(false)}
//                   className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 {/* <button
//                   type="submit"
//                   disabled={savingQuickSup}
//                   className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Check className="w-4 h-4" />
//                   {savingQuickSup
//                     ? t("purchaseOrder.saving")
//                     : t("contacts.quickSaveBtn")}
//                 </button> */}
//                 {editingPoId ? (
//                   <button
//                     type="button"
//                     disabled={submitting}
//                     onClick={(e) => handleSubmit(e, "po")}
//                     className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                   >
//                     <Check className="w-4 h-4" />{" "}
//                     {submitting
//                       ? t("purchaseOrder.saving")
//                       : t("purchaseOrder.saveEditBtn")}
//                   </button>
//                 ) : (
//                   <>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "quotation")}
//                       className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                     >
//                       {t("purchaseOrder.saveRfq")}
//                     </button>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "po")}
//                       className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                     >
//                       <Check className="w-4 h-4" />{" "}
//                       {submitting
//                         ? t("purchaseOrder.saving")
//                         : t("purchaseOrder.savePo")}
//                     </button>
//                   </>
//                 )}
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseOrderPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
//   type SyntheticEvent,
// } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   UserPlus,
//   Eye,
//   ArrowRightCircle,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
//   Search,
//   RotateCcw,
//   Edit,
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
// import SearchableProductSelect from "../components/SearchableProductSelect";
// import SearchableContactSelect from "../components/SearchableContactSelect";

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   buy_price: number;
//   total_stock?: number;
// };

// type SupplierOption = { id: number; name: string };

// type PurchaseItemRow = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type PurchaseDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   contact_id?: number;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   notes?: string | null;
//   contact?: { name: string };
//   items: PurchaseItemRow[];
// };

// type PurchaseOrderCache = {
//   purchases: PurchaseDoc[];
//   suppliers: SupplierOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type PoTextCol = "reference_no" | "supplier" | "product" | "status";
// type PoSortCol = PoTextCol | "date" | "due_date" | "total";

// const PO_TEXT_COLS: readonly PoTextCol[] = [
//   "reference_no",
//   "supplier",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_purchase_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: PurchaseItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseOrderPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getPoStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("purchaseOrder.statusRfq");
//       if (status === "Menunggu Persetujuan")
//         return t("purchaseOrder.statusPending");
//       if (status === "Pesanan") return t("purchaseOrder.statusApproved");
//       if (status === "Ditolak") return t("purchaseOrder.statusRejected");
//       if (status === "Diretur") return t("purchaseOrder.statusReturned");
//       return status || "-";
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<PoSortCol, string>>(
//     () => ({
//       date: t("purchaseOrder.colDate"),
//       reference_no: t("purchaseOrder.colRefNo"),
//       supplier: t("purchaseOrder.colSupplier"),
//       product: t("purchaseOrder.colProduct"),
//       due_date: t("purchaseOrder.colDueDate"),
//       total: t("purchaseOrder.colTotal"),
//       status: t("purchaseOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<PurchaseOrderCache | null>(
//     readSwrCache<PurchaseOrderCache>(CACHE_KEY)
//   );

//   const [purchases, setPurchases] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.purchases ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOption[]>(
//     () => initialCacheRef.current?.suppliers ?? []
//   );
//   const [products, setProducts] = useState<ProductOption[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [nextDocNumber, setNextDocNumber] = useState(
//     () => initialCacheRef.current?.nextDocNumber ?? ""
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
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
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
//   } = useTableColumnControls<PoTextCol, PoSortCol>(PO_TEXT_COLS);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [editingPoId, setEditingPoId] = useState<number | null>(null);
//   const [editingRefNo, setEditingRefNo] = useState("");
//   const [detailPo, setDetailPo] = useState<PurchaseDoc | null>(null);

//   // Quick-Add Supplier Pop-up State
//   const [showQuickSupplierModal, setShowQuickSupplierModal] = useState(false);
//   const [quickSupName, setQuickSupName] = useState("");
//   const [quickSupPhone, setQuickSupPhone] = useState("");
//   const [quickSupEmail, setQuickSupEmail] = useState("");
//   const [quickSupAddress, setQuickSupAddress] = useState("");
//   const [savingQuickSup, setSavingQuickSup] = useState(false);
//   const [quickSupError, setQuickSupError] = useState("");

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [poDate, setPoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<PurchaseItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false): Promise<PurchaseOrderCache | null> => {
//       try {
//         const res = await api.get("/purchases", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: PurchaseOrderCache = {
//           purchases: d?.purchases ?? [],
//           suppliers: d?.suppliers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setPurchases(fresh.purchases);
//         setSuppliers(fresh.suppliers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//         return fresh;
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("purchaseOrder.errLoad")),
//         });
//         return null;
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

//   const openQuickSupplierModal = () => {
//     setQuickSupName("");
//     setQuickSupPhone("");
//     setQuickSupEmail("");
//     setQuickSupAddress("");
//     setQuickSupError("");
//     setShowQuickSupplierModal(true);
//   };

//   const handleQuickSupplierSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const trimmedName = quickSupName.trim();
//     if (!trimmedName) return;

//     setSavingQuickSup(true);
//     setQuickSupError("");
//     try {
//       const res = await api.post("/contacts", {
//         name: trimmedName,
//         type: "Supplier",
//         phone: quickSupPhone.trim() || null,
//         email: quickSupEmail.trim() || null,
//         address: quickSupAddress.trim() || null,
//       });

//       const created = res.data?.data as
//         | { id?: number; name?: string }
//         | undefined;

//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_purchase_");

//       if (created?.id) {
//         const newOption: SupplierOption = {
//           id: Number(created.id),
//           name: created.name || trimmedName,
//         };
//         setSuppliers((prev) => {
//           const withoutDup = prev.filter((s) => s.id !== newOption.id);
//           return [...withoutDup, newOption].sort((a, b) =>
//             compareStringsId(a.name, b.name)
//           );
//         });
//         setContactId(String(newOption.id));
//       }

//       const fresh = await fetchData(true);
//       if (!created?.id && fresh) {
//         const matched = fresh.suppliers.find(
//           (s) => s.name.toLowerCase() === trimmedName.toLowerCase()
//         );
//         if (matched) setContactId(String(matched.id));
//       }

//       setShowQuickSupplierModal(false);
//       setFeedback({
//         type: "success",
//         msg: t("purchaseOrder.quickSupplierSuccess", { name: trimmedName }),
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setQuickSupError(extractApiError(err, t("contacts.errSave")));
//     } finally {
//       setSavingQuickSup(false);
//     }
//   };

//   const extractTextCol = useCallback(
//     (po: PurchaseDoc, col: PoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return po.reference_no || "";
//         case "supplier":
//           return po.contact?.name || "";
//         case "product":
//           return getFirstProductName(po.items);
//         case "status":
//           return getPoStatusLabel(po.status);
//       }
//     },
//     [getPoStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(purchases, PO_TEXT_COLS, extractTextCol),
//     [purchases, extractTextCol]
//   );

//   const displayedPurchases = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = purchases.filter((po) => {
//       const docDate = (po.date || "").slice(0, 10);
//       if (startDate && (!docDate || docDate < startDate)) return false;
//       if (endDate && (!docDate || docDate > endDate)) return false;

//       const statusLabel = getPoStatusLabel(po.status);

//       if (q !== "") {
//         const haystack = [
//           po.reference_no || "",
//           po.contact?.name || "",
//           po.status || "",
//           statusLabel,
//           formatDate(po.date),
//           formatDate(po.due_date),
//           getItemsSummary(po.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(po.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(po.contact?.name, columnFilters.supplier))
//         return false;
//       if (!matchesTextColumnFilter(statusLabel, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(po.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(po.items), {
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
//       if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     purchases,
//     search,
//     startDate,
//     endDate,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getPoStatusLabel,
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

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setPoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (poDate) {
//       const d = new Date(poDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (poDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(poDate).getTime()) /
//         (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof PurchaseItemRow,
//     value: string | number
//   ) => {
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.buy_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: PurchaseItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const openCreateModal = () => {
//     setEditingPoId(null);
//     setEditingRefNo("");
//     setContactId("");
//     setPoDate(todayStr());
//     setDueDays(0);
//     setDueDate(todayStr());
//     setItems([
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);
//     setShowCreateModal(true);
//   };

//   const openEditModal = (po: PurchaseDoc) => {
//     const startStr = po.date ? po.date.split("T")[0] : todayStr();
//     const dueStr = po.due_date ? po.due_date.split("T")[0] : startStr;
//     const diff = Math.round(
//       (new Date(dueStr).getTime() - new Date(startStr).getTime()) /
//       (1000 * 60 * 60 * 24)
//     );

//     setEditingPoId(po.id);
//     setEditingRefNo(po.reference_no || `PO #${po.id}`);
//     setContactId(po.contact_id ? String(po.contact_id) : "");
//     setPoDate(startStr);
//     setDueDate(dueStr);
//     setDueDays(diff >= 0 ? diff : 0);
//     setItems(
//       po.items.length > 0
//         ? po.items.map((it) => ({
//           product_sku: it.product_sku,
//           quantity: Number(it.quantity) || 1,
//           price: Number(it.price) || 0,
//           discount: Number(it.discount) || 0,
//           tax_rate: Number(it.tax_rate ?? 0),
//         }))
//         : [{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 }]
//     );
//     setShowCreateModal(true);
//   };

//   const handleDeletePo = async (po: PurchaseDoc) => {
//     const refLabel = po.reference_no || `PO #${po.id}`;
//     if (!window.confirm(t("purchaseOrder.confirmDelete", { ref: refLabel }))) {
//       return;
//     }
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/purchases/${po.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("purchaseOrder.errAction"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     }
//   };

//   const handleSubmit = async (
//     e: SyntheticEvent,
//     action: "po" | "quotation"
//   ) => {
//     e.preventDefault();
//     if (!contactId || items.some((r) => !r.product_sku)) {
//       window.alert(
//         isEn
//           ? "Please make sure Supplier and all Products are selected."
//           : "Pastikan Supplier dan seluruh Produk sudah dipilih."
//       );
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = editingPoId
//         ? await api.put(`/purchases/${editingPoId}`, {
//           contact_id: Number(contactId),
//           date: poDate,
//           due_date: dueDate,
//           items,
//         })
//         : await api.post("/purchases", {
//           contact_id: Number(contactId),
//           date: poDate,
//           due_date: dueDate,
//           action,
//           items,
//         });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.savedSuccess"),
//       });
//       setShowCreateModal(false);
//       setEditingPoId(null);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//       ]);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("purchaseOrder.errSave"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleQuickAction = async (endpoint: string, confirmText: string) => {
//     if (!window.confirm(confirmText)) return;
//     try {
//       const res = await api.post(endpoint);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.actionSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("purchaseOrder.errAction")),
//       });
//     }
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
//             <ShoppingCart className="text-orange-500 dark:text-orange-400 w-7 h-7" />{" "}
//             {t("purchaseOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("purchaseOrder.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={openCreateModal}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Plus className="w-4 h-4" /> {t("purchaseOrder.createNew")}
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + CHIP FILTER */}
//       {/* <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("purchaseOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 font-medium text-sm"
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
//                 shown: displayedPurchases.length,
//                 total: purchases.length,
//               })}{" "}
//               {t("purchaseOrder.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {PO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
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
//       </div> */}

//       {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
//           {/* Filter Rentang Tanggal */}
//           <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
//               <Calendar className="w-4 h-4 text-orange-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark]"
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
//             {(startDate || endDate) && (
//               <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
//                 {isEn ? "Date:" : "Tanggal:"}{" "}
//                 {startDate ? formatDate(startDate) : "..."} -{" "}
//                 {endDate ? formatDate(endDate) : "..."}
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setStartDate("");
//                     setEndDate("");
//                   }}
//                   className="hover:text-red-500"
//                 >
//                   <X className="w-3 h-3" />
//                 </button>
//               </span>
//             )}
//           </div>

//           {/* Live Search */}
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("purchaseOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 font-medium text-sm"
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
//       </div>

//       {/* TABEL PO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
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
//                   {t("purchaseOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedPurchases.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("purchaseOrder.emptyFiltered")
//                       : t("purchaseOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedPurchases.map((po) => (
//                   <tr
//                     key={po.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(po.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {po.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-blue-700 dark:text-blue-400">
//                       {po.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {po.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {po.items[0].product?.name ||
//                               po.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {po.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {po.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : po.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {po.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm">
//                       {po.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(po.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(po.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusRfq")}
//                         </span>
//                       )}
//                       {po.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusPending")}
//                         </span>
//                       )}
//                       {po.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusApproved")}
//                         </span>
//                       )}
//                       {po.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("purchaseOrder.statusRejected")}
//                         </span>
//                       )}
//                       {po.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerUpRight className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(po.status) && (
//                           <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                             {po.status}
//                           </span>
//                         )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(po)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(po)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDeletePo(po)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                         {po.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/purchases/${po.id}/convert`,
//                                 t("purchaseOrder.confirmConvert")
//                               )
//                             }
//                             className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 p-2 rounded-lg transition-colors"
//                             title={t("purchaseOrder.convertToPo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/approve`,
//                                   t("purchaseOrder.confirmApprove")
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("purchaseOrder.approvePo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/reject`,
//                                   t("purchaseOrder.confirmReject")
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("purchaseOrder.rejectPo")}
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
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
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseOrder.detailTitle")}{" "}
//                 {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailPo(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("purchaseOrder.supplierLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailPo.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("purchaseOrder.issueDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailPo.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("purchaseOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("purchaseOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colBuyPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailPo.items.map((item, idx) => (
//                       <tr
//                         key={idx}
//                         className="border-t border-slate-100 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/30"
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
//                         <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                           {item.discount > 0
//                             ? `-${formatRp(item.discount)}`
//                             : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total ?? calcRowSubtotal(item))}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={4}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         {t("purchaseOrder.grandTotalAll")}
//                       </th>
//                       <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                         {formatRp(detailPo.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT / EDIT PO */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingPoId
//                   ? `${t("purchaseOrder.modalEditTitle")} — ${editingRefNo}`
//                   : t("purchaseOrder.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowCreateModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form
//               onSubmit={(e) => e.preventDefault()}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-6 flex-1">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <div className="flex items-center justify-between gap-2 mb-1">
//                       <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
//                         {t("purchaseOrder.selectSupplier")}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={openQuickSupplierModal}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 hover:underline transition-colors"
//                       >
//                         <UserPlus className="w-3.5 h-3.5" />
//                         {t("purchaseOrder.quickAddSupplier")}
//                       </button>
//                     </div>
//                     {/* <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-orange-500"
//                     >
//                       <option value="" disabled>
//                         {t("purchaseOrder.selectSupplierPlaceholder")}
//                       </option>
//                       {suppliers.map((s) => (
//                         <option key={s.id} value={s.id}>
//                           {s.name}
//                         </option>
//                       ))}
//                     </select> */}

//                     <SearchableContactSelect
//                       contacts={suppliers}
//                       value={contactId}
//                       onChange={setContactId}
//                       placeholder={t("purchaseOrder.selectSupplierPlaceholder")}
//                       searchPlaceholder={
//                         isEn ? "Search supplier name..." : "Cari nama supplier..."
//                       }
//                       accentColor="orange"
//                       isEn={isEn}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.poDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={poDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.dueDays")}
//                     </label>
//                     <input
//                       type="number"
//                       min={0}
//                       value={dueDays}
//                       onChange={(e) =>
//                         handleDueDaysChange(Number(e.target.value))
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-bold text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.colDueDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => handleDueDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.colRefNo")}
//                     </label>
//                     <input
//                       type="text"
//                       value={editingPoId ? editingRefNo : nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       {t("purchaseOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("purchaseOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("purchaseOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("purchaseOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("purchaseOrder.colUnitPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("purchaseOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("purchaseOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("purchaseOrder.colSubtotal")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => (
//                           <tr
//                             key={idx}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                           >
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <SearchableProductSelect
//                                 products={products}
//                                 value={row.product_sku}
//                                 onChange={(sku: string | number) =>
//                                   updateRow(idx, "product_sku", sku)
//                                 }
//                                 placeholder={t("purchaseOrder.selectProduct")}
//                                 stockLabel={t("purchaseOrder.stockLabel")}
//                                 accentColor="orange"
//                                 isEn={isEn}
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={1}
//                                 value={row.quantity}
//                                 onChange={(e) =>
//                                   updateRow(idx, "quantity", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.price}
//                                 onChange={(e) =>
//                                   updateRow(idx, "price", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.discount}
//                                 onChange={(e) =>
//                                   updateRow(idx, "discount", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                               <select
//                                 value={row.tax_rate}
//                                 onChange={(e) =>
//                                   updateRow(idx, "tax_rate", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                               >
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                               {formatRp(calcRowSubtotal(row))}
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                               <button
//                                 type="button"
//                                 onClick={() => removeRow(idx)}
//                                 disabled={items.length === 1}
//                                 className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                               >
//                                 <Trash2 className="w-4 h-4 mx-auto" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 dark:text-blue-400 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
//                     {t("purchaseOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 {editingPoId ? (
//                   <button
//                     type="button"
//                     disabled={submitting}
//                     onClick={(e) => handleSubmit(e, "po")}
//                     className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                   >
//                     <Check className="w-4 h-4" />{" "}
//                     {submitting
//                       ? t("purchaseOrder.saving")
//                       : t("purchaseOrder.saveEditBtn")}
//                   </button>
//                 ) : (
//                   <>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "quotation")}
//                       className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                     >
//                       {t("purchaseOrder.saveRfq")}
//                     </button>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "po")}
//                       className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                     >
//                       <Check className="w-4 h-4" />{" "}
//                       {submitting
//                         ? t("purchaseOrder.saving")
//                         : t("purchaseOrder.savePo")}
//                     </button>
//                   </>
//                 )}
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* POP-UP SHORTCUT TAMBAH SUPPLIER BARU */}
//       {showQuickSupplierModal && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickSupplierModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//               <div className="flex items-center gap-2">
//                 <UserPlus className="w-5 h-5 text-orange-500 dark:text-orange-400" />
//                 <h4 className="text-base font-bold text-slate-800 dark:text-white">
//                   {t("purchaseOrder.quickSupplierTitle")}
//                 </h4>
//                 <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300">
//                   Supplier
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickSupplierModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickSupplierSubmit} className="p-5 space-y-4">
//               {quickSupError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {quickSupError}
//                 </div>
//               )}

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseOrder.quickSupplierName")} *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   autoFocus
//                   maxLength={150}
//                   value={quickSupName}
//                   onChange={(e) => setQuickSupName(e.target.value)}
//                   placeholder={t("purchaseOrder.quickSupplierNamePh")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickPhone")}
//                   </label>
//                   <input
//                     type="text"
//                     maxLength={20}
//                     value={quickSupPhone}
//                     onChange={(e) => setQuickSupPhone(e.target.value)}
//                     placeholder="08..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickEmail")}
//                   </label>
//                   <input
//                     type="email"
//                     maxLength={100}
//                     value={quickSupEmail}
//                     onChange={(e) => setQuickSupEmail(e.target.value)}
//                     placeholder="supplier@email.com"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("contacts.quickAddress")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={quickSupAddress}
//                   onChange={(e) => setQuickSupAddress(e.target.value)}
//                   placeholder={t("contacts.addressPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickSupplierModal(false)}
//                   className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQuickSup}
//                   className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Check className="w-4 h-4" />
//                   {savingQuickSup
//                     ? t("purchaseOrder.saving")
//                     : t("contacts.quickSaveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseOrderPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
//   type SyntheticEvent,
// } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   UserPlus,
//   Eye,
//   ArrowRightCircle,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
//   Search,
//   RotateCcw,
//   Edit,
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
// import SearchableProductSelect from "../components/SearchableProductSelect";
// import SearchableContactSelect from "../components/SearchableContactSelect";
// import PaginationBar from "../components/PaginationBar";

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   buy_price: number;
//   total_stock?: number;
// };

// type SupplierOption = { id: number; name: string };

// type PurchaseItemRow = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type PurchaseDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   contact_id?: number;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   notes?: string | null;
//   contact?: { name: string };
//   items: PurchaseItemRow[];
// };

// type PurchaseOrderCache = {
//   purchases: PurchaseDoc[];
//   suppliers: SupplierOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type PoTextCol = "reference_no" | "supplier" | "product" | "status";
// type PoSortCol = PoTextCol | "date" | "due_date" | "total";

// const PO_TEXT_COLS: readonly PoTextCol[] = [
//   "reference_no",
//   "supplier",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_purchase_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: PurchaseItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseOrderPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getPoStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("purchaseOrder.statusRfq");
//       if (status === "Menunggu Persetujuan")
//         return t("purchaseOrder.statusPending");
//       if (status === "Pesanan") return t("purchaseOrder.statusApproved");
//       if (status === "Ditolak") return t("purchaseOrder.statusRejected");
//       if (status === "Diretur") return t("purchaseOrder.statusReturned");
//       return status || "-";
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<PoSortCol, string>>(
//     () => ({
//       date: t("purchaseOrder.colDate"),
//       reference_no: t("purchaseOrder.colRefNo"),
//       supplier: t("purchaseOrder.colSupplier"),
//       product: t("purchaseOrder.colProduct"),
//       due_date: t("purchaseOrder.colDueDate"),
//       total: t("purchaseOrder.colTotal"),
//       status: t("purchaseOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<PurchaseOrderCache | null>(
//     readSwrCache<PurchaseOrderCache>(CACHE_KEY)
//   );

//   const [purchases, setPurchases] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.purchases ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOption[]>(
//     () => initialCacheRef.current?.suppliers ?? []
//   );
//   const [products, setProducts] = useState<ProductOption[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [nextDocNumber, setNextDocNumber] = useState(
//     () => initialCacheRef.current?.nextDocNumber ?? ""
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
//   } = useTableColumnControls<PoTextCol, PoSortCol>(PO_TEXT_COLS);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [editingPoId, setEditingPoId] = useState<number | null>(null);
//   const [editingRefNo, setEditingRefNo] = useState("");
//   const [detailPo, setDetailPo] = useState<PurchaseDoc | null>(null);

//   // Quick-Add Supplier Pop-up State
//   const [showQuickSupplierModal, setShowQuickSupplierModal] = useState(false);
//   const [quickSupName, setQuickSupName] = useState("");
//   const [quickSupPhone, setQuickSupPhone] = useState("");
//   const [quickSupEmail, setQuickSupEmail] = useState("");
//   const [quickSupAddress, setQuickSupAddress] = useState("");
//   const [savingQuickSup, setSavingQuickSup] = useState(false);
//   const [quickSupError, setQuickSupError] = useState("");

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [poDate, setPoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<PurchaseItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false): Promise<PurchaseOrderCache | null> => {
//       try {
//         const res = await api.get("/purchases", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: PurchaseOrderCache = {
//           purchases: d?.purchases ?? [],
//           suppliers: d?.suppliers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setPurchases(fresh.purchases);
//         setSuppliers(fresh.suppliers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//         return fresh;
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("purchaseOrder.errLoad")),
//         });
//         return null;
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

//   const openQuickSupplierModal = () => {
//     setQuickSupName("");
//     setQuickSupPhone("");
//     setQuickSupEmail("");
//     setQuickSupAddress("");
//     setQuickSupError("");
//     setShowQuickSupplierModal(true);
//   };

//   const handleQuickSupplierSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const trimmedName = quickSupName.trim();
//     if (!trimmedName) return;

//     setSavingQuickSup(true);
//     setQuickSupError("");
//     try {
//       const res = await api.post("/contacts", {
//         name: trimmedName,
//         type: "Supplier",
//         phone: quickSupPhone.trim() || null,
//         email: quickSupEmail.trim() || null,
//         address: quickSupAddress.trim() || null,
//       });

//       const created = res.data?.data as
//         | { id?: number; name?: string }
//         | undefined;

//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_purchase_");

//       if (created?.id) {
//         const newOption: SupplierOption = {
//           id: Number(created.id),
//           name: created.name || trimmedName,
//         };
//         setSuppliers((prev) => {
//           const withoutDup = prev.filter((s) => s.id !== newOption.id);
//           return [...withoutDup, newOption].sort((a, b) =>
//             compareStringsId(a.name, b.name)
//           );
//         });
//         setContactId(String(newOption.id));
//       }

//       const fresh = await fetchData(true);
//       if (!created?.id && fresh) {
//         const matched = fresh.suppliers.find(
//           (s) => s.name.toLowerCase() === trimmedName.toLowerCase()
//         );
//         if (matched) setContactId(String(matched.id));
//       }

//       setShowQuickSupplierModal(false);
//       setFeedback({
//         type: "success",
//         msg: t("purchaseOrder.quickSupplierSuccess", { name: trimmedName }),
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setQuickSupError(extractApiError(err, t("contacts.errSave")));
//     } finally {
//       setSavingQuickSup(false);
//     }
//   };

//   const extractTextCol = useCallback(
//     (po: PurchaseDoc, col: PoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return po.reference_no || "";
//         case "supplier":
//           return po.contact?.name || "";
//         case "product":
//           return getFirstProductName(po.items);
//         case "status":
//           return getPoStatusLabel(po.status);
//       }
//     },
//     [getPoStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(purchases, PO_TEXT_COLS, extractTextCol),
//     [purchases, extractTextCol]
//   );

//   const displayedPurchases = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = purchases.filter((po) => {
//       const docDate = (po.date || "").slice(0, 10);
//       if (startDate && (!docDate || docDate < startDate)) return false;
//       if (endDate && (!docDate || docDate > endDate)) return false;

//       const statusLabel = getPoStatusLabel(po.status);

//       if (q !== "") {
//         const haystack = [
//           po.reference_no || "",
//           po.contact?.name || "",
//           po.status || "",
//           statusLabel,
//           formatDate(po.date),
//           formatDate(po.due_date),
//           getItemsSummary(po.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(po.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(po.contact?.name, columnFilters.supplier))
//         return false;
//       if (!matchesTextColumnFilter(statusLabel, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(po.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(po.items), {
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
//       if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     purchases,
//     search,
//     startDate,
//     endDate,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getPoStatusLabel,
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
//     Math.ceil(displayedPurchases.length / pageSize)
//   );
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);

//   useEffect(() => {
//     if (currentPage > totalPages) {
//       setCurrentPage(totalPages);
//     }
//   }, [currentPage, totalPages]);

//   const paginatedPurchases = useMemo(() => {
//     const start = (safePage - 1) * pageSize;
//     return displayedPurchases.slice(start, start + pageSize);
//   }, [displayedPurchases, safePage, pageSize]);

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//     tableTopRef.current?.scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setPoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (poDate) {
//       const d = new Date(poDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (poDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(poDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof PurchaseItemRow,
//     value: string | number
//   ) => {
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.buy_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: PurchaseItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const openCreateModal = () => {
//     setEditingPoId(null);
//     setEditingRefNo("");
//     setContactId("");
//     setPoDate(todayStr());
//     setDueDays(0);
//     setDueDate(todayStr());
//     setItems([
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);
//     setShowCreateModal(true);
//   };

//   const openEditModal = (po: PurchaseDoc) => {
//     const startStr = po.date ? po.date.split("T")[0] : todayStr();
//     const dueStr = po.due_date ? po.due_date.split("T")[0] : startStr;
//     const diff = Math.round(
//       (new Date(dueStr).getTime() - new Date(startStr).getTime()) /
//         (1000 * 60 * 60 * 24)
//     );

//     setEditingPoId(po.id);
//     setEditingRefNo(po.reference_no || `PO #${po.id}`);
//     setContactId(po.contact_id ? String(po.contact_id) : "");
//     setPoDate(startStr);
//     setDueDate(dueStr);
//     setDueDays(diff >= 0 ? diff : 0);
//     setItems(
//       po.items.length > 0
//         ? po.items.map((it) => ({
//             product_sku: it.product_sku,
//             quantity: Number(it.quantity) || 1,
//             price: Number(it.price) || 0,
//             discount: Number(it.discount) || 0,
//             tax_rate: Number(it.tax_rate ?? 0),
//           }))
//         : [{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 }]
//     );
//     setShowCreateModal(true);
//   };

//   const handleDeletePo = async (po: PurchaseDoc) => {
//     const refLabel = po.reference_no || `PO #${po.id}`;
//     if (!window.confirm(t("purchaseOrder.confirmDelete", { ref: refLabel }))) {
//       return;
//     }
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/purchases/${po.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("purchaseOrder.errAction"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     }
//   };

//   const handleSubmit = async (
//     e: SyntheticEvent,
//     action: "po" | "quotation"
//   ) => {
//     e.preventDefault();
//     if (!contactId || items.some((r) => !r.product_sku)) {
//       window.alert(
//         isEn
//           ? "Please make sure Supplier and all Products are selected."
//           : "Pastikan Supplier dan seluruh Produk sudah dipilih."
//       );
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = editingPoId
//         ? await api.put(`/purchases/${editingPoId}`, {
//             contact_id: Number(contactId),
//             date: poDate,
//             due_date: dueDate,
//             items,
//           })
//         : await api.post("/purchases", {
//             contact_id: Number(contactId),
//             date: poDate,
//             due_date: dueDate,
//             action,
//             items,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.savedSuccess"),
//       });
//       setShowCreateModal(false);
//       setEditingPoId(null);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//       ]);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("purchaseOrder.errSave"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleQuickAction = async (endpoint: string, confirmText: string) => {
//     if (!window.confirm(confirmText)) return;
//     try {
//       const res = await api.post(endpoint);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("purchaseOrder.actionSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("purchaseOrder.errAction")),
//       });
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
//             <ShoppingCart className="text-orange-500 dark:text-orange-400 w-7 h-7" />{" "}
//             {t("purchaseOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("purchaseOrder.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={openCreateModal}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Plus className="w-4 h-4" /> {t("purchaseOrder.createNew")}
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
//           {/* Filter Rentang Tanggal */}
//           <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
//               <Calendar className="w-4 h-4 text-orange-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark]"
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
//               placeholder={t("purchaseOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 font-medium text-sm"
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
//                 shown: displayedPurchases.length,
//                 total: purchases.length,
//               })}{" "}
//               {t("purchaseOrder.docUnit")}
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
//                 {PO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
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

//       {/* TABEL PO */}
//       <div
//         ref={tableTopRef}
//         className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
//       >
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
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
//                   {t("purchaseOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedPurchases.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("purchaseOrder.emptyFiltered")
//                       : t("purchaseOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedPurchases.map((po) => (
//                   <tr
//                     key={po.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(po.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {po.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-blue-700 dark:text-blue-400">
//                       {po.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {po.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {po.items[0].product?.name ||
//                               po.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {po.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {po.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : po.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {po.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm">
//                       {po.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(po.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(po.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusRfq")}
//                         </span>
//                       )}
//                       {po.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusPending")}
//                         </span>
//                       )}
//                       {po.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusApproved")}
//                         </span>
//                       )}
//                       {po.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("purchaseOrder.statusRejected")}
//                         </span>
//                       )}
//                       {po.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerUpRight className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(po.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {po.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(po)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(po)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDeletePo(po)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                         {po.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/purchases/${po.id}/convert`,
//                                 t("purchaseOrder.confirmConvert")
//                               )
//                             }
//                             className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 p-2 rounded-lg transition-colors"
//                             title={t("purchaseOrder.convertToPo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/approve`,
//                                   t("purchaseOrder.confirmApprove")
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("purchaseOrder.approvePo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/reject`,
//                                   t("purchaseOrder.confirmReject")
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("purchaseOrder.rejectPo")}
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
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
//             totalItems={displayedPurchases.length}
//             pageSize={pageSize}
//             itemUnit={t("purchaseOrder.docUnit")}
//             accent="orange"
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
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseOrder.detailTitle")}{" "}
//                 {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailPo(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("purchaseOrder.supplierLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailPo.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("purchaseOrder.issueDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailPo.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("purchaseOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("purchaseOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colBuyPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailPo.items.map((item, idx) => (
//                       <tr
//                         key={idx}
//                         className="border-t border-slate-100 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/30"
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
//                         <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                           {item.discount > 0
//                             ? `-${formatRp(item.discount)}`
//                             : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total ?? calcRowSubtotal(item))}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={4}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         {t("purchaseOrder.grandTotalAll")}
//                       </th>
//                       <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                         {formatRp(detailPo.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT / EDIT PO */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingPoId
//                   ? `${t("purchaseOrder.modalEditTitle")} — ${editingRefNo}`
//                   : t("purchaseOrder.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowCreateModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form
//               onSubmit={(e) => e.preventDefault()}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-6 flex-1">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <div className="flex items-center justify-between gap-2 mb-1">
//                       <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
//                         {t("purchaseOrder.selectSupplier")}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={openQuickSupplierModal}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 hover:underline transition-colors"
//                       >
//                         <UserPlus className="w-3.5 h-3.5" />
//                         {t("purchaseOrder.quickAddSupplier")}
//                       </button>
//                     </div>
//                     <SearchableContactSelect
//                       contacts={suppliers}
//                       value={contactId}
//                       onChange={setContactId}
//                       placeholder={t("purchaseOrder.selectSupplierPlaceholder")}
//                       searchPlaceholder={
//                         isEn
//                           ? "Search supplier name..."
//                           : "Cari nama supplier..."
//                       }
//                       accentColor="orange"
//                       isEn={isEn}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.poDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={poDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.dueDays")}
//                     </label>
//                     <input
//                       type="number"
//                       min={0}
//                       value={dueDays}
//                       onChange={(e) =>
//                         handleDueDaysChange(Number(e.target.value))
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-bold text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.colDueDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => handleDueDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.colRefNo")}
//                     </label>
//                     <input
//                       type="text"
//                       value={editingPoId ? editingRefNo : nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       {t("purchaseOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("purchaseOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("purchaseOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("purchaseOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("purchaseOrder.colUnitPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("purchaseOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("purchaseOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("purchaseOrder.colSubtotal")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => (
//                           <tr
//                             key={idx}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                           >
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <SearchableProductSelect
//                                 products={products}
//                                 value={row.product_sku}
//                                 onChange={(sku: string | number) =>
//                                   updateRow(idx, "product_sku", sku)
//                                 }
//                                 placeholder={t("purchaseOrder.selectProduct")}
//                                 stockLabel={t("purchaseOrder.stockLabel")}
//                                 accentColor="orange"
//                                 isEn={isEn}
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={1}
//                                 value={row.quantity}
//                                 onChange={(e) =>
//                                   updateRow(idx, "quantity", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.price}
//                                 onChange={(e) =>
//                                   updateRow(idx, "price", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.discount}
//                                 onChange={(e) =>
//                                   updateRow(idx, "discount", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                               <select
//                                 value={row.tax_rate}
//                                 onChange={(e) =>
//                                   updateRow(idx, "tax_rate", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                               >
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                               {formatRp(calcRowSubtotal(row))}
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                               <button
//                                 type="button"
//                                 onClick={() => removeRow(idx)}
//                                 disabled={items.length === 1}
//                                 className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                               >
//                                 <Trash2 className="w-4 h-4 mx-auto" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 dark:text-blue-400 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
//                     {t("purchaseOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 {editingPoId ? (
//                   <button
//                     type="button"
//                     disabled={submitting}
//                     onClick={(e) => handleSubmit(e, "po")}
//                     className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                   >
//                     <Check className="w-4 h-4" />{" "}
//                     {submitting
//                       ? t("purchaseOrder.saving")
//                       : t("purchaseOrder.saveEditBtn")}
//                   </button>
//                 ) : (
//                   <>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "quotation")}
//                       className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                     >
//                       {t("purchaseOrder.saveRfq")}
//                     </button>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "po")}
//                       className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                     >
//                       <Check className="w-4 h-4" />{" "}
//                       {submitting
//                         ? t("purchaseOrder.saving")
//                         : t("purchaseOrder.savePo")}
//                     </button>
//                   </>
//                 )}
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* POP-UP SHORTCUT TAMBAH SUPPLIER BARU */}
//       {showQuickSupplierModal && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickSupplierModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//               <div className="flex items-center gap-2">
//                 <UserPlus className="w-5 h-5 text-orange-500 dark:text-orange-400" />
//                 <h4 className="text-base font-bold text-slate-800 dark:text-white">
//                   {t("purchaseOrder.quickSupplierTitle")}
//                 </h4>
//                 <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300">
//                   Supplier
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickSupplierModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickSupplierSubmit} className="p-5 space-y-4">
//               {quickSupError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {quickSupError}
//                 </div>
//               )}

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseOrder.quickSupplierName")} *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   autoFocus
//                   maxLength={150}
//                   value={quickSupName}
//                   onChange={(e) => setQuickSupName(e.target.value)}
//                   placeholder={t("purchaseOrder.quickSupplierNamePh")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickPhone")}
//                   </label>
//                   <input
//                     type="text"
//                     maxLength={20}
//                     value={quickSupPhone}
//                     onChange={(e) => setQuickSupPhone(e.target.value)}
//                     placeholder="08..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickEmail")}
//                   </label>
//                   <input
//                     type="email"
//                     maxLength={100}
//                     value={quickSupEmail}
//                     onChange={(e) => setQuickSupEmail(e.target.value)}
//                     placeholder="supplier@email.com"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("contacts.quickAddress")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={quickSupAddress}
//                   onChange={(e) => setQuickSupAddress(e.target.value)}
//                   placeholder={t("contacts.addressPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickSupplierModal(false)}
//                   className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQuickSup}
//                   className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Check className="w-4 h-4" />
//                   {savingQuickSup
//                     ? t("purchaseOrder.saving")
//                     : t("contacts.quickSaveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseOrderPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
//   type SyntheticEvent,
// } from "react";
// import {
//   ShoppingCart,
//   Plus,
//   UserPlus,
//   Eye,
//   ArrowRightCircle,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   X,
//   Check,
//   Clock,
//   FileText,
//   CornerUpRight,
//   Search,
//   RotateCcw,
//   Edit,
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
// import SearchableProductSelect from "../components/SearchableProductSelect";
// import SearchableContactSelect from "../components/SearchableContactSelect";
// import PaginationBar from "../components/PaginationBar";
// import {
//   swalSuccess,
//   swalError,
//   swalInfo,
//   swalConfirm,
//   swalConfirmDelete,
// } from "../lib/swal";

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   buy_price: number;
//   total_stock?: number;
// };

// type SupplierOption = { id: number; name: string };

// type PurchaseItemRow = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type PurchaseDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   contact_id?: number;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   notes?: string | null;
//   contact?: { name: string };
//   items: PurchaseItemRow[];
// };

// type PurchaseOrderCache = {
//   purchases: PurchaseDoc[];
//   suppliers: SupplierOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type PoTextCol = "reference_no" | "supplier" | "product" | "status";
// type PoSortCol = PoTextCol | "date" | "due_date" | "total";

// const PO_TEXT_COLS: readonly PoTextCol[] = [
//   "reference_no",
//   "supplier",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_purchase_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: PurchaseItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: PurchaseItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function PurchaseOrderPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getPoStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("purchaseOrder.statusRfq");
//       if (status === "Menunggu Persetujuan")
//         return t("purchaseOrder.statusPending");
//       if (status === "Pesanan") return t("purchaseOrder.statusApproved");
//       if (status === "Ditolak") return t("purchaseOrder.statusRejected");
//       if (status === "Diretur") return t("purchaseOrder.statusReturned");
//       return status || "-";
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<PoSortCol, string>>(
//     () => ({
//       date: t("purchaseOrder.colDate"),
//       reference_no: t("purchaseOrder.colRefNo"),
//       supplier: t("purchaseOrder.colSupplier"),
//       product: t("purchaseOrder.colProduct"),
//       due_date: t("purchaseOrder.colDueDate"),
//       total: t("purchaseOrder.colTotal"),
//       status: t("purchaseOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<PurchaseOrderCache | null>(
//     readSwrCache<PurchaseOrderCache>(CACHE_KEY)
//   );

//   const [purchases, setPurchases] = useState<PurchaseDoc[]>(
//     () => initialCacheRef.current?.purchases ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOption[]>(
//     () => initialCacheRef.current?.suppliers ?? []
//   );
//   const [products, setProducts] = useState<ProductOption[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [nextDocNumber, setNextDocNumber] = useState(
//     () => initialCacheRef.current?.nextDocNumber ?? ""
//   );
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
//   } = useTableColumnControls<PoTextCol, PoSortCol>(PO_TEXT_COLS);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [editingPoId, setEditingPoId] = useState<number | null>(null);
//   const [editingRefNo, setEditingRefNo] = useState("");
//   const [detailPo, setDetailPo] = useState<PurchaseDoc | null>(null);

//   // Quick-Add Supplier Pop-up State
//   const [showQuickSupplierModal, setShowQuickSupplierModal] = useState(false);
//   const [quickSupName, setQuickSupName] = useState("");
//   const [quickSupPhone, setQuickSupPhone] = useState("");
//   const [quickSupEmail, setQuickSupEmail] = useState("");
//   const [quickSupAddress, setQuickSupAddress] = useState("");
//   const [savingQuickSup, setSavingQuickSup] = useState(false);
//   const [quickSupError, setQuickSupError] = useState("");

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [poDate, setPoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<PurchaseItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false): Promise<PurchaseOrderCache | null> => {
//       try {
//         const res = await api.get("/purchases", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: PurchaseOrderCache = {
//           purchases: d?.purchases ?? [],
//           suppliers: d?.suppliers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setPurchases(fresh.purchases);
//         setSuppliers(fresh.suppliers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//         return fresh;
//       } catch (err) {
//         void swalError(extractApiError(err, t("purchaseOrder.errLoad")), {
//           isEn,
//         });
//         return null;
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

//   const openQuickSupplierModal = () => {
//     setQuickSupName("");
//     setQuickSupPhone("");
//     setQuickSupEmail("");
//     setQuickSupAddress("");
//     setQuickSupError("");
//     setShowQuickSupplierModal(true);
//   };

//   const handleQuickSupplierSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const trimmedName = quickSupName.trim();
//     if (!trimmedName) return;

//     setSavingQuickSup(true);
//     setQuickSupError("");
//     try {
//       const res = await api.post("/contacts", {
//         name: trimmedName,
//         type: "Supplier",
//         phone: quickSupPhone.trim() || null,
//         email: quickSupEmail.trim() || null,
//         address: quickSupAddress.trim() || null,
//       });

//       const created = res.data?.data as
//         | { id?: number; name?: string }
//         | undefined;

//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_purchase_");

//       if (created?.id) {
//         const newOption: SupplierOption = {
//           id: Number(created.id),
//           name: created.name || trimmedName,
//         };
//         setSuppliers((prev) => {
//           const withoutDup = prev.filter((s) => s.id !== newOption.id);
//           return [...withoutDup, newOption].sort((a, b) =>
//             compareStringsId(a.name, b.name)
//           );
//         });
//         setContactId(String(newOption.id));
//       }

//       const fresh = await fetchData(true);
//       if (!created?.id && fresh) {
//         const matched = fresh.suppliers.find(
//           (s) => s.name.toLowerCase() === trimmedName.toLowerCase()
//         );
//         if (matched) setContactId(String(matched.id));
//       }

//       setShowQuickSupplierModal(false);
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(
//         t("purchaseOrder.quickSupplierSuccess", { name: trimmedName }),
//         { isEn }
//       );
//     } catch (err) {
//       const errMsg = extractApiError(err, t("contacts.errSave"));
//       setQuickSupError(errMsg);
//       void swalError(errMsg, { isEn });
//     } finally {
//       setSavingQuickSup(false);
//     }
//   };

//   const extractTextCol = useCallback(
//     (po: PurchaseDoc, col: PoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return po.reference_no || "";
//         case "supplier":
//           return po.contact?.name || "";
//         case "product":
//           return getFirstProductName(po.items);
//         case "status":
//           return getPoStatusLabel(po.status);
//       }
//     },
//     [getPoStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(purchases, PO_TEXT_COLS, extractTextCol),
//     [purchases, extractTextCol]
//   );

//   const displayedPurchases = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = purchases.filter((po) => {
//       const docDate = (po.date || "").slice(0, 10);
//       if (startDate && (!docDate || docDate < startDate)) return false;
//       if (endDate && (!docDate || docDate > endDate)) return false;

//       const statusLabel = getPoStatusLabel(po.status);

//       if (q !== "") {
//         const haystack = [
//           po.reference_no || "",
//           po.contact?.name || "",
//           po.status || "",
//           statusLabel,
//           formatDate(po.date),
//           formatDate(po.due_date),
//           getItemsSummary(po.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(po.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(po.contact?.name, columnFilters.supplier))
//         return false;
//       if (!matchesTextColumnFilter(statusLabel, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(po.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(po.items), {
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
//       if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     purchases,
//     search,
//     startDate,
//     endDate,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getPoStatusLabel,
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
//     Math.ceil(displayedPurchases.length / pageSize)
//   );
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);

//   useEffect(() => {
//     if (currentPage > totalPages) {
//       setCurrentPage(totalPages);
//     }
//   }, [currentPage, totalPages]);

//   const paginatedPurchases = useMemo(() => {
//     const start = (safePage - 1) * pageSize;
//     return displayedPurchases.slice(start, start + pageSize);
//   }, [displayedPurchases, safePage, pageSize]);

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//     tableTopRef.current?.scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setPoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (poDate) {
//       const d = new Date(poDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (poDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(poDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof PurchaseItemRow,
//     value: string | number
//   ) => {
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.buy_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: PurchaseItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const openCreateModal = () => {
//     setEditingPoId(null);
//     setEditingRefNo("");
//     setContactId("");
//     setPoDate(todayStr());
//     setDueDays(0);
//     setDueDate(todayStr());
//     setItems([
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);
//     setShowCreateModal(true);
//   };

//   const openEditModal = (po: PurchaseDoc) => {
//     const startStr = po.date ? po.date.split("T")[0] : todayStr();
//     const dueStr = po.due_date ? po.due_date.split("T")[0] : startStr;
//     const diff = Math.round(
//       (new Date(dueStr).getTime() - new Date(startStr).getTime()) /
//         (1000 * 60 * 60 * 24)
//     );

//     setEditingPoId(po.id);
//     setEditingRefNo(po.reference_no || `PO #${po.id}`);
//     setContactId(po.contact_id ? String(po.contact_id) : "");
//     setPoDate(startStr);
//     setDueDate(dueStr);
//     setDueDays(diff >= 0 ? diff : 0);
//     setItems(
//       po.items.length > 0
//         ? po.items.map((it) => ({
//             product_sku: it.product_sku,
//             quantity: Number(it.quantity) || 1,
//             price: Number(it.price) || 0,
//             discount: Number(it.discount) || 0,
//             tax_rate: Number(it.tax_rate ?? 0),
//           }))
//         : [{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 }]
//     );
//     setShowCreateModal(true);
//   };

//   const handleDeletePo = async (po: PurchaseDoc) => {
//     const refLabel = po.reference_no || `PO #${po.id}`;
//     const confirmed = await swalConfirmDelete({
//       title: isEn ? "Delete Purchase Order?" : "Hapus Purchase Order?",
//       text: t("purchaseOrder.confirmDelete", { ref: refLabel }),
//       isEn,
//     });
//     if (!confirmed) return;

//     try {
//       const res = await api.delete(`/purchases/${po.id}`);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(res.data?.message || t("purchaseOrder.deleteSuccess"), {
//         isEn,
//       });
//     } catch (err) {
//       void swalError(extractApiError(err, t("purchaseOrder.errAction")), {
//         isEn,
//       });
//     }
//   };

//   const handleSubmit = async (
//     e: SyntheticEvent,
//     action: "po" | "quotation"
//   ) => {
//     e.preventDefault();
//     if (!contactId || items.some((r) => !r.product_sku)) {
//       void swalInfo(
//         isEn
//           ? "Please make sure Supplier and all Products are selected."
//           : "Pastikan Supplier dan seluruh Produk sudah dipilih.",
//         { icon: "warning", isEn }
//       );
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const res = editingPoId
//         ? await api.put(`/purchases/${editingPoId}`, {
//             contact_id: Number(contactId),
//             date: poDate,
//             due_date: dueDate,
//             items,
//           })
//         : await api.post("/purchases", {
//             contact_id: Number(contactId),
//             date: poDate,
//             due_date: dueDate,
//             action,
//             items,
//           });

//       setShowCreateModal(false);
//       setEditingPoId(null);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//       ]);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(res.data?.message || t("purchaseOrder.savedSuccess"), {
//         isEn,
//       });
//     } catch (err) {
//       void swalError(extractApiError(err, t("purchaseOrder.errSave")), {
//         isEn,
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleQuickAction = async (
//     endpoint: string,
//     confirmText: string,
//     options?: {
//       title?: string;
//       variant?: "primary" | "success" | "danger" | "warning";
//       icon?: "question" | "warning";
//     }
//   ) => {
//     const confirmed = await swalConfirm({
//       title: options?.title,
//       text: confirmText,
//       icon: options?.icon ?? "question",
//       variant: options?.variant ?? "primary",
//       isEn,
//     });
//     if (!confirmed) return;

//     try {
//       const res = await api.post(endpoint);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(res.data?.message || t("purchaseOrder.actionSuccess"), {
//         isEn,
//       });
//     } catch (err) {
//       void swalError(extractApiError(err, t("purchaseOrder.errAction")), {
//         isEn,
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <ShoppingCart className="text-orange-500 dark:text-orange-400 w-7 h-7" />{" "}
//             {t("purchaseOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("purchaseOrder.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={openCreateModal}
//           className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Plus className="w-4 h-4" /> {t("purchaseOrder.createNew")}
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
//           {/* Filter Rentang Tanggal */}
//           <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
//               <Calendar className="w-4 h-4 text-orange-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark]"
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
//               placeholder={t("purchaseOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 font-medium text-sm"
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
//                 shown: displayedPurchases.length,
//                 total: purchases.length,
//               })}{" "}
//               {t("purchaseOrder.docUnit")}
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
//                 {PO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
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

//       {/* TABEL PO */}
//       <div
//         ref={tableTopRef}
//         className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
//       >
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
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
//                   {t("purchaseOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedPurchases.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("purchaseOrder.emptyFiltered")
//                       : t("purchaseOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedPurchases.map((po) => (
//                   <tr
//                     key={po.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(po.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {po.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-blue-700 dark:text-blue-400">
//                       {po.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {po.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {po.items[0].product?.name ||
//                               po.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {po.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {po.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : po.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {po.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")}{" "}
//                                 {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm">
//                       {po.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(po.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(po.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {po.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusRfq")}
//                         </span>
//                       )}
//                       {po.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusPending")}
//                         </span>
//                       )}
//                       {po.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusApproved")}
//                         </span>
//                       )}
//                       {po.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("purchaseOrder.statusRejected")}
//                         </span>
//                       )}
//                       {po.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerUpRight className="w-3 h-3" />{" "}
//                           {t("purchaseOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(po.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {po.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(po)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(po)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDeletePo(po)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("purchaseOrder.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                         {po.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/purchases/${po.id}/convert`,
//                                 t("purchaseOrder.confirmConvert"),
//                                 {
//                                   title: isEn
//                                     ? "Convert to Purchase Order?"
//                                     : "Konversi ke Purchase Order?",
//                                   variant: "primary",
//                                   icon: "question",
//                                 }
//                               )
//                             }
//                             className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 p-2 rounded-lg transition-colors"
//                             title={t("purchaseOrder.convertToPo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {po.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/approve`,
//                                   t("purchaseOrder.confirmApprove"),
//                                   {
//                                     title: isEn
//                                       ? "Approve Purchase Order?"
//                                       : "Setujui Purchase Order?",
//                                     variant: "success",
//                                     icon: "question",
//                                   }
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("purchaseOrder.approvePo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/purchases/${po.id}/reject`,
//                                   t("purchaseOrder.confirmReject"),
//                                   {
//                                     title: isEn
//                                       ? "Reject Purchase Order?"
//                                       : "Tolak Purchase Order?",
//                                     variant: "danger",
//                                     icon: "warning",
//                                   }
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("purchaseOrder.rejectPo")}
//                             >
//                               <XCircle className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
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
//             totalItems={displayedPurchases.length}
//             pageSize={pageSize}
//             itemUnit={t("purchaseOrder.docUnit")}
//             accent="orange"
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
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("purchaseOrder.detailTitle")}{" "}
//                 {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailPo(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("purchaseOrder.supplierLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailPo.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("purchaseOrder.issueDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailPo.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("purchaseOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("purchaseOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colBuyPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("purchaseOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailPo.items.map((item, idx) => (
//                       <tr
//                         key={idx}
//                         className="border-t border-slate-100 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/30"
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
//                         <td className="p-3 text-right text-rose-600 dark:text-rose-400">
//                           {item.discount > 0
//                             ? `-${formatRp(item.discount)}`
//                             : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
//                           {formatRp(item.sub_total ?? calcRowSubtotal(item))}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th
//                         colSpan={4}
//                         className="p-3 text-right uppercase text-slate-600 dark:text-slate-300"
//                       >
//                         {t("purchaseOrder.grandTotalAll")}
//                       </th>
//                       <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 text-lg">
//                         {formatRp(detailPo.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT / EDIT PO */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingPoId
//                   ? `${t("purchaseOrder.modalEditTitle")} — ${editingRefNo}`
//                   : t("purchaseOrder.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowCreateModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form
//               onSubmit={(e) => e.preventDefault()}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-6 flex-1">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <div className="flex items-center justify-between gap-2 mb-1">
//                       <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
//                         {t("purchaseOrder.selectSupplier")}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={openQuickSupplierModal}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 hover:underline transition-colors"
//                       >
//                         <UserPlus className="w-3.5 h-3.5" />
//                         {t("purchaseOrder.quickAddSupplier")}
//                       </button>
//                     </div>
//                     <SearchableContactSelect
//                       contacts={suppliers}
//                       value={contactId}
//                       onChange={setContactId}
//                       placeholder={t("purchaseOrder.selectSupplierPlaceholder")}
//                       searchPlaceholder={
//                         isEn
//                           ? "Search supplier name..."
//                           : "Cari nama supplier..."
//                       }
//                       accentColor="orange"
//                       isEn={isEn}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.poDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={poDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.dueDays")}
//                     </label>
//                     <input
//                       type="number"
//                       min={0}
//                       value={dueDays}
//                       onChange={(e) =>
//                         handleDueDaysChange(Number(e.target.value))
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-bold text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.colDueDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => handleDueDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("purchaseOrder.colRefNo")}
//                     </label>
//                     <input
//                       type="text"
//                       value={editingPoId ? editingRefNo : nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       {t("purchaseOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("purchaseOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("purchaseOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("purchaseOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("purchaseOrder.colUnitPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("purchaseOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("purchaseOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("purchaseOrder.colSubtotal")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => (
//                           <tr
//                             key={idx}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                           >
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <SearchableProductSelect
//                                 products={products}
//                                 value={row.product_sku}
//                                 onChange={(sku: string | number) =>
//                                   updateRow(idx, "product_sku", sku)
//                                 }
//                                 placeholder={t("purchaseOrder.selectProduct")}
//                                 stockLabel={t("purchaseOrder.stockLabel")}
//                                 accentColor="orange"
//                                 isEn={isEn}
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={1}
//                                 value={row.quantity}
//                                 onChange={(e) =>
//                                   updateRow(idx, "quantity", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.price}
//                                 onChange={(e) =>
//                                   updateRow(idx, "price", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={row.discount}
//                                 onChange={(e) =>
//                                   updateRow(idx, "discount", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                               />
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                               <select
//                                 value={row.tax_rate}
//                                 onChange={(e) =>
//                                   updateRow(idx, "tax_rate", e.target.value)
//                                 }
//                                 className="w-full p-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                               >
//                                 <option value={0}>0%</option>
//                                 <option value={11}>11%</option>
//                                 <option value={12}>12%</option>
//                               </select>
//                             </td>
//                             <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                               {formatRp(calcRowSubtotal(row))}
//                             </td>
//                             <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                               <button
//                                 type="button"
//                                 onClick={() => removeRow(idx)}
//                                 disabled={items.length === 1}
//                                 className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                               >
//                                 <Trash2 className="w-4 h-4 mx-auto" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-blue-700 dark:text-blue-400 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
//                     {t("purchaseOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 {editingPoId ? (
//                   <button
//                     type="button"
//                     disabled={submitting}
//                     onClick={(e) => handleSubmit(e, "po")}
//                     className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                   >
//                     <Check className="w-4 h-4" />{" "}
//                     {submitting
//                       ? t("purchaseOrder.saving")
//                       : t("purchaseOrder.saveEditBtn")}
//                   </button>
//                 ) : (
//                   <>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "quotation")}
//                       className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                     >
//                       {t("purchaseOrder.saveRfq")}
//                     </button>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "po")}
//                       className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                     >
//                       <Check className="w-4 h-4" />{" "}
//                       {submitting
//                         ? t("purchaseOrder.saving")
//                         : t("purchaseOrder.savePo")}
//                     </button>
//                   </>
//                 )}
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* POP-UP SHORTCUT TAMBAH SUPPLIER BARU */}
//       {showQuickSupplierModal && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickSupplierModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//               <div className="flex items-center gap-2">
//                 <UserPlus className="w-5 h-5 text-orange-500 dark:text-orange-400" />
//                 <h4 className="text-base font-bold text-slate-800 dark:text-white">
//                   {t("purchaseOrder.quickSupplierTitle")}
//                 </h4>
//                 <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300">
//                   Supplier
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickSupplierModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickSupplierSubmit} className="p-5 space-y-4">
//               {quickSupError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {quickSupError}
//                 </div>
//               )}

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("purchaseOrder.quickSupplierName")} *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   autoFocus
//                   maxLength={150}
//                   value={quickSupName}
//                   onChange={(e) => setQuickSupName(e.target.value)}
//                   placeholder={t("purchaseOrder.quickSupplierNamePh")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickPhone")}
//                   </label>
//                   <input
//                     type="text"
//                     maxLength={20}
//                     value={quickSupPhone}
//                     onChange={(e) => setQuickSupPhone(e.target.value)}
//                     placeholder="08..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickEmail")}
//                   </label>
//                   <input
//                     type="email"
//                     maxLength={100}
//                     value={quickSupEmail}
//                     onChange={(e) => setQuickSupEmail(e.target.value)}
//                     placeholder="supplier@email.com"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("contacts.quickAddress")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={quickSupAddress}
//                   onChange={(e) => setQuickSupAddress(e.target.value)}
//                   placeholder={t("contacts.addressPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickSupplierModal(false)}
//                   className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("purchaseOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQuickSup}
//                   className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Check className="w-4 h-4" />
//                   {savingQuickSup
//                     ? t("purchaseOrder.saving")
//                     : t("contacts.quickSaveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/PurchaseOrderPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
  type SyntheticEvent,
} from "react";
import {
  ShoppingCart,
  Plus,
  UserPlus,
  Eye,
  ArrowRightCircle,
  CheckCircle,
  XCircle,
  Trash2,
  X,
  Check,
  Clock,
  FileText,
  CornerUpRight,
  Search,
  RotateCcw,
  Edit,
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
import SearchableProductSelect from "../components/SearchableProductSelect";
import SearchableContactSelect from "../components/SearchableContactSelect";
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

type ProductOption = {
  sku: string;
  name: string;
  unit?: string;
  buy_price: number;
  total_stock?: number;
};

type SupplierOption = { id: number; name: string };

type PurchaseItemRow = {
  product_sku: string;
  quantity: number;
  price: number;
  discount: number;
  tax_rate: number;
  sub_total?: number;
  product?: { name: string; unit?: string };
};

type PurchaseDoc = {
  id: number;
  date: string;
  due_date?: string | null;
  reference_no?: string | null;
  contact_id?: number;
  total: number;
  paid_amount?: number;
  status: string;
  notes?: string | null;
  contact?: { name: string };
  items: PurchaseItemRow[];
};

type PurchaseOrderCache = {
  purchases: PurchaseDoc[];
  suppliers: SupplierOption[];
  products: ProductOption[];
  nextDocNumber: string;
};

type PoTextCol = "reference_no" | "supplier" | "product" | "status";
type PoSortCol = PoTextCol | "date" | "due_date" | "total";

const PO_TEXT_COLS: readonly PoTextCol[] = [
  "reference_no",
  "supplier",
  "product",
  "status",
];

const CACHE_KEY = "bmp_purchase_orders_v1";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;
const todayStr = () => new Date().toISOString().split("T")[0];

const getItemsSummary = (items: PurchaseItemRow[]) =>
  items
    .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
    .join(", ");

const getFirstProductName = (items: PurchaseItemRow[]) =>
  items[0]?.product?.name || items[0]?.product_sku || "";

export default function PurchaseOrderPage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string | null) =>
      s ? new Date(s).toLocaleDateString(dateLocale) : "-",
    [dateLocale]
  );

  const getPoStatusLabel = useCallback(
    (status: string) => {
      if (status === "Penawaran") return t("purchaseOrder.statusRfq");
      if (status === "Menunggu Persetujuan")
        return t("purchaseOrder.statusPending");
      if (status === "Pesanan") return t("purchaseOrder.statusApproved");
      if (status === "Ditolak") return t("purchaseOrder.statusRejected");
      if (status === "Diretur") return t("purchaseOrder.statusReturned");
      return status || "-";
    },
    [t]
  );

  const colLabels = useMemo<Record<PoSortCol, string>>(
    () => ({
      date: t("purchaseOrder.colDate"),
      reference_no: t("purchaseOrder.colRefNo"),
      supplier: t("purchaseOrder.colSupplier"),
      product: t("purchaseOrder.colProduct"),
      due_date: t("purchaseOrder.colDueDate"),
      total: t("purchaseOrder.colTotal"),
      status: t("purchaseOrder.colStatus"),
    }),
    [t]
  );

  const initialCacheRef = useRef<PurchaseOrderCache | null>(
    readSwrCache<PurchaseOrderCache>(CACHE_KEY)
  );

  const [purchases, setPurchases] = useState<PurchaseDoc[]>(
    () => initialCacheRef.current?.purchases ?? []
  );
  const [suppliers, setSuppliers] = useState<SupplierOption[]>(
    () => initialCacheRef.current?.suppliers ?? []
  );
  const [products, setProducts] = useState<ProductOption[]>(
    () => initialCacheRef.current?.products ?? []
  );
  const [nextDocNumber, setNextDocNumber] = useState(
    () => initialCacheRef.current?.nextDocNumber ?? ""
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
  } = useTableColumnControls<PoTextCol, PoSortCol>(PO_TEXT_COLS);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingPoId, setEditingPoId] = useState<number | null>(null);
  const [editingRefNo, setEditingRefNo] = useState("");
  const [detailPo, setDetailPo] = useState<PurchaseDoc | null>(null);

  // Quick-Add Supplier Pop-up State
  const [showQuickSupplierModal, setShowQuickSupplierModal] = useState(false);
  const [quickSupName, setQuickSupName] = useState("");
  const [quickSupPhone, setQuickSupPhone] = useState("");
  const [quickSupEmail, setQuickSupEmail] = useState("");
  const [quickSupAddress, setQuickSupAddress] = useState("");
  const [savingQuickSup, setSavingQuickSup] = useState(false);
  const [quickSupError, setQuickSupError] = useState("");

  // Form State
  const [contactId, setContactId] = useState("");
  const [poDate, setPoDate] = useState(todayStr());
  const [dueDays, setDueDays] = useState(0);
  const [dueDate, setDueDate] = useState(todayStr());
  const [items, setItems] = useState<PurchaseItemRow[]>([
    { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
  ]);

  const fetchData = useCallback(
    async (forceRefresh = false): Promise<PurchaseOrderCache | null> => {
      try {
        const res = await api.get("/purchases", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: PurchaseOrderCache = {
          purchases: d?.purchases ?? [],
          suppliers: d?.suppliers ?? [],
          products: d?.products ?? [],
          nextDocNumber: d?.nextDocNumber ?? "",
        };
        setPurchases(fresh.purchases);
        setSuppliers(fresh.suppliers);
        setProducts(fresh.products);
        setNextDocNumber(fresh.nextDocNumber);
        writeSwrCache(CACHE_KEY, fresh);
        return fresh;
      } catch (err) {
        void swalError(extractApiError(err, t("purchaseOrder.errLoad")), {
          isEn,
        });
        return null;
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

  const openQuickSupplierModal = () => {
    setQuickSupName("");
    setQuickSupPhone("");
    setQuickSupEmail("");
    setQuickSupAddress("");
    setQuickSupError("");
    setShowQuickSupplierModal(true);
  };

  const handleQuickSupplierSubmit = async (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const trimmedName = quickSupName.trim();
    if (!trimmedName) return;

    setSavingQuickSup(true);
    setQuickSupError("");
    try {
      const res = await api.post("/contacts", {
        name: trimmedName,
        type: "Supplier",
        phone: quickSupPhone.trim() || null,
        email: quickSupEmail.trim() || null,
        address: quickSupAddress.trim() || null,
      });

      const created = res.data?.data as
        | { id?: number; name?: string }
        | undefined;

      clearSwrCacheByPrefix("bmp_contacts_");
      clearSwrCacheByPrefix("bmp_purchase_");

      if (created?.id) {
        const newOption: SupplierOption = {
          id: Number(created.id),
          name: created.name || trimmedName,
        };
        setSuppliers((prev) => {
          const withoutDup = prev.filter((s) => s.id !== newOption.id);
          return [...withoutDup, newOption].sort((a, b) =>
            compareStringsId(a.name, b.name)
          );
        });
        setContactId(String(newOption.id));
      }

      const fresh = await fetchData(true);
      if (!created?.id && fresh) {
        const matched = fresh.suppliers.find(
          (s) => s.name.toLowerCase() === trimmedName.toLowerCase()
        );
        if (matched) setContactId(String(matched.id));
      }

      setShowQuickSupplierModal(false);
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(
        t("purchaseOrder.quickSupplierSuccess", { name: trimmedName }),
        { isEn }
      );
    } catch (err) {
      const errMsg = extractApiError(err, t("contacts.errSave"));
      setQuickSupError(errMsg);
      void swalError(errMsg, { isEn });
    } finally {
      setSavingQuickSup(false);
    }
  };

  const extractTextCol = useCallback(
    (po: PurchaseDoc, col: PoTextCol): string => {
      switch (col) {
        case "reference_no":
          return po.reference_no || "";
        case "supplier":
          return po.contact?.name || "";
        case "product":
          return getFirstProductName(po.items);
        case "status":
          return getPoStatusLabel(po.status);
      }
    },
    [getPoStatusLabel]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(purchases, PO_TEXT_COLS, extractTextCol),
    [purchases, extractTextCol]
  );

  const displayedPurchases = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = purchases.filter((po) => {
      const docDate = (po.date || "").slice(0, 10);
      if (startDate && (!docDate || docDate < startDate)) return false;
      if (endDate && (!docDate || docDate > endDate)) return false;

      const statusLabel = getPoStatusLabel(po.status);

      if (q !== "") {
        const haystack = [
          po.reference_no || "",
          po.contact?.name || "",
          po.status || "",
          statusLabel,
          formatDate(po.date),
          formatDate(po.due_date),
          getItemsSummary(po.items),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(po.reference_no, columnFilters.reference_no))
        return false;
      if (!matchesTextColumnFilter(po.contact?.name, columnFilters.supplier))
        return false;
      if (!matchesTextColumnFilter(statusLabel, columnFilters.status))
        return false;

      const prodFilter = columnFilters.product;
      if (prodFilter.text.trim() || prodFilter.firstLetter) {
        const allNames = getItemsSummary(po.items).toLowerCase();
        if (
          prodFilter.text.trim() &&
          !allNames.includes(prodFilter.text.trim().toLowerCase())
        ) {
          return false;
        }
        if (
          prodFilter.firstLetter &&
          !matchesTextColumnFilter(getFirstProductName(po.items), {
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
      if (key === "total") {
        cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
      } else if (key === "date") {
        cmp = compareDateStrings(a.date, b.date);
      } else if (key === "due_date") {
        cmp = compareDateStrings(a.due_date, b.due_date);
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    purchases,
    search,
    startDate,
    endDate,
    columnFilters,
    sortConfig,
    extractTextCol,
    formatDate,
    getPoStatusLabel,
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
    Math.ceil(displayedPurchases.length / pageSize)
  );
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedPurchases = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return displayedPurchases.slice(start, start + pageSize);
  }, [displayedPurchases, safePage, pageSize]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    tableTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  const handleExportData = (format: "excel" | "pdf") => {
    if (displayedPurchases.length === 0) {
      void swalInfo(
        isEn
          ? "No Purchase Order data to export."
          : "Tidak ada data Purchase Order untuk diekspor.",
        { icon: "warning", isEn }
      );
      return;
    }

    const totalSum = displayedPurchases.reduce(
      (sum, po) => sum + Number(po.total ?? 0),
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
        ? "PURCHASE ORDER LIST REPORT"
        : "LAPORAN DAFTAR PENAWARAN & PESANAN PEMBELIAN (PURCHASE ORDER)",
      filenamePrefix: "Purchase_Order",
      periodLabel,
      printDate,
      lang: (isEn ? "en" : "id") as "id" | "en",
      accentColor: "#ea580c",
      orientation: "landscape" as const,
      isFiltered: hasAnyFilterOrSort,
      filteredNote: isEn
        ? `Exported ${displayedPurchases.length} of ${purchases.length} documents based on active filters.`
        : `Mengekspor ${displayedPurchases.length} dari ${purchases.length} dokumen sesuai filter aktif.`,
      emptyText: t("purchaseOrder.empty"),
      columns: [
        { header: "No.", width: "36px", align: "center" as const },
        { header: colLabels.date, width: "90px", align: "center" as const },
        { header: colLabels.reference_no, width: "130px", align: "center" as const },
        { header: colLabels.supplier, width: "155px", align: "left" as const },
        { header: colLabels.product, align: "left" as const },
        { header: colLabels.due_date, width: "90px", align: "center" as const },
        { header: colLabels.status, width: "110px", align: "center" as const },
        { header: colLabels.total, width: "125px", align: "right" as const },
      ],
      rows: displayedPurchases.map((po, idx) => {
        const itemsHtml =
          po.items.length > 0
            ? po.items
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
          { text: formatDate(po.date), align: "center" as const, nowrap: true },
          {
            text: po.reference_no || `PO #${po.id}`,
            align: "center" as const,
            bold: true,
            mono: true,
            asText: true,
          },
          { text: po.contact?.name || "-", bold: true },
          { html: itemsHtml },
          { text: formatDate(po.due_date), align: "center" as const, nowrap: true },
          { text: getPoStatusLabel(po.status), align: "center" as const, bold: true },
          {
            text: formatRp(po.total),
            align: "right" as const,
            bold: true,
            nowrap: true,
          },
        ];
      }),
      footerCells: [
        {
          colSpan: 7,
          text: isEn
            ? `GRAND TOTAL (${displayedPurchases.length} Documents)`
            : `TOTAL KESELURUHAN (${displayedPurchases.length} Dokumen)`,
          align: "right" as const,
        },
        { colSpan: 1, text: formatRp(totalSum), align: "right" as const },
      ],
    };

    if (format === "excel") {
      exportTableToExcel(config);
      void swalSuccess(
        isEn
          ? "Purchase Order Excel file downloaded."
          : "File Excel Purchase Order berhasil diunduh.",
        { isEn }
      );
    } else {
      exportTableToPdf(config);
    }
  };

  // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
  const handleDateChange = (newDate: string) => {
    setPoDate(newDate);
    if (newDate) {
      const d = new Date(newDate);
      d.setDate(d.getDate() + dueDays);
      setDueDate(d.toISOString().split("T")[0]);
    }
  };

  const handleDueDaysChange = (days: number) => {
    const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
    setDueDays(safeDays);
    if (poDate) {
      const d = new Date(poDate);
      d.setDate(d.getDate() + safeDays);
      setDueDate(d.toISOString().split("T")[0]);
    }
  };

  const handleDueDateChange = (newDue: string) => {
    setDueDate(newDue);
    if (poDate && newDue) {
      const diff = Math.round(
        (new Date(newDue).getTime() - new Date(poDate).getTime()) /
          (1000 * 60 * 60 * 24)
      );
      setDueDays(diff >= 0 ? diff : 0);
    }
  };

  const addRow = () =>
    setItems((prev) => [
      ...prev,
      { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
    ]);

  const removeRow = (idx: number) =>
    setItems((prev) => prev.filter((_, i) => i !== idx));

  const updateRow = (
    idx: number,
    field: keyof PurchaseItemRow,
    value: string | number
  ) => {
    setItems((prev) =>
      prev.map((row, i) => {
        if (i !== idx) return row;
        if (field === "product_sku") {
          const found = products.find((p) => p.sku === value);
          return {
            ...row,
            product_sku: String(value),
            price: found ? Number(found.buy_price) : 0,
          };
        }
        return { ...row, [field]: Number(value) || 0 };
      })
    );
  };

  const calcRowSubtotal = (row: PurchaseItemRow) => {
    const bruto = row.quantity * row.price;
    const disc = Math.min(bruto, row.discount);
    const dpp = bruto - disc;
    return dpp + dpp * (row.tax_rate / 100);
  };

  const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

  const openCreateModal = () => {
    setEditingPoId(null);
    setEditingRefNo("");
    setContactId("");
    setPoDate(todayStr());
    setDueDays(0);
    setDueDate(todayStr());
    setItems([
      { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
    ]);
    setShowCreateModal(true);
  };

  const openEditModal = (po: PurchaseDoc) => {
    const startStr = po.date ? po.date.split("T")[0] : todayStr();
    const dueStr = po.due_date ? po.due_date.split("T")[0] : startStr;
    const diff = Math.round(
      (new Date(dueStr).getTime() - new Date(startStr).getTime()) /
        (1000 * 60 * 60 * 24)
    );

    setEditingPoId(po.id);
    setEditingRefNo(po.reference_no || `PO #${po.id}`);
    setContactId(po.contact_id ? String(po.contact_id) : "");
    setPoDate(startStr);
    setDueDate(dueStr);
    setDueDays(diff >= 0 ? diff : 0);
    setItems(
      po.items.length > 0
        ? po.items.map((it) => ({
            product_sku: it.product_sku,
            quantity: Number(it.quantity) || 1,
            price: Number(it.price) || 0,
            discount: Number(it.discount) || 0,
            tax_rate: Number(it.tax_rate ?? 0),
          }))
        : [{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 }]
    );
    setShowCreateModal(true);
  };

  const handleDeletePo = async (po: PurchaseDoc) => {
    const refLabel = po.reference_no || `PO #${po.id}`;
    const confirmed = await swalConfirmDelete({
      title: isEn ? "Delete Purchase Order?" : "Hapus Purchase Order?",
      text: t("purchaseOrder.confirmDelete", { ref: refLabel }),
      isEn,
    });
    if (!confirmed) return;

    try {
      const res = await api.delete(`/purchases/${po.id}`);
      clearSwrCacheByPrefix("bmp_purchase_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(res.data?.message || t("purchaseOrder.deleteSuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("purchaseOrder.errAction")), {
        isEn,
      });
    }
  };

  const handleSubmit = async (
    e: SyntheticEvent,
    action: "po" | "quotation"
  ) => {
    e.preventDefault();
    if (!contactId || items.some((r) => !r.product_sku)) {
      void swalInfo(
        isEn
          ? "Please make sure Supplier and all Products are selected."
          : "Pastikan Supplier dan seluruh Produk sudah dipilih.",
        { icon: "warning", isEn }
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = editingPoId
        ? await api.put(`/purchases/${editingPoId}`, {
            contact_id: Number(contactId),
            date: poDate,
            due_date: dueDate,
            items,
          })
        : await api.post("/purchases", {
            contact_id: Number(contactId),
            date: poDate,
            due_date: dueDate,
            action,
            items,
          });

      setShowCreateModal(false);
      setEditingPoId(null);
      setContactId("");
      setItems([
        { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
      ]);
      clearSwrCacheByPrefix("bmp_purchase_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(res.data?.message || t("purchaseOrder.savedSuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("purchaseOrder.errSave")), {
        isEn,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickAction = async (
    endpoint: string,
    confirmText: string,
    options?: {
      title?: string;
      variant?: "primary" | "success" | "danger" | "warning";
      icon?: "question" | "warning";
    }
  ) => {
    const confirmed = await swalConfirm({
      title: options?.title,
      text: confirmText,
      icon: options?.icon ?? "question",
      variant: options?.variant ?? "primary",
      isEn,
    });
    if (!confirmed) return;

    try {
      const res = await api.post(endpoint);
      clearSwrCacheByPrefix("bmp_purchase_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(res.data?.message || t("purchaseOrder.actionSuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("purchaseOrder.errAction")), {
        isEn,
      });
    }
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
            <ShoppingCart className="text-orange-500 dark:text-orange-400 w-7 h-7" />{" "}
            {t("purchaseOrder.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
            {t("purchaseOrder.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* DROPDOWN EKSPOR EXCEL / PDF */}
          <div className="relative group z-20 flex-1 sm:flex-none">
            <button
              type="button"
              disabled={loading || displayedPurchases.length === 0}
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
                  <Printer className="w-4 h-4 text-orange-600" />
                  {isEn ? "Print / Save PDF" : "Cetak / Simpan PDF"}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="flex-1 sm:flex-none bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" /> {t("purchaseOrder.createNew")}
          </button>
        </div>
      </div>

      {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          {/* Filter Rentang Tanggal */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
              <Calendar className="w-4 h-4 text-orange-500" />
              {isEn ? "Period:" : "Periode:"}
            </span>
            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark]"
            />
            <span className="text-slate-400 font-bold">-</span>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark]"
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
              placeholder={t("purchaseOrder.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 font-medium text-sm"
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
                shown: displayedPurchases.length,
                total: purchases.length,
              })}{" "}
              {t("purchaseOrder.docUnit")}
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
                {PO_TEXT_COLS.map((col) => {
                  const f = columnFilters[col];
                  if (!f.text.trim() && !f.firstLetter) return null;
                  return (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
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

      {/* TABEL PO */}
      <div
        ref={tableTopRef}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[950px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4">
                  <NumericColumnHeader
                    label={colLabels.date}
                    colKey="date"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="left"
                  />
                </th>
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
                  {t("purchaseOrder.colAction")}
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
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : displayedPurchases.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="p-10 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyFilterOrSort
                      ? t("purchaseOrder.emptyFiltered")
                      : t("purchaseOrder.empty")}
                  </td>
                </tr>
              ) : (
                paginatedPurchases.map((po) => (
                  <tr
                    key={po.id}
                    className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
                      {formatDate(po.date)}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                      {po.reference_no || "-"}
                    </td>
                    <td className="p-4 text-sm font-medium text-blue-700 dark:text-blue-400">
                      {po.contact?.name || "-"}
                    </td>
                    <td className="p-4 text-xs max-w-[240px]">
                      {po.items.length === 1 ? (
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {po.items[0].product?.name ||
                              po.items[0].product_sku}
                          </div>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {po.items[0].quantity.toLocaleString("id-ID")}{" "}
                            {po.items[0].product?.unit || "Unit"}
                          </span>
                        </div>
                      ) : po.items.length > 1 ? (
                        <ul className="space-y-1">
                          {po.items.map((item, i) => (
                            <li
                              key={i}
                              className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
                            >
                              <span className="truncate text-slate-700 dark:text-slate-200">
                                &bull; {item.product?.name || item.product_sku}
                              </span>
                              <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 shrink-0">
                                {item.quantity.toLocaleString("id-ID")}{" "}
                                {item.product?.unit || ""}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="p-4 text-sm">
                      {po.due_date ? (
                        <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
                          {formatDate(po.due_date)}
                        </span>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500">
                          -
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
                      {formatRp(po.total)}
                    </td>
                    <td className="p-4 text-center">
                      {po.status === "Penawaran" && (
                        <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                          <FileText className="w-3 h-3" />{" "}
                          {t("purchaseOrder.statusRfq")}
                        </span>
                      )}
                      {po.status === "Menunggu Persetujuan" && (
                        <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                          <Clock className="w-3 h-3" />{" "}
                          {t("purchaseOrder.statusPending")}
                        </span>
                      )}
                      {po.status === "Pesanan" && (
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                          <Check className="w-3 h-3" />{" "}
                          {t("purchaseOrder.statusApproved")}
                        </span>
                      )}
                      {po.status === "Ditolak" && (
                        <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
                          {t("purchaseOrder.statusRejected")}
                        </span>
                      )}
                      {po.status === "Diretur" && (
                        <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                          <CornerUpRight className="w-3 h-3" />{" "}
                          {t("purchaseOrder.statusReturned")}
                        </span>
                      )}
                      {![
                        "Penawaran",
                        "Menunggu Persetujuan",
                        "Pesanan",
                        "Ditolak",
                        "Diretur",
                      ].includes(po.status) && (
                        <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
                          {po.status}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setDetailPo(po)}
                          className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                          title={t("purchaseOrder.viewDetail")}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(po)}
                          className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
                          title={t("purchaseOrder.editTitle")}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePo(po)}
                          className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
                          title={t("purchaseOrder.deleteTitle")}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        {po.status === "Penawaran" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleQuickAction(
                                `/purchases/${po.id}/convert`,
                                t("purchaseOrder.confirmConvert"),
                                {
                                  title: isEn
                                    ? "Convert to Purchase Order?"
                                    : "Konversi ke Purchase Order?",
                                  variant: "primary",
                                  icon: "question",
                                }
                              )
                            }
                            className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 p-2 rounded-lg transition-colors"
                            title={t("purchaseOrder.convertToPo")}
                          >
                            <ArrowRightCircle className="w-4 h-4" />
                          </button>
                        )}
                        {po.status === "Menunggu Persetujuan" && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                handleQuickAction(
                                  `/purchases/${po.id}/approve`,
                                  t("purchaseOrder.confirmApprove"),
                                  {
                                    title: isEn
                                      ? "Approve Purchase Order?"
                                      : "Setujui Purchase Order?",
                                    variant: "success",
                                    icon: "question",
                                  }
                                )
                              }
                              className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
                              title={t("purchaseOrder.approvePo")}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleQuickAction(
                                  `/purchases/${po.id}/reject`,
                                  t("purchaseOrder.confirmReject"),
                                  {
                                    title: isEn
                                      ? "Reject Purchase Order?"
                                      : "Tolak Purchase Order?",
                                    variant: "danger",
                                    icon: "warning",
                                  }
                                )
                              }
                              className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                              title={t("purchaseOrder.rejectPo")}
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </>
                        )}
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
            totalItems={displayedPurchases.length}
            pageSize={pageSize}
            itemUnit={t("purchaseOrder.docUnit")}
            accent="orange"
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
      {detailPo && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setDetailPo(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-orange-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {t("purchaseOrder.detailTitle")}{" "}
                {detailPo.reference_no || `#${detailPo.id}`}
              </h3>
              <button
                type="button"
                onClick={() => setDetailPo(null)}
                className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                    {t("purchaseOrder.supplierLabel")}
                  </p>
                  <p className="font-bold text-lg text-slate-800 dark:text-white">
                    {detailPo.contact?.name}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                    {t("purchaseOrder.issueDateLabel")}
                  </p>
                  <p className="font-bold text-lg text-slate-800 dark:text-white">
                    {formatDate(detailPo.date)}
                  </p>
                </div>
              </div>
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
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
                    {detailPo.items.map((item, idx) => (
                      <tr
                        key={idx}
                        className="border-t border-slate-100 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/30"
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
                          {item.discount > 0
                            ? `-${formatRp(item.discount)}`
                            : "-"}
                        </td>
                        <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
                          {formatRp(item.sub_total ?? calcRowSubtotal(item))}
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
                        {formatRp(detailPo.total)}
                      </th>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL BUAT / EDIT PO */}
      {showCreateModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-orange-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {editingPoId
                  ? `${t("purchaseOrder.modalEditTitle")} — ${editingRefNo}`
                  : t("purchaseOrder.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col flex-1 overflow-hidden"
            >
              <div className="p-6 overflow-y-auto space-y-6 flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                  <div className="lg:col-span-2">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {t("purchaseOrder.selectSupplier")}
                      </label>
                      <button
                        type="button"
                        onClick={openQuickSupplierModal}
                        className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 hover:underline transition-colors"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        {t("purchaseOrder.quickAddSupplier")}
                      </button>
                    </div>
                    <SearchableContactSelect
                      contacts={suppliers}
                      value={contactId}
                      onChange={setContactId}
                      placeholder={t("purchaseOrder.selectSupplierPlaceholder")}
                      searchPlaceholder={
                        isEn
                          ? "Search supplier name..."
                          : "Cari nama supplier..."
                      }
                      accentColor="orange"
                      isEn={isEn}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("purchaseOrder.poDate")}
                    </label>
                    <input
                      type="date"
                      required
                      value={poDate}
                      onChange={(e) => handleDateChange(e.target.value)}
                      className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("purchaseOrder.dueDays")}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={dueDays}
                      onChange={(e) =>
                        handleDueDaysChange(Number(e.target.value))
                      }
                      className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-bold text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("purchaseOrder.colDueDate")}
                    </label>
                    <input
                      type="date"
                      required
                      value={dueDate}
                      onChange={(e) => handleDueDateChange(e.target.value)}
                      className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("purchaseOrder.colRefNo")}
                    </label>
                    <input
                      type="text"
                      value={editingPoId ? editingRefNo : nextDocNumber}
                      disabled
                      className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-bold text-slate-800 dark:text-white">
                      {t("purchaseOrder.itemsTitle")}
                    </h4>
                    <button
                      type="button"
                      onClick={addRow}
                      className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> {t("purchaseOrder.addRow")}
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
                      <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
                        <tr>
                          <th className="p-2 border border-slate-300 dark:border-slate-600">
                            {t("purchaseOrder.colProduct")}
                          </th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
                            {t("purchaseOrder.colQty")}
                          </th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
                            {t("purchaseOrder.colUnitPrice")}
                          </th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
                            {t("purchaseOrder.colDiscount")}
                          </th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
                            {t("purchaseOrder.colTax")}
                          </th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
                            {t("purchaseOrder.colSubtotal")}
                          </th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((row, idx) => (
                          <tr
                            key={idx}
                            className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
                          >
                            <td className="p-1 border border-slate-300 dark:border-slate-600">
                              <SearchableProductSelect
                                products={products}
                                value={row.product_sku}
                                onChange={(sku: string | number) =>
                                  updateRow(idx, "product_sku", sku)
                                }
                                placeholder={t("purchaseOrder.selectProduct")}
                                stockLabel={t("purchaseOrder.stockLabel")}
                                accentColor="orange"
                                isEn={isEn}
                              />
                            </td>
                            <td className="p-1 border border-slate-300 dark:border-slate-600">
                              <input
                                type="number"
                                min={1}
                                value={row.quantity}
                                onChange={(e) =>
                                  updateRow(idx, "quantity", e.target.value)
                                }
                                className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
                              />
                            </td>
                            <td className="p-1 border border-slate-300 dark:border-slate-600">
                              <input
                                type="number"
                                min={0}
                                value={row.price}
                                onChange={(e) =>
                                  updateRow(idx, "price", e.target.value)
                                }
                                className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
                              />
                            </td>
                            <td className="p-1 border border-slate-300 dark:border-slate-600">
                              <input
                                type="number"
                                min={0}
                                value={row.discount}
                                onChange={(e) =>
                                  updateRow(idx, "discount", e.target.value)
                                }
                                className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
                              />
                            </td>
                            <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
                              <select
                                value={row.tax_rate}
                                onChange={(e) =>
                                  updateRow(idx, "tax_rate", e.target.value)
                                }
                                className="w-full p-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-transparent dark:bg-slate-800 text-center outline-none"
                              >
                                <option value={0}>0%</option>
                                <option value={11}>11%</option>
                                <option value={12}>12%</option>
                              </select>
                            </td>
                            <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
                              {formatRp(calcRowSubtotal(row))}
                            </td>
                            <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
                              <button
                                type="button"
                                onClick={() => removeRow(idx)}
                                disabled={items.length === 1}
                                className="text-red-500 dark:text-red-400 disabled:opacity-30"
                              >
                                <Trash2 className="w-4 h-4 mx-auto" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 text-right text-lg font-bold text-blue-700 dark:text-blue-400 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
                    {t("purchaseOrder.grandTotal")} {formatRp(grandTotal)}
                  </div>
                </div>
              </div>
              <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                {editingPoId ? (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={(e) => handleSubmit(e, "po")}
                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                  >
                    <Check className="w-4 h-4" />{" "}
                    {submitting
                      ? t("purchaseOrder.saving")
                      : t("purchaseOrder.saveEditBtn")}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={(e) => handleSubmit(e, "quotation")}
                      className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
                    >
                      {t("purchaseOrder.saveRfq")}
                    </button>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={(e) => handleSubmit(e, "po")}
                      className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                    >
                      <Check className="w-4 h-4" />{" "}
                      {submitting
                        ? t("purchaseOrder.saving")
                        : t("purchaseOrder.savePo")}
                    </button>
                  </>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* POP-UP SHORTCUT TAMBAH SUPPLIER BARU */}
      {showQuickSupplierModal && (
        <div
          className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
          onClick={() => setShowQuickSupplierModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-orange-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-orange-500 dark:text-orange-400" />
                <h4 className="text-base font-bold text-slate-800 dark:text-white">
                  {t("purchaseOrder.quickSupplierTitle")}
                </h4>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300">
                  Supplier
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowQuickSupplierModal(false)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleQuickSupplierSubmit} className="p-5 space-y-4">
              {quickSupError && (
                <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
                  {quickSupError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("purchaseOrder.quickSupplierName")} *
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  maxLength={150}
                  value={quickSupName}
                  onChange={(e) => setQuickSupName(e.target.value)}
                  placeholder={t("purchaseOrder.quickSupplierNamePh")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("contacts.quickPhone")}
                  </label>
                  <input
                    type="text"
                    maxLength={20}
                    value={quickSupPhone}
                    onChange={(e) => setQuickSupPhone(e.target.value)}
                    placeholder="08..."
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("contacts.quickEmail")}
                  </label>
                  <input
                    type="email"
                    maxLength={100}
                    value={quickSupEmail}
                    onChange={(e) => setQuickSupEmail(e.target.value)}
                    placeholder="supplier@email.com"
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("contacts.quickAddress")}
                </label>
                <textarea
                  rows={2}
                  value={quickSupAddress}
                  onChange={(e) => setQuickSupAddress(e.target.value)}
                  placeholder={t("contacts.addressPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowQuickSupplierModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={savingQuickSup}
                  className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Check className="w-4 h-4" />
                  {savingQuickSup
                    ? t("purchaseOrder.saving")
                    : t("contacts.quickSaveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}