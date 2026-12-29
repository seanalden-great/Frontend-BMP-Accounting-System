// // src/pages/SalesOrder.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { 
//   Plus, Search, Trash2, ShoppingBag, X, Loader2, Save 
// } from "lucide-react";

// // Tipe Data
// type Customer = { id: number; name: string; };
// type Product = { sku: string; name: string; unit: string; sell_price: number; }; // Menggunakan sell_price
// type SaleItem = { product_sku: string; quantity: number; price: number; sub_total: number; product?: Product };
// type Sale = { id: number; date: string; reference_no: string; contact: Customer; total: number; status: string; items: SaleItem[] };

// export default function SalesOrderPage() {
//   const [sales, setSales] = useState<Sale[]>([]);
//   const [customers, setCustomers] = useState<Customer[]>([]);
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
  
//   const [formItems, setFormItems] = useState<SaleItem[]>([]);

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [salesRes, custRes, prodRes] = await Promise.all([
//         api.get('/sales?status=Pesanan'),      // Ambil SO yang statusnya 'Pesanan'
//         api.get('/contacts?type=Customer'),    // Hanya ambil Pelanggan
//         api.get('/products')                   // Ambil semua produk
//       ]);
//       setSales(salesRes.data.data || []);
//       setCustomers(custRes.data.data || []);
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

//   const handleAddItem = () => {
//     setFormItems([...formItems, { product_sku: "", quantity: 1, price: 0, sub_total: 0 }]);
//   };

//   const handleRemoveItem = (index: number) => {
//     const newItems = [...formItems];
//     newItems.splice(index, 1);
//     setFormItems(newItems);
//   };

//   const handleItemChange = (index: number, field: keyof SaleItem, value: any) => {
//     const newItems = [...formItems];
//     const item = newItems[index];

//     if (field === "product_sku") {
//       item.product_sku = value;
//       // Otomatis tarik harga JUAL dari master produk
//       const selectedProduct = products.find(p => p.sku === value);
//       if (selectedProduct) {
//         // Sesuaikan nama properti jika backend mengembalikan sellPrice alih-alih sell_price
//         item.price = selectedProduct.sell_price || (selectedProduct as any).sellPrice || 0;
//       }
//     } else if (field === "quantity" || field === "price") {
//       item[field] = Number(value);
//     }

//     item.sub_total = item.quantity * item.price;
//     setFormItems(newItems);
//   };

//   const grandTotal = formItems.reduce((sum, item) => sum + item.sub_total, 0);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!formData.contact_id) return alert("Pilih Pelanggan terlebih dahulu!");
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

//       await api.post('/sales', payload);
//       setIsModalOpen(false);
      
//       setFormData({ date: new Date().toISOString().split('T')[0], due_date: "", reference_no: "", contact_id: "", notes: "" });
//       setFormItems([]);
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal menyimpan Pesanan Penjualan");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const filteredSales = sales.filter(s => 
//     s.reference_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     s.contact.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10 relative">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <ShoppingBag className="text-indigo-600" size={28} /> Pesanan Penjualan (SO)
//           </h1>
//           <p className="text-slate-500 mt-1">Buat dokumen pesanan barang dari Pelanggan (Customer)</p>
//         </div>
//         <button 
//           onClick={() => { setFormItems([]); setIsModalOpen(true); }}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> Buat SO Baru
//         </button>
//       </div>

//       {/* TABEL LIST SO */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari No. Referensi atau Pelanggan..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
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
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pelanggan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Penjualan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredSales.length === 0 ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Belum ada pesanan penjualan.</td></tr>
//               ) : (
//                 filteredSales.map((so) => (
//                   <tr key={so.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm text-slate-700">{new Date(so.date).toLocaleDateString('id-ID')}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{so.reference_no || '-'}</td>
//                     <td className="p-4 text-sm font-medium text-indigo-700">{so.contact.name}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">{formatRupiah(so.total)}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">
//                         {so.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL BUAT SO BARU */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col max-h-[95vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Buat Pesanan Penjualan Baru</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Pilih Pelanggan</label>
//                     <select required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                       value={formData.contact_id} onChange={(e) => setFormData({...formData, contact_id: e.target.value})}>
//                       <option value="" disabled>-- Pilih Customer --</option>
//                       {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal Pesanan</label>
//                     <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                       value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">No. Referensi / PO Customer</label>
//                     <input type="text" placeholder="SO-2026-001" className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                       value={formData.reference_no} onChange={(e) => setFormData({...formData, reference_no: e.target.value})} />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800">Detail Barang yang Dipesan</h4>
//                     <button type="button" onClick={handleAddItem} className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors">
//                       <Plus size={16} /> Tambah Baris
//                     </button>
//                   </div>
                  
//                   <table className="w-full text-left border-collapse border border-slate-300">
//                     <thead className="bg-slate-100">
//                       <tr>
//                         <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center">No</th>
//                         <th className="p-2 border border-slate-300 text-sm font-semibold">Pilih Produk</th>
//                         <th className="p-2 border border-slate-300 text-sm font-semibold w-24 text-center">Kuantitas</th>
//                         <th className="p-2 border border-slate-300 text-sm font-semibold w-40 text-right">Harga Jual</th>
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
//                         <td className="p-3 border border-slate-300 text-right text-indigo-700 text-lg">{formatRupiah(grandTotal)}</td>
//                         <td className="border border-slate-300"></td>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Catatan Penjualan</label>
//                   <textarea rows={2} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
//                     value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} placeholder="Instruksi pengiriman atau permintaan khusus..." />
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
//                 <button type="submit" disabled={isSaving} className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors">
//                   {isSaving ? <Loader2 size={18} className="animate-spin" /> : <><Save size={18} /> Simpan Pesanan (SO)</>}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesOrderPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
// } from "lucide-react";

// type Contact = { id: number; name: string; type?: string; address?: string };
// type Product = { sku: string; name: string; sell_price: number; stock: number };
// type SaleItem = {
//   id: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   tax_rate: number;
//   tax_amount: number;
//   sub_total: number;
//   product?: Product;
// };
// type Sale = {
//   id: number;
//   date: string;
//   due_date: string;
//   reference_no: string;
//   status: string;
//   total: number;
//   total_tax: number;
//   notes: string;
//   contact?: Contact;
//   items?: SaleItem[];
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

// export default function SalesOrderPage() {
//   const [sales, setSales] = useState<Sale[]>([]);
//   const [nextDocNumber, setNextDocNumber] = useState("");
//   const [customers, setCustomers] = useState<Contact[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [detailSale, setDetailSale] = useState<Sale | null>(null);
//   const [showSoModal, setShowSoModal] = useState(false);

//   // Form SO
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
//       const [sRes, cRes, pRes] = await Promise.all([
//         fetch(`${API_BASE}/sales`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/contacts`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/products`, { headers: authHeaders() }),
//       ]);
//       const sJson = await sRes.json();
//       const cJson = await cRes.json();
//       const pJson = await pRes.json();

//       setSales(sJson.data || []);
//       setNextDocNumber(sJson.nextDocNumber || "");
//       const allContacts: Contact[] = cJson.data || [];
//       setCustomers(allContacts.filter((c) => !c.type || c.type === "Customer"));
//       setProducts(pJson.data || []);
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

//   const handleSaveSale = async (e: FormEvent, action: "so" | "quotation") => {
//     e.preventDefault();
//     if (!contactId || rows.some((r) => !r.product_sku)) {
//       alert("Lengkapi pelanggan dan produk terlebih dahulu.");
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const res = await fetch(`${API_BASE}/sales`, {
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
//       if (!res.ok) throw new Error(json.error || "Gagal menyimpan SO");
//       alert(json.message);
//       setShowSoModal(false);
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
//     const res = await fetch(`${API_BASE}/sales/${id}/${endpoint}`, {
//       method: "POST",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) {
//       alert(json.error || "Gagal memproses aksi");
//       return;
//     }
//     alert(json.message);
//     await fetchAll();
//   };

//   // Ekspor CSV e-Faktur DJP di client
//   const handleExportEfaktur = () => {
//     const taxable = sales.filter((s) => s.status !== "Pesanan" && s.total_tax > 0);
//     const lines: string[] = [
//       "FK,KD_JENIS_TRANSAKSI,FG_PENGGANTI,NOMOR_FAKTUR,MASA_PAJAK,TAHUN_PAJAK,TANGGAL_FAKTUR,NPWP,NAMA,ALAMAT_LENGKAP,JUMLAH_DPP,JUMLAH_PPN,JUMLAH_PPNBM,ID_KETERANGAN_TAMBAHAN,FG_UANG_MUKA,UANG_MUKA_DPP,UANG_MUKA_PPN,UANG_MUKA_PPNBM,REFERENSI",
//       "OF,KODE_OBJEK,NAMA,HARGA_SATUAN,JUMLAH_BARANG,TOTAL_HARGA,DISKON,DPP,PPN,TARIF_PPNBM,PPNBM",
//     ];
//     taxable.forEach((s) => {
//       const d = new Date(s.date);
//       const dpp = s.total - s.total_tax;
//       lines.push(
//         `FK,01,0,${(s.reference_no || "").replace(/\//g, "")},${d.getMonth() + 1},${d.getFullYear()},${formatDate(s.date)},00.000.000.0-000.000,"${s.contact?.name || "-"}","${s.contact?.address || "-"}",${dpp},${s.total_tax},0,,0,0,0,0,${s.reference_no}`
//       );
//       (s.items || []).forEach((it) => {
//         if (it.tax_rate > 0) {
//           const dppItem = it.quantity * it.price;
//           lines.push(
//             `OF,${it.product_sku},"${it.product?.name || it.product_sku}",${it.price},${it.quantity},${dppItem},0,${dppItem},${it.tax_amount},0,0`
//           );
//         }
//       });
//     });

//     const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `eFaktur_Keluaran_${today.replace(/-/g, "")}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <ShoppingBag className="text-indigo-600 w-7 h-7" /> Pesanan Penjualan (SO)
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Buat dokumen pesanan barang dari Pelanggan (Customer)
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//           >
//             <Download className="w-4 h-4" /> Ekspor e-Faktur DJP
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowSoModal(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Buat SO Baru
//           </button>
//         </div>
//       </div>

//       {/* TABEL SO */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tanggal</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pelanggan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Jatuh Tempo</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Penjualan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data pesanan penjualan...
//                   </td>
//                 </tr>
//               ) : sales.length > 0 ? (
//                 sales.map((so) => (
//                   <tr key={so.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm text-slate-700">{formatDate(so.date)}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{so.reference_no || "-"}</td>
//                     <td className="p-4 text-sm font-medium text-indigo-700">{so.contact?.name || "-"}</td>
//                     <td className="p-4 text-sm">
//                       <span className="px-2 py-1 rounded bg-slate-100 text-slate-700 font-medium border border-slate-200">
//                         {so.due_date ? formatDate(so.due_date) : "-"}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" ? (
//                         <span className="px-3 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <FileText className="w-3 h-3" /> Penawaran
//                         </span>
//                       ) : so.status === "Menunggu Persetujuan" ? (
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <Clock className="w-3 h-3" /> Menunggu
//                         </span>
//                       ) : so.status === "Pesanan" ? (
//                         <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <Check className="w-3 h-3" /> Disetujui
//                         </span>
//                       ) : so.status === "Ditolak" ? (
//                         <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold line-through">
//                           Ditolak
//                         </span>
//                       ) : so.status === "Diretur" ? (
//                         <span className="px-3 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <CornerDownLeft className="w-3 h-3" /> Diretur
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           title="Lihat Detail Barang"
//                           className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg border border-transparent hover:border-indigo-200"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>

//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleAction(
//                                 so.id,
//                                 "convert",
//                                 "Konversi draf Penawaran ini menjadi Pesanan Penjualan (SO)?"
//                               )
//                             }
//                             title="Konversi ke SO"
//                             className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg border border-transparent hover:border-indigo-200"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}

//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleAction(so.id, "approve", "Setujui Pesanan Penjualan (SO) ini?")
//                               }
//                               title="Setujui SO"
//                               className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleAction(so.id, "reject", "Tolak Pesanan Penjualan (SO) ini?")
//                               }
//                               title="Tolak SO"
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
//                     Belum ada dokumen pesanan penjualan.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL DETAIL */}
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Rincian Dokumen: {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 font-semibold mb-1">Pelanggan / Customer</p>
//                   <p className="font-bold text-slate-800 text-lg">{detailSale.contact?.name || "-"}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 font-semibold mb-1">Tanggal Pesanan</p>
//                   <p className="font-bold text-slate-800 text-lg">{formatDate(detailSale.date)}</p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-300 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 text-slate-700">
//                     <tr>
//                       <th className="p-3 border-b text-sm font-semibold">Produk</th>
//                       <th className="p-3 border-b text-sm font-semibold text-center">Qty</th>
//                       <th className="p-3 border-b text-sm font-semibold text-right">Harga Jual</th>
//                       <th className="p-3 border-b text-sm font-semibold text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {(detailSale.items || []).map((item) => (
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
//                         Grand Total Penjualan
//                       </th>
//                       <th className="p-3 text-right font-black text-indigo-700 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SO BARU */}
//       {showSoModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowSoModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col max-h-[95vh] border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Buat Pesanan Penjualan Baru</h3>
//               <button
//                 type="button"
//                 onClick={() => setShowSoModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto flex-1 space-y-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       Pilih Pelanggan
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-800"
//                     >
//                       <option value="">-- Pilih Customer --</option>
//                       {customers.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal SO</label>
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
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">No. Referensi</label>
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
//                       className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1"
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
//                           <th className="p-2 border text-sm font-semibold w-36">Harga Jual</th>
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
//                                     price: prod ? prod.sell_price : 0,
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
//                                 className="w-full p-1.5 text-xs font-bold text-emerald-600 text-center outline-none"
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

//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
//                     GRAND TOTAL: {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowSoModal(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-200 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSaveSale(e, "quotation")}
//                   className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 px-5 py-2.5 rounded-lg font-bold shadow-sm"
//                 >
//                   Simpan Draf Penawaran
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSaveSale(e, "so")}
//                   className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm flex items-center gap-2"
//                 >
//                   <Check className="w-4 h-4" /> Simpan Pesanan (SO)
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SalesOrderPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
// } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type Contact = { id: number; name: string; type?: string; address?: string };
// type Product = { sku: string; name: string; sell_price: number; stock: number };
// type SaleItem = {
//   id: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   tax_rate: number;
//   tax_amount: number;
//   sub_total: number;
//   product?: Product;
// };
// type Sale = {
//   id: number;
//   date: string;
//   due_date: string;
//   reference_no: string;
//   status: string;
//   total: number;
//   total_tax: number;
//   notes: string;
//   contact?: Contact;
//   items?: SaleItem[];
// };
// type RowForm = {
//   product_sku: string;
//   quantity: number;
//   price: number;
//   tax_rate: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesOrderPage() {
//   const { locale, t } = useLanguage();
//   const [sales, setSales] = useState<Sale[]>([]);
//   const [nextDocNumber, setNextDocNumber] = useState("");
//   const [customers, setCustomers] = useState<Contact[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [detailSale, setDetailSale] = useState<Sale | null>(null);
//   const [showSoModal, setShowSoModal] = useState(false);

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
//       const [sRes, cRes, pRes] = await Promise.all([
//         fetch(`${API_BASE}/sales`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/contacts`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/products`, { headers: authHeaders() }),
//       ]);
//       const sJson = await sRes.json();
//       const cJson = await cRes.json();
//       const pJson = await pRes.json();

//       setSales(sJson.data || []);
//       setNextDocNumber(sJson.nextDocNumber || "");
//       const allContacts: Contact[] = cJson.data || [];
//       setCustomers(allContacts.filter((c) => !c.type || c.type === "Customer"));
//       setProducts(pJson.data || []);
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

//   const handleSaveSale = async (e: FormEvent, action: "so" | "quotation") => {
//     e.preventDefault();
//     if (!contactId || rows.some((r) => !r.product_sku)) {
//       alert(t("salesOrder.errFillForm"));
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const res = await fetch(`${API_BASE}/sales`, {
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
//       if (!res.ok) throw new Error(json.error || t("salesOrder.errSave"));
//       alert(json.message);
//       setShowSoModal(false);
//       setContactId("");
//       setRows([{ product_sku: "", quantity: 1, price: 0, tax_rate: 12 }]);
//       await fetchAll();
//     } catch (err) {
//       alert(err instanceof Error ? err.message : t("salesOrder.errGeneral"));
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
//     const res = await fetch(`${API_BASE}/sales/${id}/${endpoint}`, {
//       method: "POST",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) {
//       alert(json.error || t("salesOrder.errAction"));
//       return;
//     }
//     alert(json.message);
//     await fetchAll();
//   };

//   const handleExportEfaktur = () => {
//     const taxable = sales.filter((s) => s.status !== "Pesanan" && s.total_tax > 0);
//     const lines: string[] = [
//       "FK,KD_JENIS_TRANSAKSI,FG_PENGGANTI,NOMOR_FAKTUR,MASA_PAJAK,TAHUN_PAJAK,TANGGAL_FAKTUR,NPWP,NAMA,ALAMAT_LENGKAP,JUMLAH_DPP,JUMLAH_PPN,JUMLAH_PPNBM,ID_KETERANGAN_TAMBAHAN,FG_UANG_MUKA,UANG_MUKA_DPP,UANG_MUKA_PPN,UANG_MUKA_PPNBM,REFERENSI",
//       "OF,KODE_OBJEK,NAMA,HARGA_SATUAN,JUMLAH_BARANG,TOTAL_HARGA,DISKON,DPP,PPN,TARIF_PPNBM,PPNBM",
//     ];
//     taxable.forEach((s) => {
//       const d = new Date(s.date);
//       const dpp = s.total - s.total_tax;
//       lines.push(
//         `FK,01,0,${(s.reference_no || "").replace(/\//g, "")},${d.getMonth() + 1},${d.getFullYear()},${formatDate(s.date)},00.000.000.0-000.000,"${s.contact?.name || "-"}","${s.contact?.address || "-"}",${dpp},${s.total_tax},0,,0,0,0,0,${s.reference_no}`
//       );
//       (s.items || []).forEach((it) => {
//         if (it.tax_rate > 0) {
//           const dppItem = it.quantity * it.price;
//           lines.push(
//             `OF,${it.product_sku},"${it.product?.name || it.product_sku}",${it.price},${it.quantity},${dppItem},0,${dppItem},${it.tax_amount},0,0`
//           );
//         }
//       });
//     });

//     const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `eFaktur_Keluaran_${today.replace(/-/g, "")}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <ShoppingBag className="text-indigo-600 w-7 h-7" /> {t("salesOrder.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("salesOrder.subtitle")}</p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//           >
//             <Download className="w-4 h-4" /> {t("salesOrder.exportEfaktur")}
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowSoModal(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> {t("salesOrder.createNew")}
//           </button>
//         </div>
//       </div>

//       {/* TABEL SO */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesOrder.colDate")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesOrder.colRefNo")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesOrder.colCustomer")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesOrder.colDueDate")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">{t("salesOrder.colTotal")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("salesOrder.colStatus")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("salesOrder.colAction")}</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500 animate-pulse">
//                     {t("salesOrder.loading")}
//                   </td>
//                 </tr>
//               ) : sales.length > 0 ? (
//                 sales.map((so) => (
//                   <tr key={so.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm text-slate-700">{formatDate(so.date)}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{so.reference_no || "-"}</td>
//                     <td className="p-4 text-sm font-medium text-indigo-700">{so.contact?.name || "-"}</td>
//                     <td className="p-4 text-sm">
//                       <span className="px-2 py-1 rounded bg-slate-100 text-slate-700 font-medium border border-slate-200">
//                         {so.due_date ? formatDate(so.due_date) : "-"}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" ? (
//                         <span className="px-3 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <FileText className="w-3 h-3" /> {t("salesOrder.statusQuotation")}
//                         </span>
//                       ) : so.status === "Menunggu Persetujuan" ? (
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <Clock className="w-3 h-3" /> {t("salesOrder.statusPending")}
//                         </span>
//                       ) : so.status === "Pesanan" ? (
//                         <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <Check className="w-3 h-3" /> {t("salesOrder.statusApproved")}
//                         </span>
//                       ) : so.status === "Ditolak" ? (
//                         <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold line-through">
//                           {t("salesOrder.statusRejected")}
//                         </span>
//                       ) : so.status === "Diretur" ? (
//                         <span className="px-3 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-bold inline-flex items-center gap-1">
//                           <CornerDownLeft className="w-3 h-3" /> {t("salesOrder.statusReturned")}
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           title={t("salesOrder.viewDetail")}
//                           className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg border border-transparent hover:border-indigo-200"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>

//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleAction(so.id, "convert", t("salesOrder.confirmConvert"))
//                             }
//                             title={t("salesOrder.convertToSo")}
//                             className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg border border-transparent hover:border-indigo-200"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}

//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleAction(so.id, "approve", t("salesOrder.confirmApprove"))
//                               }
//                               title={t("salesOrder.approveSo")}
//                               className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleAction(so.id, "reject", t("salesOrder.confirmReject"))
//                               }
//                               title={t("salesOrder.rejectSo")}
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
//                     {t("salesOrder.empty")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL DETAIL */}
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {t("salesOrder.detailTitle")} {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 font-semibold mb-1">{t("salesOrder.customerLabel")}</p>
//                   <p className="font-bold text-slate-800 text-lg">{detailSale.contact?.name || "-"}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 font-semibold mb-1">{t("salesOrder.orderDateLabel")}</p>
//                   <p className="font-bold text-slate-800 text-lg">{formatDate(detailSale.date)}</p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-300 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 text-slate-700">
//                     <tr>
//                       <th className="p-3 border-b text-sm font-semibold">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 border-b text-sm font-semibold text-center">{t("salesOrder.colQty")}</th>
//                       <th className="p-3 border-b text-sm font-semibold text-right">{t("salesOrder.colSellPrice")}</th>
//                       <th className="p-3 border-b text-sm font-semibold text-right">{t("salesOrder.colSubtotal")}</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {(detailSale.items || []).map((item) => (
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
//                         {t("salesOrder.grandTotalSales")}
//                       </th>
//                       <th className="p-3 text-right font-black text-indigo-700 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SO BARU */}
//       {showSoModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowSoModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col max-h-[95vh] border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">{t("salesOrder.modalCreateTitle")}</h3>
//               <button
//                 type="button"
//                 onClick={() => setShowSoModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto flex-1 space-y-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       {t("salesOrder.selectCustomer")}
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-800"
//                     >
//                       <option value="">{t("salesOrder.selectCustomerPlaceholder")}</option>
//                       {customers.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">{t("salesOrder.soDate")}</label>
//                     <input
//                       type="date"
//                       required
//                       value={date}
//                       onChange={(e) => setDate(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-800"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">{t("salesOrder.colDueDate")}</label>
//                     <input
//                       type="date"
//                       required
//                       value={dueDate}
//                       onChange={(e) => setDueDate(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-800"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">{t("salesOrder.colRefNo")}</label>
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
//                     <h4 className="font-bold text-slate-800">{t("salesOrder.itemsTitle")}</h4>
//                     <button
//                       type="button"
//                       onClick={() =>
//                         setRows((prev) => [
//                           ...prev,
//                           { product_sku: "", quantity: 1, price: 0, tax_rate: 12 },
//                         ])
//                       }
//                       className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1"
//                     >
//                       <Plus className="w-3.5 h-3.5" /> {t("salesOrder.addRow")}
//                     </button>
//                   </div>

//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 min-w-[700px]">
//                       <thead className="bg-slate-100 text-slate-700">
//                         <tr>
//                           <th className="p-2 border text-sm font-semibold">{t("salesOrder.colProduct")}</th>
//                           <th className="p-2 border text-sm font-semibold w-24">{t("salesOrder.colQty")}</th>
//                           <th className="p-2 border text-sm font-semibold w-36">{t("salesOrder.colSellPrice")}</th>
//                           <th className="p-2 border text-sm font-semibold w-24 text-center">{t("salesOrder.colTax")}</th>
//                           <th className="p-2 border text-sm font-semibold w-36 text-right">{t("salesOrder.colSubtotal")}</th>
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
//                                     price: prod ? prod.sell_price : 0,
//                                   });
//                                 }}
//                                 className="w-full p-1.5 text-sm bg-white text-slate-800 outline-none"
//                               >
//                                 <option value="">{t("salesOrder.selectProduct")}</option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} ({t("salesOrder.stockLabel")} {p.stock})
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
//                                 className="w-full p-1.5 text-xs font-bold text-emerald-600 text-center outline-none"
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

//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
//                     {t("salesOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowSoModal(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-200 rounded-lg"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSaveSale(e, "quotation")}
//                   className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 px-5 py-2.5 rounded-lg font-bold shadow-sm"
//                 >
//                   {t("salesOrder.saveDraft")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSaveSale(e, "so")}
//                   className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm flex items-center gap-2"
//                 >
//                   <Check className="w-4 h-4" /> {t("salesOrder.saveSo")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/sales/SalesOrderPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   sell_price: number;
//   total_stock?: number;
// };

// type CustomerOption = {
//   id: number;
//   name: string;
// };

// type SaleItemRow = {
//   id?: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type SaleDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: SaleItemRow[];
// };

// const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function SalesOrderPage() {
//   const [sales, setSales] = useState<SaleDoc[]>([]);
//   const [customers, setCustomers] = useState<CustomerOption[]>([]);
//   const [products, setProducts] = useState<ProductOption[]>([]);
//   const [nextDocNumber, setNextDocNumber] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

//   // Modals
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [soDate, setSoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<SaleItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/sales");
//       const d = res.data?.data;
//       setSales(d?.sales ?? []);
//       setCustomers(d?.customers ?? []);
//       setProducts(d?.products ?? []);
//       setNextDocNumber(d?.nextDocNumber ?? "");
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memuat data penjualan.") });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setSoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (soDate) {
//       const d = new Date(soDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (soDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(soDate).getTime()) / (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   // Item Table Helpers
//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (idx: number, field: keyof SaleItemRow, value: string | number) => {
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return { ...row, product_sku: String(value), price: found ? Number(found.sell_price) : 0 };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: SaleItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (e: FormEvent, action: "so" | "quotation") => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/sales", {
//         contact_id: Number(contactId),
//         date: soDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({ type: "success", msg: res.data?.message || "Berhasil disimpan!" });
//       setShowCreateModal(false);
//       setContactId("");
//       setItems([{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 }]);
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal menyimpan dokumen.") });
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

//   const handleExportEfaktur = async () => {
//     try {
//       const res = await api.get("/sales/efaktur", { responseType: "blob" });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
//       a.click();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal ekspor e-Faktur.") });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center ${
//             feedback.type === "success"
//               ? "bg-green-100 border-green-400 text-green-800"
//               : "bg-red-100 border-red-400 text-red-800"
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
//             <ShoppingBag className="text-indigo-600 w-7 h-7" /> Pesanan Penjualan (SO)
//           </h1>
//           <p className="text-slate-500 mt-1">Buat dokumen pesanan barang dari Pelanggan (Customer)</p>
//         </div>
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2"
//           >
//             <Download className="w-4 h-4" /> Ekspor e-Faktur DJP
//           </button>
//           <button
//             onClick={() => setShowCreateModal(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Buat SO Baru
//           </button>
//         </div>
//       </div>

//       {/* TABEL SO */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 border-b border-slate-200 text-sm text-slate-600">
//               <tr>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Pelanggan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Jatuh Tempo</th>
//                 <th className="p-4 font-semibold text-right">Total Penjualan</th>
//                 <th className="p-4 font-semibold text-center">Status</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr><td colSpan={8} className="p-10 text-center text-slate-500">Memuat data...</td></tr>
//               ) : sales.length === 0 ? (
//                 <tr><td colSpan={8} className="p-10 text-center text-slate-500">Belum ada dokumen pesanan penjualan.</td></tr>
//               ) : (
//                 sales.map((so) => (
//                   <tr key={so.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm text-slate-700">{formatDate(so.date)}</td>
//                     <td className="p-4 text-sm font-bold">{so.reference_no || "-"}</td>
//                     <td className="p-4 text-sm font-medium text-indigo-700">{so.contact?.name || "-"}</td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {so.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold truncate">{so.items[0].product?.name || so.items[0].product_sku}</div>
//                           <span className="text-[11px] text-slate-500">
//                             {so.items[0].quantity.toLocaleString("id-ID")} {so.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : so.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {so.items.map((item, i) => (
//                             <li key={i} className="flex justify-between gap-2 bg-slate-50 px-2 py-1 rounded border border-slate-100">
//                               <span className="truncate">• {item.product?.name || item.product_sku}</span>
//                               <span className="text-[10px] font-bold text-indigo-600 shrink-0">
//                                 {item.quantity.toLocaleString("id-ID")} {item.product?.unit || ""}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : "-"}
//                     </td>
//                     <td className="p-4 text-sm">
//                       {so.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 text-slate-700 font-medium border border-slate-200">
//                           {formatDate(so.due_date)}
//                         </span>
//                       ) : "-"}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-right">{formatRp(so.total)}</td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 text-slate-600 border rounded-full text-xs font-bold inline-flex items-center gap-1"><FileText className="w-3 h-3" /> Penawaran</span>
//                       )}
//                       {so.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold inline-flex items-center gap-1"><Clock className="w-3 h-3" /> Menunggu</span>
//                       )}
//                       {so.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold inline-flex items-center gap-1"><Check className="w-3 h-3" /> Disetujui</span>
//                       )}
//                       {so.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold line-through">Ditolak</span>
//                       )}
//                       {so.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-bold inline-flex items-center gap-1"><CornerDownLeft className="w-3 h-3" /> Diretur</span>
//                       )}
//                       {!["Penawaran", "Menunggu Persetujuan", "Pesanan", "Ditolak", "Diretur"].includes(so.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">{so.status}</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button onClick={() => setDetailSale(so)} className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg" title="Lihat Detail">
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {so.status === "Penawaran" && (
//                           <button
//                             onClick={() => handleQuickAction(`/sales/${so.id}/convert`, "Konversi Penawaran ini ke Pesanan Penjualan (SO)?")}
//                             className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg"
//                             title="Konversi ke SO"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               onClick={() => handleQuickAction(`/sales/${so.id}/approve`, "Setujui SO ini?")}
//                               className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg"
//                               title="Setujui SO"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               onClick={() => handleQuickAction(`/sales/${so.id}/reject`, "Tolak SO ini secara permanen?")}
//                               className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
//                               title="Tolak SO"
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
//       {detailSale && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm" onClick={() => setDetailSale(null)}>
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600" onClick={(e) => e.stopPropagation()}>
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Rincian Dokumen: {detailSale.reference_no || `#${detailSale.id}`}</h3>
//               <button onClick={() => setDetailSale(null)} className="text-slate-400 hover:text-red-500"><X className="w-5 h-5" /></button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 font-semibold">Pelanggan</p>
//                   <p className="font-bold text-lg">{detailSale.contact?.name}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 font-semibold">Tanggal Pesanan</p>
//                   <p className="font-bold text-lg">{formatDate(detailSale.date)}</p>
//                 </div>
//               </div>
//               <table className="w-full text-left border border-slate-200 rounded-lg overflow-hidden">
//                 <thead className="bg-slate-100 text-sm">
//                   <tr>
//                     <th className="p-3">Produk</th>
//                     <th className="p-3 text-center">Qty</th>
//                     <th className="p-3 text-right">Harga Jual</th>
//                     <th className="p-3 text-right">Diskon</th>
//                     <th className="p-3 text-right">Subtotal</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailSale.items.map((item, idx) => (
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
//                     <th className="p-3 text-right font-black text-indigo-700 text-lg">{formatRp(detailSale.total)}</th>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SO BARU */}
//       {showCreateModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600">
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold">Buat Pesanan Penjualan Baru</h3>
//               <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-red-500"><X className="w-5 h-5" /></button>
//             </div>
//             <form className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto space-y-6 flex-1">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 p-4 rounded-lg border">
//                   <div className="lg:col-span-2">
//                     <label className="block text-sm font-semibold mb-1">Pilih Pelanggan</label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white"
//                     >
//                       <option value="" disabled>-- Pilih Customer --</option>
//                       {customers.map((c) => (
//                         <option key={c.id} value={c.id}>{c.name}</option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">Tanggal SO</label>
//                     <input type="date" required value={soDate} onChange={(e) => handleDateChange(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white" />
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
//                     <button type="button" onClick={addRow} className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1">
//                       <Plus className="w-4 h-4" /> Tambah Baris
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 min-w-[750px]">
//                       <thead className="bg-slate-100 text-sm">
//                         <tr>
//                           <th className="p-2 border">Produk</th>
//                           <th className="p-2 border w-20">Qty</th>
//                           <th className="p-2 border w-32">Harga Jual</th>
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
//                               <select
//                                 required
//                                 value={row.product_sku}
//                                 onChange={(e) => updateRow(idx, "product_sku", e.target.value)}
//                                 className="w-full p-1.5 text-sm bg-transparent"
//                               >
//                                 <option value="" disabled>Pilih Produk...</option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} (Stok: {p.total_stock ?? 0})
//                                   </option>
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
//                               <select value={row.tax_rate} onChange={(e) => updateRow(idx, "tax_rate", e.target.value)} className="w-full p-1.5 text-xs font-bold text-emerald-600 text-center">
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
//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
//                     GRAND TOTAL: {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t bg-slate-50 flex justify-end gap-3">
//                 <button type="button" onClick={() => setShowCreateModal(false)} className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-200 rounded-lg">Batal</button>
//                 <button type="button" disabled={submitting} onClick={(e) => handleSubmit(e, "quotation")} className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 px-5 py-2.5 rounded-lg font-bold">
//                   Simpan Draf Penawaran
//                 </button>
//                 <button type="button" disabled={submitting} onClick={(e) => handleSubmit(e, "so")} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <Check className="w-4 h-4" /> Simpan Pesanan (SO)
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/sales/SalesOrderPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type ProductOption = {
//   sku: string;
//   name: string;
//   unit?: string;
//   sell_price: number;
//   total_stock?: number;
// };

// type CustomerOption = {
//   id: number;
//   name: string;
// };

// type SaleItemRow = {
//   id?: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type SaleDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: SaleItemRow[];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function SalesOrderPage() {
//   const [sales, setSales] = useState<SaleDoc[]>([]);
//   const [customers, setCustomers] = useState<CustomerOption[]>([]);
//   const [products, setProducts] = useState<ProductOption[]>([]);
//   const [nextDocNumber, setNextDocNumber] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modals
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [soDate, setSoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<SaleItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/sales");
//       const d = res.data?.data;
//       setSales(d?.sales ?? []);
//       setCustomers(d?.customers ?? []);
//       setProducts(d?.products ?? []);
//       setNextDocNumber(d?.nextDocNumber ?? "");
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data penjualan."),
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
//     setSoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (soDate) {
//       const d = new Date(soDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (soDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(soDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   // Item Table Helpers
//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof SaleItemRow,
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
//             price: found ? Number(found.sell_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: SaleItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (e: FormEvent, action: "so" | "quotation") => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/sales", {
//         contact_id: Number(contactId),
//         date: soDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Berhasil disimpan!",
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
//         msg: extractApiError(err, "Gagal menyimpan dokumen."),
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

//   const handleExportEfaktur = async () => {
//     try {
//       const res = await api.get("/sales/efaktur", { responseType: "blob" });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
//       a.click();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal ekspor e-Faktur."),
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
//             <ShoppingBag className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             Pesanan Penjualan (SO)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Buat dokumen pesanan barang dari Pelanggan (Customer)
//           </p>
//         </div>
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Download className="w-4 h-4" /> Ekspor e-Faktur DJP
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowCreateModal(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Plus className="w-4 h-4" /> Buat SO Baru
//           </button>
//         </div>
//       </div>

//       {/* TABEL SO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Pelanggan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Jatuh Tempo</th>
//                 <th className="p-4 font-semibold text-right">
//                   Total Penjualan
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : sales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada dokumen pesanan penjualan.
//                   </td>
//                 </tr>
//               ) : (
//                 sales.map((so) => (
//                   <tr
//                     key={so.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(so.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {so.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-indigo-700 dark:text-indigo-400">
//                       {so.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {so.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {so.items[0].product?.name ||
//                               so.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {so.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {so.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : so.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {so.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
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
//                       {so.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(so.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" /> Penawaran
//                         </span>
//                       )}
//                       {so.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" /> Menunggu
//                         </span>
//                       )}
//                       {so.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" /> Disetujui
//                         </span>
//                       )}
//                       {so.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           Ditolak
//                         </span>
//                       )}
//                       {so.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerDownLeft className="w-3 h-3" /> Diretur
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(so.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title="Lihat Detail"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/sales/${so.id}/convert`,
//                                 "Konversi Penawaran ini ke Pesanan Penjualan (SO)?"
//                               )
//                             }
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title="Konversi ke SO"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/approve`,
//                                   "Setujui SO ini?"
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title="Setujui SO"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/reject`,
//                                   "Tolak SO ini secara permanen?"
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title="Tolak SO"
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
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Dokumen: {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Pelanggan
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailSale.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Tanggal Pesanan
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailSale.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">Produk</th>
//                       <th className="p-3 text-center">Qty</th>
//                       <th className="p-3 text-right">Harga Jual</th>
//                       <th className="p-3 text-right">Diskon</th>
//                       <th className="p-3 text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailSale.items.map((item, idx) => (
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
//                       <th className="p-3 text-right font-black text-indigo-700 dark:text-indigo-400 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Buat Pesanan Penjualan Baru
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
//                       Pilih Pelanggan
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Customer --
//                       </option>
//                       {customers.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tanggal SO
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={soDate}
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
//                       className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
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
//                             Harga Jual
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
//                                 className="w-full p-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-transparent dark:bg-slate-800 text-center outline-none"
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
//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 dark:text-indigo-400 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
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
//                   Simpan Draf Penawaran
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "so")}
//                   className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Pesanan (SO)"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SalesOrderPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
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
//   sell_price: number;
//   total_stock?: number;
// };

// type CustomerOption = {
//   id: number;
//   name: string;
// };

// type SaleItemRow = {
//   id?: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type SaleDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: SaleItemRow[];
// };

// type SalesOrderCache = {
//   sales: SaleDoc[];
//   customers: CustomerOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// const CACHE_KEY = "bmp_sales_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function SalesOrderPage() {
//   const initialCacheRef = useRef<SalesOrderCache | null>(
//     readSwrCache<SalesOrderCache>(CACHE_KEY)
//   );

//   const [sales, setSales] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.sales ?? []
//   );
//   const [customers, setCustomers] = useState<CustomerOption[]>(
//     () => initialCacheRef.current?.customers ?? []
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

//   // Modals
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [soDate, setSoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<SaleItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: SalesOrderCache = {
//         sales: d?.sales ?? [],
//         customers: d?.customers ?? [],
//         products: d?.products ?? [],
//         nextDocNumber: d?.nextDocNumber ?? "",
//       };
//       setSales(fresh.sales);
//       setCustomers(fresh.customers);
//       setProducts(fresh.products);
//       setNextDocNumber(fresh.nextDocNumber);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data penjualan."),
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
//     setSoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (soDate) {
//       const d = new Date(soDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (soDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(soDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   // Item Table Helpers
//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof SaleItemRow,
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
//             price: found ? Number(found.sell_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: SaleItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (e: FormEvent, action: "so" | "quotation") => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/sales", {
//         contact_id: Number(contactId),
//         date: soDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Berhasil disimpan!",
//       });
//       setShowCreateModal(false);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//       ]);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan dokumen."),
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
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses aksi."),
//       });
//     }
//   };

//   const handleExportEfaktur = async () => {
//     try {
//       const res = await api.get("/sales/efaktur", { responseType: "blob" });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
//       a.click();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal ekspor e-Faktur."),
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
//             <ShoppingBag className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             Pesanan Penjualan (SO)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Buat dokumen pesanan barang dari Pelanggan (Customer)
//           </p>
//         </div>
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Download className="w-4 h-4" /> Ekspor e-Faktur DJP
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowCreateModal(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Plus className="w-4 h-4" /> Buat SO Baru
//           </button>
//         </div>
//       </div>

//       {/* TABEL SO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[950px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Pelanggan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 font-semibold">Jatuh Tempo</th>
//                 <th className="p-4 font-semibold text-right">
//                   Total Penjualan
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : sales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada dokumen pesanan penjualan.
//                   </td>
//                 </tr>
//               ) : (
//                 sales.map((so) => (
//                   <tr
//                     key={so.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(so.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {so.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-indigo-700 dark:text-indigo-400">
//                       {so.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {so.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {so.items[0].product?.name ||
//                               so.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {so.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {so.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : so.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {so.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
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
//                       {so.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(so.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" /> Penawaran
//                         </span>
//                       )}
//                       {so.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" /> Menunggu
//                         </span>
//                       )}
//                       {so.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" /> Disetujui
//                         </span>
//                       )}
//                       {so.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           Ditolak
//                         </span>
//                       )}
//                       {so.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerDownLeft className="w-3 h-3" /> Diretur
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(so.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title="Lihat Detail"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/sales/${so.id}/convert`,
//                                 "Konversi Penawaran ini ke Pesanan Penjualan (SO)?"
//                               )
//                             }
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title="Konversi ke SO"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/approve`,
//                                   "Setujui SO ini?"
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title="Setujui SO"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/reject`,
//                                   "Tolak SO ini secara permanen?"
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title="Tolak SO"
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
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Dokumen: {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Pelanggan
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailSale.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Tanggal Pesanan
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailSale.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">Produk</th>
//                       <th className="p-3 text-center">Qty</th>
//                       <th className="p-3 text-right">Harga Jual</th>
//                       <th className="p-3 text-right">Diskon</th>
//                       <th className="p-3 text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailSale.items.map((item, idx) => (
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
//                       <th className="p-3 text-right font-black text-indigo-700 dark:text-indigo-400 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Buat Pesanan Penjualan Baru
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
//                       Pilih Pelanggan
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Customer --
//                       </option>
//                       {customers.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tanggal SO
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={soDate}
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
//                       className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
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
//                             Harga Jual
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
//                                 className="w-full p-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-transparent dark:bg-slate-800 text-center outline-none"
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
//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 dark:text-indigo-400 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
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
//                   Simpan Draf Penawaran
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "so")}
//                   className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Pesanan (SO)"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesOrderPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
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
//   sell_price: number;
//   total_stock?: number;
// };

// type CustomerOption = {
//   id: number;
//   name: string;
// };

// type SaleItemRow = {
//   id?: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type SaleDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: SaleItemRow[];
// };

// type SalesOrderCache = {
//   sales: SaleDoc[];
//   customers: CustomerOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type SoTextCol = "reference_no" | "customer" | "product" | "status";
// type SoSortCol = SoTextCol | "date" | "due_date" | "total";

// const SO_TEXT_COLS: readonly SoTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "status",
// ];

// const SO_COL_LABELS: Record<SoSortCol, string> = {
//   date: "Tanggal",
//   reference_no: "No. Referensi",
//   customer: "Pelanggan",
//   product: "Produk",
//   due_date: "Jatuh Tempo",
//   total: "Total Penjualan",
//   status: "Status",
// };

// const CACHE_KEY = "bmp_sales_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: SaleItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesOrderPage() {
//   const initialCacheRef = useRef<SalesOrderCache | null>(
//     readSwrCache<SalesOrderCache>(CACHE_KEY)
//   );

//   const [sales, setSales] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.sales ?? []
//   );
//   const [customers, setCustomers] = useState<CustomerOption[]>(
//     () => initialCacheRef.current?.customers ?? []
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
//   } = useTableColumnControls<SoTextCol, SoSortCol>(SO_TEXT_COLS);

//   // Modals
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [soDate, setSoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<SaleItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: SalesOrderCache = {
//         sales: d?.sales ?? [],
//         customers: d?.customers ?? [],
//         products: d?.products ?? [],
//         nextDocNumber: d?.nextDocNumber ?? "",
//       };
//       setSales(fresh.sales);
//       setCustomers(fresh.customers);
//       setProducts(fresh.products);
//       setNextDocNumber(fresh.nextDocNumber);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data penjualan."),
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

//   const extractTextCol = useCallback((so: SaleDoc, col: SoTextCol): string => {
//     switch (col) {
//       case "reference_no":
//         return so.reference_no || "";
//       case "customer":
//         return so.contact?.name || "";
//       case "product":
//         return getFirstProductName(so.items);
//       case "status":
//         return so.status || "";
//     }
//   }, []);

//   const availableLetters = useMemo(
//     () => collectFirstLetters(sales, SO_TEXT_COLS, extractTextCol),
//     [sales, extractTextCol]
//   );

//   const displayedSales = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = sales.filter((so) => {
//       if (q !== "") {
//         const haystack = [
//           so.reference_no || "",
//           so.contact?.name || "",
//           so.status || "",
//           formatDate(so.date),
//           formatDate(so.due_date),
//           getItemsSummary(so.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(so.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(so.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(so.status, columnFilters.status))
//         return false;

//       // Kolom Produk: cocokkan kata di seluruh item, huruf pertama di item utama
//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(so.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(so.items), {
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
//   }, [sales, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setSoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (soDate) {
//       const d = new Date(soDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (soDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(soDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   // Item Table Helpers
//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof SaleItemRow,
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
//             price: found ? Number(found.sell_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: SaleItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (e: FormEvent, action: "so" | "quotation") => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/sales", {
//         contact_id: Number(contactId),
//         date: soDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Berhasil disimpan!",
//       });
//       setShowCreateModal(false);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//       ]);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan dokumen."),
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
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses aksi."),
//       });
//     }
//   };

//   const handleExportEfaktur = async () => {
//     try {
//       const res = await api.get("/sales/efaktur", { responseType: "blob" });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal ekspor e-Faktur."),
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
//             <ShoppingBag className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             Pesanan Penjualan (SO)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Buat dokumen pesanan barang dari Pelanggan (Customer)
//           </p>
//         </div>
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Download className="w-4 h-4" /> Ekspor e-Faktur DJP
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowCreateModal(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Plus className="w-4 h-4" /> Buat SO Baru
//           </button>
//         </div>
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
//               placeholder="Cari no. referensi SO, pelanggan, produk, atau status (real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
//                 {displayedSales.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">{sales.length}</b>{" "}
//               dokumen
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {SO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
//                     >
//                       {SO_COL_LABELS[col]}:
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
//                     Urut: {SO_COL_LABELS[sortConfig.key]} (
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

//       {/* TABEL SO */}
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
//                     label="Jatuh Tempo"
//                     colKey="due_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Total Penjualan"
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedSales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada dokumen penjualan yang cocok dengan pencarian atau filter."
//                       : "Belum ada dokumen pesanan penjualan."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedSales.map((so) => (
//                   <tr
//                     key={so.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(so.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {so.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-indigo-700 dark:text-indigo-400">
//                       {so.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {so.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {so.items[0].product?.name ||
//                               so.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {so.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {so.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : so.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {so.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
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
//                       {so.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(so.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" /> Penawaran
//                         </span>
//                       )}
//                       {so.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" /> Menunggu
//                         </span>
//                       )}
//                       {so.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" /> Disetujui
//                         </span>
//                       )}
//                       {so.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           Ditolak
//                         </span>
//                       )}
//                       {so.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerDownLeft className="w-3 h-3" /> Diretur
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(so.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title="Lihat Detail"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/sales/${so.id}/convert`,
//                                 "Konversi Penawaran ini ke Pesanan Penjualan (SO)?"
//                               )
//                             }
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title="Konversi ke SO"
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/approve`,
//                                   "Setujui SO ini?"
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title="Setujui SO"
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/reject`,
//                                   "Tolak SO ini secara permanen?"
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title="Tolak SO"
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
//         columnLabels={SO_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL DETAIL */}
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Rincian Dokumen: {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Pelanggan
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailSale.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     Tanggal Pesanan
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailSale.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">Produk</th>
//                       <th className="p-3 text-center">Qty</th>
//                       <th className="p-3 text-right">Harga Jual</th>
//                       <th className="p-3 text-right">Diskon</th>
//                       <th className="p-3 text-right">Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailSale.items.map((item, idx) => (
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
//                       <th className="p-3 text-right font-black text-indigo-700 dark:text-indigo-400 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Buat Pesanan Penjualan Baru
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
//                       Pilih Pelanggan
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Customer --
//                       </option>
//                       {customers.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tanggal SO
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={soDate}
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
//                       className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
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
//                             Harga Jual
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
//                                 className="w-full p-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-transparent dark:bg-slate-800 text-center outline-none"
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
//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 dark:text-indigo-400 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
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
//                   Simpan Draf Penawaran
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "so")}
//                   className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Pesanan (SO)"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SalesOrderPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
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
//   sell_price: number;
//   total_stock?: number;
// };

// type CustomerOption = {
//   id: number;
//   name: string;
// };

// type SaleItemRow = {
//   id?: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type SaleDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: SaleItemRow[];
// };

// type SalesOrderCache = {
//   sales: SaleDoc[];
//   customers: CustomerOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type SoTextCol = "reference_no" | "customer" | "product" | "status";
// type SoSortCol = SoTextCol | "date" | "due_date" | "total";

// const SO_TEXT_COLS: readonly SoTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: SaleItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesOrderPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("salesOrder.statusQuotation");
//       if (status === "Menunggu Persetujuan") return t("salesOrder.statusPending");
//       if (status === "Pesanan") return t("salesOrder.statusApproved");
//       if (status === "Ditolak") return t("salesOrder.statusRejected");
//       if (status === "Diretur") return t("salesOrder.statusReturned");
//       return status;
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<SoSortCol, string>>(
//     () => ({
//       date: t("salesOrder.colDate"),
//       reference_no: t("salesOrder.colRefNo"),
//       customer: t("salesOrder.colCustomer"),
//       product: t("salesOrder.colProduct"),
//       due_date: t("salesOrder.colDueDate"),
//       total: t("salesOrder.colTotal"),
//       status: t("salesOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<SalesOrderCache | null>(
//     readSwrCache<SalesOrderCache>(CACHE_KEY)
//   );

//   const [sales, setSales] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.sales ?? []
//   );
//   const [customers, setCustomers] = useState<CustomerOption[]>(
//     () => initialCacheRef.current?.customers ?? []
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
//   } = useTableColumnControls<SoTextCol, SoSortCol>(SO_TEXT_COLS);

//   // Modals
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [soDate, setSoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<SaleItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/sales", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: SalesOrderCache = {
//           sales: d?.sales ?? [],
//           customers: d?.customers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setSales(fresh.sales);
//         setCustomers(fresh.customers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesOrder.errLoad")),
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
//     (so: SaleDoc, col: SoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return so.reference_no || "";
//         case "customer":
//           return so.contact?.name || "";
//         case "product":
//           return getFirstProductName(so.items);
//         case "status":
//           return getStatusLabel(so.status || "");
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(sales, SO_TEXT_COLS, extractTextCol),
//     [sales, extractTextCol]
//   );

//   const displayedSales = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = sales.filter((so) => {
//       const statusDisplay = getStatusLabel(so.status || "");

//       if (q !== "") {
//         const haystack = [
//           so.reference_no || "",
//           so.contact?.name || "",
//           so.status || "",
//           statusDisplay,
//           formatDate(so.date),
//           formatDate(so.due_date),
//           getItemsSummary(so.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(so.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(so.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(statusDisplay, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(so.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(so.items), {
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
//     sales,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getStatusLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setSoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (soDate) {
//       const d = new Date(soDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (soDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(soDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   // Item Table Helpers
//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof SaleItemRow,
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
//             price: found ? Number(found.sell_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: SaleItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (e: FormEvent, action: "so" | "quotation") => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/sales", {
//         contact_id: Number(contactId),
//         date: soDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesOrder.savedSuccess"),
//       });
//       setShowCreateModal(false);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//       ]);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesOrder.errSave")),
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
//         msg: res.data?.message || t("salesOrder.actionSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesOrder.errAction")),
//       });
//     }
//   };

//   const handleExportEfaktur = async () => {
//     try {
//       const res = await api.get("/sales/efaktur", { responseType: "blob" });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesOrder.errEfaktur")),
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
//             <ShoppingBag className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             {t("salesOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesOrder.subtitle")}
//           </p>
//         </div>
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Download className="w-4 h-4" /> {t("salesOrder.exportEfaktur")}
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowCreateModal(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Plus className="w-4 h-4" /> {t("salesOrder.createNew")}
//           </button>
//         </div>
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
//               placeholder={t("salesOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
//                 shown: displayedSales.length,
//                 total: sales.length,
//               })}{" "}
//               {t("salesOrder.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {SO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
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

//       {/* TABEL SO */}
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
//                   {t("salesOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedSales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesOrder.emptyFiltered")
//                       : t("salesOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedSales.map((so) => (
//                   <tr
//                     key={so.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(so.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {so.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-indigo-700 dark:text-indigo-400">
//                       {so.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {so.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {so.items[0].product?.name ||
//                               so.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {so.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {so.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : so.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {so.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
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
//                       {so.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(so.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusQuotation")}
//                         </span>
//                       )}
//                       {so.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusPending")}
//                         </span>
//                       )}
//                       {so.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusApproved")}
//                         </span>
//                       )}
//                       {so.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("salesOrder.statusRejected")}
//                         </span>
//                       )}
//                       {so.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerDownLeft className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(so.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/sales/${so.id}/convert`,
//                                 t("salesOrder.confirmConvert")
//                               )
//                             }
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesOrder.convertToSo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/approve`,
//                                   t("salesOrder.confirmApprove")
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.approveSo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/reject`,
//                                   t("salesOrder.confirmReject")
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.rejectSo")}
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
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesOrder.detailTitle")}{" "}
//                 {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.customerLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailSale.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.orderDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailSale.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSellPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailSale.items.map((item, idx) => (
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
//                         {t("salesOrder.grandTotalSales")}
//                       </th>
//                       <th className="p-3 text-right font-black text-indigo-700 dark:text-indigo-400 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesOrder.modalCreateTitle")}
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
//                       {t("salesOrder.selectCustomer")}
//                     </label>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
//                     >
//                       <option value="" disabled>
//                         {t("salesOrder.selectCustomerPlaceholder")}
//                       </option>
//                       {customers.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.soDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={soDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.dueDays")}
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
//                       {t("salesOrder.colDueDate")}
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
//                       {t("salesOrder.colRefNo")}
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
//                       {t("salesOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("salesOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("salesOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("salesOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("salesOrder.colSellPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("salesOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("salesOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("salesOrder.colSubtotal")}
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
//                                   {t("salesOrder.selectProduct")}
//                                 </option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} (
//                                     {t("salesOrder.stockLabel")}{" "}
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
//                                 className="w-full p-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-transparent dark:bg-slate-800 text-center outline-none"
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
//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 dark:text-indigo-400 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
//                     {t("salesOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "quotation")}
//                   className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                 >
//                   {t("salesOrder.saveDraft")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "so")}
//                   className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting ? t("salesOrder.saving") : t("salesOrder.saveSo")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesOrderPage.tsx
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
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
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
//   sell_price: number;
//   total_stock?: number;
// };

// type CustomerOption = {
//   id: number;
//   name: string;
// };

// type SaleItemRow = {
//   id?: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type SaleDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   total: number;
//   status: string;
//   contact?: { name: string };
//   items: SaleItemRow[];
// };

// type SalesOrderCache = {
//   sales: SaleDoc[];
//   customers: CustomerOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type SoTextCol = "reference_no" | "customer" | "product" | "status";
// type SoSortCol = SoTextCol | "date" | "due_date" | "total";

// const SO_TEXT_COLS: readonly SoTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: SaleItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesOrderPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("salesOrder.statusQuotation");
//       if (status === "Menunggu Persetujuan") return t("salesOrder.statusPending");
//       if (status === "Pesanan") return t("salesOrder.statusApproved");
//       if (status === "Ditolak") return t("salesOrder.statusRejected");
//       if (status === "Diretur") return t("salesOrder.statusReturned");
//       return status;
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<SoSortCol, string>>(
//     () => ({
//       date: t("salesOrder.colDate"),
//       reference_no: t("salesOrder.colRefNo"),
//       customer: t("salesOrder.colCustomer"),
//       product: t("salesOrder.colProduct"),
//       due_date: t("salesOrder.colDueDate"),
//       total: t("salesOrder.colTotal"),
//       status: t("salesOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<SalesOrderCache | null>(
//     readSwrCache<SalesOrderCache>(CACHE_KEY)
//   );

//   const [sales, setSales] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.sales ?? []
//   );
//   const [customers, setCustomers] = useState<CustomerOption[]>(
//     () => initialCacheRef.current?.customers ?? []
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
//   } = useTableColumnControls<SoTextCol, SoSortCol>(SO_TEXT_COLS);

//   // Modals
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

//   // Quick-Add Customer Pop-up State
//   const [showQuickCustomerModal, setShowQuickCustomerModal] = useState(false);
//   const [quickCustName, setQuickCustName] = useState("");
//   const [quickCustPhone, setQuickCustPhone] = useState("");
//   const [quickCustEmail, setQuickCustEmail] = useState("");
//   const [quickCustAddress, setQuickCustAddress] = useState("");
//   const [savingQuickCust, setSavingQuickCust] = useState(false);
//   const [quickCustError, setQuickCustError] = useState("");

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [soDate, setSoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<SaleItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false): Promise<SalesOrderCache | null> => {
//       try {
//         const res = await api.get("/sales", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: SalesOrderCache = {
//           sales: d?.sales ?? [],
//           customers: d?.customers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setSales(fresh.sales);
//         setCustomers(fresh.customers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//         return fresh;
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesOrder.errLoad")),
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

//   const openQuickCustomerModal = () => {
//     setQuickCustName("");
//     setQuickCustPhone("");
//     setQuickCustEmail("");
//     setQuickCustAddress("");
//     setQuickCustError("");
//     setShowQuickCustomerModal(true);
//   };

//   const handleQuickCustomerSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const trimmedName = quickCustName.trim();
//     if (!trimmedName) return;

//     setSavingQuickCust(true);
//     setQuickCustError("");
//     try {
//       const res = await api.post("/contacts", {
//         name: trimmedName,
//         type: "Customer",
//         phone: quickCustPhone.trim() || null,
//         email: quickCustEmail.trim() || null,
//         address: quickCustAddress.trim() || null,
//       });

//       const created = res.data?.data as
//         | { id?: number; name?: string }
//         | undefined;

//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_sales_");

//       if (created?.id) {
//         const newOption: CustomerOption = {
//           id: Number(created.id),
//           name: created.name || trimmedName,
//         };
//         setCustomers((prev) => {
//           const withoutDup = prev.filter((c) => c.id !== newOption.id);
//           return [...withoutDup, newOption].sort((a, b) =>
//             compareStringsId(a.name, b.name)
//           );
//         });
//         setContactId(String(newOption.id));
//       }

//       const fresh = await fetchData(true);
//       if (!created?.id && fresh) {
//         const matched = fresh.customers.find(
//           (c) => c.name.toLowerCase() === trimmedName.toLowerCase()
//         );
//         if (matched) setContactId(String(matched.id));
//       }

//       setShowQuickCustomerModal(false);
//       setFeedback({
//         type: "success",
//         msg: t("salesOrder.quickCustomerSuccess", { name: trimmedName }),
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setQuickCustError(extractApiError(err, t("contacts.errSave")));
//     } finally {
//       setSavingQuickCust(false);
//     }
//   };

//   const extractTextCol = useCallback(
//     (so: SaleDoc, col: SoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return so.reference_no || "";
//         case "customer":
//           return so.contact?.name || "";
//         case "product":
//           return getFirstProductName(so.items);
//         case "status":
//           return getStatusLabel(so.status || "");
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(sales, SO_TEXT_COLS, extractTextCol),
//     [sales, extractTextCol]
//   );

//   const displayedSales = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = sales.filter((so) => {
//       const statusDisplay = getStatusLabel(so.status || "");

//       if (q !== "") {
//         const haystack = [
//           so.reference_no || "",
//           so.contact?.name || "",
//           so.status || "",
//           statusDisplay,
//           formatDate(so.date),
//           formatDate(so.due_date),
//           getItemsSummary(so.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(so.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(so.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(statusDisplay, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(so.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(so.items), {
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
//     sales,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getStatusLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setSoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (soDate) {
//       const d = new Date(soDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (soDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(soDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   // Item Table Helpers
//   const addRow = () =>
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);

//   const removeRow = (idx: number) =>
//     setItems((prev) => prev.filter((_, i) => i !== idx));

//   const updateRow = (
//     idx: number,
//     field: keyof SaleItemRow,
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
//             price: found ? Number(found.sell_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: SaleItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const handleSubmit = async (
//     e: SyntheticEvent,
//     action: "so" | "quotation"
//   ) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/sales", {
//         contact_id: Number(contactId),
//         date: soDate,
//         due_date: dueDate,
//         action,
//         items,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesOrder.savedSuccess"),
//       });
//       setShowCreateModal(false);
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//       ]);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesOrder.errSave")),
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
//         msg: res.data?.message || t("salesOrder.actionSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesOrder.errAction")),
//       });
//     }
//   };

//   const handleExportEfaktur = async () => {
//     try {
//       const res = await api.get("/sales/efaktur", { responseType: "blob" });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesOrder.errEfaktur")),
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
//             <ShoppingBag className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             {t("salesOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesOrder.subtitle")}
//           </p>
//         </div>
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Download className="w-4 h-4" /> {t("salesOrder.exportEfaktur")}
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowCreateModal(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Plus className="w-4 h-4" /> {t("salesOrder.createNew")}
//           </button>
//         </div>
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
//               placeholder={t("salesOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
//                 shown: displayedSales.length,
//                 total: sales.length,
//               })}{" "}
//               {t("salesOrder.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {SO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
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

//       {/* TABEL SO */}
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
//                   {t("salesOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedSales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesOrder.emptyFiltered")
//                       : t("salesOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedSales.map((so) => (
//                   <tr
//                     key={so.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(so.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {so.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-indigo-700 dark:text-indigo-400">
//                       {so.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {so.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {so.items[0].product?.name ||
//                               so.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {so.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {so.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : so.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {so.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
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
//                       {so.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(so.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusQuotation")}
//                         </span>
//                       )}
//                       {so.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusPending")}
//                         </span>
//                       )}
//                       {so.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusApproved")}
//                         </span>
//                       )}
//                       {so.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("salesOrder.statusRejected")}
//                         </span>
//                       )}
//                       {so.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerDownLeft className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(so.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/sales/${so.id}/convert`,
//                                 t("salesOrder.confirmConvert")
//                               )
//                             }
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesOrder.convertToSo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/approve`,
//                                   t("salesOrder.confirmApprove")
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.approveSo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/reject`,
//                                   t("salesOrder.confirmReject")
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.rejectSo")}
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
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesOrder.detailTitle")}{" "}
//                 {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.customerLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailSale.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.orderDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailSale.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSellPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailSale.items.map((item, idx) => (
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
//                         {t("salesOrder.grandTotalSales")}
//                       </th>
//                       <th className="p-3 text-right font-black text-indigo-700 dark:text-indigo-400 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesOrder.modalCreateTitle")}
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
//                         {t("salesOrder.selectCustomer")}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={openQuickCustomerModal}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline transition-colors"
//                       >
//                         <UserPlus className="w-3.5 h-3.5" />
//                         {t("salesOrder.quickAddCustomer")}
//                       </button>
//                     </div>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
//                     >
//                       <option value="" disabled>
//                         {t("salesOrder.selectCustomerPlaceholder")}
//                       </option>
//                       {customers.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.soDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={soDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.dueDays")}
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
//                       {t("salesOrder.colDueDate")}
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
//                       {t("salesOrder.colRefNo")}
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
//                       {t("salesOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("salesOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("salesOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("salesOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("salesOrder.colSellPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("salesOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("salesOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("salesOrder.colSubtotal")}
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
//                                   {t("salesOrder.selectProduct")}
//                                 </option>
//                                 {products.map((p) => (
//                                   <option key={p.sku} value={p.sku}>
//                                     [{p.sku}] {p.name} (
//                                     {t("salesOrder.stockLabel")}{" "}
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
//                                 className="w-full p-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-transparent dark:bg-slate-800 text-center outline-none"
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
//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 dark:text-indigo-400 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
//                     {t("salesOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "quotation")}
//                   className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                 >
//                   {t("salesOrder.saveDraft")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "so")}
//                   className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting ? t("salesOrder.saving") : t("salesOrder.saveSo")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* POP-UP SHORTCUT TAMBAH CUSTOMER BARU */}
//       {showQuickCustomerModal && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickCustomerModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//               <div className="flex items-center gap-2">
//                 <UserPlus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
//                 <h4 className="text-base font-bold text-slate-800 dark:text-white">
//                   {t("salesOrder.quickCustomerTitle")}
//                 </h4>
//                 <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
//                   Customer
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickCustomerModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickCustomerSubmit} className="p-5 space-y-4">
//               {quickCustError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {quickCustError}
//                 </div>
//               )}

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesOrder.quickCustomerName")} *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   autoFocus
//                   maxLength={150}
//                   value={quickCustName}
//                   onChange={(e) => setQuickCustName(e.target.value)}
//                   placeholder={t("salesOrder.quickCustomerNamePh")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500"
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
//                     value={quickCustPhone}
//                     onChange={(e) => setQuickCustPhone(e.target.value)}
//                     placeholder="08..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickEmail")}
//                   </label>
//                   <input
//                     type="email"
//                     maxLength={100}
//                     value={quickCustEmail}
//                     onChange={(e) => setQuickCustEmail(e.target.value)}
//                     placeholder="customer@email.com"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("contacts.quickAddress")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={quickCustAddress}
//                   onChange={(e) => setQuickCustAddress(e.target.value)}
//                   placeholder={t("contacts.addressPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickCustomerModal(false)}
//                   className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQuickCust}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Check className="w-4 h-4" />
//                   {savingQuickCust
//                     ? t("salesOrder.saving")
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

// // src/pages/SalesOrderPage.tsx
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
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
//   Search,
//   RotateCcw,
//   AlertTriangle,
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
//   sell_price: number;
//   total_stock?: number;
// };

// type CustomerOption = {
//   id: number;
//   name: string;
// };

// type SaleItemRow = {
//   id?: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// // type SaleDoc = {
// //   id: number;
// //   date: string;
// //   due_date?: string | null;
// //   reference_no?: string | null;
// //   total: number;
// //   status: string;
// //   contact?: { name: string };
// //   items: SaleItemRow[];
// // };

// type SaleDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   contact_id?: number;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   payment_status?: string;
//   delivery_status?: string;
//   notes?: string | null;
//   contact?: { name: string };
//   items: SaleItemRow[];
// };

// type SalesOrderCache = {
//   sales: SaleDoc[];
//   customers: CustomerOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type SoTextCol = "reference_no" | "customer" | "product" | "status";
// type SoSortCol = SoTextCol | "date" | "due_date" | "total";

// const SO_TEXT_COLS: readonly SoTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: SaleItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesOrderPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("salesOrder.statusQuotation");
//       if (status === "Menunggu Persetujuan") return t("salesOrder.statusPending");
//       if (status === "Pesanan") return t("salesOrder.statusApproved");
//       if (status === "Ditolak") return t("salesOrder.statusRejected");
//       if (status === "Diretur") return t("salesOrder.statusReturned");
//       return status;
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<SoSortCol, string>>(
//     () => ({
//       date: t("salesOrder.colDate"),
//       reference_no: t("salesOrder.colRefNo"),
//       customer: t("salesOrder.colCustomer"),
//       product: t("salesOrder.colProduct"),
//       due_date: t("salesOrder.colDueDate"),
//       total: t("salesOrder.colTotal"),
//       status: t("salesOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<SalesOrderCache | null>(
//     readSwrCache<SalesOrderCache>(CACHE_KEY)
//   );

//   const [sales, setSales] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.sales ?? []
//   );
//   const [customers, setCustomers] = useState<CustomerOption[]>(
//     () => initialCacheRef.current?.customers ?? []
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
//   const [modalError, setModalError] = useState("");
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
//   } = useTableColumnControls<SoTextCol, SoSortCol>(SO_TEXT_COLS);

//   // Modals
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [editingSaleId, setEditingSaleId] = useState<number | null>(null);
//   const [editingRefNo, setEditingRefNo] = useState("");
//   const [editingStatus, setEditingStatus] = useState("");
//   const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

//   // Quick-Add Customer Pop-up State
//   const [showQuickCustomerModal, setShowQuickCustomerModal] = useState(false);
//   const [quickCustName, setQuickCustName] = useState("");
//   const [quickCustPhone, setQuickCustPhone] = useState("");
//   const [quickCustEmail, setQuickCustEmail] = useState("");
//   const [quickCustAddress, setQuickCustAddress] = useState("");
//   const [savingQuickCust, setSavingQuickCust] = useState(false);
//   const [quickCustError, setQuickCustError] = useState("");

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [soDate, setSoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<SaleItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false): Promise<SalesOrderCache | null> => {
//       try {
//         const res = await api.get("/sales", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: SalesOrderCache = {
//           sales: d?.sales ?? [],
//           customers: d?.customers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setSales(fresh.sales);
//         setCustomers(fresh.customers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//         return fresh;
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesOrder.errLoad")),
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

//   const openQuickCustomerModal = () => {
//     setQuickCustName("");
//     setQuickCustPhone("");
//     setQuickCustEmail("");
//     setQuickCustAddress("");
//     setQuickCustError("");
//     setShowQuickCustomerModal(true);
//   };

//   const handleQuickCustomerSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const trimmedName = quickCustName.trim();
//     if (!trimmedName) return;

//     setSavingQuickCust(true);
//     setQuickCustError("");
//     try {
//       const res = await api.post("/contacts", {
//         name: trimmedName,
//         type: "Customer",
//         phone: quickCustPhone.trim() || null,
//         email: quickCustEmail.trim() || null,
//         address: quickCustAddress.trim() || null,
//       });

//       const created = res.data?.data as
//         | { id?: number; name?: string }
//         | undefined;

//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_sales_");

//       if (created?.id) {
//         const newOption: CustomerOption = {
//           id: Number(created.id),
//           name: created.name || trimmedName,
//         };
//         setCustomers((prev) => {
//           const withoutDup = prev.filter((c) => c.id !== newOption.id);
//           return [...withoutDup, newOption].sort((a, b) =>
//             compareStringsId(a.name, b.name)
//           );
//         });
//         setContactId(String(newOption.id));
//       }

//       const fresh = await fetchData(true);
//       if (!created?.id && fresh) {
//         const matched = fresh.customers.find(
//           (c) => c.name.toLowerCase() === trimmedName.toLowerCase()
//         );
//         if (matched) setContactId(String(matched.id));
//       }

//       setShowQuickCustomerModal(false);
//       setFeedback({
//         type: "success",
//         msg: t("salesOrder.quickCustomerSuccess", { name: trimmedName }),
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setQuickCustError(extractApiError(err, t("contacts.errSave")));
//     } finally {
//       setSavingQuickCust(false);
//     }
//   };

//   const extractTextCol = useCallback(
//     (so: SaleDoc, col: SoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return so.reference_no || "";
//         case "customer":
//           return so.contact?.name || "";
//         case "product":
//           return getFirstProductName(so.items);
//         case "status":
//           return getStatusLabel(so.status || "");
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(sales, SO_TEXT_COLS, extractTextCol),
//     [sales, extractTextCol]
//   );

//   const displayedSales = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = sales.filter((so) => {
//       const statusDisplay = getStatusLabel(so.status || "");

//       if (q !== "") {
//         const haystack = [
//           so.reference_no || "",
//           so.contact?.name || "",
//           so.status || "",
//           statusDisplay,
//           formatDate(so.date),
//           formatDate(so.due_date),
//           getItemsSummary(so.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(so.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(so.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(statusDisplay, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(so.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(so.items), {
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
//     sales,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getStatusLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetAllFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setSoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (soDate) {
//       const d = new Date(soDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (soDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(soDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   // Item Table Helpers
//   const addRow = () => {
//     setModalError("");
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);
//   };

//   const removeRow = (idx: number) => {
//     setModalError("");
//     setItems((prev) => prev.filter((_, i) => i !== idx));
//   };

//   const updateRow = (
//     idx: number,
//     field: keyof SaleItemRow,
//     value: string | number
//   ) => {
//     setModalError("");
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.sell_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: SaleItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   // const openCreateModal = () => {
//   //   setModalError("");
//   //   setShowCreateModal(true);
//   // };

//   // const handleSubmit = async (
//   //   e: SyntheticEvent,
//   //   action: "so" | "quotation"
//   // ) => {
//   //   e.preventDefault();
//   //   setModalError("");
//   //   setFeedback(null);

//   //   if (!contactId) {
//   //     const msg = t("salesOrder.errSelectCustomer");
//   //     setModalError(msg);
//   //     window.alert(msg);
//   //     return;
//   //   }

//   //   if (items.some((row) => !row.product_sku)) {
//   //     const msg = t("salesOrder.errSelectProduct");
//   //     setModalError(msg);
//   //     window.alert(msg);
//   //     return;
//   //   }

//   //   // Validasi stok kosong (0) atau stok kurang sebelum SO dibuat
//   //   if (action === "so") {
//   //     const requestedBySku = new Map<string, number>();
//   //     for (const row of items) {
//   //       requestedBySku.set(
//   //         row.product_sku,
//   //         (requestedBySku.get(row.product_sku) ?? 0) + Number(row.quantity || 0)
//   //       );
//   //     }

//   //     for (const [sku, reqQty] of requestedBySku.entries()) {
//   //       const prod = products.find((p) => p.sku === sku);
//   //       const availableStock = Number(prod?.total_stock ?? 0);
//   //       const prodName = prod?.name || sku;

//   //       if (availableStock <= 0) {
//   //         const msg = t("salesOrder.errOutOfStock", { name: prodName, sku });
//   //         setModalError(msg);
//   //         setFeedback({ type: "error", msg });
//   //         window.alert(msg);
//   //         return;
//   //       }

//   //       if (reqQty > availableStock) {
//   //         const msg = t("salesOrder.errInsufficientStock", {
//   //           name: prodName,
//   //           sku,
//   //           stock: availableStock,
//   //           qty: reqQty,
//   //         });
//   //         setModalError(msg);
//   //         setFeedback({ type: "error", msg });
//   //         window.alert(msg);
//   //         return;
//   //       }
//   //     }
//   //   }

//   //   setSubmitting(true);
//   //   try {
//   //     const res = await api.post("/sales", {
//   //       contact_id: Number(contactId),
//   //       date: soDate,
//   //       due_date: dueDate,
//   //       action,
//   //       items,
//   //     });
//   //     setFeedback({
//   //       type: "success",
//   //       msg: res.data?.message || t("salesOrder.savedSuccess"),
//   //     });
//   //     setShowCreateModal(false);
//   //     setModalError("");
//   //     setContactId("");
//   //     setItems([
//   //       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//   //     ]);
//   //     clearSwrCacheByPrefix("bmp_sales_");
//   //     await fetchData(true);
//   //     window.dispatchEvent(new CustomEvent("finance-updated"));
//   //   } catch (err) {
//   //     const errMsg = extractApiError(err, t("salesOrder.errSave"));
//   //     setModalError(errMsg);
//   //     setFeedback({ type: "error", msg: errMsg });
//   //     window.alert(errMsg);
//   //   } finally {
//   //     setSubmitting(false);
//   //   }
//   // };

//   const openCreateModal = () => {
//     setEditingSaleId(null);
//     setEditingRefNo("");
//     setEditingStatus("");
//     setContactId("");
//     setSoDate(todayStr());
//     setDueDays(0);
//     setDueDate(todayStr());
//     setItems([
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//     ]);
//     setModalError("");
//     setShowCreateModal(true);
//   };

//   const openEditModal = (so: SaleDoc) => {
//     const startStr = so.date ? so.date.split("T")[0] : todayStr();
//     const dueStr = so.due_date ? so.due_date.split("T")[0] : startStr;
//     const diff = Math.round(
//       (new Date(dueStr).getTime() - new Date(startStr).getTime()) /
//         (1000 * 60 * 60 * 24)
//     );

//     setEditingSaleId(so.id);
//     setEditingRefNo(so.reference_no || `SO #${so.id}`);
//     setEditingStatus(so.status);
//     setContactId(so.contact_id ? String(so.contact_id) : "");
//     setSoDate(startStr);
//     setDueDate(dueStr);
//     setDueDays(diff >= 0 ? diff : 0);
//     setItems(
//       so.items.length > 0
//         ? so.items.map((it) => ({
//             product_sku: it.product_sku,
//             quantity: Number(it.quantity) || 1,
//             price: Number(it.price) || 0,
//             discount: Number(it.discount) || 0,
//             tax_rate: Number(it.tax_rate ?? 0),
//           }))
//         : [{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 }]
//     );
//     setModalError("");
//     setShowCreateModal(true);
//   };

//   const handleDeleteSale = async (so: SaleDoc) => {
//     const refLabel = so.reference_no || `SO #${so.id}`;
//     if (!window.confirm(t("salesOrder.confirmDelete", { ref: refLabel }))) {
//       return;
//     }
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/sales/${so.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesOrder.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("salesOrder.errAction"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     }
//   };

//   const handleSubmit = async (
//     e: SyntheticEvent,
//     action: "so" | "quotation"
//   ) => {
//     e.preventDefault();
//     setModalError("");
//     setFeedback(null);

//     if (!contactId) {
//       const msg = t("salesOrder.errSelectCustomer");
//       setModalError(msg);
//       window.alert(msg);
//       return;
//     }

//     if (items.some((row) => !row.product_sku)) {
//       const msg = t("salesOrder.errSelectProduct");
//       setModalError(msg);
//       window.alert(msg);
//       return;
//     }

//     const shouldValidateStock = editingSaleId
//       ? !["Penawaran", "Ditolak", "Diretur"].includes(editingStatus)
//       : action === "so";

//     if (shouldValidateStock) {
//       const requestedBySku = new Map<string, number>();
//       for (const row of items) {
//         requestedBySku.set(
//           row.product_sku,
//           (requestedBySku.get(row.product_sku) ?? 0) + Number(row.quantity || 0)
//         );
//       }

//       for (const [sku, reqQty] of requestedBySku.entries()) {
//         const prod = products.find((p) => p.sku === sku);
//         const availableStock = Number(prod?.total_stock ?? 0);
//         const prodName = prod?.name || sku;

//         if (availableStock <= 0) {
//           const msg = t("salesOrder.errOutOfStock", { name: prodName, sku });
//           setModalError(msg);
//           setFeedback({ type: "error", msg });
//           window.alert(msg);
//           return;
//         }

//         if (reqQty > availableStock) {
//           const msg = t("salesOrder.errInsufficientStock", {
//             name: prodName,
//             sku,
//             stock: availableStock,
//             qty: reqQty,
//           });
//           setModalError(msg);
//           setFeedback({ type: "error", msg });
//           window.alert(msg);
//           return;
//         }
//       }
//     }

//     setSubmitting(true);
//     try {
//       const res = editingSaleId
//         ? await api.put(`/sales/${editingSaleId}`, {
//             contact_id: Number(contactId),
//             date: soDate,
//             due_date: dueDate,
//             items,
//           })
//         : await api.post("/sales", {
//             contact_id: Number(contactId),
//             date: soDate,
//             due_date: dueDate,
//             action,
//             items,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesOrder.savedSuccess"),
//       });
//       setShowCreateModal(false);
//       setEditingSaleId(null);
//       setModalError("");
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 12 },
//       ]);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("salesOrder.errSave"));
//       setModalError(errMsg);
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
//         msg: res.data?.message || t("salesOrder.actionSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("salesOrder.errAction"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     }
//   };

//   const handleExportEfaktur = async () => {
//     try {
//       const res = await api.get("/sales/efaktur", { responseType: "blob" });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesOrder.errEfaktur")),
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
//             <ShoppingBag className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             {t("salesOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesOrder.subtitle")}
//           </p>
//         </div>
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Download className="w-4 h-4" /> {t("salesOrder.exportEfaktur")}
//           </button>
//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Plus className="w-4 h-4" /> {t("salesOrder.createNew")}
//           </button>
//         </div>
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
//               placeholder={t("salesOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
//                 shown: displayedSales.length,
//                 total: sales.length,
//               })}{" "}
//               {t("salesOrder.docUnit")}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {SO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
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

//       {/* TABEL SO */}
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
//                   {t("salesOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedSales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesOrder.emptyFiltered")
//                       : t("salesOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedSales.map((so) => (
//                   <tr
//                     key={so.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(so.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {so.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-indigo-700 dark:text-indigo-400">
//                       {so.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {so.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {so.items[0].product?.name ||
//                               so.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {so.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {so.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : so.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {so.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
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
//                       {so.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(so.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusQuotation")}
//                         </span>
//                       )}
//                       {so.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusPending")}
//                         </span>
//                       )}
//                       {so.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusApproved")}
//                         </span>
//                       )}
//                       {so.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("salesOrder.statusRejected")}
//                         </span>
//                       )}
//                       {so.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerDownLeft className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(so.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(so)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDeleteSale(so)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/sales/${so.id}/convert`,
//                                 t("salesOrder.confirmConvert")
//                               )
//                             }
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesOrder.convertToSo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/approve`,
//                                   t("salesOrder.confirmApprove")
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.approveSo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/reject`,
//                                   t("salesOrder.confirmReject")
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.rejectSo")}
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
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesOrder.detailTitle")}{" "}
//                 {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.customerLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailSale.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.orderDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailSale.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSellPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailSale.items.map((item, idx) => (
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
//                         {t("salesOrder.grandTotalSales")}
//                       </th>
//                       <th className="p-3 text-right font-black text-indigo-700 dark:text-indigo-400 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT SO BARU */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               {/* <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesOrder.modalCreateTitle")}
//               </h3> */}
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingSaleId
//                   ? `${t("salesOrder.modalEditTitle")} — ${editingRefNo}`
//                   : t("salesOrder.modalCreateTitle")}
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
//                 {modalError && (
//                   <div className="px-4 py-3 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-bold flex items-center justify-between gap-3">
//                     <div className="flex items-center gap-2">
//                       <AlertTriangle className="w-5 h-5 shrink-0 text-red-600 dark:text-red-400" />
//                       <span>{modalError}</span>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => setModalError("")}
//                       className="p-1 hover:opacity-70"
//                     >
//                       <X className="w-4 h-4" />
//                     </button>
//                   </div>
//                 )}

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <div className="flex items-center justify-between gap-2 mb-1">
//                       <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
//                         {t("salesOrder.selectCustomer")}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={openQuickCustomerModal}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline transition-colors"
//                       >
//                         <UserPlus className="w-3.5 h-3.5" />
//                         {t("salesOrder.quickAddCustomer")}
//                       </button>
//                     </div>
//                     <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
//                     >
//                       <option value="" disabled>
//                         {t("salesOrder.selectCustomerPlaceholder")}
//                       </option>
//                       {customers.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.soDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={soDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.dueDays")}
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
//                       {t("salesOrder.colDueDate")}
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
//                       {t("salesOrder.colRefNo")}
//                     </label>
//                     <input
//                       type="text"
//                       // value={nextDocNumber}
//                       value={editingSaleId ? editingRefNo : nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       {t("salesOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("salesOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("salesOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("salesOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("salesOrder.colSellPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("salesOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("salesOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("salesOrder.colSubtotal")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => {
//                           const selectedProd = products.find(
//                             (p) => p.sku === row.product_sku
//                           );
//                           const availStock = Number(
//                             selectedProd?.total_stock ?? 0
//                           );
//                           const isOutOfStock =
//                             Boolean(row.product_sku) && availStock <= 0;
//                           const isOverStock =
//                             Boolean(row.product_sku) &&
//                             availStock > 0 &&
//                             row.quantity > availStock;

//                           return (
//                             <tr
//                               key={idx}
//                               className={
//                                 isOutOfStock || isOverStock
//                                   ? "bg-red-50/50 dark:bg-red-900/15"
//                                   : "hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                               }
//                             >
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <select
//                                   required
//                                   value={row.product_sku}
//                                   onChange={(e) =>
//                                     updateRow(
//                                       idx,
//                                       "product_sku",
//                                       e.target.value
//                                     )
//                                   }
//                                   className="w-full p-1.5 text-sm bg-transparent dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
//                                 >
//                                   <option value="" disabled>
//                                     {t("salesOrder.selectProduct")}
//                                   </option>
//                                   {products.map((p) => {
//                                     const stk = Number(p.total_stock ?? 0);
//                                     return (
//                                       <option key={p.sku} value={p.sku}>
//                                         [{p.sku}] {p.name} (
//                                         {t("salesOrder.stockLabel")} {stk}
//                                         {stk <= 0
//                                           ? ` - ${t(
//                                               "salesOrder.stockEmptyBadge"
//                                             )}`
//                                           : ""}
//                                         )
//                                       </option>
//                                     );
//                                   })}
//                                 </select>
//                                 {isOutOfStock && (
//                                   <div className="px-1.5 pb-1 text-[11px] font-bold text-red-600 dark:text-red-400">
//                                     {t("salesOrder.rowOutOfStock")}
//                                   </div>
//                                 )}
//                                 {isOverStock && (
//                                   <div className="px-1.5 pb-1 text-[11px] font-bold text-amber-600 dark:text-amber-400">
//                                     {t("salesOrder.rowInsufficientStock", {
//                                       stock: availStock,
//                                     })}
//                                   </div>
//                                 )}
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={1}
//                                   value={row.quantity}
//                                   onChange={(e) =>
//                                     updateRow(idx, "quantity", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={0}
//                                   value={row.price}
//                                   onChange={(e) =>
//                                     updateRow(idx, "price", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={0}
//                                   value={row.discount}
//                                   onChange={(e) =>
//                                     updateRow(idx, "discount", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                                 <select
//                                   value={row.tax_rate}
//                                   onChange={(e) =>
//                                     updateRow(idx, "tax_rate", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                                 >
//                                   <option value={0}>0%</option>
//                                   <option value={11}>11%</option>
//                                   <option value={12}>12%</option>
//                                 </select>
//                               </td>
//                               <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                                 {formatRp(calcRowSubtotal(row))}
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                                 <button
//                                   type="button"
//                                   onClick={() => removeRow(idx)}
//                                   disabled={items.length === 1}
//                                   className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                                 >
//                                   <Trash2 className="w-4 h-4 mx-auto" />
//                                 </button>
//                               </td>
//                             </tr>
//                           );
//                         })}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 dark:text-indigo-400 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
//                     {t("salesOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "quotation")}
//                   className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                 >
//                   {t("salesOrder.saveDraft")}
//                 </button>
//                 {/* <button
//                   type="button"
//                   disabled={submitting}
//                   onClick={(e) => handleSubmit(e, "so")}
//                   className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                 >
//                   <Check className="w-4 h-4" />{" "}
//                   {submitting ? t("salesOrder.saving") : t("salesOrder.saveSo")}
//                 </button> */}
//                 {editingSaleId ? (
//                   <button
//                     type="button"
//                     disabled={submitting}
//                     onClick={(e) => handleSubmit(e, "so")}
//                     className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                   >
//                     <Check className="w-4 h-4" />{" "}
//                     {submitting
//                       ? t("salesOrder.saving")
//                       : t("salesOrder.saveEditBtn")}
//                   </button>
//                 ) : (
//                   <>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "quotation")}
//                       className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                     >
//                       {t("salesOrder.saveDraft")}
//                     </button>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "so")}
//                       className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                     >
//                       <Check className="w-4 h-4" />{" "}
//                       {submitting
//                         ? t("salesOrder.saving")
//                         : t("salesOrder.saveSo")}
//                     </button>
//                   </>
//                 )}
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* POP-UP SHORTCUT TAMBAH CUSTOMER BARU */}
//       {showQuickCustomerModal && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickCustomerModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//               <div className="flex items-center gap-2">
//                 <UserPlus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
//                 <h4 className="text-base font-bold text-slate-800 dark:text-white">
//                   {t("salesOrder.quickCustomerTitle")}
//                 </h4>
//                 <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
//                   Customer
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickCustomerModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickCustomerSubmit} className="p-5 space-y-4">
//               {quickCustError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {quickCustError}
//                 </div>
//               )}

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesOrder.quickCustomerName")} *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   autoFocus
//                   maxLength={150}
//                   value={quickCustName}
//                   onChange={(e) => setQuickCustName(e.target.value)}
//                   placeholder={t("salesOrder.quickCustomerNamePh")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500"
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
//                     value={quickCustPhone}
//                     onChange={(e) => setQuickCustPhone(e.target.value)}
//                     placeholder="08..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickEmail")}
//                   </label>
//                   <input
//                     type="email"
//                     maxLength={100}
//                     value={quickCustEmail}
//                     onChange={(e) => setQuickCustEmail(e.target.value)}
//                     placeholder="customer@email.com"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("contacts.quickAddress")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={quickCustAddress}
//                   onChange={(e) => setQuickCustAddress(e.target.value)}
//                   placeholder={t("contacts.addressPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickCustomerModal(false)}
//                   className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQuickCust}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Check className="w-4 h-4" />
//                   {savingQuickCust
//                     ? t("salesOrder.saving")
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

// src/pages/SalesOrderPage.tsx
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
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
//   Search,
//   RotateCcw,
//   AlertTriangle,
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
//   sell_price: number;
//   total_stock?: number;
// };

// type CustomerOption = {
//   id: number;
//   name: string;
// };

// type SaleItemRow = {
//   id?: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type SaleDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   contact_id?: number;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   payment_status?: string;
//   delivery_status?: string;
//   notes?: string | null;
//   contact?: { name: string };
//   items: SaleItemRow[];
// };

// type SalesOrderCache = {
//   sales: SaleDoc[];
//   customers: CustomerOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type SoTextCol = "reference_no" | "customer" | "product" | "status";
// type SoSortCol = SoTextCol | "date" | "due_date" | "total";

// const SO_TEXT_COLS: readonly SoTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: SaleItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesOrderPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("salesOrder.statusQuotation");
//       if (status === "Menunggu Persetujuan") return t("salesOrder.statusPending");
//       if (status === "Pesanan") return t("salesOrder.statusApproved");
//       if (status === "Ditolak") return t("salesOrder.statusRejected");
//       if (status === "Diretur") return t("salesOrder.statusReturned");
//       return status;
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<SoSortCol, string>>(
//     () => ({
//       date: t("salesOrder.colDate"),
//       reference_no: t("salesOrder.colRefNo"),
//       customer: t("salesOrder.colCustomer"),
//       product: t("salesOrder.colProduct"),
//       due_date: t("salesOrder.colDueDate"),
//       total: t("salesOrder.colTotal"),
//       status: t("salesOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<SalesOrderCache | null>(
//     readSwrCache<SalesOrderCache>(CACHE_KEY)
//   );

//   const [sales, setSales] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.sales ?? []
//   );
//   const [customers, setCustomers] = useState<CustomerOption[]>(
//     () => initialCacheRef.current?.customers ?? []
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
//   const [modalError, setModalError] = useState("");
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
//   } = useTableColumnControls<SoTextCol, SoSortCol>(SO_TEXT_COLS);

//   // Modals
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [editingSaleId, setEditingSaleId] = useState<number | null>(null);
//   const [editingRefNo, setEditingRefNo] = useState("");
//   const [editingStatus, setEditingStatus] = useState("");
//   const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

//   // Quick-Add Customer Pop-up State
//   const [showQuickCustomerModal, setShowQuickCustomerModal] = useState(false);
//   const [quickCustName, setQuickCustName] = useState("");
//   const [quickCustPhone, setQuickCustPhone] = useState("");
//   const [quickCustEmail, setQuickCustEmail] = useState("");
//   const [quickCustAddress, setQuickCustAddress] = useState("");
//   const [savingQuickCust, setSavingQuickCust] = useState(false);
//   const [quickCustError, setQuickCustError] = useState("");

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [soDate, setSoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<SaleItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false): Promise<SalesOrderCache | null> => {
//       try {
//         const res = await api.get("/sales", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: SalesOrderCache = {
//           sales: d?.sales ?? [],
//           customers: d?.customers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setSales(fresh.sales);
//         setCustomers(fresh.customers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//         return fresh;
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesOrder.errLoad")),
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

//   const openQuickCustomerModal = () => {
//     setQuickCustName("");
//     setQuickCustPhone("");
//     setQuickCustEmail("");
//     setQuickCustAddress("");
//     setQuickCustError("");
//     setShowQuickCustomerModal(true);
//   };

//   const handleQuickCustomerSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const trimmedName = quickCustName.trim();
//     if (!trimmedName) return;

//     setSavingQuickCust(true);
//     setQuickCustError("");
//     try {
//       const res = await api.post("/contacts", {
//         name: trimmedName,
//         type: "Customer",
//         phone: quickCustPhone.trim() || null,
//         email: quickCustEmail.trim() || null,
//         address: quickCustAddress.trim() || null,
//       });

//       const created = res.data?.data as
//         | { id?: number; name?: string }
//         | undefined;

//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_sales_");

//       if (created?.id) {
//         const newOption: CustomerOption = {
//           id: Number(created.id),
//           name: created.name || trimmedName,
//         };
//         setCustomers((prev) => {
//           const withoutDup = prev.filter((c) => c.id !== newOption.id);
//           return [...withoutDup, newOption].sort((a, b) =>
//             compareStringsId(a.name, b.name)
//           );
//         });
//         setContactId(String(newOption.id));
//       }

//       const fresh = await fetchData(true);
//       if (!created?.id && fresh) {
//         const matched = fresh.customers.find(
//           (c) => c.name.toLowerCase() === trimmedName.toLowerCase()
//         );
//         if (matched) setContactId(String(matched.id));
//       }

//       setShowQuickCustomerModal(false);
//       setFeedback({
//         type: "success",
//         msg: t("salesOrder.quickCustomerSuccess", { name: trimmedName }),
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setQuickCustError(extractApiError(err, t("contacts.errSave")));
//     } finally {
//       setSavingQuickCust(false);
//     }
//   };

//   const extractTextCol = useCallback(
//     (so: SaleDoc, col: SoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return so.reference_no || "";
//         case "customer":
//           return so.contact?.name || "";
//         case "product":
//           return getFirstProductName(so.items);
//         case "status":
//           return getStatusLabel(so.status || "");
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(sales, SO_TEXT_COLS, extractTextCol),
//     [sales, extractTextCol]
//   );

//   const displayedSales = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = sales.filter((so) => {
//       const docDate = (so.date || "").slice(0, 10);
//       if (startDate && (!docDate || docDate < startDate)) return false;
//       if (endDate && (!docDate || docDate > endDate)) return false;

//       const statusDisplay = getStatusLabel(so.status || "");

//       if (q !== "") {
//         const haystack = [
//           so.reference_no || "",
//           so.contact?.name || "",
//           so.status || "",
//           statusDisplay,
//           formatDate(so.date),
//           formatDate(so.due_date),
//           getItemsSummary(so.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(so.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(so.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(statusDisplay, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(so.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(so.items), {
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
//     sales,
//     search,
//     startDate,
//     endDate,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getStatusLabel,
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
//     setSoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (soDate) {
//       const d = new Date(soDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (soDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(soDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   // Item Table Helpers
//   const addRow = () => {
//     setModalError("");
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);
//   };

//   const removeRow = (idx: number) => {
//     setModalError("");
//     setItems((prev) => prev.filter((_, i) => i !== idx));
//   };

//   const updateRow = (
//     idx: number,
//     field: keyof SaleItemRow,
//     value: string | number
//   ) => {
//     setModalError("");
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.sell_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: SaleItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const openCreateModal = () => {
//     setEditingSaleId(null);
//     setEditingRefNo("");
//     setEditingStatus("");
//     setContactId("");
//     setSoDate(todayStr());
//     setDueDays(0);
//     setDueDate(todayStr());
//     setItems([
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);
//     setModalError("");
//     setShowCreateModal(true);
//   };

//   const openEditModal = (so: SaleDoc) => {
//     const startStr = so.date ? so.date.split("T")[0] : todayStr();
//     const dueStr = so.due_date ? so.due_date.split("T")[0] : startStr;
//     const diff = Math.round(
//       (new Date(dueStr).getTime() - new Date(startStr).getTime()) /
//         (1000 * 60 * 60 * 24)
//     );

//     setEditingSaleId(so.id);
//     setEditingRefNo(so.reference_no || `SO #${so.id}`);
//     setEditingStatus(so.status);
//     setContactId(so.contact_id ? String(so.contact_id) : "");
//     setSoDate(startStr);
//     setDueDate(dueStr);
//     setDueDays(diff >= 0 ? diff : 0);
//     setItems(
//       so.items.length > 0
//         ? so.items.map((it) => ({
//             product_sku: it.product_sku,
//             quantity: Number(it.quantity) || 1,
//             price: Number(it.price) || 0,
//             discount: Number(it.discount) || 0,
//             tax_rate: Number(it.tax_rate ?? 0),
//           }))
//         : [{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 }]
//     );
//     setModalError("");
//     setShowCreateModal(true);
//   };

//   const handleDeleteSale = async (so: SaleDoc) => {
//     const refLabel = so.reference_no || `SO #${so.id}`;
//     if (!window.confirm(t("salesOrder.confirmDelete", { ref: refLabel }))) {
//       return;
//     }
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/sales/${so.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesOrder.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("salesOrder.errAction"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     }
//   };

//   const handleSubmit = async (
//     e: SyntheticEvent,
//     action: "so" | "quotation"
//   ) => {
//     e.preventDefault();
//     setModalError("");
//     setFeedback(null);

//     if (!contactId) {
//       const msg = t("salesOrder.errSelectCustomer");
//       setModalError(msg);
//       window.alert(msg);
//       return;
//     }

//     if (items.some((row) => !row.product_sku)) {
//       const msg = t("salesOrder.errSelectProduct");
//       setModalError(msg);
//       window.alert(msg);
//       return;
//     }

//     const shouldValidateStock = editingSaleId
//       ? !["Penawaran", "Ditolak", "Diretur"].includes(editingStatus)
//       : action === "so";

//     if (shouldValidateStock) {
//       const requestedBySku = new Map<string, number>();
//       for (const row of items) {
//         requestedBySku.set(
//           row.product_sku,
//           (requestedBySku.get(row.product_sku) ?? 0) + Number(row.quantity || 0)
//         );
//       }

//       for (const [sku, reqQty] of requestedBySku.entries()) {
//         const prod = products.find((p) => p.sku === sku);
//         const availableStock = Number(prod?.total_stock ?? 0);
//         const prodName = prod?.name || sku;

//         if (availableStock <= 0) {
//           const msg = t("salesOrder.errOutOfStock", { name: prodName, sku });
//           setModalError(msg);
//           setFeedback({ type: "error", msg });
//           window.alert(msg);
//           return;
//         }

//         if (reqQty > availableStock) {
//           const msg = t("salesOrder.errInsufficientStock", {
//             name: prodName,
//             sku,
//             stock: availableStock,
//             qty: reqQty,
//           });
//           setModalError(msg);
//           setFeedback({ type: "error", msg });
//           window.alert(msg);
//           return;
//         }
//       }
//     }

//     setSubmitting(true);
//     try {
//       const res = editingSaleId
//         ? await api.put(`/sales/${editingSaleId}`, {
//             contact_id: Number(contactId),
//             date: soDate,
//             due_date: dueDate,
//             items,
//           })
//         : await api.post("/sales", {
//             contact_id: Number(contactId),
//             date: soDate,
//             due_date: dueDate,
//             action,
//             items,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesOrder.savedSuccess"),
//       });
//       setShowCreateModal(false);
//       setEditingSaleId(null);
//       setModalError("");
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//       ]);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("salesOrder.errSave"));
//       setModalError(errMsg);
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
//         msg: res.data?.message || t("salesOrder.actionSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("salesOrder.errAction"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     }
//   };

//   const handleExportEfaktur = async () => {
//     try {
//       const res = await api.get("/sales/efaktur", { responseType: "blob" });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesOrder.errEfaktur")),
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
//             <ShoppingBag className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             {t("salesOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesOrder.subtitle")}
//           </p>
//         </div>
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Download className="w-4 h-4" /> {t("salesOrder.exportEfaktur")}
//           </button>
//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Plus className="w-4 h-4" /> {t("salesOrder.createNew")}
//           </button>
//         </div>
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
//               placeholder={t("salesOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
//               <Calendar className="w-4 h-4 text-indigo-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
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
//               placeholder={t("salesOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
//                 shown: displayedSales.length,
//                 total: sales.length,
//               })}{" "}
//               {t("salesOrder.docUnit")}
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
//                 {SO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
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

//       {/* TABEL SO */}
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
//                   {t("salesOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedSales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesOrder.emptyFiltered")
//                       : t("salesOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedSales.map((so) => (
//                   <tr
//                     key={so.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(so.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {so.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-indigo-700 dark:text-indigo-400">
//                       {so.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {so.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {so.items[0].product?.name ||
//                               so.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {so.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {so.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : so.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {so.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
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
//                       {so.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(so.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusQuotation")}
//                         </span>
//                       )}
//                       {so.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusPending")}
//                         </span>
//                       )}
//                       {so.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusApproved")}
//                         </span>
//                       )}
//                       {so.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("salesOrder.statusRejected")}
//                         </span>
//                       )}
//                       {so.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerDownLeft className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(so.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(so)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDeleteSale(so)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/sales/${so.id}/convert`,
//                                 t("salesOrder.confirmConvert")
//                               )
//                             }
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesOrder.convertToSo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/approve`,
//                                   t("salesOrder.confirmApprove")
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.approveSo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/reject`,
//                                   t("salesOrder.confirmReject")
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.rejectSo")}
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
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesOrder.detailTitle")}{" "}
//                 {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.customerLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailSale.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.orderDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailSale.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSellPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailSale.items.map((item, idx) => (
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
//                         {t("salesOrder.grandTotalSales")}
//                       </th>
//                       <th className="p-3 text-right font-black text-indigo-700 dark:text-indigo-400 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT / EDIT SO */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingSaleId
//                   ? `${t("salesOrder.modalEditTitle")} — ${editingRefNo}`
//                   : t("salesOrder.modalCreateTitle")}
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
//                 {modalError && (
//                   <div className="px-4 py-3 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-bold flex items-center justify-between gap-3">
//                     <div className="flex items-center gap-2">
//                       <AlertTriangle className="w-5 h-5 shrink-0 text-red-600 dark:text-red-400" />
//                       <span>{modalError}</span>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => setModalError("")}
//                       className="p-1 hover:opacity-70"
//                     >
//                       <X className="w-4 h-4" />
//                     </button>
//                   </div>
//                 )}

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <div className="flex items-center justify-between gap-2 mb-1">
//                       <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
//                         {t("salesOrder.selectCustomer")}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={openQuickCustomerModal}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline transition-colors"
//                       >
//                         <UserPlus className="w-3.5 h-3.5" />
//                         {t("salesOrder.quickAddCustomer")}
//                       </button>
//                     </div>
//                     {/* <select
//                       required
//                       value={contactId}
//                       onChange={(e) => setContactId(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
//                     >
//                       <option value="" disabled>
//                         {t("salesOrder.selectCustomerPlaceholder")}
//                       </option>
//                       {customers.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </select> */}

//                     <SearchableContactSelect
//                       contacts={customers}
//                       value={contactId}
//                       onChange={setContactId}
//                       placeholder={t("salesOrder.selectCustomerPlaceholder")}
//                       searchPlaceholder={
//                         isEn ? "Search customer name..." : "Cari nama customer..."
//                       }
//                       accentColor="indigo"
//                       isEn={isEn}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.soDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={soDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.dueDays")}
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
//                       {t("salesOrder.colDueDate")}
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
//                       {t("salesOrder.colRefNo")}
//                     </label>
//                     <input
//                       type="text"
//                       value={editingSaleId ? editingRefNo : nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       {t("salesOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("salesOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("salesOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("salesOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("salesOrder.colSellPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("salesOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("salesOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("salesOrder.colSubtotal")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => {
//                           const selectedProd = products.find(
//                             (p) => p.sku === row.product_sku
//                           );
//                           const availStock = Number(
//                             selectedProd?.total_stock ?? 0
//                           );
//                           const isOutOfStock =
//                             Boolean(row.product_sku) && availStock <= 0;
//                           const isOverStock =
//                             Boolean(row.product_sku) &&
//                             availStock > 0 &&
//                             row.quantity > availStock;

//                           return (
//                             <tr
//                               key={idx}
//                               className={
//                                 isOutOfStock || isOverStock
//                                   ? "bg-red-50/50 dark:bg-red-900/15"
//                                   : "hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                               }
//                             >
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <SearchableProductSelect
//                                   products={products}
//                                   value={row.product_sku}
//                                   onChange={(sku: string | number) =>
//                                     updateRow(idx, "product_sku", sku)
//                                   }
//                                   placeholder={t("salesOrder.selectProduct")}
//                                   stockLabel={t("salesOrder.stockLabel")}
//                                   stockEmptyBadge={t(
//                                     "salesOrder.stockEmptyBadge"
//                                   )}
//                                   highlightOutOfStock
//                                   accentColor="indigo"
//                                   isEn={isEn}
//                                 />
//                                 {isOutOfStock && (
//                                   <div className="px-1.5 pb-1 text-[11px] font-bold text-red-600 dark:text-red-400">
//                                     {t("salesOrder.rowOutOfStock")}
//                                   </div>
//                                 )}
//                                 {isOverStock && (
//                                   <div className="px-1.5 pb-1 text-[11px] font-bold text-amber-600 dark:text-amber-400">
//                                     {t("salesOrder.rowInsufficientStock", {
//                                       stock: availStock,
//                                     })}
//                                   </div>
//                                 )}
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={1}
//                                   value={row.quantity}
//                                   onChange={(e) =>
//                                     updateRow(idx, "quantity", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={0}
//                                   value={row.price}
//                                   onChange={(e) =>
//                                     updateRow(idx, "price", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={0}
//                                   value={row.discount}
//                                   onChange={(e) =>
//                                     updateRow(idx, "discount", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                                 <select
//                                   value={row.tax_rate}
//                                   onChange={(e) =>
//                                     updateRow(idx, "tax_rate", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                                 >
//                                   <option value={0}>0%</option>
//                                   <option value={11}>11%</option>
//                                   <option value={12}>12%</option>
//                                 </select>
//                               </td>
//                               <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                                 {formatRp(calcRowSubtotal(row))}
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                                 <button
//                                   type="button"
//                                   onClick={() => removeRow(idx)}
//                                   disabled={items.length === 1}
//                                   className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                                 >
//                                   <Trash2 className="w-4 h-4 mx-auto" />
//                                 </button>
//                               </td>
//                             </tr>
//                           );
//                         })}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 dark:text-indigo-400 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
//                     {t("salesOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 {editingSaleId ? (
//                   <button
//                     type="button"
//                     disabled={submitting}
//                     onClick={(e) => handleSubmit(e, "so")}
//                     className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                   >
//                     <Check className="w-4 h-4" />{" "}
//                     {submitting
//                       ? t("salesOrder.saving")
//                       : t("salesOrder.saveEditBtn")}
//                   </button>
//                 ) : (
//                   <>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "quotation")}
//                       className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                     >
//                       {t("salesOrder.saveDraft")}
//                     </button>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "so")}
//                       className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                     >
//                       <Check className="w-4 h-4" />{" "}
//                       {submitting
//                         ? t("salesOrder.saving")
//                         : t("salesOrder.saveSo")}
//                     </button>
//                   </>
//                 )}
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* POP-UP SHORTCUT TAMBAH CUSTOMER BARU */}
//       {showQuickCustomerModal && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickCustomerModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//               <div className="flex items-center gap-2">
//                 <UserPlus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
//                 <h4 className="text-base font-bold text-slate-800 dark:text-white">
//                   {t("salesOrder.quickCustomerTitle")}
//                 </h4>
//                 <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
//                   Customer
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickCustomerModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickCustomerSubmit} className="p-5 space-y-4">
//               {quickCustError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {quickCustError}
//                 </div>
//               )}

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesOrder.quickCustomerName")} *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   autoFocus
//                   maxLength={150}
//                   value={quickCustName}
//                   onChange={(e) => setQuickCustName(e.target.value)}
//                   placeholder={t("salesOrder.quickCustomerNamePh")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500"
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
//                     value={quickCustPhone}
//                     onChange={(e) => setQuickCustPhone(e.target.value)}
//                     placeholder="08..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickEmail")}
//                   </label>
//                   <input
//                     type="email"
//                     maxLength={100}
//                     value={quickCustEmail}
//                     onChange={(e) => setQuickCustEmail(e.target.value)}
//                     placeholder="customer@email.com"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("contacts.quickAddress")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={quickCustAddress}
//                   onChange={(e) => setQuickCustAddress(e.target.value)}
//                   placeholder={t("contacts.addressPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickCustomerModal(false)}
//                   className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQuickCust}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Check className="w-4 h-4" />
//                   {savingQuickCust
//                     ? t("salesOrder.saving")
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

// // src/pages/SalesOrderPage.tsx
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
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
//   Search,
//   RotateCcw,
//   AlertTriangle,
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
//   sell_price: number;
//   total_stock?: number;
// };

// type CustomerOption = {
//   id: number;
//   name: string;
// };

// type SaleItemRow = {
//   id?: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type SaleDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   contact_id?: number;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   payment_status?: string;
//   delivery_status?: string;
//   notes?: string | null;
//   contact?: { name: string };
//   items: SaleItemRow[];
// };

// type SalesOrderCache = {
//   sales: SaleDoc[];
//   customers: CustomerOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type SoTextCol = "reference_no" | "customer" | "product" | "status";
// type SoSortCol = SoTextCol | "date" | "due_date" | "total";

// const SO_TEXT_COLS: readonly SoTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: SaleItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesOrderPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("salesOrder.statusQuotation");
//       if (status === "Menunggu Persetujuan") return t("salesOrder.statusPending");
//       if (status === "Pesanan") return t("salesOrder.statusApproved");
//       if (status === "Ditolak") return t("salesOrder.statusRejected");
//       if (status === "Diretur") return t("salesOrder.statusReturned");
//       return status;
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<SoSortCol, string>>(
//     () => ({
//       date: t("salesOrder.colDate"),
//       reference_no: t("salesOrder.colRefNo"),
//       customer: t("salesOrder.colCustomer"),
//       product: t("salesOrder.colProduct"),
//       due_date: t("salesOrder.colDueDate"),
//       total: t("salesOrder.colTotal"),
//       status: t("salesOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<SalesOrderCache | null>(
//     readSwrCache<SalesOrderCache>(CACHE_KEY)
//   );

//   const [sales, setSales] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.sales ?? []
//   );
//   const [customers, setCustomers] = useState<CustomerOption[]>(
//     () => initialCacheRef.current?.customers ?? []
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
//   const [modalError, setModalError] = useState("");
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
//   } = useTableColumnControls<SoTextCol, SoSortCol>(SO_TEXT_COLS);

//   // Modals
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [editingSaleId, setEditingSaleId] = useState<number | null>(null);
//   const [editingRefNo, setEditingRefNo] = useState("");
//   const [editingStatus, setEditingStatus] = useState("");
//   const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

//   // Quick-Add Customer Pop-up State
//   const [showQuickCustomerModal, setShowQuickCustomerModal] = useState(false);
//   const [quickCustName, setQuickCustName] = useState("");
//   const [quickCustPhone, setQuickCustPhone] = useState("");
//   const [quickCustEmail, setQuickCustEmail] = useState("");
//   const [quickCustAddress, setQuickCustAddress] = useState("");
//   const [savingQuickCust, setSavingQuickCust] = useState(false);
//   const [quickCustError, setQuickCustError] = useState("");

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [soDate, setSoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<SaleItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false): Promise<SalesOrderCache | null> => {
//       try {
//         const res = await api.get("/sales", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: SalesOrderCache = {
//           sales: d?.sales ?? [],
//           customers: d?.customers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setSales(fresh.sales);
//         setCustomers(fresh.customers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//         return fresh;
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("salesOrder.errLoad")),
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

//   const openQuickCustomerModal = () => {
//     setQuickCustName("");
//     setQuickCustPhone("");
//     setQuickCustEmail("");
//     setQuickCustAddress("");
//     setQuickCustError("");
//     setShowQuickCustomerModal(true);
//   };

//   const handleQuickCustomerSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const trimmedName = quickCustName.trim();
//     if (!trimmedName) return;

//     setSavingQuickCust(true);
//     setQuickCustError("");
//     try {
//       const res = await api.post("/contacts", {
//         name: trimmedName,
//         type: "Customer",
//         phone: quickCustPhone.trim() || null,
//         email: quickCustEmail.trim() || null,
//         address: quickCustAddress.trim() || null,
//       });

//       const created = res.data?.data as
//         | { id?: number; name?: string }
//         | undefined;

//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_sales_");

//       if (created?.id) {
//         const newOption: CustomerOption = {
//           id: Number(created.id),
//           name: created.name || trimmedName,
//         };
//         setCustomers((prev) => {
//           const withoutDup = prev.filter((c) => c.id !== newOption.id);
//           return [...withoutDup, newOption].sort((a, b) =>
//             compareStringsId(a.name, b.name)
//           );
//         });
//         setContactId(String(newOption.id));
//       }

//       const fresh = await fetchData(true);
//       if (!created?.id && fresh) {
//         const matched = fresh.customers.find(
//           (c) => c.name.toLowerCase() === trimmedName.toLowerCase()
//         );
//         if (matched) setContactId(String(matched.id));
//       }

//       setShowQuickCustomerModal(false);
//       setFeedback({
//         type: "success",
//         msg: t("salesOrder.quickCustomerSuccess", { name: trimmedName }),
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setQuickCustError(extractApiError(err, t("contacts.errSave")));
//     } finally {
//       setSavingQuickCust(false);
//     }
//   };

//   const extractTextCol = useCallback(
//     (so: SaleDoc, col: SoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return so.reference_no || "";
//         case "customer":
//           return so.contact?.name || "";
//         case "product":
//           return getFirstProductName(so.items);
//         case "status":
//           return getStatusLabel(so.status || "");
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(sales, SO_TEXT_COLS, extractTextCol),
//     [sales, extractTextCol]
//   );

//   const displayedSales = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = sales.filter((so) => {
//       const docDate = (so.date || "").slice(0, 10);
//       if (startDate && (!docDate || docDate < startDate)) return false;
//       if (endDate && (!docDate || docDate > endDate)) return false;

//       const statusDisplay = getStatusLabel(so.status || "");

//       if (q !== "") {
//         const haystack = [
//           so.reference_no || "",
//           so.contact?.name || "",
//           so.status || "",
//           statusDisplay,
//           formatDate(so.date),
//           formatDate(so.due_date),
//           getItemsSummary(so.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(so.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(so.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(statusDisplay, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(so.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(so.items), {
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
//     sales,
//     search,
//     startDate,
//     endDate,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getStatusLabel,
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

//   const totalPages = Math.max(1, Math.ceil(displayedSales.length / pageSize));
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);

//   useEffect(() => {
//     if (currentPage > totalPages) {
//       setCurrentPage(totalPages);
//     }
//   }, [currentPage, totalPages]);

//   const paginatedSales = useMemo(() => {
//     const start = (safePage - 1) * pageSize;
//     return displayedSales.slice(start, start + pageSize);
//   }, [displayedSales, safePage, pageSize]);

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//     tableTopRef.current?.scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setSoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (soDate) {
//       const d = new Date(soDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (soDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(soDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   // Item Table Helpers
//   const addRow = () => {
//     setModalError("");
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);
//   };

//   const removeRow = (idx: number) => {
//     setModalError("");
//     setItems((prev) => prev.filter((_, i) => i !== idx));
//   };

//   const updateRow = (
//     idx: number,
//     field: keyof SaleItemRow,
//     value: string | number
//   ) => {
//     setModalError("");
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.sell_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: SaleItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const openCreateModal = () => {
//     setEditingSaleId(null);
//     setEditingRefNo("");
//     setEditingStatus("");
//     setContactId("");
//     setSoDate(todayStr());
//     setDueDays(0);
//     setDueDate(todayStr());
//     setItems([
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);
//     setModalError("");
//     setShowCreateModal(true);
//   };

//   const openEditModal = (so: SaleDoc) => {
//     const startStr = so.date ? so.date.split("T")[0] : todayStr();
//     const dueStr = so.due_date ? so.due_date.split("T")[0] : startStr;
//     const diff = Math.round(
//       (new Date(dueStr).getTime() - new Date(startStr).getTime()) /
//         (1000 * 60 * 60 * 24)
//     );

//     setEditingSaleId(so.id);
//     setEditingRefNo(so.reference_no || `SO #${so.id}`);
//     setEditingStatus(so.status);
//     setContactId(so.contact_id ? String(so.contact_id) : "");
//     setSoDate(startStr);
//     setDueDate(dueStr);
//     setDueDays(diff >= 0 ? diff : 0);
//     setItems(
//       so.items.length > 0
//         ? so.items.map((it) => ({
//             product_sku: it.product_sku,
//             quantity: Number(it.quantity) || 1,
//             price: Number(it.price) || 0,
//             discount: Number(it.discount) || 0,
//             tax_rate: Number(it.tax_rate ?? 0),
//           }))
//         : [{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 }]
//     );
//     setModalError("");
//     setShowCreateModal(true);
//   };

//   const handleDeleteSale = async (so: SaleDoc) => {
//     const refLabel = so.reference_no || `SO #${so.id}`;
//     if (!window.confirm(t("salesOrder.confirmDelete", { ref: refLabel }))) {
//       return;
//     }
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/sales/${so.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesOrder.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("salesOrder.errAction"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     }
//   };

//   const handleSubmit = async (
//     e: SyntheticEvent,
//     action: "so" | "quotation"
//   ) => {
//     e.preventDefault();
//     setModalError("");
//     setFeedback(null);

//     if (!contactId) {
//       const msg = t("salesOrder.errSelectCustomer");
//       setModalError(msg);
//       window.alert(msg);
//       return;
//     }

//     if (items.some((row) => !row.product_sku)) {
//       const msg = t("salesOrder.errSelectProduct");
//       setModalError(msg);
//       window.alert(msg);
//       return;
//     }

//     const shouldValidateStock = editingSaleId
//       ? !["Penawaran", "Ditolak", "Diretur"].includes(editingStatus)
//       : action === "so";

//     if (shouldValidateStock) {
//       const requestedBySku = new Map<string, number>();
//       for (const row of items) {
//         requestedBySku.set(
//           row.product_sku,
//           (requestedBySku.get(row.product_sku) ?? 0) + Number(row.quantity || 0)
//         );
//       }

//       for (const [sku, reqQty] of requestedBySku.entries()) {
//         const prod = products.find((p) => p.sku === sku);
//         const availableStock = Number(prod?.total_stock ?? 0);
//         const prodName = prod?.name || sku;

//         if (availableStock <= 0) {
//           const msg = t("salesOrder.errOutOfStock", { name: prodName, sku });
//           setModalError(msg);
//           setFeedback({ type: "error", msg });
//           window.alert(msg);
//           return;
//         }

//         if (reqQty > availableStock) {
//           const msg = t("salesOrder.errInsufficientStock", {
//             name: prodName,
//             sku,
//             stock: availableStock,
//             qty: reqQty,
//           });
//           setModalError(msg);
//           setFeedback({ type: "error", msg });
//           window.alert(msg);
//           return;
//         }
//       }
//     }

//     setSubmitting(true);
//     try {
//       const res = editingSaleId
//         ? await api.put(`/sales/${editingSaleId}`, {
//             contact_id: Number(contactId),
//             date: soDate,
//             due_date: dueDate,
//             items,
//           })
//         : await api.post("/sales", {
//             contact_id: Number(contactId),
//             date: soDate,
//             due_date: dueDate,
//             action,
//             items,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("salesOrder.savedSuccess"),
//       });
//       setShowCreateModal(false);
//       setEditingSaleId(null);
//       setModalError("");
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//       ]);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("salesOrder.errSave"));
//       setModalError(errMsg);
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
//         msg: res.data?.message || t("salesOrder.actionSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       const errMsg = extractApiError(err, t("salesOrder.errAction"));
//       setFeedback({ type: "error", msg: errMsg });
//       window.alert(errMsg);
//     }
//   };

//   const handleExportEfaktur = async () => {
//     try {
//       const res = await api.get("/sales/efaktur", { responseType: "blob" });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("salesOrder.errEfaktur")),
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
//             <ShoppingBag className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             {t("salesOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesOrder.subtitle")}
//           </p>
//         </div>
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Download className="w-4 h-4" /> {t("salesOrder.exportEfaktur")}
//           </button>
//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Plus className="w-4 h-4" /> {t("salesOrder.createNew")}
//           </button>
//         </div>
//       </div>

//       {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
//           {/* Filter Rentang Tanggal */}
//           <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
//               <Calendar className="w-4 h-4 text-indigo-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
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
//               placeholder={t("salesOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
//                 shown: displayedSales.length,
//                 total: sales.length,
//               })}{" "}
//               {t("salesOrder.docUnit")}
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
//                 {SO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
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

//       {/* TABEL SO */}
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
//                   {t("salesOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedSales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesOrder.emptyFiltered")
//                       : t("salesOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedSales.map((so) => (
//                   <tr
//                     key={so.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(so.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {so.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-indigo-700 dark:text-indigo-400">
//                       {so.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {so.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {so.items[0].product?.name ||
//                               so.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {so.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {so.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : so.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {so.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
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
//                       {so.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(so.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusQuotation")}
//                         </span>
//                       )}
//                       {so.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusPending")}
//                         </span>
//                       )}
//                       {so.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusApproved")}
//                         </span>
//                       )}
//                       {so.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("salesOrder.statusRejected")}
//                         </span>
//                       )}
//                       {so.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerDownLeft className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(so.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(so)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDeleteSale(so)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/sales/${so.id}/convert`,
//                                 t("salesOrder.confirmConvert")
//                               )
//                             }
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesOrder.convertToSo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/approve`,
//                                   t("salesOrder.confirmApprove")
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.approveSo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/reject`,
//                                   t("salesOrder.confirmReject")
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.rejectSo")}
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
//             totalItems={displayedSales.length}
//             pageSize={pageSize}
//             itemUnit={t("salesOrder.docUnit")}
//             accent="indigo"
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
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesOrder.detailTitle")}{" "}
//                 {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.customerLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailSale.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.orderDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailSale.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSellPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailSale.items.map((item, idx) => (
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
//                         {t("salesOrder.grandTotalSales")}
//                       </th>
//                       <th className="p-3 text-right font-black text-indigo-700 dark:text-indigo-400 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT / EDIT SO */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingSaleId
//                   ? `${t("salesOrder.modalEditTitle")} — ${editingRefNo}`
//                   : t("salesOrder.modalCreateTitle")}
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
//                 {modalError && (
//                   <div className="px-4 py-3 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-bold flex items-center justify-between gap-3">
//                     <div className="flex items-center gap-2">
//                       <AlertTriangle className="w-5 h-5 shrink-0 text-red-600 dark:text-red-400" />
//                       <span>{modalError}</span>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => setModalError("")}
//                       className="p-1 hover:opacity-70"
//                     >
//                       <X className="w-4 h-4" />
//                     </button>
//                   </div>
//                 )}

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <div className="flex items-center justify-between gap-2 mb-1">
//                       <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
//                         {t("salesOrder.selectCustomer")}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={openQuickCustomerModal}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline transition-colors"
//                       >
//                         <UserPlus className="w-3.5 h-3.5" />
//                         {t("salesOrder.quickAddCustomer")}
//                       </button>
//                     </div>
//                     <SearchableContactSelect
//                       contacts={customers}
//                       value={contactId}
//                       onChange={setContactId}
//                       placeholder={t("salesOrder.selectCustomerPlaceholder")}
//                       searchPlaceholder={
//                         isEn
//                           ? "Search customer name..."
//                           : "Cari nama customer..."
//                       }
//                       accentColor="indigo"
//                       isEn={isEn}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.soDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={soDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.dueDays")}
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
//                       {t("salesOrder.colDueDate")}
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
//                       {t("salesOrder.colRefNo")}
//                     </label>
//                     <input
//                       type="text"
//                       value={editingSaleId ? editingRefNo : nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       {t("salesOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("salesOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("salesOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("salesOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("salesOrder.colSellPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("salesOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("salesOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("salesOrder.colSubtotal")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => {
//                           const selectedProd = products.find(
//                             (p) => p.sku === row.product_sku
//                           );
//                           const availStock = Number(
//                             selectedProd?.total_stock ?? 0
//                           );
//                           const isOutOfStock =
//                             Boolean(row.product_sku) && availStock <= 0;
//                           const isOverStock =
//                             Boolean(row.product_sku) &&
//                             availStock > 0 &&
//                             row.quantity > availStock;

//                           return (
//                             <tr
//                               key={idx}
//                               className={
//                                 isOutOfStock || isOverStock
//                                   ? "bg-red-50/50 dark:bg-red-900/15"
//                                   : "hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                               }
//                             >
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <SearchableProductSelect
//                                   products={products}
//                                   value={row.product_sku}
//                                   onChange={(sku: string | number) =>
//                                     updateRow(idx, "product_sku", sku)
//                                   }
//                                   placeholder={t("salesOrder.selectProduct")}
//                                   stockLabel={t("salesOrder.stockLabel")}
//                                   stockEmptyBadge={t(
//                                     "salesOrder.stockEmptyBadge"
//                                   )}
//                                   highlightOutOfStock
//                                   accentColor="indigo"
//                                   isEn={isEn}
//                                 />
//                                 {isOutOfStock && (
//                                   <div className="px-1.5 pb-1 text-[11px] font-bold text-red-600 dark:text-red-400">
//                                     {t("salesOrder.rowOutOfStock")}
//                                   </div>
//                                 )}
//                                 {isOverStock && (
//                                   <div className="px-1.5 pb-1 text-[11px] font-bold text-amber-600 dark:text-amber-400">
//                                     {t("salesOrder.rowInsufficientStock", {
//                                       stock: availStock,
//                                     })}
//                                   </div>
//                                 )}
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={1}
//                                   value={row.quantity}
//                                   onChange={(e) =>
//                                     updateRow(idx, "quantity", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={0}
//                                   value={row.price}
//                                   onChange={(e) =>
//                                     updateRow(idx, "price", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={0}
//                                   value={row.discount}
//                                   onChange={(e) =>
//                                     updateRow(idx, "discount", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                                 <select
//                                   value={row.tax_rate}
//                                   onChange={(e) =>
//                                     updateRow(idx, "tax_rate", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                                 >
//                                   <option value={0}>0%</option>
//                                   <option value={11}>11%</option>
//                                   <option value={12}>12%</option>
//                                 </select>
//                               </td>
//                               <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                                 {formatRp(calcRowSubtotal(row))}
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                                 <button
//                                   type="button"
//                                   onClick={() => removeRow(idx)}
//                                   disabled={items.length === 1}
//                                   className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                                 >
//                                   <Trash2 className="w-4 h-4 mx-auto" />
//                                 </button>
//                               </td>
//                             </tr>
//                           );
//                         })}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 dark:text-indigo-400 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
//                     {t("salesOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 {editingSaleId ? (
//                   <button
//                     type="button"
//                     disabled={submitting}
//                     onClick={(e) => handleSubmit(e, "so")}
//                     className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                   >
//                     <Check className="w-4 h-4" />{" "}
//                     {submitting
//                       ? t("salesOrder.saving")
//                       : t("salesOrder.saveEditBtn")}
//                   </button>
//                 ) : (
//                   <>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "quotation")}
//                       className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                     >
//                       {t("salesOrder.saveDraft")}
//                     </button>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "so")}
//                       className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                     >
//                       <Check className="w-4 h-4" />{" "}
//                       {submitting
//                         ? t("salesOrder.saving")
//                         : t("salesOrder.saveSo")}
//                     </button>
//                   </>
//                 )}
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* POP-UP SHORTCUT TAMBAH CUSTOMER BARU */}
//       {showQuickCustomerModal && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickCustomerModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//               <div className="flex items-center gap-2">
//                 <UserPlus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
//                 <h4 className="text-base font-bold text-slate-800 dark:text-white">
//                   {t("salesOrder.quickCustomerTitle")}
//                 </h4>
//                 <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
//                   Customer
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickCustomerModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickCustomerSubmit} className="p-5 space-y-4">
//               {quickCustError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {quickCustError}
//                 </div>
//               )}

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesOrder.quickCustomerName")} *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   autoFocus
//                   maxLength={150}
//                   value={quickCustName}
//                   onChange={(e) => setQuickCustName(e.target.value)}
//                   placeholder={t("salesOrder.quickCustomerNamePh")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500"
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
//                     value={quickCustPhone}
//                     onChange={(e) => setQuickCustPhone(e.target.value)}
//                     placeholder="08..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickEmail")}
//                   </label>
//                   <input
//                     type="email"
//                     maxLength={100}
//                     value={quickCustEmail}
//                     onChange={(e) => setQuickCustEmail(e.target.value)}
//                     placeholder="customer@email.com"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("contacts.quickAddress")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={quickCustAddress}
//                   onChange={(e) => setQuickCustAddress(e.target.value)}
//                   placeholder={t("contacts.addressPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickCustomerModal(false)}
//                   className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQuickCust}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Check className="w-4 h-4" />
//                   {savingQuickCust
//                     ? t("salesOrder.saving")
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

// // src/pages/SalesOrderPage.tsx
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
//   ShoppingBag,
//   Download,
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
//   CornerDownLeft,
//   Search,
//   RotateCcw,
//   AlertTriangle,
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
//   sell_price: number;
//   total_stock?: number;
// };

// type CustomerOption = {
//   id: number;
//   name: string;
// };

// type SaleItemRow = {
//   id?: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   discount: number;
//   tax_rate: number;
//   sub_total?: number;
//   product?: { name: string; unit?: string };
// };

// type SaleDoc = {
//   id: number;
//   date: string;
//   due_date?: string | null;
//   reference_no?: string | null;
//   contact_id?: number;
//   total: number;
//   paid_amount?: number;
//   status: string;
//   payment_status?: string;
//   delivery_status?: string;
//   notes?: string | null;
//   contact?: { name: string };
//   items: SaleItemRow[];
// };

// type SalesOrderCache = {
//   sales: SaleDoc[];
//   customers: CustomerOption[];
//   products: ProductOption[];
//   nextDocNumber: string;
// };

// type SoTextCol = "reference_no" | "customer" | "product" | "status";
// type SoSortCol = SoTextCol | "date" | "due_date" | "total";

// const SO_TEXT_COLS: readonly SoTextCol[] = [
//   "reference_no",
//   "customer",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_orders_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getItemsSummary = (items: SaleItemRow[]) =>
//   items
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items: SaleItemRow[]) =>
//   items[0]?.product?.name || items[0]?.product_sku || "";

// export default function SalesOrderPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getStatusLabel = useCallback(
//     (status: string) => {
//       if (status === "Penawaran") return t("salesOrder.statusQuotation");
//       if (status === "Menunggu Persetujuan") return t("salesOrder.statusPending");
//       if (status === "Pesanan") return t("salesOrder.statusApproved");
//       if (status === "Ditolak") return t("salesOrder.statusRejected");
//       if (status === "Diretur") return t("salesOrder.statusReturned");
//       return status;
//     },
//     [t]
//   );

//   const colLabels = useMemo<Record<SoSortCol, string>>(
//     () => ({
//       date: t("salesOrder.colDate"),
//       reference_no: t("salesOrder.colRefNo"),
//       customer: t("salesOrder.colCustomer"),
//       product: t("salesOrder.colProduct"),
//       due_date: t("salesOrder.colDueDate"),
//       total: t("salesOrder.colTotal"),
//       status: t("salesOrder.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<SalesOrderCache | null>(
//     readSwrCache<SalesOrderCache>(CACHE_KEY)
//   );

//   const [sales, setSales] = useState<SaleDoc[]>(
//     () => initialCacheRef.current?.sales ?? []
//   );
//   const [customers, setCustomers] = useState<CustomerOption[]>(
//     () => initialCacheRef.current?.customers ?? []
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
//   const [modalError, setModalError] = useState("");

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
//   } = useTableColumnControls<SoTextCol, SoSortCol>(SO_TEXT_COLS);

//   // Modals
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [editingSaleId, setEditingSaleId] = useState<number | null>(null);
//   const [editingRefNo, setEditingRefNo] = useState("");
//   const [editingStatus, setEditingStatus] = useState("");
//   const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

//   // Quick-Add Customer Pop-up State
//   const [showQuickCustomerModal, setShowQuickCustomerModal] = useState(false);
//   const [quickCustName, setQuickCustName] = useState("");
//   const [quickCustPhone, setQuickCustPhone] = useState("");
//   const [quickCustEmail, setQuickCustEmail] = useState("");
//   const [quickCustAddress, setQuickCustAddress] = useState("");
//   const [savingQuickCust, setSavingQuickCust] = useState(false);
//   const [quickCustError, setQuickCustError] = useState("");

//   // Form State
//   const [contactId, setContactId] = useState("");
//   const [soDate, setSoDate] = useState(todayStr());
//   const [dueDays, setDueDays] = useState(0);
//   const [dueDate, setDueDate] = useState(todayStr());
//   const [items, setItems] = useState<SaleItemRow[]>([
//     { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//   ]);

//   const fetchData = useCallback(
//     async (forceRefresh = false): Promise<SalesOrderCache | null> => {
//       try {
//         const res = await api.get("/sales", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: SalesOrderCache = {
//           sales: d?.sales ?? [],
//           customers: d?.customers ?? [],
//           products: d?.products ?? [],
//           nextDocNumber: d?.nextDocNumber ?? "",
//         };
//         setSales(fresh.sales);
//         setCustomers(fresh.customers);
//         setProducts(fresh.products);
//         setNextDocNumber(fresh.nextDocNumber);
//         writeSwrCache(CACHE_KEY, fresh);
//         return fresh;
//       } catch (err) {
//         void swalError(extractApiError(err, t("salesOrder.errLoad")), { isEn });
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

//   const openQuickCustomerModal = () => {
//     setQuickCustName("");
//     setQuickCustPhone("");
//     setQuickCustEmail("");
//     setQuickCustAddress("");
//     setQuickCustError("");
//     setShowQuickCustomerModal(true);
//   };

//   const handleQuickCustomerSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const trimmedName = quickCustName.trim();
//     if (!trimmedName) return;

//     setSavingQuickCust(true);
//     setQuickCustError("");
//     try {
//       const res = await api.post("/contacts", {
//         name: trimmedName,
//         type: "Customer",
//         phone: quickCustPhone.trim() || null,
//         email: quickCustEmail.trim() || null,
//         address: quickCustAddress.trim() || null,
//       });

//       const created = res.data?.data as
//         | { id?: number; name?: string }
//         | undefined;

//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_sales_");

//       if (created?.id) {
//         const newOption: CustomerOption = {
//           id: Number(created.id),
//           name: created.name || trimmedName,
//         };
//         setCustomers((prev) => {
//           const withoutDup = prev.filter((c) => c.id !== newOption.id);
//           return [...withoutDup, newOption].sort((a, b) =>
//             compareStringsId(a.name, b.name)
//           );
//         });
//         setContactId(String(newOption.id));
//       }

//       const fresh = await fetchData(true);
//       if (!created?.id && fresh) {
//         const matched = fresh.customers.find(
//           (c) => c.name.toLowerCase() === trimmedName.toLowerCase()
//         );
//         if (matched) setContactId(String(matched.id));
//       }

//       setShowQuickCustomerModal(false);
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(
//         t("salesOrder.quickCustomerSuccess", { name: trimmedName }),
//         { isEn }
//       );
//     } catch (err) {
//       const errMsg = extractApiError(err, t("contacts.errSave"));
//       setQuickCustError(errMsg);
//       void swalError(errMsg, { isEn });
//     } finally {
//       setSavingQuickCust(false);
//     }
//   };

//   const extractTextCol = useCallback(
//     (so: SaleDoc, col: SoTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return so.reference_no || "";
//         case "customer":
//           return so.contact?.name || "";
//         case "product":
//           return getFirstProductName(so.items);
//         case "status":
//           return getStatusLabel(so.status || "");
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(sales, SO_TEXT_COLS, extractTextCol),
//     [sales, extractTextCol]
//   );

//   const displayedSales = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = sales.filter((so) => {
//       const docDate = (so.date || "").slice(0, 10);
//       if (startDate && (!docDate || docDate < startDate)) return false;
//       if (endDate && (!docDate || docDate > endDate)) return false;

//       const statusDisplay = getStatusLabel(so.status || "");

//       if (q !== "") {
//         const haystack = [
//           so.reference_no || "",
//           so.contact?.name || "",
//           so.status || "",
//           statusDisplay,
//           formatDate(so.date),
//           formatDate(so.due_date),
//           getItemsSummary(so.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(so.reference_no, columnFilters.reference_no))
//         return false;
//       if (!matchesTextColumnFilter(so.contact?.name, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(statusDisplay, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(so.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(so.items), {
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
//     sales,
//     search,
//     startDate,
//     endDate,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getStatusLabel,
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

//   const totalPages = Math.max(1, Math.ceil(displayedSales.length / pageSize));
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);

//   useEffect(() => {
//     if (currentPage > totalPages) {
//       setCurrentPage(totalPages);
//     }
//   }, [currentPage, totalPages]);

//   const paginatedSales = useMemo(() => {
//     const start = (safePage - 1) * pageSize;
//     return displayedSales.slice(start, start + pageSize);
//   }, [displayedSales, safePage, pageSize]);

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//     tableTopRef.current?.scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//   };

//   // Sinkronisasi 2 Arah Tempo (Hari) <-> Tanggal Jatuh Tempo
//   const handleDateChange = (newDate: string) => {
//     setSoDate(newDate);
//     if (newDate) {
//       const d = new Date(newDate);
//       d.setDate(d.getDate() + dueDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDaysChange = (days: number) => {
//     const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
//     setDueDays(safeDays);
//     if (soDate) {
//       const d = new Date(soDate);
//       d.setDate(d.getDate() + safeDays);
//       setDueDate(d.toISOString().split("T")[0]);
//     }
//   };

//   const handleDueDateChange = (newDue: string) => {
//     setDueDate(newDue);
//     if (soDate && newDue) {
//       const diff = Math.round(
//         (new Date(newDue).getTime() - new Date(soDate).getTime()) /
//           (1000 * 60 * 60 * 24)
//       );
//       setDueDays(diff >= 0 ? diff : 0);
//     }
//   };

//   // Item Table Helpers
//   const addRow = () => {
//     setModalError("");
//     setItems((prev) => [
//       ...prev,
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);
//   };

//   const removeRow = (idx: number) => {
//     setModalError("");
//     setItems((prev) => prev.filter((_, i) => i !== idx));
//   };

//   const updateRow = (
//     idx: number,
//     field: keyof SaleItemRow,
//     value: string | number
//   ) => {
//     setModalError("");
//     setItems((prev) =>
//       prev.map((row, i) => {
//         if (i !== idx) return row;
//         if (field === "product_sku") {
//           const found = products.find((p) => p.sku === value);
//           return {
//             ...row,
//             product_sku: String(value),
//             price: found ? Number(found.sell_price) : 0,
//           };
//         }
//         return { ...row, [field]: Number(value) || 0 };
//       })
//     );
//   };

//   const calcRowSubtotal = (row: SaleItemRow) => {
//     const bruto = row.quantity * row.price;
//     const disc = Math.min(bruto, row.discount);
//     const dpp = bruto - disc;
//     return dpp + dpp * (row.tax_rate / 100);
//   };

//   const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

//   const openCreateModal = () => {
//     setEditingSaleId(null);
//     setEditingRefNo("");
//     setEditingStatus("");
//     setContactId("");
//     setSoDate(todayStr());
//     setDueDays(0);
//     setDueDate(todayStr());
//     setItems([
//       { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//     ]);
//     setModalError("");
//     setShowCreateModal(true);
//   };

//   const openEditModal = (so: SaleDoc) => {
//     const startStr = so.date ? so.date.split("T")[0] : todayStr();
//     const dueStr = so.due_date ? so.due_date.split("T")[0] : startStr;
//     const diff = Math.round(
//       (new Date(dueStr).getTime() - new Date(startStr).getTime()) /
//         (1000 * 60 * 60 * 24)
//     );

//     setEditingSaleId(so.id);
//     setEditingRefNo(so.reference_no || `SO #${so.id}`);
//     setEditingStatus(so.status);
//     setContactId(so.contact_id ? String(so.contact_id) : "");
//     setSoDate(startStr);
//     setDueDate(dueStr);
//     setDueDays(diff >= 0 ? diff : 0);
//     setItems(
//       so.items.length > 0
//         ? so.items.map((it) => ({
//             product_sku: it.product_sku,
//             quantity: Number(it.quantity) || 1,
//             price: Number(it.price) || 0,
//             discount: Number(it.discount) || 0,
//             tax_rate: Number(it.tax_rate ?? 0),
//           }))
//         : [{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 }]
//     );
//     setModalError("");
//     setShowCreateModal(true);
//   };

//   const handleDeleteSale = async (so: SaleDoc) => {
//     const refLabel = so.reference_no || `SO #${so.id}`;
//     const confirmed = await swalConfirmDelete({
//       title: isEn ? "Delete Sales Order?" : "Hapus Sales Order?",
//       text: t("salesOrder.confirmDelete", { ref: refLabel }),
//       isEn,
//     });
//     if (!confirmed) return;

//     try {
//       const res = await api.delete(`/sales/${so.id}`);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(res.data?.message || t("salesOrder.deleteSuccess"), {
//         isEn,
//       });
//     } catch (err) {
//       void swalError(extractApiError(err, t("salesOrder.errAction")), { isEn });
//     }
//   };

//   const handleSubmit = async (
//     e: SyntheticEvent,
//     action: "so" | "quotation"
//   ) => {
//     e.preventDefault();
//     setModalError("");

//     if (!contactId) {
//       const msg = t("salesOrder.errSelectCustomer");
//       setModalError(msg);
//       void swalInfo(msg, { icon: "warning", isEn });
//       return;
//     }

//     if (items.some((row) => !row.product_sku)) {
//       const msg = t("salesOrder.errSelectProduct");
//       setModalError(msg);
//       void swalInfo(msg, { icon: "warning", isEn });
//       return;
//     }

//     const shouldValidateStock = editingSaleId
//       ? !["Penawaran", "Ditolak", "Diretur"].includes(editingStatus)
//       : action === "so";

//     if (shouldValidateStock) {
//       const requestedBySku = new Map<string, number>();
//       for (const row of items) {
//         requestedBySku.set(
//           row.product_sku,
//           (requestedBySku.get(row.product_sku) ?? 0) + Number(row.quantity || 0)
//         );
//       }

//       for (const [sku, reqQty] of requestedBySku.entries()) {
//         const prod = products.find((p) => p.sku === sku);
//         const availableStock = Number(prod?.total_stock ?? 0);
//         const prodName = prod?.name || sku;

//         if (availableStock <= 0) {
//           const msg = t("salesOrder.errOutOfStock", { name: prodName, sku });
//           setModalError(msg);
//           void swalInfo(msg, { icon: "warning", isEn });
//           return;
//         }

//         if (reqQty > availableStock) {
//           const msg = t("salesOrder.errInsufficientStock", {
//             name: prodName,
//             sku,
//             stock: availableStock,
//             qty: reqQty,
//           });
//           setModalError(msg);
//           void swalInfo(msg, { icon: "warning", isEn });
//           return;
//         }
//       }
//     }

//     setSubmitting(true);
//     try {
//       const res = editingSaleId
//         ? await api.put(`/sales/${editingSaleId}`, {
//             contact_id: Number(contactId),
//             date: soDate,
//             due_date: dueDate,
//             items,
//           })
//         : await api.post("/sales", {
//             contact_id: Number(contactId),
//             date: soDate,
//             due_date: dueDate,
//             action,
//             items,
//           });

//       setShowCreateModal(false);
//       setEditingSaleId(null);
//       setModalError("");
//       setContactId("");
//       setItems([
//         { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
//       ]);
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(res.data?.message || t("salesOrder.savedSuccess"), {
//         isEn,
//       });
//     } catch (err) {
//       const errMsg = extractApiError(err, t("salesOrder.errSave"));
//       setModalError(errMsg);
//       void swalError(errMsg, { isEn });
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
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(res.data?.message || t("salesOrder.actionSuccess"), {
//         isEn,
//       });
//     } catch (err) {
//       void swalError(extractApiError(err, t("salesOrder.errAction")), { isEn });
//     }
//   };

//   const handleExportEfaktur = async () => {
//     try {
//       const res = await api.get("/sales/efaktur", { responseType: "blob" });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
//       a.click();
//       window.URL.revokeObjectURL(url);

//       void swalSuccess(
//         isEn
//           ? "e-Faktur CSV file downloaded successfully."
//           : "File CSV e-Faktur Keluaran berhasil diunduh.",
//         { isEn }
//       );
//     } catch (err) {
//       void swalError(extractApiError(err, t("salesOrder.errEfaktur")), {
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
//             <ShoppingBag className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             {t("salesOrder.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesOrder.subtitle")}
//           </p>
//         </div>
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={handleExportEfaktur}
//             className="w-full sm:w-auto bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Download className="w-4 h-4" /> {t("salesOrder.exportEfaktur")}
//           </button>
//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Plus className="w-4 h-4" /> {t("salesOrder.createNew")}
//           </button>
//         </div>
//       </div>

//       {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
//           {/* Filter Rentang Tanggal */}
//           <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
//               <Calendar className="w-4 h-4 text-indigo-500" />
//               {isEn ? "Period:" : "Periode:"}
//             </span>
//             <input
//               type="date"
//               value={startDate}
//               max={endDate || undefined}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               min={startDate || undefined}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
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
//               placeholder={t("salesOrder.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
//                 shown: displayedSales.length,
//                 total: sales.length,
//               })}{" "}
//               {t("salesOrder.docUnit")}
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
//                 {SO_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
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
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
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

//       {/* TABEL SO */}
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
//                   {t("salesOrder.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedSales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesOrder.emptyFiltered")
//                       : t("salesOrder.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedSales.map((so) => (
//                   <tr
//                     key={so.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDate(so.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {so.reference_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-indigo-700 dark:text-indigo-400">
//                       {so.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs max-w-[240px]">
//                       {so.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {so.items[0].product?.name ||
//                               so.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {so.items[0].quantity.toLocaleString("id-ID")}{" "}
//                             {so.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : so.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {so.items.map((item, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {item.product?.name || item.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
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
//                       {so.due_date ? (
//                         <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
//                           {formatDate(so.due_date)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-400 dark:text-slate-500">
//                           -
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(so.total)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {so.status === "Penawaran" && (
//                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <FileText className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusQuotation")}
//                         </span>
//                       )}
//                       {so.status === "Menunggu Persetujuan" && (
//                         <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Clock className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusPending")}
//                         </span>
//                       )}
//                       {so.status === "Pesanan" && (
//                         <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <Check className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusApproved")}
//                         </span>
//                       )}
//                       {so.status === "Ditolak" && (
//                         <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
//                           {t("salesOrder.statusRejected")}
//                         </span>
//                       )}
//                       {so.status === "Diretur" && (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                           <CornerDownLeft className="w-3 h-3" />{" "}
//                           {t("salesOrder.statusReturned")}
//                         </span>
//                       )}
//                       {![
//                         "Penawaran",
//                         "Menunggu Persetujuan",
//                         "Pesanan",
//                         "Ditolak",
//                         "Diretur",
//                       ].includes(so.status) && (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
//                           {so.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex justify-center items-center gap-1.5">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(so)}
//                           className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.viewDetail")}
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(so)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDeleteSale(so)}
//                           className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
//                           title={t("salesOrder.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                         {so.status === "Penawaran" && (
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleQuickAction(
//                                 `/sales/${so.id}/convert`,
//                                 t("salesOrder.confirmConvert"),
//                                 {
//                                   title: isEn
//                                     ? "Convert to Sales Order?"
//                                     : "Konversi ke Sales Order?",
//                                   variant: "primary",
//                                   icon: "question",
//                                 }
//                               )
//                             }
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title={t("salesOrder.convertToSo")}
//                           >
//                             <ArrowRightCircle className="w-4 h-4" />
//                           </button>
//                         )}
//                         {so.status === "Menunggu Persetujuan" && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/approve`,
//                                   t("salesOrder.confirmApprove"),
//                                   {
//                                     title: isEn
//                                       ? "Approve Sales Order?"
//                                       : "Setujui Sales Order?",
//                                     variant: "success",
//                                     icon: "question",
//                                   }
//                                 )
//                               }
//                               className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.approveSo")}
//                             >
//                               <CheckCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleQuickAction(
//                                   `/sales/${so.id}/reject`,
//                                   t("salesOrder.confirmReject"),
//                                   {
//                                     title: isEn
//                                       ? "Reject Sales Order?"
//                                       : "Tolak Sales Order?",
//                                     variant: "danger",
//                                     icon: "warning",
//                                   }
//                                 )
//                               }
//                               className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title={t("salesOrder.rejectSo")}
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
//             totalItems={displayedSales.length}
//             pageSize={pageSize}
//             itemUnit={t("salesOrder.docUnit")}
//             accent="indigo"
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
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("salesOrder.detailTitle")}{" "}
//                 {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setDetailSale(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6 max-h-[75vh] overflow-y-auto">
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.customerLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {detailSale.contact?.name}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
//                     {t("salesOrder.orderDateLabel")}
//                   </p>
//                   <p className="font-bold text-lg text-slate-800 dark:text-white">
//                     {formatDate(detailSale.date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
//                     <tr>
//                       <th className="p-3">{t("salesOrder.colProduct")}</th>
//                       <th className="p-3 text-center">
//                         {t("salesOrder.colQty")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSellPrice")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.discountShort")}
//                       </th>
//                       <th className="p-3 text-right">
//                         {t("salesOrder.colSubtotal")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {detailSale.items.map((item, idx) => (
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
//                         {t("salesOrder.grandTotalSales")}
//                       </th>
//                       <th className="p-3 text-right font-black text-indigo-700 dark:text-indigo-400 text-lg">
//                         {formatRp(detailSale.total)}
//                       </th>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL BUAT / EDIT SO */}
//       {showCreateModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingSaleId
//                   ? `${t("salesOrder.modalEditTitle")} — ${editingRefNo}`
//                   : t("salesOrder.modalCreateTitle")}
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
//                 {modalError && (
//                   <div className="px-4 py-3 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-bold flex items-center justify-between gap-3">
//                     <div className="flex items-center gap-2">
//                       <AlertTriangle className="w-5 h-5 shrink-0 text-red-600 dark:text-red-400" />
//                       <span>{modalError}</span>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => setModalError("")}
//                       className="p-1 hover:opacity-70"
//                     >
//                       <X className="w-4 h-4" />
//                     </button>
//                   </div>
//                 )}

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                   <div className="lg:col-span-2">
//                     <div className="flex items-center justify-between gap-2 mb-1">
//                       <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
//                         {t("salesOrder.selectCustomer")}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={openQuickCustomerModal}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline transition-colors"
//                       >
//                         <UserPlus className="w-3.5 h-3.5" />
//                         {t("salesOrder.quickAddCustomer")}
//                       </button>
//                     </div>
//                     <SearchableContactSelect
//                       contacts={customers}
//                       value={contactId}
//                       onChange={setContactId}
//                       placeholder={t("salesOrder.selectCustomerPlaceholder")}
//                       searchPlaceholder={
//                         isEn
//                           ? "Search customer name..."
//                           : "Cari nama customer..."
//                       }
//                       accentColor="indigo"
//                       isEn={isEn}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.soDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={soDate}
//                       onChange={(e) => handleDateChange(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("salesOrder.dueDays")}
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
//                       {t("salesOrder.colDueDate")}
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
//                       {t("salesOrder.colRefNo")}
//                     </label>
//                     <input
//                       type="text"
//                       value={editingSaleId ? editingRefNo : nextDocNumber}
//                       disabled
//                       className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-bold text-slate-800 dark:text-white">
//                       {t("salesOrder.itemsTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addRow}
//                       className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-4 h-4" /> {t("salesOrder.addRow")}
//                     </button>
//                   </div>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
//                         <tr>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600">
//                             {t("salesOrder.colProduct")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">
//                             {t("salesOrder.colQty")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">
//                             {t("salesOrder.colSellPrice")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">
//                             {t("salesOrder.colDiscount")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">
//                             {t("salesOrder.colTax")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">
//                             {t("salesOrder.colSubtotal")}
//                           </th>
//                           <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {items.map((row, idx) => {
//                           const selectedProd = products.find(
//                             (p) => p.sku === row.product_sku
//                           );
//                           const availStock = Number(
//                             selectedProd?.total_stock ?? 0
//                           );
//                           const isOutOfStock =
//                             Boolean(row.product_sku) && availStock <= 0;
//                           const isOverStock =
//                             Boolean(row.product_sku) &&
//                             availStock > 0 &&
//                             row.quantity > availStock;

//                           return (
//                             <tr
//                               key={idx}
//                               className={
//                                 isOutOfStock || isOverStock
//                                   ? "bg-red-50/50 dark:bg-red-900/15"
//                                   : "hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                               }
//                             >
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <SearchableProductSelect
//                                   products={products}
//                                   value={row.product_sku}
//                                   onChange={(sku: string | number) =>
//                                     updateRow(idx, "product_sku", sku)
//                                   }
//                                   placeholder={t("salesOrder.selectProduct")}
//                                   stockLabel={t("salesOrder.stockLabel")}
//                                   stockEmptyBadge={t(
//                                     "salesOrder.stockEmptyBadge"
//                                   )}
//                                   highlightOutOfStock
//                                   accentColor="indigo"
//                                   isEn={isEn}
//                                 />
//                                 {isOutOfStock && (
//                                   <div className="px-1.5 pb-1 text-[11px] font-bold text-red-600 dark:text-red-400">
//                                     {t("salesOrder.rowOutOfStock")}
//                                   </div>
//                                 )}
//                                 {isOverStock && (
//                                   <div className="px-1.5 pb-1 text-[11px] font-bold text-amber-600 dark:text-amber-400">
//                                     {t("salesOrder.rowInsufficientStock", {
//                                       stock: availStock,
//                                     })}
//                                   </div>
//                                 )}
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={1}
//                                   value={row.quantity}
//                                   onChange={(e) =>
//                                     updateRow(idx, "quantity", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={0}
//                                   value={row.price}
//                                   onChange={(e) =>
//                                     updateRow(idx, "price", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600">
//                                 <input
//                                   type="number"
//                                   min={0}
//                                   value={row.discount}
//                                   onChange={(e) =>
//                                     updateRow(idx, "discount", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
//                                 />
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
//                                 <select
//                                   value={row.tax_rate}
//                                   onChange={(e) =>
//                                     updateRow(idx, "tax_rate", e.target.value)
//                                   }
//                                   className="w-full p-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-transparent dark:bg-slate-800 text-center outline-none"
//                                 >
//                                   <option value={0}>0%</option>
//                                   <option value={11}>11%</option>
//                                   <option value={12}>12%</option>
//                                 </select>
//                               </td>
//                               <td className="p-2 border border-slate-300 dark:border-slate-600 text-right text-sm font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-white">
//                                 {formatRp(calcRowSubtotal(row))}
//                               </td>
//                               <td className="p-1 border border-slate-300 dark:border-slate-600 text-center bg-red-50 dark:bg-red-900/20">
//                                 <button
//                                   type="button"
//                                   onClick={() => removeRow(idx)}
//                                   disabled={items.length === 1}
//                                   className="text-red-500 dark:text-red-400 disabled:opacity-30"
//                                 >
//                                   <Trash2 className="w-4 h-4 mx-auto" />
//                                 </button>
//                               </td>
//                             </tr>
//                           );
//                         })}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className="mt-4 text-right text-lg font-bold text-indigo-700 dark:text-indigo-400 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
//                     {t("salesOrder.grandTotal")} {formatRp(grandTotal)}
//                   </div>
//                 </div>
//               </div>
//               <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowCreateModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 {editingSaleId ? (
//                   <button
//                     type="button"
//                     disabled={submitting}
//                     onClick={(e) => handleSubmit(e, "so")}
//                     className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                   >
//                     <Check className="w-4 h-4" />{" "}
//                     {submitting
//                       ? t("salesOrder.saving")
//                       : t("salesOrder.saveEditBtn")}
//                   </button>
//                 ) : (
//                   <>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "quotation")}
//                       className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
//                     >
//                       {t("salesOrder.saveDraft")}
//                     </button>
//                     <button
//                       type="button"
//                       disabled={submitting}
//                       onClick={(e) => handleSubmit(e, "so")}
//                       className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
//                     >
//                       <Check className="w-4 h-4" />{" "}
//                       {submitting
//                         ? t("salesOrder.saving")
//                         : t("salesOrder.saveSo")}
//                     </button>
//                   </>
//                 )}
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* POP-UP SHORTCUT TAMBAH CUSTOMER BARU */}
//       {showQuickCustomerModal && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickCustomerModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//               <div className="flex items-center gap-2">
//                 <UserPlus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
//                 <h4 className="text-base font-bold text-slate-800 dark:text-white">
//                   {t("salesOrder.quickCustomerTitle")}
//                 </h4>
//                 <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
//                   Customer
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickCustomerModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickCustomerSubmit} className="p-5 space-y-4">
//               {quickCustError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {quickCustError}
//                 </div>
//               )}

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("salesOrder.quickCustomerName")} *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   autoFocus
//                   maxLength={150}
//                   value={quickCustName}
//                   onChange={(e) => setQuickCustName(e.target.value)}
//                   placeholder={t("salesOrder.quickCustomerNamePh")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500"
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
//                     value={quickCustPhone}
//                     onChange={(e) => setQuickCustPhone(e.target.value)}
//                     placeholder="08..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("contacts.quickEmail")}
//                   </label>
//                   <input
//                     type="email"
//                     maxLength={100}
//                     value={quickCustEmail}
//                     onChange={(e) => setQuickCustEmail(e.target.value)}
//                     placeholder="customer@email.com"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("contacts.quickAddress")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={quickCustAddress}
//                   onChange={(e) => setQuickCustAddress(e.target.value)}
//                   placeholder={t("contacts.addressPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickCustomerModal(false)}
//                   className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("salesOrder.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQuickCust}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
//                 >
//                   <Check className="w-4 h-4" />
//                   {savingQuickCust
//                     ? t("salesOrder.saving")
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

// src/pages/SalesOrderPage.tsx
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
  ShoppingBag,
  Download,
  Printer,
  ChevronDown,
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
  CornerDownLeft,
  Search,
  RotateCcw,
  AlertTriangle,
  Edit,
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
  sell_price: number;
  total_stock?: number;
};

type CustomerOption = { id: number; name: string };

type SaleItemRow = {
  id?: number;
  product_sku: string;
  quantity: number;
  price: number;
  discount: number;
  tax_rate: number;
  sub_total?: number;
  product?: { name: string; unit?: string };
};

type SaleDoc = {
  id: number;
  date: string;
  due_date?: string | null;
  reference_no?: string | null;
  contact_id?: number;
  total: number;
  paid_amount?: number;
  status: string;
  payment_status?: string;
  delivery_status?: string;
  notes?: string | null;
  contact?: { name: string };
  items: SaleItemRow[];
};

type SalesOrderCache = {
  sales: SaleDoc[];
  customers: CustomerOption[];
  products: ProductOption[];
  nextDocNumber: string;
};

type SoTextCol = "reference_no" | "customer" | "product" | "status";
type SoSortCol = SoTextCol | "date" | "due_date" | "total";

const SO_TEXT_COLS: readonly SoTextCol[] = [
  "reference_no",
  "customer",
  "product",
  "status",
];

const CACHE_KEY = "bmp_sales_orders_v1";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;
const todayStr = () => new Date().toISOString().split("T")[0];

const getItemsSummary = (items: SaleItemRow[]) =>
  items
    .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
    .join(", ");

const getFirstProductName = (items: SaleItemRow[]) =>
  items[0]?.product?.name || items[0]?.product_sku || "";

export default function SalesOrderPage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string | null) =>
      s ? new Date(s).toLocaleDateString(dateLocale) : "-",
    [dateLocale]
  );

  const getStatusLabel = useCallback(
    (status: string) => {
      if (status === "Penawaran") return t("salesOrder.statusQuotation");
      if (status === "Menunggu Persetujuan") return t("salesOrder.statusPending");
      if (status === "Pesanan") return t("salesOrder.statusApproved");
      if (status === "Ditolak") return t("salesOrder.statusRejected");
      if (status === "Diretur") return t("salesOrder.statusReturned");
      return status;
    },
    [t]
  );

  const colLabels = useMemo<Record<SoSortCol, string>>(
    () => ({
      date: t("salesOrder.colDate"),
      reference_no: t("salesOrder.colRefNo"),
      customer: t("salesOrder.colCustomer"),
      product: t("salesOrder.colProduct"),
      due_date: t("salesOrder.colDueDate"),
      total: t("salesOrder.colTotal"),
      status: t("salesOrder.colStatus"),
    }),
    [t]
  );

  const initialCacheRef = useRef<SalesOrderCache | null>(
    readSwrCache<SalesOrderCache>(CACHE_KEY)
  );

  const [sales, setSales] = useState<SaleDoc[]>(
    () => initialCacheRef.current?.sales ?? []
  );
  const [customers, setCustomers] = useState<CustomerOption[]>(
    () => initialCacheRef.current?.customers ?? []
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
  const [modalError, setModalError] = useState("");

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
  } = useTableColumnControls<SoTextCol, SoSortCol>(SO_TEXT_COLS);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingSaleId, setEditingSaleId] = useState<number | null>(null);
  const [editingRefNo, setEditingRefNo] = useState("");
  const [editingStatus, setEditingStatus] = useState("");
  const [detailSale, setDetailSale] = useState<SaleDoc | null>(null);

  const [showQuickCustomerModal, setShowQuickCustomerModal] = useState(false);
  const [quickCustName, setQuickCustName] = useState("");
  const [quickCustPhone, setQuickCustPhone] = useState("");
  const [quickCustEmail, setQuickCustEmail] = useState("");
  const [quickCustAddress, setQuickCustAddress] = useState("");
  const [savingQuickCust, setSavingQuickCust] = useState(false);
  const [quickCustError, setQuickCustError] = useState("");

  const [contactId, setContactId] = useState("");
  const [soDate, setSoDate] = useState(todayStr());
  const [dueDays, setDueDays] = useState(0);
  const [dueDate, setDueDate] = useState(todayStr());
  const [items, setItems] = useState<SaleItemRow[]>([
    { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
  ]);

  const fetchData = useCallback(
    async (forceRefresh = false): Promise<SalesOrderCache | null> => {
      try {
        const res = await api.get("/sales", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: SalesOrderCache = {
          sales: d?.sales ?? [],
          customers: d?.customers ?? [],
          products: d?.products ?? [],
          nextDocNumber: d?.nextDocNumber ?? "",
        };
        setSales(fresh.sales);
        setCustomers(fresh.customers);
        setProducts(fresh.products);
        setNextDocNumber(fresh.nextDocNumber);
        writeSwrCache(CACHE_KEY, fresh);
        return fresh;
      } catch (err) {
        void swalError(extractApiError(err, t("salesOrder.errLoad")), { isEn });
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

  const openQuickCustomerModal = () => {
    setQuickCustName("");
    setQuickCustPhone("");
    setQuickCustEmail("");
    setQuickCustAddress("");
    setQuickCustError("");
    setShowQuickCustomerModal(true);
  };

  const handleQuickCustomerSubmit = async (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const trimmedName = quickCustName.trim();
    if (!trimmedName) return;

    setSavingQuickCust(true);
    setQuickCustError("");
    try {
      const res = await api.post("/contacts", {
        name: trimmedName,
        type: "Customer",
        phone: quickCustPhone.trim() || null,
        email: quickCustEmail.trim() || null,
        address: quickCustAddress.trim() || null,
      });
      const created = res.data?.data as { id?: number; name?: string } | undefined;

      clearSwrCacheByPrefix("bmp_contacts_");
      clearSwrCacheByPrefix("bmp_sales_");

      if (created?.id) {
        const newOption: CustomerOption = {
          id: Number(created.id),
          name: created.name || trimmedName,
        };
        setCustomers((prev) =>
          [...prev.filter((c) => c.id !== newOption.id), newOption].sort(
            (a, b) => compareStringsId(a.name, b.name)
          )
        );
        setContactId(String(newOption.id));
      }

      const fresh = await fetchData(true);
      if (!created?.id && fresh) {
        const matched = fresh.customers.find(
          (c) => c.name.toLowerCase() === trimmedName.toLowerCase()
        );
        if (matched) setContactId(String(matched.id));
      }

      setShowQuickCustomerModal(false);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(
        t("salesOrder.quickCustomerSuccess", { name: trimmedName }),
        { isEn }
      );
    } catch (err) {
      const errMsg = extractApiError(err, t("contacts.errSave"));
      setQuickCustError(errMsg);
      void swalError(errMsg, { isEn });
    } finally {
      setSavingQuickCust(false);
    }
  };

  const extractTextCol = useCallback(
    (so: SaleDoc, col: SoTextCol): string => {
      switch (col) {
        case "reference_no":
          return so.reference_no || "";
        case "customer":
          return so.contact?.name || "";
        case "product":
          return getFirstProductName(so.items);
        case "status":
          return getStatusLabel(so.status || "");
      }
    },
    [getStatusLabel]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(sales, SO_TEXT_COLS, extractTextCol),
    [sales, extractTextCol]
  );

  const displayedSales = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = sales.filter((so) => {
      const docDate = (so.date || "").slice(0, 10);
      if (startDate && (!docDate || docDate < startDate)) return false;
      if (endDate && (!docDate || docDate > endDate)) return false;

      const statusDisplay = getStatusLabel(so.status || "");

      if (q !== "") {
        const haystack = [
          so.reference_no || "",
          so.contact?.name || "",
          so.status || "",
          statusDisplay,
          formatDate(so.date),
          formatDate(so.due_date),
          getItemsSummary(so.items),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(so.reference_no, columnFilters.reference_no))
        return false;
      if (!matchesTextColumnFilter(so.contact?.name, columnFilters.customer))
        return false;
      if (!matchesTextColumnFilter(statusDisplay, columnFilters.status))
        return false;

      const prodFilter = columnFilters.product;
      if (prodFilter.text.trim() || prodFilter.firstLetter) {
        const allNames = getItemsSummary(so.items).toLowerCase();
        if (
          prodFilter.text.trim() &&
          !allNames.includes(prodFilter.text.trim().toLowerCase())
        ) {
          return false;
        }
        if (
          prodFilter.firstLetter &&
          !matchesTextColumnFilter(getFirstProductName(so.items), {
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
      if (key === "total") cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
      else if (key === "date") cmp = compareDateStrings(a.date, b.date);
      else if (key === "due_date")
        cmp = compareDateStrings(a.due_date, b.due_date);
      else cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    sales,
    search,
    startDate,
    endDate,
    columnFilters,
    sortConfig,
    extractTextCol,
    formatDate,
    getStatusLabel,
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

  const totalPages = Math.max(1, Math.ceil(displayedSales.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const paginatedSales = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return displayedSales.slice(start, start + pageSize);
  }, [displayedSales, safePage, pageSize]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    tableTopRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleExportData = (format: "excel" | "pdf") => {
    if (displayedSales.length === 0) {
      void swalInfo(
        isEn ? "No Sales Order data to export." : "Tidak ada data Sales Order untuk diekspor.",
        { icon: "warning", isEn }
      );
      return;
    }

    const totalSum = displayedSales.reduce(
      (sum, so) => sum + Number(so.total ?? 0),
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
        ? "SALES ORDER LIST REPORT"
        : "LAPORAN DAFTAR PENAWARAN & PESANAN PENJUALAN (SALES ORDER)",
      filenamePrefix: "Sales_Order",
      periodLabel,
      printDate,
      lang: (isEn ? "en" : "id") as "id" | "en",
      accentColor: "#4338ca",
      orientation: "landscape" as const,
      isFiltered: hasAnyFilterOrSort,
      filteredNote: isEn
        ? `Exported ${displayedSales.length} of ${sales.length} documents based on active filters.`
        : `Mengekspor ${displayedSales.length} dari ${sales.length} dokumen sesuai filter aktif.`,
      emptyText: t("salesOrder.empty"),
      columns: [
        { header: "No.", width: "36px", align: "center" as const },
        { header: colLabels.date, width: "90px", align: "center" as const },
        { header: colLabels.reference_no, width: "130px", align: "center" as const },
        { header: colLabels.customer, width: "155px", align: "left" as const },
        { header: colLabels.product, align: "left" as const },
        { header: colLabels.due_date, width: "90px", align: "center" as const },
        { header: colLabels.status, width: "110px", align: "center" as const },
        { header: colLabels.total, width: "125px", align: "right" as const },
      ],
      rows: displayedSales.map((so, idx) => {
        const itemsHtml =
          so.items.length > 0
            ? so.items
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
          { text: formatDate(so.date), align: "center" as const, nowrap: true },
          {
            text: so.reference_no || `SO #${so.id}`,
            align: "center" as const,
            bold: true,
            mono: true,
            asText: true,
          },
          { text: so.contact?.name || "-", bold: true },
          { html: itemsHtml },
          { text: formatDate(so.due_date), align: "center" as const, nowrap: true },
          { text: getStatusLabel(so.status || ""), align: "center" as const, bold: true },
          {
            text: formatRp(so.total),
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
            ? `GRAND TOTAL (${displayedSales.length} Documents)`
            : `TOTAL KESELURUHAN (${displayedSales.length} Dokumen)`,
          align: "right" as const,
        },
        { colSpan: 1, text: formatRp(totalSum), align: "right" as const },
      ],
    };

    if (format === "excel") {
      exportTableToExcel(config);
      void swalSuccess(
        isEn
          ? "Sales Order Excel file downloaded."
          : "File Excel Sales Order berhasil diunduh.",
        { isEn }
      );
    } else {
      exportTableToPdf(config);
    }
  };

  const handleDateChange = (newDate: string) => {
    setSoDate(newDate);
    if (newDate) {
      const d = new Date(newDate);
      d.setDate(d.getDate() + dueDays);
      setDueDate(d.toISOString().split("T")[0]);
    }
  };

  const handleDueDaysChange = (days: number) => {
    const safeDays = Math.max(0, Number.isNaN(days) ? 0 : days);
    setDueDays(safeDays);
    if (soDate) {
      const d = new Date(soDate);
      d.setDate(d.getDate() + safeDays);
      setDueDate(d.toISOString().split("T")[0]);
    }
  };

  const handleDueDateChange = (newDue: string) => {
    setDueDate(newDue);
    if (soDate && newDue) {
      const diff = Math.round(
        (new Date(newDue).getTime() - new Date(soDate).getTime()) /
          (1000 * 60 * 60 * 24)
      );
      setDueDays(diff >= 0 ? diff : 0);
    }
  };

  const addRow = () => {
    setModalError("");
    setItems((prev) => [
      ...prev,
      { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
    ]);
  };

  const removeRow = (idx: number) => {
    setModalError("");
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateRow = (
    idx: number,
    field: keyof SaleItemRow,
    value: string | number
  ) => {
    setModalError("");
    setItems((prev) =>
      prev.map((row, i) => {
        if (i !== idx) return row;
        if (field === "product_sku") {
          const found = products.find((p) => p.sku === value);
          return {
            ...row,
            product_sku: String(value),
            price: found ? Number(found.sell_price) : 0,
          };
        }
        return { ...row, [field]: Number(value) || 0 };
      })
    );
  };

  const calcRowSubtotal = (row: SaleItemRow) => {
    const bruto = row.quantity * row.price;
    const disc = Math.min(bruto, row.discount);
    const dpp = bruto - disc;
    return dpp + dpp * (row.tax_rate / 100);
  };

  const grandTotal = items.reduce((sum, r) => sum + calcRowSubtotal(r), 0);

  const openCreateModal = () => {
    setEditingSaleId(null);
    setEditingRefNo("");
    setEditingStatus("");
    setContactId("");
    setSoDate(todayStr());
    setDueDays(0);
    setDueDate(todayStr());
    setItems([
      { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
    ]);
    setModalError("");
    setShowCreateModal(true);
  };

  const openEditModal = (so: SaleDoc) => {
    const startStr = so.date ? so.date.split("T")[0] : todayStr();
    const dueStr = so.due_date ? so.due_date.split("T")[0] : startStr;
    const diff = Math.round(
      (new Date(dueStr).getTime() - new Date(startStr).getTime()) /
        (1000 * 60 * 60 * 24)
    );

    setEditingSaleId(so.id);
    setEditingRefNo(so.reference_no || `SO #${so.id}`);
    setEditingStatus(so.status);
    setContactId(so.contact_id ? String(so.contact_id) : "");
    setSoDate(startStr);
    setDueDate(dueStr);
    setDueDays(diff >= 0 ? diff : 0);
    setItems(
      so.items.length > 0
        ? so.items.map((it) => ({
            product_sku: it.product_sku,
            quantity: Number(it.quantity) || 1,
            price: Number(it.price) || 0,
            discount: Number(it.discount) || 0,
            tax_rate: Number(it.tax_rate ?? 0),
          }))
        : [{ product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 }]
    );
    setModalError("");
    setShowCreateModal(true);
  };

  const handleDeleteSale = async (so: SaleDoc) => {
    const refLabel = so.reference_no || `SO #${so.id}`;
    const confirmed = await swalConfirmDelete({
      title: isEn ? "Delete Sales Order?" : "Hapus Sales Order?",
      text: t("salesOrder.confirmDelete", { ref: refLabel }),
      isEn,
    });
    if (!confirmed) return;

    try {
      const res = await api.delete(`/sales/${so.id}`);
      clearSwrCacheByPrefix("bmp_sales_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(res.data?.message || t("salesOrder.deleteSuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("salesOrder.errAction")), { isEn });
    }
  };

  const handleSubmit = async (
    e: SyntheticEvent,
    action: "so" | "quotation"
  ) => {
    e.preventDefault();
    setModalError("");

    if (!contactId) {
      const msg = t("salesOrder.errSelectCustomer");
      setModalError(msg);
      void swalInfo(msg, { icon: "warning", isEn });
      return;
    }

    if (items.some((row) => !row.product_sku)) {
      const msg = t("salesOrder.errSelectProduct");
      setModalError(msg);
      void swalInfo(msg, { icon: "warning", isEn });
      return;
    }

    const shouldValidateStock = editingSaleId
      ? !["Penawaran", "Ditolak", "Diretur"].includes(editingStatus)
      : action === "so";

    if (shouldValidateStock) {
      const requestedBySku = new Map<string, number>();
      for (const row of items) {
        requestedBySku.set(
          row.product_sku,
          (requestedBySku.get(row.product_sku) ?? 0) + Number(row.quantity || 0)
        );
      }

      for (const [sku, reqQty] of requestedBySku.entries()) {
        const prod = products.find((p) => p.sku === sku);
        const availableStock = Number(prod?.total_stock ?? 0);
        const prodName = prod?.name || sku;

        if (availableStock <= 0) {
          const msg = t("salesOrder.errOutOfStock", { name: prodName, sku });
          setModalError(msg);
          void swalInfo(msg, { icon: "warning", isEn });
          return;
        }
        if (reqQty > availableStock) {
          const msg = t("salesOrder.errInsufficientStock", {
            name: prodName,
            sku,
            stock: availableStock,
            qty: reqQty,
          });
          setModalError(msg);
          void swalInfo(msg, { icon: "warning", isEn });
          return;
        }
      }
    }

    setSubmitting(true);
    try {
      const res = editingSaleId
        ? await api.put(`/sales/${editingSaleId}`, {
            contact_id: Number(contactId),
            date: soDate,
            due_date: dueDate,
            items,
          })
        : await api.post("/sales", {
            contact_id: Number(contactId),
            date: soDate,
            due_date: dueDate,
            action,
            items,
          });

      setShowCreateModal(false);
      setEditingSaleId(null);
      setModalError("");
      setContactId("");
      setItems([
        { product_sku: "", quantity: 1, price: 0, discount: 0, tax_rate: 0 },
      ]);
      clearSwrCacheByPrefix("bmp_sales_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(res.data?.message || t("salesOrder.savedSuccess"), {
        isEn,
      });
    } catch (err) {
      const errMsg = extractApiError(err, t("salesOrder.errSave"));
      setModalError(errMsg);
      void swalError(errMsg, { isEn });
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
      clearSwrCacheByPrefix("bmp_sales_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
      void swalSuccess(res.data?.message || t("salesOrder.actionSuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("salesOrder.errAction")), { isEn });
    }
  };

  const handleExportEfaktur = async () => {
    try {
      const res = await api.get("/sales/efaktur", { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `eFaktur_Keluaran_${todayStr()}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      void swalSuccess(
        isEn
          ? "e-Faktur CSV file downloaded successfully."
          : "File CSV e-Faktur Keluaran berhasil diunduh.",
        { isEn }
      );
    } catch (err) {
      void swalError(extractApiError(err, t("salesOrder.errEfaktur")), { isEn });
    }
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
            <ShoppingBag className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
            {t("salesOrder.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
            {t("salesOrder.subtitle")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* DROPDOWN EKSPOR EXCEL / PDF */}
          <div className="relative group z-20 flex-1 sm:flex-none">
            <button
              type="button"
              disabled={loading || displayedSales.length === 0}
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
                  <Printer className="w-4 h-4 text-indigo-600" />
                  {isEn ? "Print / Save PDF" : "Cetak / Simpan PDF"}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleExportEfaktur}
            className="flex-1 sm:flex-none bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" /> {t("salesOrder.exportEfaktur")}
          </button>
          <button
            type="button"
            onClick={openCreateModal}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" /> {t("salesOrder.createNew")}
          </button>
        </div>
      </div>

      {/* LIVE SEARCH 0ms + FILTER RENTANG TANGGAL + CHIP FILTER */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 whitespace-nowrap">
              <Calendar className="w-4 h-4 text-indigo-500" />
              {isEn ? "Period:" : "Periode:"}
            </span>
            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
            />
            <span className="text-slate-400 font-bold">-</span>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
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
              placeholder={t("salesOrder.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
                shown: displayedSales.length,
                total: sales.length,
              })}{" "}
              {t("salesOrder.docUnit")}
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
                {SO_TEXT_COLS.map((col) => {
                  const f = columnFilters[col];
                  if (!f.text.trim() && !f.firstLetter) return null;
                  return (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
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
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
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

      {/* TABEL SO */}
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
                  {t("salesOrder.colAction")}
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
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1" />
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
                    </td>
                    <td className="p-4"><div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24" /></td>
                    <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" /></td>
                    <td className="p-4"><div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" /></td>
                    <td className="p-4"><div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" /></td>
                  </tr>
                ))
              ) : displayedSales.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-10 text-center text-slate-500 dark:text-slate-400">
                    {hasAnyFilterOrSort ? t("salesOrder.emptyFiltered") : t("salesOrder.empty")}
                  </td>
                </tr>
              ) : (
                paginatedSales.map((so) => (
                  <tr
                    key={so.id}
                    className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
                      {formatDate(so.date)}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                      {so.reference_no || "-"}
                    </td>
                    <td className="p-4 text-sm font-medium text-indigo-700 dark:text-indigo-400">
                      {so.contact?.name || "-"}
                    </td>
                    <td className="p-4 text-xs max-w-[240px]">
                      {so.items.length === 1 ? (
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {so.items[0].product?.name || so.items[0].product_sku}
                          </div>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {so.items[0].quantity.toLocaleString("id-ID")}{" "}
                            {so.items[0].product?.unit || "Unit"}
                          </span>
                        </div>
                      ) : so.items.length > 1 ? (
                        <ul className="space-y-1">
                          {so.items.map((item, i) => (
                            <li
                              key={i}
                              className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600/50"
                            >
                              <span className="truncate text-slate-700 dark:text-slate-200">
                                &bull; {item.product?.name || item.product_sku}
                              </span>
                              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                                {item.quantity.toLocaleString("id-ID")} {item.product?.unit || ""}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="p-4 text-sm">
                      {so.due_date ? (
                        <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-600">
                          {formatDate(so.due_date)}
                        </span>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500">-</span>
                      )}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
                      {formatRp(so.total)}
                    </td>
                    <td className="p-4 text-center">
                      {so.status === "Penawaran" && (
                        <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                          <FileText className="w-3 h-3" /> {t("salesOrder.statusQuotation")}
                        </span>
                      )}
                      {so.status === "Menunggu Persetujuan" && (
                        <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                          <Clock className="w-3 h-3" /> {t("salesOrder.statusPending")}
                        </span>
                      )}
                      {so.status === "Pesanan" && (
                        <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                          <Check className="w-3 h-3" /> {t("salesOrder.statusApproved")}
                        </span>
                      )}
                      {so.status === "Ditolak" && (
                        <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-bold line-through whitespace-nowrap">
                          {t("salesOrder.statusRejected")}
                        </span>
                      )}
                      {so.status === "Diretur" && (
                        <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                          <CornerDownLeft className="w-3 h-3" /> {t("salesOrder.statusReturned")}
                        </span>
                      )}
                      {![
                        "Penawaran",
                        "Menunggu Persetujuan",
                        "Pesanan",
                        "Ditolak",
                        "Diretur",
                      ].includes(so.status) && (
                        <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold whitespace-nowrap">
                          {so.status}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setDetailSale(so)}
                          className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
                          title={t("salesOrder.viewDetail")}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(so)}
                          className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                          title={t("salesOrder.editTitle")}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSale(so)}
                          className="text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-2 rounded-lg transition-colors"
                          title={t("salesOrder.deleteTitle")}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        {so.status === "Penawaran" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleQuickAction(
                                `/sales/${so.id}/convert`,
                                t("salesOrder.confirmConvert"),
                                {
                                  title: isEn
                                    ? "Convert to Sales Order?"
                                    : "Konversi ke Sales Order?",
                                  variant: "primary",
                                  icon: "question",
                                }
                              )
                            }
                            className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
                            title={t("salesOrder.convertToSo")}
                          >
                            <ArrowRightCircle className="w-4 h-4" />
                          </button>
                        )}
                        {so.status === "Menunggu Persetujuan" && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                handleQuickAction(
                                  `/sales/${so.id}/approve`,
                                  t("salesOrder.confirmApprove"),
                                  {
                                    title: isEn
                                      ? "Approve Sales Order?"
                                      : "Setujui Sales Order?",
                                    variant: "success",
                                    icon: "question",
                                  }
                                )
                              }
                              className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-lg transition-colors"
                              title={t("salesOrder.approveSo")}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleQuickAction(
                                  `/sales/${so.id}/reject`,
                                  t("salesOrder.confirmReject"),
                                  {
                                    title: isEn
                                      ? "Reject Sales Order?"
                                      : "Tolak Sales Order?",
                                    variant: "danger",
                                    icon: "warning",
                                  }
                                )
                              }
                              className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                              title={t("salesOrder.rejectSo")}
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
            totalItems={displayedSales.length}
            pageSize={pageSize}
            itemUnit={t("salesOrder.docUnit")}
            accent="indigo"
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

      {/* MODAL DETAIL */}
      {detailSale && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setDetailSale(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {t("salesOrder.detailTitle")}{" "}
                {detailSale.reference_no || `#${detailSale.id}`}
              </h3>
              <button
                type="button"
                onClick={() => setDetailSale(null)}
                className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                    {t("salesOrder.customerLabel")}
                  </p>
                  <p className="font-bold text-lg text-slate-800 dark:text-white">
                    {detailSale.contact?.name}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                    {t("salesOrder.orderDateLabel")}
                  </p>
                  <p className="font-bold text-lg text-slate-800 dark:text-white">
                    {formatDate(detailSale.date)}
                  </p>
                </div>
              </div>
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm">
                    <tr>
                      <th className="p-3">{t("salesOrder.colProduct")}</th>
                      <th className="p-3 text-center">{t("salesOrder.colQty")}</th>
                      <th className="p-3 text-right">{t("salesOrder.colSellPrice")}</th>
                      <th className="p-3 text-right">{t("salesOrder.discountShort")}</th>
                      <th className="p-3 text-right">{t("salesOrder.colSubtotal")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailSale.items.map((item, idx) => (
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
                          {item.discount > 0 ? `-${formatRp(item.discount)}` : "-"}
                        </td>
                        <td className="p-3 text-right font-bold text-slate-800 dark:text-white">
                          {formatRp(item.sub_total ?? calcRowSubtotal(item))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700">
                    <tr>
                      <th colSpan={4} className="p-3 text-right uppercase text-slate-600 dark:text-slate-300">
                        {t("salesOrder.grandTotalSales")}
                      </th>
                      <th className="p-3 text-right font-black text-indigo-700 dark:text-indigo-400 text-lg">
                        {formatRp(detailSale.total)}
                      </th>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL BUAT / EDIT SO */}
      {showCreateModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 dark:border-indigo-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {editingSaleId
                  ? `${t("salesOrder.modalEditTitle")} — ${editingRefNo}`
                  : t("salesOrder.modalCreateTitle")}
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
                {modalError && (
                  <div className="px-4 py-3 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-bold flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 shrink-0 text-red-600 dark:text-red-400" />
                      <span>{modalError}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModalError("")}
                      className="p-1 hover:opacity-70"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                  <div className="lg:col-span-2">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {t("salesOrder.selectCustomer")}
                      </label>
                      <button
                        type="button"
                        onClick={openQuickCustomerModal}
                        className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline transition-colors"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        {t("salesOrder.quickAddCustomer")}
                      </button>
                    </div>
                    <SearchableContactSelect
                      contacts={customers}
                      value={contactId}
                      onChange={setContactId}
                      placeholder={t("salesOrder.selectCustomerPlaceholder")}
                      searchPlaceholder={
                        isEn ? "Search customer name..." : "Cari nama customer..."
                      }
                      accentColor="indigo"
                      isEn={isEn}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("salesOrder.soDate")}
                    </label>
                    <input
                      type="date"
                      required
                      value={soDate}
                      onChange={(e) => handleDateChange(e.target.value)}
                      className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-white dark:[color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("salesOrder.dueDays")}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={dueDays}
                      onChange={(e) => handleDueDaysChange(Number(e.target.value))}
                      className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-bold text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("salesOrder.colDueDate")}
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
                      {t("salesOrder.colRefNo")}
                    </label>
                    <input
                      type="text"
                      value={editingSaleId ? editingRefNo : nextDocNumber}
                      disabled
                      className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-slate-100 dark:bg-slate-600 text-slate-500 dark:text-slate-300 font-bold text-center cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-bold text-slate-800 dark:text-white">
                      {t("salesOrder.itemsTitle")}
                    </h4>
                    <button
                      type="button"
                      onClick={addRow}
                      className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> {t("salesOrder.addRow")}
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse border border-slate-300 dark:border-slate-600 min-w-[750px]">
                      <thead className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm">
                        <tr>
                          <th className="p-2 border border-slate-300 dark:border-slate-600">{t("salesOrder.colProduct")}</th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-20">{t("salesOrder.colQty")}</th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-32">{t("salesOrder.colSellPrice")}</th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-28">{t("salesOrder.colDiscount")}</th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-20 text-center">{t("salesOrder.colTax")}</th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-32 text-right">{t("salesOrder.colSubtotal")}</th>
                          <th className="p-2 border border-slate-300 dark:border-slate-600 w-10" />
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((row, idx) => {
                          const selectedProd = products.find(
                            (p) => p.sku === row.product_sku
                          );
                          const availStock = Number(selectedProd?.total_stock ?? 0);
                          const isOutOfStock = Boolean(row.product_sku) && availStock <= 0;
                          const isOverStock =
                            Boolean(row.product_sku) &&
                            availStock > 0 &&
                            row.quantity > availStock;

                          return (
                            <tr
                              key={idx}
                              className={
                                isOutOfStock || isOverStock
                                  ? "bg-red-50/50 dark:bg-red-900/15"
                                  : "hover:bg-slate-50 dark:hover:bg-slate-700/30"
                              }
                            >
                              <td className="p-1 border border-slate-300 dark:border-slate-600">
                                <SearchableProductSelect
                                  products={products}
                                  value={row.product_sku}
                                  onChange={(sku: string | number) =>
                                    updateRow(idx, "product_sku", sku)
                                  }
                                  placeholder={t("salesOrder.selectProduct")}
                                  stockLabel={t("salesOrder.stockLabel")}
                                  stockEmptyBadge={t("salesOrder.stockEmptyBadge")}
                                  highlightOutOfStock
                                  accentColor="indigo"
                                  isEn={isEn}
                                />
                                {isOutOfStock && (
                                  <div className="px-1.5 pb-1 text-[11px] font-bold text-red-600 dark:text-red-400">
                                    {t("salesOrder.rowOutOfStock")}
                                  </div>
                                )}
                                {isOverStock && (
                                  <div className="px-1.5 pb-1 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                                    {t("salesOrder.rowInsufficientStock", {
                                      stock: availStock,
                                    })}
                                  </div>
                                )}
                              </td>
                              <td className="p-1 border border-slate-300 dark:border-slate-600">
                                <input
                                  type="number"
                                  min={1}
                                  value={row.quantity}
                                  onChange={(e) => updateRow(idx, "quantity", e.target.value)}
                                  className="w-full p-1.5 text-sm text-center font-bold bg-transparent text-slate-800 dark:text-slate-200 outline-none"
                                />
                              </td>
                              <td className="p-1 border border-slate-300 dark:border-slate-600">
                                <input
                                  type="number"
                                  min={0}
                                  value={row.price}
                                  onChange={(e) => updateRow(idx, "price", e.target.value)}
                                  className="w-full p-1.5 text-sm text-right bg-transparent text-slate-800 dark:text-slate-200 outline-none"
                                />
                              </td>
                              <td className="p-1 border border-slate-300 dark:border-slate-600">
                                <input
                                  type="number"
                                  min={0}
                                  value={row.discount}
                                  onChange={(e) => updateRow(idx, "discount", e.target.value)}
                                  className="w-full p-1.5 text-sm text-right bg-transparent text-rose-600 dark:text-rose-400 outline-none"
                                />
                              </td>
                              <td className="p-1 border border-slate-300 dark:border-slate-600 text-center">
                                <select
                                  value={row.tax_rate}
                                  onChange={(e) => updateRow(idx, "tax_rate", e.target.value)}
                                  className="w-full p-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-transparent dark:bg-slate-800 text-center outline-none"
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
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 text-right text-lg font-bold text-indigo-700 dark:text-indigo-400 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
                    {t("salesOrder.grandTotal")} {formatRp(grandTotal)}
                  </div>
                </div>
              </div>
              <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("salesOrder.cancel")}
                </button>
                {editingSaleId ? (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={(e) => handleSubmit(e, "so")}
                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                  >
                    <Check className="w-4 h-4" />{" "}
                    {submitting ? t("salesOrder.saving") : t("salesOrder.saveEditBtn")}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={(e) => handleSubmit(e, "quotation")}
                      className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-60 px-5 py-2.5 rounded-lg font-bold transition-colors"
                    >
                      {t("salesOrder.saveDraft")}
                    </button>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={(e) => handleSubmit(e, "so")}
                      className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                    >
                      <Check className="w-4 h-4" />{" "}
                      {submitting ? t("salesOrder.saving") : t("salesOrder.saveSo")}
                    </button>
                  </>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* POP-UP SHORTCUT TAMBAH CUSTOMER BARU */}
      {showQuickCustomerModal && (
        <div
          className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
          onClick={() => setShowQuickCustomerModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-indigo-600 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h4 className="text-base font-bold text-slate-800 dark:text-white">
                  {t("salesOrder.quickCustomerTitle")}
                </h4>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
                  Customer
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowQuickCustomerModal(false)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleQuickCustomerSubmit} className="p-5 space-y-4">
              {quickCustError && (
                <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
                  {quickCustError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t("salesOrder.quickCustomerName")} *
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  maxLength={150}
                  value={quickCustName}
                  onChange={(e) => setQuickCustName(e.target.value)}
                  placeholder={t("salesOrder.quickCustomerNamePh")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500"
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
                    value={quickCustPhone}
                    onChange={(e) => setQuickCustPhone(e.target.value)}
                    placeholder="08..."
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("contacts.quickEmail")}
                  </label>
                  <input
                    type="email"
                    maxLength={100}
                    value={quickCustEmail}
                    onChange={(e) => setQuickCustEmail(e.target.value)}
                    placeholder="customer@email.com"
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("contacts.quickAddress")}
                </label>
                <textarea
                  rows={2}
                  value={quickCustAddress}
                  onChange={(e) => setQuickCustAddress(e.target.value)}
                  placeholder={t("contacts.addressPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowQuickCustomerModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t("salesOrder.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={savingQuickCust}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Check className="w-4 h-4" />
                  {savingQuickCust ? t("salesOrder.saving") : t("contacts.quickSaveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}