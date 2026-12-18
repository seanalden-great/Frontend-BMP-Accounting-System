// // src/pages/Inventory.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { Archive, Plus, X, Loader2, ArrowUpRight, ArrowDownRight, Search } from "lucide-react";

// type Product = { sku: string; name: string; unit: string; stock: number; hpp: number; };
// type Adjustment = { id: number; date: string; product_sku: string; type: string; quantity: number; reason: string; total_value: number; product: Product; };

// export default function InventoryPage() {
//   const [adjustments, setAdjustments] = useState<Adjustment[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({
//     date: new Date().toISOString().split('T')[0],
//     product_sku: "",
//     type: "Penambahan",
//     quantity: "",
//     reason: ""
//   });

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [adjRes, prodRes] = await Promise.all([
//         api.get('/inventory/adjustments'),
//         api.get('/products')
//       ]);
//       setAdjustments(adjRes.data.data || []);
//       setProducts(prodRes.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => { fetchData(); }, [fetchData]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       await api.post('/inventory/adjust', {
//         ...formData,
//         quantity: Number(formData.quantity)
//       });
//       setIsModalOpen(false);
//       setFormData({ date: new Date().toISOString().split('T')[0], product_sku: "", type: "Penambahan", quantity: "", reason: "" });
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal melakukan penyesuaian stok");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const filteredAdjustments = adjustments.filter(a => 
//     a.product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     a.product_sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     a.reason.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10">
//       <div className="flex justify-between items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Archive className="text-teal-600" size={28} /> Inventori & Stock Opname
//           </h1>
//           <p className="text-slate-500 mt-1">Sesuaikan jumlah stok fisik dan otomatis catat selisih persediaan</p>
//         </div>
//         <button 
//           onClick={() => setIsModalOpen(true)}
//           className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> Penyesuaian Stok
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari SKU, produk, atau alasan..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-teal-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <table className="w-full text-left border-collapse">
//           <thead className="bg-white border-b border-slate-200">
//             <tr>
//               <th className="p-4 text-sm font-semibold text-slate-600">Tanggal</th>
//               <th className="p-4 text-sm font-semibold text-slate-600">Produk</th>
//               <th className="p-4 text-sm font-semibold text-slate-600 text-center">Tipe Penyesuaian</th>
//               <th className="p-4 text-sm font-semibold text-slate-600 text-center">Selisih Qty</th>
//               <th className="p-4 text-sm font-semibold text-slate-600 text-right">Nilai Barang</th>
//               <th className="p-4 text-sm font-semibold text-slate-600">Alasan</th>
//             </tr>
//           </thead>
//           <tbody>
//             {isLoading ? (
//               <tr><td colSpan={6} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//             ) : filteredAdjustments.length === 0 ? (
//               <tr><td colSpan={6} className="p-8 text-center text-slate-500">Belum ada riwayat penyesuaian stok.</td></tr>
//             ) : (
//               filteredAdjustments.map((adj) => (
//                 <tr key={adj.id} className="border-b border-slate-50 hover:bg-slate-50">
//                   <td className="p-4 text-sm">{new Date(adj.date).toLocaleDateString('id-ID')}</td>
//                   <td className="p-4 text-sm font-bold text-slate-700">[{adj.product_sku}] {adj.product.name}</td>
//                   <td className="p-4 text-center">
//                     {adj.type === 'Penambahan' ? 
//                       <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold"><ArrowUpRight size={14}/> Penambahan</span> : 
//                       <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold"><ArrowDownRight size={14}/> Pengurangan</span>
//                     }
//                   </td>
//                   <td className="p-4 text-sm font-bold text-center">{adj.quantity} {adj.product.unit}</td>
//                   <td className="p-4 text-sm font-medium text-slate-600 text-right">{formatRupiah(adj.total_value)}</td>
//                   <td className="p-4 text-sm text-slate-500 italic">{adj.reason}</td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Form Penyesuaian Stok (Stock Opname)</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <form onSubmit={handleSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal</label>
//                   <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500"
//                     value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-teal-900 mb-1">Pilih Produk</label>
//                   <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500"
//                     value={formData.product_sku} onChange={(e) => setFormData({...formData, product_sku: e.target.value})}>
//                     <option value="" disabled>-- Pilih Produk --</option>
//                     {products.map(p => <option key={p.sku} value={p.sku}>[{p.sku}] {p.name} (Stok: {p.stock} {p.unit})</option>)}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4 bg-teal-50 p-4 rounded-lg border border-teal-100">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">Tipe Penyesuaian</label>
//                   <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-bold"
//                     value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
//                     <option value="Penambahan">➕ Penambahan Stok Masuk</option>
//                     <option value="Pengurangan">➖ Pengurangan Stok Keluar</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">Kuantitas Selisih</label>
//                   <input type="number" required min="1" placeholder="Berapa qty?" className="w-full border border-slate-300 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-teal-500"
//                     value={formData.quantity} onChange={(e) => setFormData({...formData, quantity: e.target.value})} />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Alasan Penyesuaian</label>
//                 <textarea required rows={2} placeholder="Cth: Barang rusak, salah hitung di gudang, daluwarsa..." className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 resize-none"
//                   value={formData.reason} onChange={(e) => setFormData({...formData, reason: e.target.value})} />
//               </div>

//               <div className="flex justify-end gap-3 pt-4">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold">Batal</button>
//                 <button type="submit" disabled={isSaving} className="bg-teal-600 hover:bg-teal-700 disabled:bg-teal-300 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   {isSaving ? <Loader2 size={18} className="animate-spin" /> : "Sesuaikan Stok & Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/InventoryPage.tsx
// import {
//   useState,
//   useEffect,
//   useCallback,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Archive,
//   Plus,
//   Repeat,
//   X,
//   ArrowUpRight,
//   ArrowDownRight,
//   Search,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type Warehouse = {
//   id: number;
//   code: string;
//   name: string;
//   location: string;
// };

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   unit: string;
//   hpp: number;
//   total_stock?: number;
// };

// type Adjustment = {
//   id: number;
//   date: string;
//   created_at?: string;
//   warehouse_id: number;
//   product_sku: string;
//   type: "Penambahan" | "Pengurangan";
//   quantity: number;
//   reason: string;
//   total_value: number;
//   warehouse?: Warehouse;
//   product?: Product;
// };

// type SelectOption = {
//   value: string;
//   label: string;
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const formatRibuanValue = (raw: string | number): string => {
//   const digits = String(raw ?? "").replace(/[^0-9]/g, "");
//   if (!digits) return "";
//   return parseInt(digits, 10).toLocaleString("id-ID");
// };

// const parseRibuanValue = (formatted: string): number => {
//   const digits = formatted.replace(/\./g, "").replace(/[^0-9]/g, "");
//   return digits ? Number(digits) : 0;
// };

// const formatDateTimeDMY = (iso?: string, fallbackDate?: string): string => {
//   const src = iso || fallbackDate;
//   if (!src) return "-";
//   const d = new Date(src);
//   if (Number.isNaN(d.getTime())) return src;
//   const pad = (n: number) => String(n).padStart(2, "0");
//   return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(
//     d.getHours()
//   )}:${pad(d.getMinutes())}`;
// };

// // Komponen Dropdown Searchable (Pengganti Tom Select di React Light Mode)
// function SearchableSelect({
//   options,
//   value,
//   onChange,
//   placeholder,
//   className = "",
// }: {
//   options: SelectOption[];
//   value: string;
//   onChange: (val: string) => void;
//   placeholder: string;
//   className?: string;
// }) {
//   const [open, setOpen] = useState(false);
//   const [query, setQuery] = useState("");
//   const containerRef = useRef<HTMLDivElement>(null);

//   const selected = options.find((o) => o.value === value);
//   const filtered = options
//     .filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
//     .sort((a, b) => a.label.localeCompare(b.label, "id"));

//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (
//         containerRef.current &&
//         !containerRef.current.contains(e.target as Node)
//       ) {
//         setOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div ref={containerRef} className="relative">
//       <button
//         type="button"
//         onClick={() => {
//           setOpen((prev) => !prev);
//           setQuery("");
//         }}
//         className={`w-full border rounded-lg p-2.5 text-left text-sm flex items-center justify-between gap-2 outline-none focus:ring-2 transition-colors ${className}`}
//       >
//         <span
//           className={`truncate ${
//             selected ? "text-slate-800 font-medium" : "text-slate-400"
//           }`}
//         >
//           {selected ? selected.label : placeholder}
//         </span>
//         <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
//       </button>

//       {open && (
//         <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl z-[90] overflow-hidden">
//           <div className="p-2 border-b border-slate-100 bg-slate-50">
//             <input
//               type="text"
//               autoFocus
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Ketik untuk mencari..."
//               className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-md bg-white text-slate-800 outline-none focus:ring-2 focus:ring-teal-500"
//             />
//           </div>
//           <div className="max-h-52 overflow-y-auto">
//             {filtered.length > 0 ? (
//               filtered.map((opt) => (
//                 <button
//                   key={opt.value}
//                   type="button"
//                   onClick={() => {
//                     onChange(opt.value);
//                     setOpen(false);
//                     setQuery("");
//                   }}
//                   className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-100 transition-colors ${
//                     opt.value === value
//                       ? "bg-teal-50 text-teal-700 font-semibold"
//                       : "text-slate-700"
//                   }`}
//                 >
//                   {opt.label}
//                 </button>
//               ))
//             ) : (
//               <div className="px-3 py-4 text-center text-xs text-slate-400">
//                 Tidak ada hasil ditemukan.
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default function InventoryPage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [adjustments, setAdjustments] = useState<Adjustment[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   const today = new Date().toISOString().split("T")[0];

//   // --- MODAL STOCK OPNAME (CREATE & FULL EDIT) ---
//   const [invModalMode, setInvModalMode] = useState<"create" | "edit" | null>(
//     null
//   );
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [invDate, setInvDate] = useState(today);
//   const [invWarehouseId, setInvWarehouseId] = useState("");
//   const [invProductSku, setInvProductSku] = useState("");
//   const [invType, setInvType] = useState<"Penambahan" | "Pengurangan">(
//     "Penambahan"
//   );
//   const [invQty, setInvQty] = useState("");
//   const [invReason, setInvReason] = useState("");
//   const [savingInv, setSavingInv] = useState(false);

//   // --- MODAL TAMBAH GUDANG CEPAT ---
//   const [showQuickWh, setShowQuickWh] = useState(false);
//   const [qwCode, setQwCode] = useState("");
//   const [qwName, setQwName] = useState("");
//   const [qwLocation, setQwLocation] = useState("");
//   const [savingQw, setSavingQw] = useState(false);

//   // --- MODAL MUTASI ANTAR GUDANG ---
//   const [showTransfer, setShowTransfer] = useState(false);
//   const [trfDate, setTrfDate] = useState(today);
//   const [trfFromWh, setTrfFromWh] = useState("");
//   const [trfToWh, setTrfToWh] = useState("");
//   const [trfProductSku, setTrfProductSku] = useState("");
//   const [trfQty, setTrfQty] = useState("");
//   const [trfNotes, setTrfNotes] = useState("");
//   const [savingTrf, setSavingTrf] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchAll = useCallback(async () => {
//     setLoading(true);
//     try {
//       const [adjRes, prodRes, whRes] = await Promise.all([
//         fetch(`${API_BASE}/inventory/adjustments`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/products`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/warehouses`, { headers: authHeaders() }),
//       ]);

//       const [adjJson, prodJson, whJson] = await Promise.all([
//         adjRes.json(),
//         prodRes.json(),
//         whRes.json(),
//       ]);

//       setAdjustments(adjJson.data || []);
//       setProducts(prodJson.data || []);
//       setWarehouses(whJson.data || []);
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal mengambil data inventori.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [authHeaders]);

//   useEffect(() => {
//     fetchAll();
//   }, [fetchAll]);

//   const warehouseOptions: SelectOption[] = warehouses.map((wh) => ({
//     value: String(wh.id),
//     label: `[${wh.code}] ${wh.name}`,
//   }));

//   const productOptions: SelectOption[] = products.map((p) => ({
//     value: p.sku,
//     label: `[${p.sku}] ${p.name}`,
//   }));

//   // --- OPEN MODALS ---
//   const openInvModal = (mode: "create" | "edit", adj?: Adjustment) => {
//     if (mode === "edit" && adj) {
//       if (adj.reason.includes("[MUTASI")) {
//         Swal.fire({
//           icon: "info",
//           title: "Tidak Dapat Diedit",
//           text: "Data Mutasi Antar Gudang tidak dapat diedit. Silakan buat form mutasi balik secara manual jika terjadi kesalahan.",
//           confirmButtonColor: "#3b82f6",
//         });
//         return;
//       }
//       setInvModalMode("edit");
//       setEditingId(adj.id);
//       setInvDate((adj.date || today).split("T")[0]);
//       setInvWarehouseId(String(adj.warehouse_id));
//       setInvProductSku(adj.product_sku);
//       setInvType(adj.type);
//       setInvQty(formatRibuanValue(adj.quantity));
//       setInvReason(adj.reason);
//     } else {
//       setInvModalMode("create");
//       setEditingId(null);
//       setInvDate(today);
//       setInvWarehouseId("");
//       setInvProductSku("");
//       setInvType("Penambahan");
//       setInvQty("");
//       setInvReason("");
//     }
//   };

//   const openTransferModal = () => {
//     setTrfDate(today);
//     setTrfFromWh("");
//     setTrfToWh("");
//     setTrfProductSku("");
//     setTrfQty("");
//     setTrfNotes("");
//     setShowTransfer(true);
//   };

//   // --- SUBMIT STOCK OPNAME (CREATE / FULL EDIT) ---
//   const handleSubmitInv = async (e: FormEvent) => {
//     e.preventDefault();

//     if (!invWarehouseId) {
//       Swal.fire({
//         icon: "warning",
//         title: "Gudang Belum Dipilih",
//         text: "Silakan pilih Lokasi Gudang terlebih dahulu.",
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     if (!invProductSku) {
//       Swal.fire({
//         icon: "warning",
//         title: "Produk Belum Dipilih",
//         text: "Silakan pilih Produk terlebih dahulu.",
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     const qtyNum = parseRibuanValue(invQty);
//     if (qtyNum < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: "Kuantitas Tidak Valid",
//         text: "Kuantitas selisih minimal 1.",
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     setSavingInv(true);
//     Swal.fire({
//       title: "Menyimpan Data...",
//       text: "Sistem sedang memproses transaksi dan mutasi gudang.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = invModalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/inventory/${editingId}`
//         : `${API_BASE}/inventory/adjust`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: invDate,
//           warehouse_id: Number(invWarehouseId),
//           product_sku: invProductSku,
//           type: invType,
//           quantity: qtyNum,
//           reason: invReason.trim(),
//         }),
//       });

//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan penyesuaian stok.");
//       }

//       setInvModalMode(null);
//       await fetchAll();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           json.message || "Stok berhasil disesuaikan dan jurnal telah dicatat.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Terjadi kesalahan.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingInv(false);
//     }
//   };

//   // --- DELETE / ROLLBACK STOCK OPNAME ---
//   const handleDelete = async (adj: Adjustment) => {
//     const result = await Swal.fire({
//       title: "Batalkan Stock Opname?",
//       html: `Yakin ingin membatalkan Penyesuaian Stok ini secara permanen?<br><br><span class="text-sm text-red-500 font-medium">Stok fisik akan dikembalikan (Rollback) ke posisi semula!</span>`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: "Ya, Batalkan!",
//       cancelButtonText: "Kembali",
//       reverseButtons: true,
//     });

//     if (!result.isConfirmed) return;

//     Swal.fire({
//       title: "Memproses Pembatalan...",
//       text: "Melakukan rollback stok dan menghapus jurnal...",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/inventory/${adj.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal membatalkan penyesuaian stok.");
//       }

//       await fetchAll();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           json.message ||
//           "Penyesuaian stok berhasil dibatalkan. Stok dan Jurnal telah dikembalikan seperti semula.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal membatalkan penyesuaian.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   // --- SUBMIT TAMBAH GUDANG CEPAT ---
//   const handleQuickWarehouseSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingQw(true);

//     try {
//       const res = await fetch(`${API_BASE}/warehouses`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           code: qwCode.trim().toUpperCase(),
//           name: qwName.trim(),
//           location: qwLocation.trim(),
//         }),
//       });
//       const json = await res.json();

//       if (!res.ok) {
//         throw new Error(
//           json.error || json.message || "Kode Gudang mungkin sudah digunakan."
//         );
//       }

//       const newWh: Warehouse | undefined = json.warehouse || json.data;
//       if (newWh) {
//         setWarehouses((prev) =>
//           [...prev, newWh].sort((a, b) => a.code.localeCompare(b.code))
//         );
//         setInvWarehouseId(String(newWh.id));
//       }

//       setShowQuickWh(false);
//       setQwCode("");
//       setQwName("");
//       setQwLocation("");

//       Swal.fire({
//         icon: "success",
//         title: "Tersimpan!",
//         text: "Gudang berhasil ditambahkan dan dipilih.",
//         toast: true,
//         position: "top-end",
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true,
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Gagal Menyimpan!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Tidak dapat menghubungi server. Periksa koneksi internet Anda.",
//         confirmButtonColor: "#3b82f6",
//       });
//     } finally {
//       setSavingQw(false);
//     }
//   };

//   // --- SUBMIT MUTASI ANTAR GUDANG ---
//   const handleSubmitTransfer = async (e: FormEvent) => {
//     e.preventDefault();

//     if (!trfFromWh || !trfToWh) {
//       Swal.fire({
//         icon: "warning",
//         title: "Gudang Belum Lengkap",
//         text: "Silakan pilih Gudang Asal dan Gudang Tujuan.",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     if (trfFromWh === trfToWh) {
//       Swal.fire({
//         icon: "warning",
//         title: "Gudang Tidak Boleh Sama",
//         text: "Gudang Asal dan Gudang Tujuan harus berbeda.",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     if (!trfProductSku) {
//       Swal.fire({
//         icon: "warning",
//         title: "Produk Belum Dipilih",
//         text: "Silakan pilih Produk yang akan dipindahkan.",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     const qtyNum = parseRibuanValue(trfQty);
//     if (qtyNum < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: "Jumlah Tidak Valid",
//         text: "Jumlah pemindahan minimal 1.",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     setSavingTrf(true);
//     Swal.fire({
//       title: "Menyimpan Data...",
//       text: "Sistem sedang memproses transaksi dan mutasi gudang.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/inventory/transfer`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: trfDate,
//           from_warehouse_id: Number(trfFromWh),
//           to_warehouse_id: Number(trfToWh),
//           product_sku: trfProductSku,
//           quantity: qtyNum,
//           notes: trfNotes.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal memproses mutasi stok.");
//       }

//       setShowTransfer(false);
//       await fetchAll();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           json.message ||
//           "Mutasi antar gudang berhasil! Surat Jalan Internal otomatis dicatat.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal memproses mutasi.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingTrf(false);
//     }
//   };

//   const filteredAdjustments = adjustments.filter((a) => {
//     const q = searchTerm.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       (a.product?.name || "").toLowerCase().includes(q) ||
//       a.product_sku.toLowerCase().includes(q) ||
//       (a.warehouse?.name || "").toLowerCase().includes(q) ||
//       a.reason.toLowerCase().includes(q)
//     );
//   });

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Archive className="text-teal-600 w-7 h-7" /> Stok &amp; Penyesuaian
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Sesuaikan jumlah stok fisik per Gudang dan otomatis catat selisih
//             persediaan
//           </p>
//         </div>

//         {canAction("C", "Inventori") && (
//           <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
//             <button
//               type="button"
//               onClick={openTransferModal}
//               className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//             >
//               <Repeat className="w-4 h-4" /> Mutasi Antar Gudang
//             </button>

//             <button
//               type="button"
//               onClick={() => openInvModal("create")}
//               className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//             >
//               <Plus className="w-4 h-4" /> Stock Opname
//             </button>
//           </div>
//         )}
//       </div>

//       {/* TABEL RIWAYAT PENYESUAIAN STOK */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
//           <div className="relative w-full sm:w-80">
//             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input
//               type="text"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               placeholder="Cari gudang, SKU, produk, atau alasan..."
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 bg-white text-slate-800 rounded-lg text-sm outline-none focus:ring-2 focus:ring-teal-500"
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-36">
//                   Tanggal
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Gudang
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Produk
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   Tipe Mutasi
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   Selisih Qty
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right w-36">
//                   Nilai Barang
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Alasan
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   Aksi
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-8 text-center text-slate-500 animate-pulse"
//                   >
//                     Memuat riwayat penyesuaian stok...
//                   </td>
//                 </tr>
//               ) : filteredAdjustments.length > 0 ? (
//                 filteredAdjustments.map((adj) => (
//                   <tr
//                     key={adj.id}
//                     className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-mono text-slate-500 whitespace-nowrap">
//                       {formatDateTimeDMY(adj.created_at, adj.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-700">
//                       {adj.warehouse?.name || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-700">
//                       [{adj.product_sku}] {adj.product?.name || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       {adj.type === "Penambahan" ? (
//                         <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowUpRight className="w-3 h-3" /> Tambah
//                         </span>
//                       ) : (
//                         <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowDownRight className="w-3 h-3" /> Kurang
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-center text-slate-800 whitespace-nowrap">
//                       {Math.round(adj.quantity).toLocaleString("id-ID")}{" "}
//                       {adj.product?.unit || ""}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-slate-600 text-right whitespace-nowrap">
//                       {formatRp(adj.total_value)}
//                     </td>
//                     <td className="p-4 text-sm text-slate-500 italic">
//                       {adj.reason}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         {canAction("U", "Inventori") && (
//                           <button
//                             type="button"
//                             onClick={() => openInvModal("edit", adj)}
//                             title="Ubah Keseluruhan Data"
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}

//                         {canAction("D", "Inventori") && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(adj)}
//                             title="Batalkan & Hapus"
//                             className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={8} className="p-8 text-center text-slate-500">
//                     Belum ada riwayat penyesuaian stok.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM STOCK OPNAME (CREATE & FULL EDIT) */}
//       {invModalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setInvModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-visible flex flex-col border-t-4 border-teal-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50 rounded-t-xl">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {invModalMode === "edit"
//                   ? "Edit Data Stock Opname"
//                   : "Form Penyesuaian Stok Gudang"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setInvModalMode(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitInv} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={invDate}
//                     onChange={(e) => setInvDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-1">
//                     <label className="block text-sm font-bold text-indigo-900">
//                       Lokasi Gudang
//                     </label>
//                     <button
//                       type="button"
//                       onClick={() => setShowQuickWh(true)}
//                       className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1"
//                     >
//                       <Plus className="w-3 h-3" /> Tambah Baru
//                     </button>
//                   </div>
//                   <SearchableSelect
//                     options={warehouseOptions}
//                     value={invWarehouseId}
//                     onChange={setInvWarehouseId}
//                     placeholder="-- Pilih Gudang --"
//                     className="border-indigo-200 bg-white focus:ring-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-teal-900 mb-1">
//                   Pilih Produk
//                 </label>
//                 <SearchableSelect
//                   options={productOptions}
//                   value={invProductSku}
//                   onChange={setInvProductSku}
//                   placeholder="-- Ketik untuk mencari Produk --"
//                   className="border-slate-300 bg-white focus:ring-teal-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-teal-50 p-4 rounded-lg border border-teal-100">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Tipe Penyesuaian
//                   </label>
//                   <select
//                     required
//                     value={invType}
//                     onChange={(e) =>
//                       setInvType(
//                         e.target.value as "Penambahan" | "Pengurangan"
//                       )
//                     }
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-bold"
//                   >
//                     <option value="Penambahan">➕ Penambahan Stok</option>
//                     <option value="Pengurangan">➖ Pengurangan Stok</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Kuantitas Selisih
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={invQty}
//                     onChange={(e) =>
//                       setInvQty(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="Berapa qty?"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Alasan Penyesuaian
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   maxLength={255}
//                   value={invReason}
//                   onChange={(e) => setInvReason(e.target.value)}
//                   placeholder="Cth: Barang rusak..."
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setInvModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingInv}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingInv ? "Menyimpan..." : "Simpan & Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL POP-UP TAMBAH GUDANG CEPAT */}
//       {showQuickWh && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickWh(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 Tambah Gudang Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickWh(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleQuickWarehouseSubmit}
//               className="p-5 space-y-4"
//             >
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Kode Gudang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={50}
//                   value={qwCode}
//                   onChange={(e) => setQwCode(e.target.value)}
//                   placeholder="Misal: WH-002"
//                   className="w-full border border-slate-300 bg-slate-50 text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono uppercase"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Gudang / Cabang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={qwName}
//                   onChange={(e) => setQwName(e.target.value)}
//                   placeholder="Misal: Gudang Transit Jakarta"
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Alamat Lokasi (Opsional)
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={qwLocation}
//                   onChange={(e) => setQwLocation(e.target.value)}
//                   placeholder="Alamat lengkap gudang..."
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickWh(false)}
//                   className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQw}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingQw ? "Menyimpan..." : "Simpan Data"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MUTASI STOK (TRANSFER ANTAR GUDANG) */}
//       {showTransfer && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-[55] p-4 backdrop-blur-sm"
//           onClick={() => setShowTransfer(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-visible flex flex-col border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-blue-50 rounded-t-xl">
//               <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
//                 <Repeat className="w-5 h-5" /> Transfer Stok Internal
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowTransfer(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitTransfer} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-rose-800 mb-1">
//                     Gudang Asal (Keluar)
//                   </label>
//                   <SearchableSelect
//                     options={warehouseOptions}
//                     value={trfFromWh}
//                     onChange={setTrfFromWh}
//                     placeholder="-- Ketik untuk mencari Gudang Asal --"
//                     className="border-slate-300 bg-rose-50/40 focus:ring-blue-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-emerald-800 mb-1">
//                     Gudang Tujuan (Masuk)
//                   </label>
//                   <SearchableSelect
//                     options={warehouseOptions}
//                     value={trfToWh}
//                     onChange={setTrfToWh}
//                     placeholder="-- Ketik untuk mencari Gudang Tujuan --"
//                     className="border-slate-300 bg-emerald-50/40 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Pilih Produk
//                   </label>
//                   <SearchableSelect
//                     options={productOptions}
//                     value={trfProductSku}
//                     onChange={setTrfProductSku}
//                     placeholder="-- Ketik untuk mencari Produk --"
//                     className="border-slate-300 bg-white focus:ring-blue-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Jumlah Pemindahan
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={trfQty}
//                     onChange={(e) =>
//                       setTrfQty(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="Berapa kuantitas?"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Catatan Pengiriman Internal (Opsional)
//                 </label>
//                 <textarea
//                   rows={2}
//                   maxLength={255}
//                   value={trfNotes}
//                   onChange={(e) => setTrfNotes(e.target.value)}
//                   placeholder="Cth: Menggunakan mobil box B 1234 CD, driver Budi..."
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//                 />
//               </div>

//               <div className="p-3 bg-blue-50 border border-blue-100 rounded text-xs text-blue-800 font-medium">
//                 <b>Info Akuntansi:</b> Transaksi ini adalah mutasi barang fisik
//                 dan <b>tidak akan</b> memengaruhi Harga Pokok Penjualan (HPP)
//                 maupun mencetak beban jurnal di Buku Besar.
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setShowTransfer(false)}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingTrf}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-md"
//                 >
//                   <Repeat className="w-4 h-4" />{" "}
//                   {savingTrf ? "Memproses..." : "Proses Pindahkan Stok"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/InventoryPage.tsx
// import {
//   useState,
//   useEffect,
//   useCallback,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Archive,
//   Plus,
//   Repeat,
//   X,
//   ArrowUpRight,
//   ArrowDownRight,
//   Search,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";

// type Warehouse = {
//   id: number;
//   code: string;
//   name: string;
//   location: string;
// };

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   unit: string;
//   hpp: number;
//   total_stock?: number;
// };

// type Adjustment = {
//   id: number;
//   date: string;
//   created_at?: string;
//   warehouse_id: number;
//   product_sku: string;
//   type: "Penambahan" | "Pengurangan";
//   quantity: number;
//   reason: string;
//   total_value: number;
//   warehouse?: Warehouse;
//   product?: Product;
// };

// type SelectOption = {
//   value: string;
//   label: string;
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const formatRibuanValue = (raw: string | number): string => {
//   const digits = String(raw ?? "").replace(/[^0-9]/g, "");
//   if (!digits) return "";
//   return parseInt(digits, 10).toLocaleString("id-ID");
// };

// const parseRibuanValue = (formatted: string): number => {
//   const digits = formatted.replace(/\./g, "").replace(/[^0-9]/g, "");
//   return digits ? Number(digits) : 0;
// };

// const formatDateTimeDMY = (iso?: string, fallbackDate?: string): string => {
//   const src = iso || fallbackDate;
//   if (!src) return "-";
//   const d = new Date(src);
//   if (Number.isNaN(d.getTime())) return src;
//   const pad = (n: number) => String(n).padStart(2, "0");
//   return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(
//     d.getHours()
//   )}:${pad(d.getMinutes())}`;
// };

// function SearchableSelect({
//   options,
//   value,
//   onChange,
//   placeholder,
//   searchPlaceholder,
//   noResultText,
//   className = "",
// }: {
//   options: SelectOption[];
//   value: string;
//   onChange: (val: string) => void;
//   placeholder: string;
//   searchPlaceholder: string;
//   noResultText: string;
//   className?: string;
// }) {
//   const [open, setOpen] = useState(false);
//   const [query, setQuery] = useState("");
//   const containerRef = useRef<HTMLDivElement>(null);

//   const selected = options.find((o) => o.value === value);
//   const filtered = options
//     .filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
//     .sort((a, b) => a.label.localeCompare(b.label, "id"));

//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (
//         containerRef.current &&
//         !containerRef.current.contains(e.target as Node)
//       ) {
//         setOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div ref={containerRef} className="relative">
//       <button
//         type="button"
//         onClick={() => {
//           setOpen((prev) => !prev);
//           setQuery("");
//         }}
//         className={`w-full border rounded-lg p-2.5 text-left text-sm flex items-center justify-between gap-2 outline-none focus:ring-2 transition-colors ${className}`}
//       >
//         <span
//           className={`truncate ${
//             selected ? "text-slate-800 font-medium" : "text-slate-400"
//           }`}
//         >
//           {selected ? selected.label : placeholder}
//         </span>
//         <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
//       </button>

//       {open && (
//         <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl z-[90] overflow-hidden">
//           <div className="p-2 border-b border-slate-100 bg-slate-50">
//             <input
//               type="text"
//               autoFocus
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder={searchPlaceholder}
//               className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-md bg-white text-slate-800 outline-none focus:ring-2 focus:ring-teal-500"
//             />
//           </div>
//           <div className="max-h-52 overflow-y-auto">
//             {filtered.length > 0 ? (
//               filtered.map((opt) => (
//                 <button
//                   key={opt.value}
//                   type="button"
//                   onClick={() => {
//                     onChange(opt.value);
//                     setOpen(false);
//                     setQuery("");
//                   }}
//                   className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-100 transition-colors ${
//                     opt.value === value
//                       ? "bg-teal-50 text-teal-700 font-semibold"
//                       : "text-slate-700"
//                   }`}
//                 >
//                   {opt.label}
//                 </button>
//               ))
//             ) : (
//               <div className="px-3 py-4 text-center text-xs text-slate-400">
//                 {noResultText}
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default function InventoryPage() {
//   const { t } = useLanguage();
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [adjustments, setAdjustments] = useState<Adjustment[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   const today = new Date().toISOString().split("T")[0];

//   const [invModalMode, setInvModalMode] = useState<"create" | "edit" | null>(
//     null
//   );
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [invDate, setInvDate] = useState(today);
//   const [invWarehouseId, setInvWarehouseId] = useState("");
//   const [invProductSku, setInvProductSku] = useState("");
//   const [invType, setInvType] = useState<"Penambahan" | "Pengurangan">(
//     "Penambahan"
//   );
//   const [invQty, setInvQty] = useState("");
//   const [invReason, setInvReason] = useState("");
//   const [savingInv, setSavingInv] = useState(false);

//   const [showQuickWh, setShowQuickWh] = useState(false);
//   const [qwCode, setQwCode] = useState("");
//   const [qwName, setQwName] = useState("");
//   const [qwLocation, setQwLocation] = useState("");
//   const [savingQw, setSavingQw] = useState(false);

//   const [showTransfer, setShowTransfer] = useState(false);
//   const [trfDate, setTrfDate] = useState(today);
//   const [trfFromWh, setTrfFromWh] = useState("");
//   const [trfToWh, setTrfToWh] = useState("");
//   const [trfProductSku, setTrfProductSku] = useState("");
//   const [trfQty, setTrfQty] = useState("");
//   const [trfNotes, setTrfNotes] = useState("");
//   const [savingTrf, setSavingTrf] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchAll = useCallback(async () => {
//     setLoading(true);
//     try {
//       const [adjRes, prodRes, whRes] = await Promise.all([
//         fetch(`${API_BASE}/inventory/adjustments`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/products`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/warehouses`, { headers: authHeaders() }),
//       ]);

//       const [adjJson, prodJson, whJson] = await Promise.all([
//         adjRes.json(),
//         prodRes.json(),
//         whRes.json(),
//       ]);

//       setAdjustments(adjJson.data || []);
//       setProducts(prodJson.data || []);
//       setWarehouses(whJson.data || []);
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal mengambil data inventori.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [authHeaders, t]);

//   useEffect(() => {
//     fetchAll();
//   }, [fetchAll]);

//   const warehouseOptions: SelectOption[] = warehouses.map((wh) => ({
//     value: String(wh.id),
//     label: `[${wh.code}] ${wh.name}`,
//   }));

//   const productOptions: SelectOption[] = products.map((p) => ({
//     value: p.sku,
//     label: `[${p.sku}] ${p.name}`,
//   }));

//   const openInvModal = (mode: "create" | "edit", adj?: Adjustment) => {
//     if (mode === "edit" && adj) {
//       if (adj.reason.includes("[MUTASI")) {
//         Swal.fire({
//           icon: "info",
//           title: t("inventory.swalCantEditTitle"),
//           text: t("inventory.swalCantEditText"),
//           confirmButtonColor: "#3b82f6",
//         });
//         return;
//       }
//       setInvModalMode("edit");
//       setEditingId(adj.id);
//       setInvDate((adj.date || today).split("T")[0]);
//       setInvWarehouseId(String(adj.warehouse_id));
//       setInvProductSku(adj.product_sku);
//       setInvType(adj.type);
//       setInvQty(formatRibuanValue(adj.quantity));
//       setInvReason(adj.reason);
//     } else {
//       setInvModalMode("create");
//       setEditingId(null);
//       setInvDate(today);
//       setInvWarehouseId("");
//       setInvProductSku("");
//       setInvType("Penambahan");
//       setInvQty("");
//       setInvReason("");
//     }
//   };

//   const openTransferModal = () => {
//     setTrfDate(today);
//     setTrfFromWh("");
//     setTrfToWh("");
//     setTrfProductSku("");
//     setTrfQty("");
//     setTrfNotes("");
//     setShowTransfer(true);
//   };

//   const handleSubmitInv = async (e: FormEvent) => {
//     e.preventDefault();

//     if (!invWarehouseId) {
//       Swal.fire({
//         icon: "warning",
//         title: t("inventory.swalNoWhTitle"),
//         text: t("inventory.swalNoWhText"),
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     if (!invProductSku) {
//       Swal.fire({
//         icon: "warning",
//         title: t("inventory.swalNoProdTitle"),
//         text: t("inventory.swalNoProdText"),
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     const qtyNum = parseRibuanValue(invQty);
//     if (qtyNum < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: t("inventory.swalInvalidQtyTitle"),
//         text: t("inventory.swalInvalidQtyText"),
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     setSavingInv(true);
//     Swal.fire({
//       title: t("product.swalSavingTitle"),
//       text: t("inventory.swalSavingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = invModalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/inventory/${editingId}`
//         : `${API_BASE}/inventory/adjust`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: invDate,
//           warehouse_id: Number(invWarehouseId),
//           product_sku: invProductSku,
//           type: invType,
//           quantity: qtyNum,
//           reason: invReason.trim(),
//         }),
//       });

//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan penyesuaian stok.");
//       }

//       setInvModalMode(null);
//       await fetchAll();

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text:
//           json.message || "Stok berhasil disesuaikan dan jurnal telah dicatat.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text: err instanceof Error ? err.message : "Terjadi kesalahan.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingInv(false);
//     }
//   };

//   const handleDelete = async (adj: Adjustment) => {
//     const result = await Swal.fire({
//       title: t("inventory.swalCancelOpnameTitle"),
//       html: `${t("inventory.swalCancelOpnameBody")}<br><br><span class="text-sm text-red-500 font-medium">${t(
//         "inventory.swalCancelOpnameWarn"
//       )}</span>`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: t("inventory.swalCancelConfirm"),
//       cancelButtonText: t("inventory.swalBack"),
//       reverseButtons: true,
//     });

//     if (!result.isConfirmed) return;

//     Swal.fire({
//       title: t("inventory.swalCancelingTitle"),
//       text: t("inventory.swalCancelingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/inventory/${adj.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal membatalkan penyesuaian stok.");
//       }

//       await fetchAll();

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text:
//           json.message ||
//           "Penyesuaian stok berhasil dibatalkan. Stok dan Jurnal telah dikembalikan seperti semula.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal membatalkan penyesuaian.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   const handleQuickWarehouseSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingQw(true);

//     try {
//       const res = await fetch(`${API_BASE}/warehouses`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           code: qwCode.trim().toUpperCase(),
//           name: qwName.trim(),
//           location: qwLocation.trim(),
//         }),
//       });
//       const json = await res.json();

//       if (!res.ok) {
//         throw new Error(
//           json.error || json.message || "Kode Gudang mungkin sudah digunakan."
//         );
//       }

//       const newWh: Warehouse | undefined = json.warehouse || json.data;
//       if (newWh) {
//         setWarehouses((prev) =>
//           [...prev, newWh].sort((a, b) => a.code.localeCompare(b.code))
//         );
//         setInvWarehouseId(String(newWh.id));
//       }

//       setShowQuickWh(false);
//       setQwCode("");
//       setQwName("");
//       setQwLocation("");

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSavedToastTitle"),
//         text: t("inventory.swalWhSavedText"),
//         toast: true,
//         position: "top-end",
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true,
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalSaveAccFailTitle"),
//         text:
//           err instanceof Error
//             ? err.message
//             : "Tidak dapat menghubungi server. Periksa koneksi internet Anda.",
//         confirmButtonColor: "#3b82f6",
//       });
//     } finally {
//       setSavingQw(false);
//     }
//   };

//   const handleSubmitTransfer = async (e: FormEvent) => {
//     e.preventDefault();

//     if (!trfFromWh || !trfToWh) {
//       Swal.fire({
//         icon: "warning",
//         title: t("inventory.swalWhIncompleteTitle"),
//         text: t("inventory.swalWhIncompleteText"),
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     if (trfFromWh === trfToWh) {
//       Swal.fire({
//         icon: "warning",
//         title: t("inventory.swalWhSameTitle"),
//         text: t("inventory.swalWhSameText"),
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     if (!trfProductSku) {
//       Swal.fire({
//         icon: "warning",
//         title: t("inventory.swalNoProdTitle"),
//         text: t("inventory.swalNoTransferProdText"),
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     const qtyNum = parseRibuanValue(trfQty);
//     if (qtyNum < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: t("inventory.swalInvalidTransferQtyTitle"),
//         text: t("inventory.swalInvalidTransferQtyText"),
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     setSavingTrf(true);
//     Swal.fire({
//       title: t("product.swalSavingTitle"),
//       text: t("inventory.swalSavingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/inventory/transfer`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: trfDate,
//           from_warehouse_id: Number(trfFromWh),
//           to_warehouse_id: Number(trfToWh),
//           product_sku: trfProductSku,
//           quantity: qtyNum,
//           notes: trfNotes.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal memproses mutasi stok.");
//       }

//       setShowTransfer(false);
//       await fetchAll();

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text:
//           json.message ||
//           "Mutasi antar gudang berhasil! Surat Jalan Internal otomatis dicatat.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text: err instanceof Error ? err.message : "Gagal memproses mutasi.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingTrf(false);
//     }
//   };

//   const filteredAdjustments = adjustments.filter((a) => {
//     const q = searchTerm.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       (a.product?.name || "").toLowerCase().includes(q) ||
//       a.product_sku.toLowerCase().includes(q) ||
//       (a.warehouse?.name || "").toLowerCase().includes(q) ||
//       a.reason.toLowerCase().includes(q)
//     );
//   });

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Archive className="text-teal-600 w-7 h-7" /> {t("inventory.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("inventory.subtitle")}</p>
//         </div>

//         {canAction("C", "Inventori") && (
//           <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
//             <button
//               type="button"
//               onClick={openTransferModal}
//               className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//             >
//               <Repeat className="w-4 h-4" /> {t("inventory.transferBtn")}
//             </button>

//             <button
//               type="button"
//               onClick={() => openInvModal("create")}
//               className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//             >
//               <Plus className="w-4 h-4" /> {t("inventory.opnameBtn")}
//             </button>
//           </div>
//         )}
//       </div>

//       {/* TABEL RIWAYAT PENYESUAIAN STOK */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
//           <div className="relative w-full sm:w-80">
//             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input
//               type="text"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               placeholder={t("inventory.searchPlaceholder")}
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 bg-white text-slate-800 rounded-lg text-sm outline-none focus:ring-2 focus:ring-teal-500"
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-36">
//                   {t("inventory.colDate")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("inventory.colWarehouse")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("inventory.colProduct")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   {t("inventory.colMutationType")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   {t("inventory.colQtyDiff")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right w-36">
//                   {t("inventory.colItemValue")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("inventory.colReason")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   {t("inventory.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-8 text-center text-slate-500 animate-pulse"
//                   >
//                     {t("inventory.loading")}
//                   </td>
//                 </tr>
//               ) : filteredAdjustments.length > 0 ? (
//                 filteredAdjustments.map((adj) => (
//                   <tr
//                     key={adj.id}
//                     className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-mono text-slate-500 whitespace-nowrap">
//                       {formatDateTimeDMY(adj.created_at, adj.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-700">
//                       {adj.warehouse?.name || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-700">
//                       [{adj.product_sku}] {adj.product?.name || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       {adj.type === "Penambahan" ? (
//                         <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowUpRight className="w-3 h-3" />{" "}
//                           {t("inventory.badgeAdd")}
//                         </span>
//                       ) : (
//                         <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowDownRight className="w-3 h-3" />{" "}
//                           {t("inventory.badgeSub")}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-center text-slate-800 whitespace-nowrap">
//                       {Math.round(adj.quantity).toLocaleString("id-ID")}{" "}
//                       {adj.product?.unit || ""}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-slate-600 text-right whitespace-nowrap">
//                       {formatRp(adj.total_value)}
//                     </td>
//                     <td className="p-4 text-sm text-slate-500 italic">
//                       {adj.reason}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         {canAction("U", "Inventori") && (
//                           <button
//                             type="button"
//                             onClick={() => openInvModal("edit", adj)}
//                             title={t("inventory.editAllTitle")}
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}

//                         {canAction("D", "Inventori") && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(adj)}
//                             title={t("inventory.cancelDeleteTitle")}
//                             className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={8} className="p-8 text-center text-slate-500">
//                     {t("inventory.empty")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM STOCK OPNAME */}
//       {invModalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setInvModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-visible flex flex-col border-t-4 border-teal-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50 rounded-t-xl">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {invModalMode === "edit"
//                   ? t("inventory.modalOpnameEdit")
//                   : t("inventory.modalOpnameCreate")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setInvModalMode(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitInv} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("inventory.colDate")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={invDate}
//                     onChange={(e) => setInvDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-1">
//                     <label className="block text-sm font-bold text-indigo-900">
//                       {t("inventory.warehouseLocLabel")}
//                     </label>
//                     <button
//                       type="button"
//                       onClick={() => setShowQuickWh(true)}
//                       className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1"
//                     >
//                       <Plus className="w-3 h-3" /> {t("inventory.addNewBtn")}
//                     </button>
//                   </div>
//                   <SearchableSelect
//                     options={warehouseOptions}
//                     value={invWarehouseId}
//                     onChange={setInvWarehouseId}
//                     placeholder={t("inventory.selectWarehouse")}
//                     searchPlaceholder={t("inventory.dropdownSearch")}
//                     noResultText={t("inventory.dropdownNoResult")}
//                     className="border-indigo-200 bg-white focus:ring-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-teal-900 mb-1">
//                   {t("inventory.selectProductLabel")}
//                 </label>
//                 <SearchableSelect
//                   options={productOptions}
//                   value={invProductSku}
//                   onChange={setInvProductSku}
//                   placeholder={t("inventory.selectProductPlaceholder")}
//                   searchPlaceholder={t("inventory.dropdownSearch")}
//                   noResultText={t("inventory.dropdownNoResult")}
//                   className="border-slate-300 bg-white focus:ring-teal-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-teal-50 p-4 rounded-lg border border-teal-100">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     {t("inventory.adjTypeLabel")}
//                   </label>
//                   <select
//                     required
//                     value={invType}
//                     onChange={(e) =>
//                       setInvType(
//                         e.target.value as "Penambahan" | "Pengurangan"
//                       )
//                     }
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-bold"
//                   >
//                     <option value="Penambahan">
//                       {t("inventory.adjTypeAdd")}
//                     </option>
//                     <option value="Pengurangan">
//                       {t("inventory.adjTypeSub")}
//                     </option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     {t("inventory.qtyDiffLabel")}
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={invQty}
//                     onChange={(e) =>
//                       setInvQty(formatRibuanValue(e.target.value))
//                     }
//                     placeholder={t("inventory.qtyDiffPlaceholder")}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("inventory.reasonLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   maxLength={255}
//                   value={invReason}
//                   onChange={(e) => setInvReason(e.target.value)}
//                   placeholder={t("inventory.reasonPlaceholder")}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setInvModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expense.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingInv}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingInv
//                     ? t("expense.saving")
//                     : t("inventory.saveAndJournal")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL POP-UP TAMBAH GUDANG CEPAT */}
//       {showQuickWh && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickWh(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {t("warehouse.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickWh(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleQuickWarehouseSubmit}
//               className="p-5 space-y-4"
//             >
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("warehouse.colCode")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={50}
//                   value={qwCode}
//                   onChange={(e) => setQwCode(e.target.value)}
//                   placeholder={t("warehouse.codePlaceholder")}
//                   className="w-full border border-slate-300 bg-slate-50 text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono uppercase"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("warehouse.colName")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={qwName}
//                   onChange={(e) => setQwName(e.target.value)}
//                   placeholder={t("warehouse.namePlaceholder")}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("warehouse.locationLabel")}
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={qwLocation}
//                   onChange={(e) => setQwLocation(e.target.value)}
//                   placeholder={t("warehouse.locationPlaceholder")}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickWh(false)}
//                   className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   {t("expense.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQw}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingQw ? t("expense.saving") : t("warehouse.saveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MUTASI STOK */}
//       {showTransfer && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-[55] p-4 backdrop-blur-sm"
//           onClick={() => setShowTransfer(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-visible flex flex-col border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-blue-50 rounded-t-xl">
//               <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
//                 <Repeat className="w-5 h-5" /> {t("inventory.modalTransferTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowTransfer(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitTransfer} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-rose-800 mb-1">
//                     {t("inventory.fromWarehouseLabel")}
//                   </label>
//                   <SearchableSelect
//                     options={warehouseOptions}
//                     value={trfFromWh}
//                     onChange={setTrfFromWh}
//                     placeholder={t("inventory.fromWarehousePlaceholder")}
//                     searchPlaceholder={t("inventory.dropdownSearch")}
//                     noResultText={t("inventory.dropdownNoResult")}
//                     className="border-slate-300 bg-rose-50/40 focus:ring-blue-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-emerald-800 mb-1">
//                     {t("inventory.toWarehouseLabel")}
//                   </label>
//                   <SearchableSelect
//                     options={warehouseOptions}
//                     value={trfToWh}
//                     onChange={setTrfToWh}
//                     placeholder={t("inventory.toWarehousePlaceholder")}
//                     searchPlaceholder={t("inventory.dropdownSearch")}
//                     noResultText={t("inventory.dropdownNoResult")}
//                     className="border-slate-300 bg-emerald-50/40 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     {t("inventory.selectProductLabel")}
//                   </label>
//                   <SearchableSelect
//                     options={productOptions}
//                     value={trfProductSku}
//                     onChange={setTrfProductSku}
//                     placeholder={t("inventory.selectProductPlaceholder")}
//                     searchPlaceholder={t("inventory.dropdownSearch")}
//                     noResultText={t("inventory.dropdownNoResult")}
//                     className="border-slate-300 bg-white focus:ring-blue-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     {t("inventory.transferQtyLabel")}
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={trfQty}
//                     onChange={(e) =>
//                       setTrfQty(formatRibuanValue(e.target.value))
//                     }
//                     placeholder={t("inventory.transferQtyPlaceholder")}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("inventory.transferNotesLabel")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   maxLength={255}
//                   value={trfNotes}
//                   onChange={(e) => setTrfNotes(e.target.value)}
//                   placeholder={t("inventory.transferNotesPlaceholder")}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//                 />
//               </div>

//               <div className="p-3 bg-blue-50 border border-blue-100 rounded text-xs text-blue-800 font-medium">
//                 <b>{t("inventory.transferInfoTitle")}</b>{" "}
//                 {t("inventory.transferInfoDesc")}
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setShowTransfer(false)}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expense.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingTrf}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-md"
//                 >
//                   <Repeat className="w-4 h-4" />{" "}
//                   {savingTrf
//                     ? t("inventory.processing")
//                     : t("inventory.processTransferBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/inventory/InventoryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   Archive,
//   Repeat,
//   Plus,
//   ArrowDownCircle,
//   ArrowUpCircle,
//   ArrowUpRight,
//   ArrowDownRight,
//   Image as ImageIcon,
//   Check,
//   X,
//   Save,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";

// type ProductOpt = { sku: string; name: string; unit?: string };
// type WarehouseOpt = { id: number; code?: string; name: string };
// type SupplierOpt = { id: number; name: string };

// type AdjustmentRow = {
//   id: number;
//   date: string;
//   warehouse_id: number;
//   product_sku: string;
//   type: "Penambahan" | "Pengurangan";
//   quantity: number;
//   total_value: number;
//   reason?: string;
//   status?: string;
//   evidence_photo_url?: string | null;
//   warehouse?: { name: string };
//   product?: { name: string; unit?: string };
// };

// const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) => (s ? new Date(s).toLocaleDateString("id-ID") : "-");
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function InventoryPage() {
//   const { user } = useAuth();
//   const canApprove = ["Direktur", "Developer", "HEAD/SPV"].includes(user?.role || "");

//   const [adjustments, setAdjustments] = useState<AdjustmentRow[]>([]);
//   const [products, setProducts] = useState<ProductOpt[]>([]);
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>([]);
//   const [suppliers, setSuppliers] = useState<SupplierOpt[]>([]);

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

//   // Active modal
//   const [activeModal, setActiveModal] = useState<"opname" | "transfer" | "stockIn" | "stockOut" | null>(null);

//   // --- STATE OPNAME ---
//   const [opDate, setOpDate] = useState(todayStr());
//   const [opWhId, setOpWhId] = useState("");
//   const [opSku, setOpSku] = useState("");
//   const [opSysStock, setOpSysStock] = useState(0);
//   const [opPhyStock, setOpPhyStock] = useState<number>(0);
//   const [opReason, setOpReason] = useState("");
//   const [opPhoto, setOpPhoto] = useState<File | null>(null);

//   // --- STATE TRANSFER ---
//   const [trDate, setTrDate] = useState(todayStr());
//   const [trFromWh, setTrFromWh] = useState("");
//   const [trToWh, setTrToWh] = useState("");
//   const [trSku, setTrSku] = useState("");
//   const [trQty, setTrQty] = useState<number>(1);
//   const [trNotes, setTrNotes] = useState("");

//   // --- STATE STOCK IN ---
//   const [inDate, setInDate] = useState(todayStr());
//   const [inSupplierId, setInSupplierId] = useState("");
//   const [inWhId, setInWhId] = useState("");
//   const [inSku, setInSku] = useState("");
//   const [inQty, setInQty] = useState<number>(1);
//   const [inPrice, setInPrice] = useState<number>(0);
//   const [inTaxMode, setInTaxMode] = useState<"include" | "exclude">("include");
//   const [inSjFile, setInSjFile] = useState<File | null>(null);
//   const [inNotes, setInNotes] = useState("");

//   // --- STATE STOCK OUT ---
//   const [outDate, setOutDate] = useState(todayStr());
//   const [outPurpose, setOutPurpose] = useState<"Produksi" | "Penjualan" | "Rusak">("Produksi");
//   const [outWhId, setOutWhId] = useState("");
//   const [outSku, setOutSku] = useState("");
//   const [outQty, setOutQty] = useState<number>(1);
//   const [outReason, setOutReason] = useState("");
//   const [outAvailInfo, setOutAvailInfo] = useState({ stock: 0, unit: "Unit", hpp: 0 });

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/inventory");
//       const d = res.data?.data;
//       setAdjustments(d?.adjustments ?? []);
//       setProducts(d?.products ?? []);
//       setWarehouses(d?.warehouses ?? []);
//       setSuppliers(d?.suppliers ?? []);
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memuat data inventori.") });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // Fetch stok sistem otomatis untuk Opname
//   useEffect(() => {
//     if (!opWhId || !opSku) return;
//     api
//       .get("/inventory/current-stock", { params: { warehouse_id: opWhId, product_sku: opSku } })
//       .then((res) => setOpSysStock(Number(res.data?.stock ?? 0)))
//       .catch(() => setOpSysStock(0));
//   }, [opWhId, opSku]);

//   // Fetch stok sistem & HPP otomatis untuk Barang Keluar
//   useEffect(() => {
//     if (!outWhId || !outSku) return;
//     api
//       .get("/inventory/current-stock", { params: { warehouse_id: outWhId, product_sku: outSku } })
//       .then((res) =>
//         setOutAvailInfo({
//           stock: Number(res.data?.stock ?? 0),
//           unit: res.data?.unit || "Unit",
//           hpp: Number(res.data?.hpp ?? 0),
//         })
//       )
//       .catch(() => setOutAvailInfo({ stock: 0, unit: "Unit", hpp: 0 }));
//   }, [outWhId, outSku]);

//   // Kalkulasi Preview Stock In (Include / Exclude PPN 11%)
//   const calcInPreview = () => {
//     if (inTaxMode === "include") {
//       const grandTotal = inPrice * inQty;
//       const totalDpp = (inPrice / 1.11) * inQty;
//       return { dpp: totalDpp, ppn: grandTotal - totalDpp, total: grandTotal };
//     }
//     const totalDpp = inPrice * inQty;
//     const totalPpn = totalDpp * 0.11;
//     return { dpp: totalDpp, ppn: totalPpn, total: totalDpp + totalPpn };
//   };
//   const inPreview = calcInPreview();

//   const opDiff = opPhyStock - opSysStock;
//   const outNeedsApproval = outQty * outAvailInfo.hpp > 1000000;

//   // --- SUBMIT HANDLERS ---
//   const handleOpnameSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const fd = new FormData();
//       fd.append("date", opDate);
//       fd.append("warehouse_id", opWhId);
//       fd.append("product_sku", opSku);
//       fd.append("physical_stock", String(opPhyStock));
//       fd.append("reason", opReason);
//       if (opPhoto) fd.append("evidence_photo", opPhoto);

//       const res = await api.post("/inventory/adjust", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setFeedback({ type: "success", msg: res.data?.message || "Stock Opname berhasil." });
//       setActiveModal(null);
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal menyimpan Stock Opname.") });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleTransferSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/inventory/transfer", {
//         date: trDate,
//         from_warehouse_id: Number(trFromWh),
//         to_warehouse_id: Number(trToWh),
//         product_sku: trSku,
//         quantity: trQty,
//         notes: trNotes,
//       });
//       setFeedback({ type: "success", msg: res.data?.message || "Mutasi antar gudang berhasil." });
//       setActiveModal(null);
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memproses mutasi stok.") });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleStockInSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!inSjFile) {
//       setFeedback({ type: "error", msg: "File Surat Jalan wajib diunggah." });
//       return;
//     }
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const fd = new FormData();
//       fd.append("date", inDate);
//       fd.append("contact_id", inSupplierId);
//       fd.append("warehouse_id", inWhId);
//       fd.append("product_sku", inSku);
//       fd.append("quantity", String(inQty));
//       fd.append("price", String(inPrice));
//       fd.append("tax_mode", inTaxMode);
//       fd.append("surat_jalan", inSjFile);
//       if (inNotes) fd.append("notes", inNotes);

//       const res = await api.post("/inventory/stock-in", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setFeedback({ type: "success", msg: res.data?.message || "Barang masuk berhasil dicatat." });
//       setActiveModal(null);
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memproses barang masuk.") });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleStockOutSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/inventory/stock-out", {
//         date: outDate,
//         warehouse_id: Number(outWhId),
//         product_sku: outSku,
//         quantity: outQty,
//         purpose: outPurpose,
//         reason: outReason,
//       });
//       setFeedback({ type: "success", msg: res.data?.message || "Barang keluar berhasil dicatat." });
//       setActiveModal(null);
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal memproses barang keluar.") });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleApprove = async (id: number) => {
//     if (!window.confirm("Setujui barang keluar ini dan potong stok sekarang?")) return;
//     try {
//       const res = await api.post(`/inventory/${id}/approve`);
//       setFeedback({ type: "success", msg: res.data?.message || "Transaksi berhasil disetujui." });
//       await fetchData();
//     } catch (err) {
//       setFeedback({ type: "error", msg: extractApiError(err, "Gagal menyetujui transaksi.") });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200">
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Archive className="text-teal-600 dark:text-teal-400 w-7 h-7" /> Stok &amp; Penyesuaian
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Sesuaikan jumlah stok fisik per Gudang dan otomatis catat selisih persediaan
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2 w-full sm:w-auto">
//           <button
//             onClick={() => { setTrDate(todayStr()); setTrFromWh(""); setTrToWh(""); setTrSku(""); setTrQty(1); setTrNotes(""); setActiveModal("transfer"); }}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm"
//           >
//             <Repeat className="w-4 h-4" /> Mutasi Antar Gudang
//           </button>
//           <button
//             onClick={() => { setOpDate(todayStr()); setOpWhId(""); setOpSku(""); setOpSysStock(0); setOpPhyStock(0); setOpReason(""); setOpPhoto(null); setActiveModal("opname"); }}
//             className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm"
//           >
//             <Plus className="w-4 h-4" /> Stock Opname
//           </button>
//           <button
//             onClick={() => { setInDate(todayStr()); setInSupplierId(""); setInWhId(""); setInSku(""); setInQty(1); setInPrice(0); setInTaxMode("include"); setInSjFile(null); setInNotes(""); setActiveModal("stockIn"); }}
//             className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm"
//           >
//             <ArrowDownCircle className="w-4 h-4" /> Barang Masuk
//           </button>
//           <button
//             onClick={() => { setOutDate(todayStr()); setOutPurpose("Produksi"); setOutWhId(""); setOutSku(""); setOutQty(1); setOutReason(""); setOutAvailInfo({ stock: 0, unit: "Unit", hpp: 0 }); setActiveModal("stockOut"); }}
//             className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm"
//           >
//             <ArrowUpCircle className="w-4 h-4" /> Barang Keluar
//           </button>
//         </div>
//       </div>

//       {/* TABEL RIWAYAT */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-28">Tanggal</th>
//                 <th className="p-4">Gudang</th>
//                 <th className="p-4">Produk</th>
//                 <th className="p-4 text-center">Tipe Mutasi</th>
//                 <th className="p-4 text-center w-28">Selisih Qty</th>
//                 <th className="p-4 text-right w-36">Nilai Barang</th>
//                 <th className="p-4">Alasan</th>
//                 <th className="p-4 text-center w-36">Aksi / Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr key={i} className="border-b dark:border-slate-700 animate-pulse">
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" /></td>
//                     <td className="p-4"><div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" /></td>
//                     <td className="p-4"><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" /></td>
//                     <td className="p-4"><div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" /></td>
//                   </tr>
//                 ))
//               ) : adjustments.length === 0 ? (
//                 <tr>
//                   <td colSpan={8} className="p-8 text-center text-slate-500">Belum ada riwayat penyesuaian stok.</td>
//                 </tr>
//               ) : (
//                 adjustments.map((adj) => (
//                   <tr key={adj.id} className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
//                     <td className="p-4 text-sm font-mono text-slate-500">{formatDate(adj.date)}</td>
//                     <td className="p-4 text-sm font-bold text-indigo-700 dark:text-indigo-400">{adj.warehouse?.name || "-"}</td>
//                     <td className="p-4 text-sm font-bold">[{adj.product_sku}] {adj.product?.name || "-"}</td>
//                     <td className="p-4 text-center">
//                       {adj.type === "Penambahan" ? (
//                         <span className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowUpRight className="w-3 h-3" /> Tambah
//                         </span>
//                       ) : (
//                         <span className="inline-flex items-center gap-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowDownRight className="w-3 h-3" /> Kurang
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-center">
//                       {adj.quantity.toLocaleString("id-ID")} {adj.product?.unit || ""}
//                     </td>
//                     <td className="p-4 text-sm text-right">{formatRp(adj.total_value)}</td>
//                     <td className="p-4 text-sm text-slate-500 dark:text-slate-400 italic">{adj.reason}</td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         {adj.evidence_photo_url && (
//                           <a
//                             href={adj.evidence_photo_url}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-1.5 rounded-lg"
//                             title="Lihat Foto Bukti / Surat Jalan"
//                           >
//                             <ImageIcon className="w-4 h-4" />
//                           </a>
//                         )}
//                         {adj.status === "Menunggu Approval" ? (
//                           canApprove ? (
//                             <button
//                               onClick={() => handleApprove(adj.id)}
//                               className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
//                             >
//                               <Check className="w-3.5 h-3.5" /> Approve
//                             </button>
//                           ) : (
//                             <span className="px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full text-[11px] font-bold">
//                               Menunggu Bos
//                             </span>
//                           )
//                         ) : (
//                           <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
//                             Approved
//                           </span>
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

//       {/* MODAL 1: STOCK OPNAME */}
//       {activeModal === "opname" && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-teal-600">
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold">Form Stock Opname (Penyesuaian Fisik)</h3>
//               <button onClick={() => setActiveModal(null)}><X className="w-5 h-5 text-slate-400" /></button>
//             </div>
//             <form onSubmit={handleOpnameSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Tanggal</label>
//                   <input type="date" required value={opDate} onChange={(e) => setOpDate(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5" />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-indigo-800 dark:text-indigo-400 mb-1">Lokasi Gudang</label>
//                   <select required value={opWhId} onChange={(e) => setOpWhId(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5">
//                     <option value="" disabled>-- Pilih Gudang --</option>
//                     {warehouses.map((w) => <option key={w.id} value={w.id}>{w.code ? `[${w.code}] ` : ""}{w.name}</option>)}
//                   </select>
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-teal-800 dark:text-teal-400 mb-1">Pilih Produk</label>
//                 <select required value={opSku} onChange={(e) => setOpSku(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5">
//                   <option value="" disabled>-- Pilih Produk --</option>
//                   {products.map((p) => <option key={p.sku} value={p.sku}>[{p.sku}] {p.name}</option>)}
//                 </select>
//               </div>
//               <div className="grid grid-cols-3 gap-3 bg-teal-50 dark:bg-teal-900/20 p-4 rounded-lg border border-teal-100 dark:border-teal-900/30">
//                 <div>
//                   <label className="block text-xs font-bold text-slate-500 mb-1">Stok Sistem</label>
//                   <input type="text" readOnly value={opSysStock} className="w-full border bg-slate-100 dark:bg-slate-800 rounded-lg p-2.5 text-center font-bold" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-teal-700 dark:text-teal-300 mb-1">Stok Fisik (Nyata)</label>
//                   <input type="number" required min={0} value={opPhyStock} onChange={(e) => setOpPhyStock(Number(e.target.value) || 0)} className="w-full border-2 border-teal-500 dark:bg-slate-700 rounded-lg p-2.5 text-center font-black" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-500 mb-1">Selisih (Fisik - Sistem)</label>
//                   <input
//                     type="text"
//                     readOnly
//                     value={`${opDiff > 0 ? "+" : ""}${opDiff}`}
//                     className={`w-full border bg-slate-100 dark:bg-slate-800 rounded-lg p-2.5 text-center font-black ${
//                       opDiff > 0 ? "text-emerald-600" : opDiff < 0 ? "text-red-600" : "text-slate-500"
//                     }`}
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">Foto Bukti Opname (Wajib jika selisih ≠ 0, Max 2MB)</label>
//                 <input type="file" accept="image/*" onChange={(e) => setOpPhoto(e.target.files?.[0] ?? null)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2 text-xs" />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">Berita Acara / Alasan Penyesuaian</label>
//                 <textarea required rows={2} value={opReason} onChange={(e) => setOpReason(e.target.value)} placeholder="Cth: Barang susut / rusak..." className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5" />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button type="button" onClick={() => setActiveModal(null)} className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 rounded-lg">Batal</button>
//                 <button type="submit" disabled={submitting} className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <Save className="w-4 h-4" /> Simpan &amp; Jurnal
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL 2: MUTASI ANTAR GUDANG */}
//       {activeModal === "transfer" && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600">
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-blue-50 dark:bg-blue-900/20">
//               <h3 className="text-xl font-bold text-blue-900 dark:text-blue-400 flex items-center gap-2">
//                 <Repeat className="w-5 h-5" /> Transfer Stok Internal
//               </h3>
//               <button onClick={() => setActiveModal(null)}><X className="w-5 h-5 text-slate-400" /></button>
//             </div>
//             <form onSubmit={handleTransferSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-rose-700 mb-1">Gudang Asal (Keluar)</label>
//                   <select required value={trFromWh} onChange={(e) => setTrFromWh(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5">
//                     <option value="" disabled>-- Pilih Gudang Asal --</option>
//                     {warehouses.map((w) => <option key={w.id} value={w.id}>{w.code ? `[${w.code}] ` : ""}{w.name}</option>)}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-emerald-700 mb-1">Gudang Tujuan (Masuk)</label>
//                   <select required value={trToWh} onChange={(e) => setTrToWh(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5">
//                     <option value="" disabled>-- Pilih Gudang Tujuan --</option>
//                     {warehouses.map((w) => <option key={w.id} value={w.id}>{w.code ? `[${w.code}] ` : ""}{w.name}</option>)}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold mb-1">Pilih Produk</label>
//                   <select required value={trSku} onChange={(e) => setTrSku(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5">
//                     <option value="" disabled>-- Pilih Produk --</option>
//                     {products.map((p) => <option key={p.sku} value={p.sku}>[{p.sku}] {p.name}</option>)}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold mb-1">Jumlah Pemindahan</label>
//                   <input type="number" required min={1} value={trQty} onChange={(e) => setTrQty(Number(e.target.value) || 1)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 text-center font-bold" />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">Catatan Pengiriman Internal (Opsional)</label>
//                 <textarea rows={2} value={trNotes} onChange={(e) => setTrNotes(e.target.value)} placeholder="Cth: Driver Budi, Nopol L 1234 AB..." className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5" />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button type="button" onClick={() => setActiveModal(null)} className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 rounded-lg">Batal</button>
//                 <button type="submit" disabled={submitting} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <Repeat className="w-4 h-4" /> Proses Pindahkan Stok
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL 3: BARANG MASUK */}
//       {activeModal === "stockIn" && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-emerald-600">
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
//               <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
//                 <ArrowDownCircle className="w-5 h-5" /> Catat Barang Masuk
//               </h3>
//               <button onClick={() => setActiveModal(null)}><X className="w-5 h-5 text-slate-400" /></button>
//             </div>
//             <form onSubmit={handleStockInSubmit} className="p-6 space-y-4 overflow-y-auto">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Tanggal Masuk</label>
//                   <input type="date" required value={inDate} onChange={(e) => setInDate(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5" />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Supplier / Nama PG</label>
//                   <select required value={inSupplierId} onChange={(e) => setInSupplierId(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5">
//                     <option value="" disabled>-- Pilih Supplier / PG --</option>
//                     {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Gudang Tujuan</label>
//                   <select required value={inWhId} onChange={(e) => setInWhId(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5">
//                     <option value="" disabled>-- Pilih Gudang --</option>
//                     {warehouses.map((w) => <option key={w.id} value={w.id}>{w.code ? `[${w.code}] ` : ""}{w.name}</option>)}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Pilih Barang</label>
//                   <select required value={inSku} onChange={(e) => setInSku(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5">
//                     <option value="" disabled>-- Pilih Produk --</option>
//                     {products.map((p) => <option key={p.sku} value={p.sku}>[{p.sku}] {p.name} ({p.unit || "Unit"})</option>)}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Qty Masuk</label>
//                   <input type="number" required min={1} value={inQty} onChange={(e) => setInQty(Number(e.target.value) || 1)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center" />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Harga Beli / Unit (Rp)</label>
//                   <input type="number" required min={0} value={inPrice || ""} onChange={(e) => setInPrice(Number(e.target.value) || 0)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-right" />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Tipe Pajak (PPN 11%)</label>
//                   <select value={inTaxMode} onChange={(e) => setInTaxMode(e.target.value as "include" | "exclude")} className="w-full border border-emerald-300 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-lg p-2.5 font-bold">
//                     <option value="include">Include PPN</option>
//                     <option value="exclude">Exclude PPN</option>
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-lg border dark:border-slate-700 text-center">
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">Total DPP</p>
//                   <p className="text-sm font-black mt-0.5">{formatRp(inPreview.dpp)}</p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">Total PPN (11%)</p>
//                   <p className="text-sm font-black text-amber-600 mt-0.5">{formatRp(inPreview.ppn)}</p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">Grand Total</p>
//                   <p className="text-sm font-black text-emerald-600 mt-0.5">{formatRp(inPreview.total)}</p>
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">Upload Surat Jalan (JPG / PNG / PDF, Max 2MB)</label>
//                 <input type="file" required accept=".jpg,.jpeg,.png,.pdf" onChange={(e) => setInSjFile(e.target.files?.[0] ?? null)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2 text-xs" />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">Catatan / No. Surat Jalan (Opsional)</label>
//                 <textarea rows={2} value={inNotes} onChange={(e) => setInNotes(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5" />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button type="button" onClick={() => setActiveModal(null)} className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 rounded-lg">Batal</button>
//                 <button type="submit" disabled={submitting} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <Save className="w-4 h-4" /> Simpan Barang Masuk
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL 4: BARANG KELUAR */}
//       {activeModal === "stockOut" && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600">
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-xl font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <ArrowUpCircle className="w-5 h-5" /> Catat Barang Keluar
//               </h3>
//               <button onClick={() => setActiveModal(null)}><X className="w-5 h-5 text-slate-400" /></button>
//             </div>
//             <form onSubmit={handleStockOutSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Tanggal</label>
//                   <input type="date" required value={outDate} onChange={(e) => setOutDate(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5" />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Tujuan Pengeluaran</label>
//                   <select value={outPurpose} onChange={(e) => setOutPurpose(e.target.value as "Produksi" | "Penjualan" | "Rusak")} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold">
//                     <option value="Produksi">Produksi</option>
//                     <option value="Penjualan">Penjualan</option>
//                     <option value="Rusak">Rusak / Susut</option>
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Gudang Asal</label>
//                   <select required value={outWhId} onChange={(e) => setOutWhId(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5">
//                     <option value="" disabled>-- Pilih Gudang --</option>
//                     {warehouses.map((w) => <option key={w.id} value={w.id}>{w.code ? `[${w.code}] ` : ""}{w.name}</option>)}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Pilih Barang</label>
//                   <select required value={outSku} onChange={(e) => setOutSku(e.target.value)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5">
//                     <option value="" disabled>-- Pilih Produk --</option>
//                     {products.map((p) => <option key={p.sku} value={p.sku}>[{p.sku}] {p.name}</option>)}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-4 items-center">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">Qty Keluar</label>
//                   <input type="number" required min={1} value={outQty} onChange={(e) => setOutQty(Number(e.target.value) || 1)} className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center" />
//                 </div>
//                 <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border dark:border-slate-700 text-xs">
//                   <span className="text-slate-500">Sisa Stok Gudang:</span>{" "}
//                   <b className="text-sm">{outAvailInfo.stock.toLocaleString("id-ID")} {outAvailInfo.unit}</b>
//                 </div>
//               </div>
//               {outNeedsApproval && (
//                 <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-lg text-xs text-amber-800 dark:text-amber-300 font-bold">
//                   ⚠️ Nilai transaksi melebihi Rp 1.000.000. Pengajuan akan masuk status "Menunggu Approval Bos" sebelum stok dipotong.
//                 </div>
//               )}
//               <div>
//                 <label className="block text-sm font-semibold mb-1">Keterangan</label>
//                 <textarea required rows={2} value={outReason} onChange={(e) => setOutReason(e.target.value)} placeholder="Catatan detail pengeluaran barang..." className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5" />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button type="button" onClick={() => setActiveModal(null)} className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 rounded-lg">Batal</button>
//                 <button type="submit" disabled={submitting} className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   <Save className="w-4 h-4" /> Simpan Barang Keluar
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/InventoryPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   Archive,
//   Repeat,
//   Plus,
//   ArrowDownCircle,
//   ArrowUpCircle,
//   ArrowUpRight,
//   ArrowDownRight,
//   Image as ImageIcon,
//   Check,
//   X,
//   Save,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type ProductOpt = { sku: string; name: string; unit?: string };
// type WarehouseOpt = { id: number; code?: string; name: string };
// type SupplierOpt = { id: number; name: string };

// type AdjustmentRow = {
//   id: number;
//   date: string;
//   warehouse_id: number;
//   product_sku: string;
//   type: "Penambahan" | "Pengurangan";
//   quantity: number;
//   total_value: number;
//   reason?: string;
//   status?: string;
//   evidence_photo_url?: string | null;
//   warehouse?: { name: string };
//   product?: { name: string; unit?: string };
// };

// type InventoryMainCache = {
//   adjustments: AdjustmentRow[];
//   products: ProductOpt[];
//   warehouses: WarehouseOpt[];
//   suppliers: SupplierOpt[];
// };

// const CACHE_KEY = "bmp_inventory_main_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function InventoryPage() {
//   const { user } = useAuth();
//   const canApprove = ["Direktur", "Developer", "HEAD/SPV"].includes(
//     user?.role || ""
//   );

//   const initialCacheRef = useRef<InventoryMainCache | null>(
//     readSwrCache<InventoryMainCache>(CACHE_KEY)
//   );

//   const [adjustments, setAdjustments] = useState<AdjustmentRow[]>(
//     () => initialCacheRef.current?.adjustments ?? []
//   );
//   const [products, setProducts] = useState<ProductOpt[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOpt[]>(
//     () => initialCacheRef.current?.suppliers ?? []
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Active modal
//   const [activeModal, setActiveModal] = useState<
//     "opname" | "transfer" | "stockIn" | "stockOut" | null
//   >(null);

//   // --- STATE OPNAME ---
//   const [opDate, setOpDate] = useState(todayStr());
//   const [opWhId, setOpWhId] = useState("");
//   const [opSku, setOpSku] = useState("");
//   const [opSysStock, setOpSysStock] = useState(0);
//   const [opPhyStock, setOpPhyStock] = useState<number>(0);
//   const [opReason, setOpReason] = useState("");
//   const [opPhoto, setOpPhoto] = useState<File | null>(null);

//   // --- STATE TRANSFER ---
//   const [trDate, setTrDate] = useState(todayStr());
//   const [trFromWh, setTrFromWh] = useState("");
//   const [trToWh, setTrToWh] = useState("");
//   const [trSku, setTrSku] = useState("");
//   const [trQty, setTrQty] = useState<number>(1);
//   const [trNotes, setTrNotes] = useState("");

//   // --- STATE STOCK IN ---
//   const [inDate, setInDate] = useState(todayStr());
//   const [inSupplierId, setInSupplierId] = useState("");
//   const [inWhId, setInWhId] = useState("");
//   const [inSku, setInSku] = useState("");
//   const [inQty, setInQty] = useState<number>(1);
//   const [inPrice, setInPrice] = useState<number>(0);
//   const [inTaxMode, setInTaxMode] = useState<"include" | "exclude">("include");
//   const [inSjFile, setInSjFile] = useState<File | null>(null);
//   const [inNotes, setInNotes] = useState("");

//   // --- STATE STOCK OUT ---
//   const [outDate, setOutDate] = useState(todayStr());
//   const [outPurpose, setOutPurpose] = useState<
//     "Produksi" | "Penjualan" | "Rusak"
//   >("Produksi");
//   const [outWhId, setOutWhId] = useState("");
//   const [outSku, setOutSku] = useState("");
//   const [outQty, setOutQty] = useState<number>(1);
//   const [outReason, setOutReason] = useState("");
//   const [outAvailInfo, setOutAvailInfo] = useState({
//     stock: 0,
//     unit: "Unit",
//     hpp: 0,
//   });

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/inventory", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: InventoryMainCache = {
//         adjustments: d?.adjustments ?? [],
//         products: d?.products ?? [],
//         warehouses: d?.warehouses ?? [],
//         suppliers: d?.suppliers ?? [],
//       };
//       setAdjustments(fresh.adjustments);
//       setProducts(fresh.products);
//       setWarehouses(fresh.warehouses);
//       setSuppliers(fresh.suppliers);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data inventori."),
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

//   // Fetch stok sistem otomatis untuk Opname
//   useEffect(() => {
//     if (!opWhId || !opSku) return;
//     api
//       .get("/inventory/current-stock", {
//         params: { warehouse_id: opWhId, product_sku: opSku },
//       })
//       .then((res) => setOpSysStock(Number(res.data?.stock ?? 0)))
//       .catch(() => setOpSysStock(0));
//   }, [opWhId, opSku]);

//   // Fetch stok sistem & HPP otomatis untuk Barang Keluar
//   useEffect(() => {
//     if (!outWhId || !outSku) return;
//     api
//       .get("/inventory/current-stock", {
//         params: { warehouse_id: outWhId, product_sku: outSku },
//       })
//       .then((res) =>
//         setOutAvailInfo({
//           stock: Number(res.data?.stock ?? 0),
//           unit: res.data?.unit || "Unit",
//           hpp: Number(res.data?.hpp ?? 0),
//         })
//       )
//       .catch(() => setOutAvailInfo({ stock: 0, unit: "Unit", hpp: 0 }));
//   }, [outWhId, outSku]);

//   // Kalkulasi Preview Stock In (Include / Exclude PPN 11%)
//   const calcInPreview = () => {
//     if (inTaxMode === "include") {
//       const grandTotal = inPrice * inQty;
//       const totalDpp = (inPrice / 1.11) * inQty;
//       return { dpp: totalDpp, ppn: grandTotal - totalDpp, total: grandTotal };
//     }
//     const totalDpp = inPrice * inQty;
//     const totalPpn = totalDpp * 0.11;
//     return { dpp: totalDpp, ppn: totalPpn, total: totalDpp + totalPpn };
//   };
//   const inPreview = calcInPreview();

//   const opDiff = opPhyStock - opSysStock;
//   const outNeedsApproval = outQty * outAvailInfo.hpp > 1000000;

//   const invalidateAfterMutation = async () => {
//     clearSwrCacheByPrefix("bmp_inventory_");
//     clearSwrCacheByPrefix("bmp_products_");
//     clearSwrCacheByPrefix("bmp_product_detail_");
//     await fetchData(true);
//     window.dispatchEvent(new CustomEvent("finance-updated"));
//   };

//   // --- SUBMIT HANDLERS ---
//   const handleOpnameSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const fd = new FormData();
//       fd.append("date", opDate);
//       fd.append("warehouse_id", opWhId);
//       fd.append("product_sku", opSku);
//       fd.append("physical_stock", String(opPhyStock));
//       fd.append("reason", opReason);
//       if (opPhoto) fd.append("evidence_photo", opPhoto);

//       const res = await api.post("/inventory/adjust", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Stock Opname berhasil.",
//       });
//       setActiveModal(null);
//       await invalidateAfterMutation();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan Stock Opname."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleTransferSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/inventory/transfer", {
//         date: trDate,
//         from_warehouse_id: Number(trFromWh),
//         to_warehouse_id: Number(trToWh),
//         product_sku: trSku,
//         quantity: trQty,
//         notes: trNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Mutasi antar gudang berhasil.",
//       });
//       setActiveModal(null);
//       await invalidateAfterMutation();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses mutasi stok."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleStockInSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!inSjFile) {
//       setFeedback({ type: "error", msg: "File Surat Jalan wajib diunggah." });
//       return;
//     }
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const fd = new FormData();
//       fd.append("date", inDate);
//       fd.append("contact_id", inSupplierId);
//       fd.append("warehouse_id", inWhId);
//       fd.append("product_sku", inSku);
//       fd.append("quantity", String(inQty));
//       fd.append("price", String(inPrice));
//       fd.append("tax_mode", inTaxMode);
//       fd.append("surat_jalan", inSjFile);
//       if (inNotes) fd.append("notes", inNotes);

//       const res = await api.post("/inventory/stock-in", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Barang masuk berhasil dicatat.",
//       });
//       setActiveModal(null);
//       await invalidateAfterMutation();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses barang masuk."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleStockOutSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/inventory/stock-out", {
//         date: outDate,
//         warehouse_id: Number(outWhId),
//         product_sku: outSku,
//         quantity: outQty,
//         purpose: outPurpose,
//         reason: outReason,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Barang keluar berhasil dicatat.",
//       });
//       setActiveModal(null);
//       await invalidateAfterMutation();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses barang keluar."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleApprove = async (id: number) => {
//     if (!window.confirm("Setujui barang keluar ini dan potong stok sekarang?"))
//       return;
//     try {
//       const res = await api.post(`/inventory/${id}/approve`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Transaksi berhasil disetujui.",
//       });
//       await invalidateAfterMutation();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyetujui transaksi."),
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Archive className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
//             Stok &amp; Penyesuaian
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Sesuaikan jumlah stok fisik per Gudang dan otomatis catat selisih
//             persediaan
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={() => {
//               setTrDate(todayStr());
//               setTrFromWh("");
//               setTrToWh("");
//               setTrSku("");
//               setTrQty(1);
//               setTrNotes("");
//               setActiveModal("transfer");
//             }}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
//           >
//             <Repeat className="w-4 h-4" /> Mutasi Antar Gudang
//           </button>
//           <button
//             type="button"
//             onClick={() => {
//               setOpDate(todayStr());
//               setOpWhId("");
//               setOpSku("");
//               setOpSysStock(0);
//               setOpPhyStock(0);
//               setOpReason("");
//               setOpPhoto(null);
//               setActiveModal("opname");
//             }}
//             className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
//           >
//             <Plus className="w-4 h-4" /> Stock Opname
//           </button>
//           <button
//             type="button"
//             onClick={() => {
//               setInDate(todayStr());
//               setInSupplierId("");
//               setInWhId("");
//               setInSku("");
//               setInQty(1);
//               setInPrice(0);
//               setInTaxMode("include");
//               setInSjFile(null);
//               setInNotes("");
//               setActiveModal("stockIn");
//             }}
//             className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
//           >
//             <ArrowDownCircle className="w-4 h-4" /> Barang Masuk
//           </button>
//           <button
//             type="button"
//             onClick={() => {
//               setOutDate(todayStr());
//               setOutPurpose("Produksi");
//               setOutWhId("");
//               setOutSku("");
//               setOutQty(1);
//               setOutReason("");
//               setOutAvailInfo({ stock: 0, unit: "Unit", hpp: 0 });
//               setActiveModal("stockOut");
//             }}
//             className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
//           >
//             <ArrowUpCircle className="w-4 h-4" /> Barang Keluar
//           </button>
//         </div>
//       </div>

//       {/* TABEL RIWAYAT */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-28">Tanggal</th>
//                 <th className="p-4">Gudang</th>
//                 <th className="p-4">Produk</th>
//                 <th className="p-4 text-center">Tipe Mutasi</th>
//                 <th className="p-4 text-center w-28">Selisih Qty</th>
//                 <th className="p-4 text-right w-36">Nilai Barang</th>
//                 <th className="p-4">Alasan</th>
//                 <th className="p-4 text-center w-36">Aksi / Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : adjustments.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada riwayat penyesuaian stok.
//                   </td>
//                 </tr>
//               ) : (
//                 adjustments.map((adj) => (
//                   <tr
//                     key={adj.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-mono text-slate-500 dark:text-slate-400">
//                       {formatDate(adj.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-700 dark:text-indigo-400">
//                       {adj.warehouse?.name || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       [{adj.product_sku}] {adj.product?.name || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       {adj.type === "Penambahan" ? (
//                         <span className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowUpRight className="w-3 h-3" /> Tambah
//                         </span>
//                       ) : (
//                         <span className="inline-flex items-center gap-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowDownRight className="w-3 h-3" /> Kurang
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-center">
//                       {adj.quantity.toLocaleString("id-ID")}{" "}
//                       {adj.product?.unit || ""}
//                     </td>
//                     <td className="p-4 text-sm text-right">
//                       {formatRp(adj.total_value)}
//                     </td>
//                     <td className="p-4 text-sm text-slate-500 dark:text-slate-400 italic">
//                       {adj.reason}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         {adj.evidence_photo_url && (
//                           <a
//                             href={adj.evidence_photo_url}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-1.5 rounded-lg"
//                             title="Lihat Foto Bukti / Surat Jalan"
//                           >
//                             <ImageIcon className="w-4 h-4" />
//                           </a>
//                         )}
//                         {adj.status === "Menunggu Approval" ? (
//                           canApprove ? (
//                             <button
//                               type="button"
//                               onClick={() => handleApprove(adj.id)}
//                               className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
//                             >
//                               <Check className="w-3.5 h-3.5" /> Approve
//                             </button>
//                           ) : (
//                             <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-[11px] font-bold">
//                               Menunggu Bos
//                             </span>
//                           )
//                         ) : (
//                           <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
//                             Approved
//                           </span>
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

//       {/* MODAL 1: STOCK OPNAME */}
//       {activeModal === "opname" && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-teal-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold">
//                 Form Stock Opname (Penyesuaian Fisik)
//               </h3>
//               <button type="button" onClick={() => setActiveModal(null)}>
//                 <X className="w-5 h-5 text-slate-400" />
//               </button>
//             </div>
//             <form onSubmit={handleOpnameSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={opDate}
//                     onChange={(e) => setOpDate(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-indigo-800 dark:text-indigo-400 mb-1">
//                     Lokasi Gudang
//                   </label>
//                   <select
//                     required
//                     value={opWhId}
//                     onChange={(e) => setOpWhId(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang --
//                     </option>
//                     {warehouses.map((w) => (
//                       <option key={w.id} value={w.id}>
//                         {w.code ? `[${w.code}] ` : ""}
//                         {w.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-teal-800 dark:text-teal-400 mb-1">
//                   Pilih Produk
//                 </label>
//                 <select
//                   required
//                   value={opSku}
//                   onChange={(e) => setOpSku(e.target.value)}
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Produk --
//                   </option>
//                   {products.map((p) => (
//                     <option key={p.sku} value={p.sku}>
//                       [{p.sku}] {p.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="grid grid-cols-3 gap-3 bg-teal-50 dark:bg-teal-900/20 p-4 rounded-lg border border-teal-100 dark:border-teal-900/30">
//                 <div>
//                   <label className="block text-xs font-bold text-slate-500 mb-1">
//                     Stok Sistem
//                   </label>
//                   <input
//                     type="text"
//                     readOnly
//                     value={opSysStock}
//                     className="w-full border bg-slate-100 dark:bg-slate-800 dark:border-slate-700 rounded-lg p-2.5 text-center font-bold"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-teal-700 dark:text-teal-300 mb-1">
//                     Stok Fisik (Nyata)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     value={opPhyStock}
//                     onChange={(e) => setOpPhyStock(Number(e.target.value) || 0)}
//                     className="w-full border-2 border-teal-500 dark:bg-slate-700 rounded-lg p-2.5 text-center font-black"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-500 mb-1">
//                     Selisih (Fisik - Sistem)
//                   </label>
//                   <input
//                     type="text"
//                     readOnly
//                     value={`${opDiff > 0 ? "+" : ""}${opDiff}`}
//                     className={`w-full border bg-slate-100 dark:bg-slate-800 dark:border-slate-700 rounded-lg p-2.5 text-center font-black ${
//                       opDiff > 0
//                         ? "text-emerald-600"
//                         : opDiff < 0
//                         ? "text-red-600"
//                         : "text-slate-500"
//                     }`}
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Foto Bukti Opname (Wajib jika selisih ≠ 0, Max 2MB)
//                 </label>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => setOpPhoto(e.target.files?.[0] ?? null)}
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2 text-xs"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Berita Acara / Alasan Penyesuaian
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={opReason}
//                   onChange={(e) => setOpReason(e.target.value)}
//                   placeholder="Cth: Barang susut / rusak..."
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setActiveModal(null)}
//                   className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" /> Simpan &amp; Jurnal
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL 2: MUTASI ANTAR GUDANG */}
//       {activeModal === "transfer" && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-blue-50 dark:bg-blue-900/20">
//               <h3 className="text-xl font-bold text-blue-900 dark:text-blue-400 flex items-center gap-2">
//                 <Repeat className="w-5 h-5" /> Transfer Stok Internal
//               </h3>
//               <button type="button" onClick={() => setActiveModal(null)}>
//                 <X className="w-5 h-5 text-slate-400" />
//               </button>
//             </div>
//             <form onSubmit={handleTransferSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Tanggal Mutasi
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={trDate}
//                   onChange={(e) => setTrDate(e.target.value)}
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-rose-700 dark:text-rose-400 mb-1">
//                     Gudang Asal (Keluar)
//                   </label>
//                   <select
//                     required
//                     value={trFromWh}
//                     onChange={(e) => setTrFromWh(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang Asal --
//                     </option>
//                     {warehouses.map((w) => (
//                       <option key={w.id} value={w.id}>
//                         {w.code ? `[${w.code}] ` : ""}
//                         {w.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-1">
//                     Gudang Tujuan (Masuk)
//                   </label>
//                   <select
//                     required
//                     value={trToWh}
//                     onChange={(e) => setTrToWh(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang Tujuan --
//                     </option>
//                     {warehouses.map((w) => (
//                       <option key={w.id} value={w.id}>
//                         {w.code ? `[${w.code}] ` : ""}
//                         {w.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold mb-1">
//                     Pilih Produk
//                   </label>
//                   <select
//                     required
//                     value={trSku}
//                     onChange={(e) => setTrSku(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Produk --
//                     </option>
//                     {products.map((p) => (
//                       <option key={p.sku} value={p.sku}>
//                         [{p.sku}] {p.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold mb-1">
//                     Jumlah Pemindahan
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={trQty}
//                     onChange={(e) => setTrQty(Number(e.target.value) || 1)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 text-center font-bold"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Catatan Pengiriman Internal (Opsional)
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={trNotes}
//                   onChange={(e) => setTrNotes(e.target.value)}
//                   placeholder="Cth: Driver Budi, Nopol L 1234 AB..."
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setActiveModal(null)}
//                   className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Repeat className="w-4 h-4" /> Proses Pindahkan Stok
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL 3: BARANG MASUK */}
//       {activeModal === "stockIn" && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-emerald-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
//               <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
//                 <ArrowDownCircle className="w-5 h-5" /> Catat Barang Masuk
//               </h3>
//               <button type="button" onClick={() => setActiveModal(null)}>
//                 <X className="w-5 h-5 text-slate-400" />
//               </button>
//             </div>
//             <form
//               onSubmit={handleStockInSubmit}
//               className="p-6 space-y-4 overflow-y-auto"
//             >
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal Masuk
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={inDate}
//                     onChange={(e) => setInDate(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Supplier / Nama PG
//                   </label>
//                   <select
//                     required
//                     value={inSupplierId}
//                     onChange={(e) => setInSupplierId(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Supplier / PG --
//                     </option>
//                     {suppliers.map((s) => (
//                       <option key={s.id} value={s.id}>
//                         {s.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Gudang Tujuan
//                   </label>
//                   <select
//                     required
//                     value={inWhId}
//                     onChange={(e) => setInWhId(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang --
//                     </option>
//                     {warehouses.map((w) => (
//                       <option key={w.id} value={w.id}>
//                         {w.code ? `[${w.code}] ` : ""}
//                         {w.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Pilih Barang
//                   </label>
//                   <select
//                     required
//                     value={inSku}
//                     onChange={(e) => setInSku(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Produk --
//                     </option>
//                     {products.map((p) => (
//                       <option key={p.sku} value={p.sku}>
//                         [{p.sku}] {p.name} ({p.unit || "Unit"})
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Qty Masuk
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={inQty}
//                     onChange={(e) => setInQty(Number(e.target.value) || 1)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Harga Beli / Unit (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     value={inPrice || ""}
//                     onChange={(e) => setInPrice(Number(e.target.value) || 0)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-right"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tipe Pajak (PPN 11%)
//                   </label>
//                   <select
//                     value={inTaxMode}
//                     onChange={(e) =>
//                       setInTaxMode(e.target.value as "include" | "exclude")
//                     }
//                     className="w-full border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-lg p-2.5 font-bold"
//                   >
//                     <option value="include">Include PPN</option>
//                     <option value="exclude">Exclude PPN</option>
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-lg border dark:border-slate-700 text-center">
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Total DPP
//                   </p>
//                   <p className="text-sm font-black mt-0.5">
//                     {formatRp(inPreview.dpp)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Total PPN (11%)
//                   </p>
//                   <p className="text-sm font-black text-amber-600 mt-0.5">
//                     {formatRp(inPreview.ppn)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Grand Total
//                   </p>
//                   <p className="text-sm font-black text-emerald-600 mt-0.5">
//                     {formatRp(inPreview.total)}
//                   </p>
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Upload Surat Jalan (JPG / PNG / PDF, Max 2MB)
//                 </label>
//                 <input
//                   type="file"
//                   required
//                   accept=".jpg,.jpeg,.png,.pdf"
//                   onChange={(e) => setInSjFile(e.target.files?.[0] ?? null)}
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2 text-xs"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Catatan / No. Surat Jalan (Opsional)
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={inNotes}
//                   onChange={(e) => setInNotes(e.target.value)}
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setActiveModal(null)}
//                   className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" /> Simpan Barang Masuk
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL 4: BARANG KELUAR */}
//       {activeModal === "stockOut" && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-xl font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <ArrowUpCircle className="w-5 h-5" /> Catat Barang Keluar
//               </h3>
//               <button type="button" onClick={() => setActiveModal(null)}>
//                 <X className="w-5 h-5 text-slate-400" />
//               </button>
//             </div>
//             <form onSubmit={handleStockOutSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={outDate}
//                     onChange={(e) => setOutDate(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tujuan Pengeluaran
//                   </label>
//                   <select
//                     value={outPurpose}
//                     onChange={(e) =>
//                       setOutPurpose(
//                         e.target.value as "Produksi" | "Penjualan" | "Rusak"
//                       )
//                     }
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold"
//                   >
//                     <option value="Produksi">Produksi</option>
//                     <option value="Penjualan">Penjualan</option>
//                     <option value="Rusak">Rusak / Susut</option>
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Gudang Asal
//                   </label>
//                   <select
//                     required
//                     value={outWhId}
//                     onChange={(e) => setOutWhId(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang --
//                     </option>
//                     {warehouses.map((w) => (
//                       <option key={w.id} value={w.id}>
//                         {w.code ? `[${w.code}] ` : ""}
//                         {w.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Pilih Barang
//                   </label>
//                   <select
//                     required
//                     value={outSku}
//                     onChange={(e) => setOutSku(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Produk --
//                     </option>
//                     {products.map((p) => (
//                       <option key={p.sku} value={p.sku}>
//                         [{p.sku}] {p.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-4 items-center">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Qty Keluar
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={outQty}
//                     onChange={(e) => setOutQty(Number(e.target.value) || 1)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center"
//                   />
//                 </div>
//                 <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border dark:border-slate-700 text-xs">
//                   <span className="text-slate-500">Sisa Stok Gudang:</span>{" "}
//                   <b className="text-sm">
//                     {outAvailInfo.stock.toLocaleString("id-ID")}{" "}
//                     {outAvailInfo.unit}
//                   </b>
//                 </div>
//               </div>
//               {outNeedsApproval && (
//                 <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-lg text-xs text-amber-800 dark:text-amber-300 font-bold">
//                   ⚠️ Nilai transaksi melebihi Rp 1.000.000. Pengajuan akan masuk
//                   status &quot;Menunggu Approval Bos&quot; sebelum stok
//                   dipotong.
//                 </div>
//               )}
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Keterangan
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={outReason}
//                   onChange={(e) => setOutReason(e.target.value)}
//                   placeholder="Catatan detail pengeluaran barang..."
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setActiveModal(null)}
//                   className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" /> Simpan Barang Keluar
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/InventoryPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Archive,
//   Repeat,
//   Plus,
//   ArrowDownCircle,
//   ArrowUpCircle,
//   ArrowUpRight,
//   ArrowDownRight,
//   Image as ImageIcon,
//   Check,
//   X,
//   Save,
//   Search,
//   RotateCcw,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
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

// type ProductOpt = { sku: string; name: string; unit?: string };
// type WarehouseOpt = { id: number; code?: string; name: string };
// type SupplierOpt = { id: number; name: string };

// type AdjustmentRow = {
//   id: number;
//   date: string;
//   warehouse_id: number;
//   product_sku: string;
//   type: "Penambahan" | "Pengurangan";
//   quantity: number;
//   total_value: number;
//   reason?: string;
//   status?: string;
//   evidence_photo_url?: string | null;
//   warehouse?: { name: string };
//   product?: { name: string; unit?: string };
// };

// type InventoryMainCache = {
//   adjustments: AdjustmentRow[];
//   products: ProductOpt[];
//   warehouses: WarehouseOpt[];
//   suppliers: SupplierOpt[];
// };

// type AdjTextCol = "warehouse" | "product" | "type" | "reason" | "status";
// type AdjSortCol = AdjTextCol | "date" | "quantity" | "total_value";

// const ADJ_TEXT_COLS: readonly AdjTextCol[] = [
//   "warehouse",
//   "product",
//   "type",
//   "reason",
//   "status",
// ];

// const ADJ_COL_LABELS: Record<AdjSortCol, string> = {
//   date: "Tanggal",
//   warehouse: "Gudang",
//   product: "Produk",
//   type: "Tipe Mutasi",
//   quantity: "Selisih Qty",
//   total_value: "Nilai Barang",
//   reason: "Alasan",
//   status: "Status",
// };

// const CACHE_KEY = "bmp_inventory_main_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// const getTypeLabel = (type: AdjustmentRow["type"]) =>
//   type === "Penambahan" ? "Tambah" : "Kurang";

// export default function InventoryPage() {
//   const { user } = useAuth();
//   const canApprove = ["Direktur", "Developer", "HEAD/SPV"].includes(
//     user?.role || ""
//   );

//   const initialCacheRef = useRef<InventoryMainCache | null>(
//     readSwrCache<InventoryMainCache>(CACHE_KEY)
//   );

//   const [adjustments, setAdjustments] = useState<AdjustmentRow[]>(
//     () => initialCacheRef.current?.adjustments ?? []
//   );
//   const [products, setProducts] = useState<ProductOpt[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOpt[]>(
//     () => initialCacheRef.current?.suppliers ?? []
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
//   } = useTableColumnControls<AdjTextCol, AdjSortCol>(ADJ_TEXT_COLS);

//   // Active modal
//   const [activeModal, setActiveModal] = useState<
//     "opname" | "transfer" | "stockIn" | "stockOut" | null
//   >(null);

//   // --- STATE OPNAME ---
//   const [opDate, setOpDate] = useState(todayStr());
//   const [opWhId, setOpWhId] = useState("");
//   const [opSku, setOpSku] = useState("");
//   const [opSysStock, setOpSysStock] = useState(0);
//   const [opPhyStock, setOpPhyStock] = useState<number>(0);
//   const [opReason, setOpReason] = useState("");
//   const [opPhoto, setOpPhoto] = useState<File | null>(null);

//   // --- STATE TRANSFER ---
//   const [trDate, setTrDate] = useState(todayStr());
//   const [trFromWh, setTrFromWh] = useState("");
//   const [trToWh, setTrToWh] = useState("");
//   const [trSku, setTrSku] = useState("");
//   const [trQty, setTrQty] = useState<number>(1);
//   const [trNotes, setTrNotes] = useState("");

//   // --- STATE STOCK IN ---
//   const [inDate, setInDate] = useState(todayStr());
//   const [inSupplierId, setInSupplierId] = useState("");
//   const [inWhId, setInWhId] = useState("");
//   const [inSku, setInSku] = useState("");
//   const [inQty, setInQty] = useState<number>(1);
//   const [inPrice, setInPrice] = useState<number>(0);
//   const [inTaxMode, setInTaxMode] = useState<"include" | "exclude">("include");
//   const [inSjFile, setInSjFile] = useState<File | null>(null);
//   const [inNotes, setInNotes] = useState("");

//   // --- STATE STOCK OUT ---
//   const [outDate, setOutDate] = useState(todayStr());
//   const [outPurpose, setOutPurpose] = useState<
//     "Produksi" | "Penjualan" | "Rusak"
//   >("Produksi");
//   const [outWhId, setOutWhId] = useState("");
//   const [outSku, setOutSku] = useState("");
//   const [outQty, setOutQty] = useState<number>(1);
//   const [outReason, setOutReason] = useState("");
//   const [outAvailInfo, setOutAvailInfo] = useState({
//     stock: 0,
//     unit: "Unit",
//     hpp: 0,
//   });

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/inventory", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: InventoryMainCache = {
//         adjustments: d?.adjustments ?? [],
//         products: d?.products ?? [],
//         warehouses: d?.warehouses ?? [],
//         suppliers: d?.suppliers ?? [],
//       };
//       setAdjustments(fresh.adjustments);
//       setProducts(fresh.products);
//       setWarehouses(fresh.warehouses);
//       setSuppliers(fresh.suppliers);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data inventori."),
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

//   // Fetch stok sistem otomatis untuk Opname
//   useEffect(() => {
//     if (!opWhId || !opSku) return;
//     api
//       .get("/inventory/current-stock", {
//         params: { warehouse_id: opWhId, product_sku: opSku },
//       })
//       .then((res) => setOpSysStock(Number(res.data?.stock ?? 0)))
//       .catch(() => setOpSysStock(0));
//   }, [opWhId, opSku]);

//   // Fetch stok sistem & HPP otomatis untuk Barang Keluar
//   useEffect(() => {
//     if (!outWhId || !outSku) return;
//     api
//       .get("/inventory/current-stock", {
//         params: { warehouse_id: outWhId, product_sku: outSku },
//       })
//       .then((res) =>
//         setOutAvailInfo({
//           stock: Number(res.data?.stock ?? 0),
//           unit: res.data?.unit || "Unit",
//           hpp: Number(res.data?.hpp ?? 0),
//         })
//       )
//       .catch(() => setOutAvailInfo({ stock: 0, unit: "Unit", hpp: 0 }));
//   }, [outWhId, outSku]);

//   const extractTextCol = useCallback(
//     (adj: AdjustmentRow, col: AdjTextCol): string => {
//       switch (col) {
//         case "warehouse":
//           return adj.warehouse?.name || "";
//         case "product":
//           return adj.product?.name || adj.product_sku || "";
//         case "type":
//           return getTypeLabel(adj.type);
//         case "reason":
//           return adj.reason || "";
//         case "status":
//           return adj.status || "Approved";
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(adjustments, ADJ_TEXT_COLS, extractTextCol),
//     [adjustments, extractTextCol]
//   );

//   const displayedAdjustments = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = adjustments.filter((adj) => {
//       const typeLabel = getTypeLabel(adj.type);
//       const statusText = adj.status || "Approved";
//       const prodDisplay = `${adj.product_sku} ${adj.product?.name || ""}`;

//       if (q !== "") {
//         const haystack = [
//           formatDate(adj.date),
//           adj.warehouse?.name || "",
//           prodDisplay,
//           adj.type,
//           typeLabel,
//           adj.reason || "",
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(adj.warehouse?.name, columnFilters.warehouse))
//         return false;
//       if (!matchesTextColumnFilter(typeLabel, columnFilters.type)) return false;
//       if (!matchesTextColumnFilter(adj.reason, columnFilters.reason))
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       const pf = columnFilters.product;
//       if (pf.text.trim() || pf.firstLetter) {
//         if (
//           pf.text.trim() &&
//           !prodDisplay.toLowerCase().includes(pf.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           pf.firstLetter &&
//           !matchesTextColumnFilter(adj.product?.name || adj.product_sku, {
//             text: "",
//             firstLetter: pf.firstLetter,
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
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "quantity") {
//         cmp = Number(a.quantity ?? 0) - Number(b.quantity ?? 0);
//       } else if (key === "total_value") {
//         cmp = Number(a.total_value ?? 0) - Number(b.total_value ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [adjustments, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   // Kalkulasi Preview Stock In (Include / Exclude PPN 11%)
//   const calcInPreview = () => {
//     if (inTaxMode === "include") {
//       const grandTotal = inPrice * inQty;
//       const totalDpp = (inPrice / 1.11) * inQty;
//       return { dpp: totalDpp, ppn: grandTotal - totalDpp, total: grandTotal };
//     }
//     const totalDpp = inPrice * inQty;
//     const totalPpn = totalDpp * 0.11;
//     return { dpp: totalDpp, ppn: totalPpn, total: totalDpp + totalPpn };
//   };
//   const inPreview = calcInPreview();

//   const opDiff = opPhyStock - opSysStock;
//   const outNeedsApproval = outQty * outAvailInfo.hpp > 1000000;

//   const invalidateAfterMutation = async () => {
//     clearSwrCacheByPrefix("bmp_inventory_");
//     clearSwrCacheByPrefix("bmp_products_");
//     clearSwrCacheByPrefix("bmp_product_detail_");
//     await fetchData(true);
//     window.dispatchEvent(new CustomEvent("finance-updated"));
//   };

//   // --- SUBMIT HANDLERS ---
//   const handleOpnameSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const fd = new FormData();
//       fd.append("date", opDate);
//       fd.append("warehouse_id", opWhId);
//       fd.append("product_sku", opSku);
//       fd.append("physical_stock", String(opPhyStock));
//       fd.append("reason", opReason);
//       if (opPhoto) fd.append("evidence_photo", opPhoto);

//       const res = await api.post("/inventory/adjust", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Stock Opname berhasil.",
//       });
//       setActiveModal(null);
//       await invalidateAfterMutation();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan Stock Opname."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleTransferSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/inventory/transfer", {
//         date: trDate,
//         from_warehouse_id: Number(trFromWh),
//         to_warehouse_id: Number(trToWh),
//         product_sku: trSku,
//         quantity: trQty,
//         notes: trNotes,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Mutasi antar gudang berhasil.",
//       });
//       setActiveModal(null);
//       await invalidateAfterMutation();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses mutasi stok."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleStockInSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!inSjFile) {
//       setFeedback({ type: "error", msg: "File Surat Jalan wajib diunggah." });
//       return;
//     }
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const fd = new FormData();
//       fd.append("date", inDate);
//       fd.append("contact_id", inSupplierId);
//       fd.append("warehouse_id", inWhId);
//       fd.append("product_sku", inSku);
//       fd.append("quantity", String(inQty));
//       fd.append("price", String(inPrice));
//       fd.append("tax_mode", inTaxMode);
//       fd.append("surat_jalan", inSjFile);
//       if (inNotes) fd.append("notes", inNotes);

//       const res = await api.post("/inventory/stock-in", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Barang masuk berhasil dicatat.",
//       });
//       setActiveModal(null);
//       await invalidateAfterMutation();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses barang masuk."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleStockOutSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/inventory/stock-out", {
//         date: outDate,
//         warehouse_id: Number(outWhId),
//         product_sku: outSku,
//         quantity: outQty,
//         purpose: outPurpose,
//         reason: outReason,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Barang keluar berhasil dicatat.",
//       });
//       setActiveModal(null);
//       await invalidateAfterMutation();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses barang keluar."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleApprove = async (id: number) => {
//     if (!window.confirm("Setujui barang keluar ini dan potong stok sekarang?"))
//       return;
//     try {
//       const res = await api.post(`/inventory/${id}/approve`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Transaksi berhasil disetujui.",
//       });
//       await invalidateAfterMutation();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyetujui transaksi."),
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Archive className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
//             Stok &amp; Penyesuaian
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Sesuaikan jumlah stok fisik per Gudang dan otomatis catat selisih
//             persediaan
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={() => {
//               setTrDate(todayStr());
//               setTrFromWh("");
//               setTrToWh("");
//               setTrSku("");
//               setTrQty(1);
//               setTrNotes("");
//               setActiveModal("transfer");
//             }}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
//           >
//             <Repeat className="w-4 h-4" /> Mutasi Antar Gudang
//           </button>
//           <button
//             type="button"
//             onClick={() => {
//               setOpDate(todayStr());
//               setOpWhId("");
//               setOpSku("");
//               setOpSysStock(0);
//               setOpPhyStock(0);
//               setOpReason("");
//               setOpPhoto(null);
//               setActiveModal("opname");
//             }}
//             className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
//           >
//             <Plus className="w-4 h-4" /> Stock Opname
//           </button>
//           <button
//             type="button"
//             onClick={() => {
//               setInDate(todayStr());
//               setInSupplierId("");
//               setInWhId("");
//               setInSku("");
//               setInQty(1);
//               setInPrice(0);
//               setInTaxMode("include");
//               setInSjFile(null);
//               setInNotes("");
//               setActiveModal("stockIn");
//             }}
//             className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
//           >
//             <ArrowDownCircle className="w-4 h-4" /> Barang Masuk
//           </button>
//           <button
//             type="button"
//             onClick={() => {
//               setOutDate(todayStr());
//               setOutPurpose("Produksi");
//               setOutWhId("");
//               setOutSku("");
//               setOutQty(1);
//               setOutReason("");
//               setOutAvailInfo({ stock: 0, unit: "Unit", hpp: 0 });
//               setActiveModal("stockOut");
//             }}
//             className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
//           >
//             <ArrowUpCircle className="w-4 h-4" /> Barang Keluar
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
//               placeholder="Cari gudang, SKU/produk, tipe mutasi, alasan, atau status (real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-500 font-medium text-sm"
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
//               <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//             </button>
//           )}
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               Menampilkan{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {displayedAdjustments.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {adjustments.length}
//               </b>{" "}
//               riwayat penyesuaian
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {ADJ_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 font-semibold"
//                     >
//                       {ADJ_COL_LABELS[col]}:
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
//                     Urut: {ADJ_COL_LABELS[sortConfig.key]} (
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

//       {/* TABEL RIWAYAT */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-32">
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
//                     label="Gudang"
//                     colKey="warehouse"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.warehouse}
//                     isOpen={openFilterCol?.key === "warehouse"}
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
//                 <th className="p-4 text-center w-36">
//                   <TextColumnHeader
//                     label="Tipe Mutasi"
//                     colKey="type"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.type}
//                     isOpen={openFilterCol?.key === "type"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center w-32">
//                   <NumericColumnHeader
//                     label="Selisih Qty"
//                     colKey="quantity"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-right w-40">
//                   <NumericColumnHeader
//                     label="Nilai Barang"
//                     colKey="total_value"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Alasan"
//                     colKey="reason"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reason}
//                     isOpen={openFilterCol?.key === "reason"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-40">
//                   <TextColumnHeader
//                     label="Aksi / Status"
//                     colKey="status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.status}
//                     isOpen={openFilterCol?.key === "status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedAdjustments.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada riwayat penyesuaian stok yang cocok dengan pencarian atau filter."
//                       : "Belum ada riwayat penyesuaian stok."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedAdjustments.map((adj) => (
//                   <tr
//                     key={adj.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-mono text-slate-500 dark:text-slate-400">
//                       {formatDate(adj.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-700 dark:text-indigo-400">
//                       {adj.warehouse?.name || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       [{adj.product_sku}] {adj.product?.name || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       {adj.type === "Penambahan" ? (
//                         <span className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowUpRight className="w-3 h-3" /> Tambah
//                         </span>
//                       ) : (
//                         <span className="inline-flex items-center gap-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowDownRight className="w-3 h-3" /> Kurang
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-center">
//                       {adj.quantity.toLocaleString("id-ID")}{" "}
//                       {adj.product?.unit || ""}
//                     </td>
//                     <td className="p-4 text-sm text-right">
//                       {formatRp(adj.total_value)}
//                     </td>
//                     <td className="p-4 text-sm text-slate-500 dark:text-slate-400 italic">
//                       {adj.reason}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         {adj.evidence_photo_url && (
//                           <a
//                             href={adj.evidence_photo_url}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-1.5 rounded-lg"
//                             title="Lihat Foto Bukti / Surat Jalan"
//                           >
//                             <ImageIcon className="w-4 h-4" />
//                           </a>
//                         )}
//                         {adj.status === "Menunggu Approval" ? (
//                           canApprove ? (
//                             <button
//                               type="button"
//                               onClick={() => handleApprove(adj.id)}
//                               className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
//                             >
//                               <Check className="w-3.5 h-3.5" /> Approve
//                             </button>
//                           ) : (
//                             <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-[11px] font-bold">
//                               Menunggu Bos
//                             </span>
//                           )
//                         ) : (
//                           <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
//                             Approved
//                           </span>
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
//         columnLabels={ADJ_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL 1: STOCK OPNAME */}
//       {activeModal === "opname" && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-teal-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold">
//                 Form Stock Opname (Penyesuaian Fisik)
//               </h3>
//               <button type="button" onClick={() => setActiveModal(null)}>
//                 <X className="w-5 h-5 text-slate-400" />
//               </button>
//             </div>
//             <form onSubmit={handleOpnameSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={opDate}
//                     onChange={(e) => setOpDate(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-indigo-800 dark:text-indigo-400 mb-1">
//                     Lokasi Gudang
//                   </label>
//                   <select
//                     required
//                     value={opWhId}
//                     onChange={(e) => setOpWhId(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang --
//                     </option>
//                     {warehouses.map((w) => (
//                       <option key={w.id} value={w.id}>
//                         {w.code ? `[${w.code}] ` : ""}
//                         {w.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-teal-800 dark:text-teal-400 mb-1">
//                   Pilih Produk
//                 </label>
//                 <select
//                   required
//                   value={opSku}
//                   onChange={(e) => setOpSku(e.target.value)}
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Produk --
//                   </option>
//                   {products.map((p) => (
//                     <option key={p.sku} value={p.sku}>
//                       [{p.sku}] {p.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="grid grid-cols-3 gap-3 bg-teal-50 dark:bg-teal-900/20 p-4 rounded-lg border border-teal-100 dark:border-teal-900/30">
//                 <div>
//                   <label className="block text-xs font-bold text-slate-500 mb-1">
//                     Stok Sistem
//                   </label>
//                   <input
//                     type="text"
//                     readOnly
//                     value={opSysStock}
//                     className="w-full border bg-slate-100 dark:bg-slate-800 dark:border-slate-700 rounded-lg p-2.5 text-center font-bold"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-teal-700 dark:text-teal-300 mb-1">
//                     Stok Fisik (Nyata)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     value={opPhyStock}
//                     onChange={(e) => setOpPhyStock(Number(e.target.value) || 0)}
//                     className="w-full border-2 border-teal-500 dark:bg-slate-700 rounded-lg p-2.5 text-center font-black"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-500 mb-1">
//                     Selisih (Fisik - Sistem)
//                   </label>
//                   <input
//                     type="text"
//                     readOnly
//                     value={`${opDiff > 0 ? "+" : ""}${opDiff}`}
//                     className={`w-full border bg-slate-100 dark:bg-slate-800 dark:border-slate-700 rounded-lg p-2.5 text-center font-black ${
//                       opDiff > 0
//                         ? "text-emerald-600"
//                         : opDiff < 0
//                         ? "text-red-600"
//                         : "text-slate-500"
//                     }`}
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Foto Bukti Opname (Wajib jika selisih ≠ 0, Max 2MB)
//                 </label>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => setOpPhoto(e.target.files?.[0] ?? null)}
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2 text-xs"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Berita Acara / Alasan Penyesuaian
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={opReason}
//                   onChange={(e) => setOpReason(e.target.value)}
//                   placeholder="Cth: Barang susut / rusak..."
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setActiveModal(null)}
//                   className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" /> Simpan &amp; Jurnal
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL 2: MUTASI ANTAR GUDANG */}
//       {activeModal === "transfer" && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-blue-50 dark:bg-blue-900/20">
//               <h3 className="text-xl font-bold text-blue-900 dark:text-blue-400 flex items-center gap-2">
//                 <Repeat className="w-5 h-5" /> Transfer Stok Internal
//               </h3>
//               <button type="button" onClick={() => setActiveModal(null)}>
//                 <X className="w-5 h-5 text-slate-400" />
//               </button>
//             </div>
//             <form onSubmit={handleTransferSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Tanggal Mutasi
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={trDate}
//                   onChange={(e) => setTrDate(e.target.value)}
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-rose-700 dark:text-rose-400 mb-1">
//                     Gudang Asal (Keluar)
//                   </label>
//                   <select
//                     required
//                     value={trFromWh}
//                     onChange={(e) => setTrFromWh(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang Asal --
//                     </option>
//                     {warehouses.map((w) => (
//                       <option key={w.id} value={w.id}>
//                         {w.code ? `[${w.code}] ` : ""}
//                         {w.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-1">
//                     Gudang Tujuan (Masuk)
//                   </label>
//                   <select
//                     required
//                     value={trToWh}
//                     onChange={(e) => setTrToWh(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang Tujuan --
//                     </option>
//                     {warehouses.map((w) => (
//                       <option key={w.id} value={w.id}>
//                         {w.code ? `[${w.code}] ` : ""}
//                         {w.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold mb-1">
//                     Pilih Produk
//                   </label>
//                   <select
//                     required
//                     value={trSku}
//                     onChange={(e) => setTrSku(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Produk --
//                     </option>
//                     {products.map((p) => (
//                       <option key={p.sku} value={p.sku}>
//                         [{p.sku}] {p.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold mb-1">
//                     Jumlah Pemindahan
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={trQty}
//                     onChange={(e) => setTrQty(Number(e.target.value) || 1)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 text-center font-bold"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Catatan Pengiriman Internal (Opsional)
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={trNotes}
//                   onChange={(e) => setTrNotes(e.target.value)}
//                   placeholder="Cth: Driver Budi, Nopol L 1234 AB..."
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setActiveModal(null)}
//                   className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Repeat className="w-4 h-4" /> Proses Pindahkan Stok
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL 3: BARANG MASUK */}
//       {activeModal === "stockIn" && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-emerald-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
//               <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
//                 <ArrowDownCircle className="w-5 h-5" /> Catat Barang Masuk
//               </h3>
//               <button type="button" onClick={() => setActiveModal(null)}>
//                 <X className="w-5 h-5 text-slate-400" />
//               </button>
//             </div>
//             <form
//               onSubmit={handleStockInSubmit}
//               className="p-6 space-y-4 overflow-y-auto"
//             >
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal Masuk
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={inDate}
//                     onChange={(e) => setInDate(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Supplier / Nama PG
//                   </label>
//                   <select
//                     required
//                     value={inSupplierId}
//                     onChange={(e) => setInSupplierId(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Supplier / PG --
//                     </option>
//                     {suppliers.map((s) => (
//                       <option key={s.id} value={s.id}>
//                         {s.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Gudang Tujuan
//                   </label>
//                   <select
//                     required
//                     value={inWhId}
//                     onChange={(e) => setInWhId(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang --
//                     </option>
//                     {warehouses.map((w) => (
//                       <option key={w.id} value={w.id}>
//                         {w.code ? `[${w.code}] ` : ""}
//                         {w.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Pilih Barang
//                   </label>
//                   <select
//                     required
//                     value={inSku}
//                     onChange={(e) => setInSku(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Produk --
//                     </option>
//                     {products.map((p) => (
//                       <option key={p.sku} value={p.sku}>
//                         [{p.sku}] {p.name} ({p.unit || "Unit"})
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Qty Masuk
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={inQty}
//                     onChange={(e) => setInQty(Number(e.target.value) || 1)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Harga Beli / Unit (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     value={inPrice || ""}
//                     onChange={(e) => setInPrice(Number(e.target.value) || 0)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-right"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tipe Pajak (PPN 11%)
//                   </label>
//                   <select
//                     value={inTaxMode}
//                     onChange={(e) =>
//                       setInTaxMode(e.target.value as "include" | "exclude")
//                     }
//                     className="w-full border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-lg p-2.5 font-bold"
//                   >
//                     <option value="include">Include PPN</option>
//                     <option value="exclude">Exclude PPN</option>
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-lg border dark:border-slate-700 text-center">
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Total DPP
//                   </p>
//                   <p className="text-sm font-black mt-0.5">
//                     {formatRp(inPreview.dpp)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Total PPN (11%)
//                   </p>
//                   <p className="text-sm font-black text-amber-600 mt-0.5">
//                     {formatRp(inPreview.ppn)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Grand Total
//                   </p>
//                   <p className="text-sm font-black text-emerald-600 mt-0.5">
//                     {formatRp(inPreview.total)}
//                   </p>
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Upload Surat Jalan (JPG / PNG / PDF, Max 2MB)
//                 </label>
//                 <input
//                   type="file"
//                   required
//                   accept=".jpg,.jpeg,.png,.pdf"
//                   onChange={(e) => setInSjFile(e.target.files?.[0] ?? null)}
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2 text-xs"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Catatan / No. Surat Jalan (Opsional)
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={inNotes}
//                   onChange={(e) => setInNotes(e.target.value)}
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setActiveModal(null)}
//                   className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" /> Simpan Barang Masuk
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL 4: BARANG KELUAR */}
//       {activeModal === "stockOut" && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-xl font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <ArrowUpCircle className="w-5 h-5" /> Catat Barang Keluar
//               </h3>
//               <button type="button" onClick={() => setActiveModal(null)}>
//                 <X className="w-5 h-5 text-slate-400" />
//               </button>
//             </div>
//             <form onSubmit={handleStockOutSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={outDate}
//                     onChange={(e) => setOutDate(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tujuan Pengeluaran
//                   </label>
//                   <select
//                     value={outPurpose}
//                     onChange={(e) =>
//                       setOutPurpose(
//                         e.target.value as "Produksi" | "Penjualan" | "Rusak"
//                       )
//                     }
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold"
//                   >
//                     <option value="Produksi">Produksi</option>
//                     <option value="Penjualan">Penjualan</option>
//                     <option value="Rusak">Rusak / Susut</option>
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Gudang Asal
//                   </label>
//                   <select
//                     required
//                     value={outWhId}
//                     onChange={(e) => setOutWhId(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang --
//                     </option>
//                     {warehouses.map((w) => (
//                       <option key={w.id} value={w.id}>
//                         {w.code ? `[${w.code}] ` : ""}
//                         {w.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Pilih Barang
//                   </label>
//                   <select
//                     required
//                     value={outSku}
//                     onChange={(e) => setOutSku(e.target.value)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Produk --
//                     </option>
//                     {products.map((p) => (
//                       <option key={p.sku} value={p.sku}>
//                         [{p.sku}] {p.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-4 items-center">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Qty Keluar
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={outQty}
//                     onChange={(e) => setOutQty(Number(e.target.value) || 1)}
//                     className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center"
//                   />
//                 </div>
//                 <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border dark:border-slate-700 text-xs">
//                   <span className="text-slate-500">Sisa Stok Gudang:</span>{" "}
//                   <b className="text-sm">
//                     {outAvailInfo.stock.toLocaleString("id-ID")}{" "}
//                     {outAvailInfo.unit}
//                   </b>
//                 </div>
//               </div>
//               {outNeedsApproval && (
//                 <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-lg text-xs text-amber-800 dark:text-amber-300 font-bold">
//                   ⚠️ Nilai transaksi melebihi Rp 1.000.000. Pengajuan akan masuk
//                   status &quot;Menunggu Approval Bos&quot; sebelum stok
//                   dipotong.
//                 </div>
//               )}
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Keterangan
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={outReason}
//                   onChange={(e) => setOutReason(e.target.value)}
//                   placeholder="Catatan detail pengeluaran barang..."
//                   className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setActiveModal(null)}
//                   className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" /> Simpan Barang Keluar
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/InventoryPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  Archive,
  Repeat,
  Plus,
  ArrowDownCircle,
  ArrowUpCircle,
  ArrowUpRight,
  ArrowDownRight,
  Image as ImageIcon,
  Check,
  X,
  Save,
  Search,
  RotateCcw,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useAuth } from "../../contexts/AuthContext";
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

type ProductOpt = { sku: string; name: string; unit?: string };
type WarehouseOpt = { id: number; code?: string; name: string };
type SupplierOpt = { id: number; name: string };

type AdjustmentRow = {
  id: number;
  date: string;
  warehouse_id: number;
  product_sku: string;
  type: "Penambahan" | "Pengurangan";
  quantity: number;
  total_value: number;
  reason?: string;
  status?: string;
  evidence_photo_url?: string | null;
  warehouse?: { name: string };
  product?: { name: string; unit?: string };
};

type InventoryMainCache = {
  adjustments: AdjustmentRow[];
  products: ProductOpt[];
  warehouses: WarehouseOpt[];
  suppliers: SupplierOpt[];
};

type AdjTextCol = "warehouse" | "product" | "type" | "reason" | "status";
type AdjSortCol = AdjTextCol | "date" | "quantity" | "total_value";

const ADJ_TEXT_COLS: readonly AdjTextCol[] = [
  "warehouse",
  "product",
  "type",
  "reason",
  "status",
];

const CACHE_KEY = "bmp_inventory_main_v1";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;
const todayStr = () => new Date().toISOString().split("T")[0];

export default function InventoryPage() {
  const { user } = useAuth();
  const { t, locale } = useLanguage();
  const dateLocale = locale === "en" ? "en-US" : "id-ID";
  const canApprove = ["Direktur", "Developer", "HEAD/SPV"].includes(
    user?.role || ""
  );

  const formatDate = useCallback(
    (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
    [dateLocale]
  );

  const colLabels = useMemo<Record<AdjSortCol, string>>(
    () => ({
      date: t("inv.colDate"),
      warehouse: t("invPage.colWarehouse"),
      product: t("inv.colProduct"),
      type: t("invPage.colType"),
      quantity: t("invPage.colDiffQty"),
      total_value: t("invPage.colValue"),
      reason: t("invPage.colReason"),
      status: t("invPage.colActionStatus"),
    }),
    [t]
  );

  const getTypeLabel = useCallback(
    (type: AdjustmentRow["type"]) =>
      type === "Penambahan" ? t("invPage.typeAdd") : t("invPage.typeSub"),
    [t]
  );

  const getStatusLabel = useCallback(
    (status?: string) =>
      status === "Menunggu Approval"
        ? t("inv.statusWaitingBoss")
        : t("inv.statusApproved"),
    [t]
  );

  const initialCacheRef = useRef<InventoryMainCache | null>(
    readSwrCache<InventoryMainCache>(CACHE_KEY)
  );

  const [adjustments, setAdjustments] = useState<AdjustmentRow[]>(
    () => initialCacheRef.current?.adjustments ?? []
  );
  const [products, setProducts] = useState<ProductOpt[]>(
    () => initialCacheRef.current?.products ?? []
  );
  const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
    () => initialCacheRef.current?.warehouses ?? []
  );
  const [suppliers, setSuppliers] = useState<SupplierOpt[]>(
    () => initialCacheRef.current?.suppliers ?? []
  );

  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  const [search, setSearch] = useState("");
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
  } = useTableColumnControls<AdjTextCol, AdjSortCol>(ADJ_TEXT_COLS);

  const [activeModal, setActiveModal] = useState<
    "opname" | "transfer" | "stockIn" | "stockOut" | null
  >(null);

  // Opname
  const [opDate, setOpDate] = useState(todayStr());
  const [opWhId, setOpWhId] = useState("");
  const [opSku, setOpSku] = useState("");
  const [opSysStock, setOpSysStock] = useState(0);
  const [opPhyStock, setOpPhyStock] = useState<number>(0);
  const [opReason, setOpReason] = useState("");
  const [opPhoto, setOpPhoto] = useState<File | null>(null);

  // Transfer
  const [trDate, setTrDate] = useState(todayStr());
  const [trFromWh, setTrFromWh] = useState("");
  const [trToWh, setTrToWh] = useState("");
  const [trSku, setTrSku] = useState("");
  const [trQty, setTrQty] = useState<number>(1);
  const [trNotes, setTrNotes] = useState("");

  // Stock In
  const [inDate, setInDate] = useState(todayStr());
  const [inSupplierId, setInSupplierId] = useState("");
  const [inWhId, setInWhId] = useState("");
  const [inSku, setInSku] = useState("");
  const [inQty, setInQty] = useState<number>(1);
  const [inPrice, setInPrice] = useState<number>(0);
  const [inTaxMode, setInTaxMode] = useState<"include" | "exclude">("include");
  const [inSjFile, setInSjFile] = useState<File | null>(null);
  const [inNotes, setInNotes] = useState("");

  // Stock Out
  const [outDate, setOutDate] = useState(todayStr());
  const [outPurpose, setOutPurpose] = useState<
    "Produksi" | "Penjualan" | "Rusak"
  >("Produksi");
  const [outWhId, setOutWhId] = useState("");
  const [outSku, setOutSku] = useState("");
  const [outQty, setOutQty] = useState<number>(1);
  const [outReason, setOutReason] = useState("");
  const [outAvailInfo, setOutAvailInfo] = useState({
    stock: 0,
    unit: "Unit",
    hpp: 0,
  });

  const fetchData = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/inventory", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: InventoryMainCache = {
          adjustments: d?.adjustments ?? [],
          products: d?.products ?? [],
          warehouses: d?.warehouses ?? [],
          suppliers: d?.suppliers ?? [],
        };
        setAdjustments(fresh.adjustments);
        setProducts(fresh.products);
        setWarehouses(fresh.warehouses);
        setSuppliers(fresh.suppliers);
        writeSwrCache(CACHE_KEY, fresh);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("invPage.errLoad")),
        });
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchData(false);
    const handleUpdated = () => fetchData(true);
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchData]);

  useEffect(() => {
    if (!opWhId || !opSku) return;
    api
      .get("/inventory/current-stock", {
        params: { warehouse_id: opWhId, product_sku: opSku },
      })
      .then((res) => setOpSysStock(Number(res.data?.stock ?? 0)))
      .catch(() => setOpSysStock(0));
  }, [opWhId, opSku]);

  useEffect(() => {
    if (!outWhId || !outSku) return;
    api
      .get("/inventory/current-stock", {
        params: { warehouse_id: outWhId, product_sku: outSku },
      })
      .then((res) =>
        setOutAvailInfo({
          stock: Number(res.data?.stock ?? 0),
          unit: res.data?.unit || "Unit",
          hpp: Number(res.data?.hpp ?? 0),
        })
      )
      .catch(() => setOutAvailInfo({ stock: 0, unit: "Unit", hpp: 0 }));
  }, [outWhId, outSku]);

  const extractTextCol = useCallback(
    (adj: AdjustmentRow, col: AdjTextCol): string => {
      switch (col) {
        case "warehouse":
          return adj.warehouse?.name || "";
        case "product":
          return adj.product?.name || adj.product_sku || "";
        case "type":
          return getTypeLabel(adj.type);
        case "reason":
          return adj.reason || "";
        case "status":
          return getStatusLabel(adj.status);
      }
    },
    [getTypeLabel, getStatusLabel]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(adjustments, ADJ_TEXT_COLS, extractTextCol),
    [adjustments, extractTextCol]
  );

  const displayedAdjustments = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = adjustments.filter((adj) => {
      const typeLabel = getTypeLabel(adj.type);
      const statusText = getStatusLabel(adj.status);
      const prodDisplay = `${adj.product_sku} ${adj.product?.name || ""}`;

      if (q !== "") {
        const haystack = [
          formatDate(adj.date),
          adj.warehouse?.name || "",
          prodDisplay,
          adj.type,
          typeLabel,
          adj.reason || "",
          statusText,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(adj.warehouse?.name, columnFilters.warehouse))
        return false;
      if (!matchesTextColumnFilter(typeLabel, columnFilters.type)) return false;
      if (!matchesTextColumnFilter(adj.reason, columnFilters.reason))
        return false;
      if (!matchesTextColumnFilter(statusText, columnFilters.status))
        return false;

      const pf = columnFilters.product;
      if (pf.text.trim() || pf.firstLetter) {
        if (
          pf.text.trim() &&
          !prodDisplay.toLowerCase().includes(pf.text.trim().toLowerCase())
        ) {
          return false;
        }
        if (
          pf.firstLetter &&
          !matchesTextColumnFilter(adj.product?.name || adj.product_sku, {
            text: "",
            firstLetter: pf.firstLetter,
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
      if (key === "date") {
        cmp = compareDateStrings(a.date, b.date);
      } else if (key === "quantity") {
        cmp = Number(a.quantity ?? 0) - Number(b.quantity ?? 0);
      } else if (key === "total_value") {
        cmp = Number(a.total_value ?? 0) - Number(b.total_value ?? 0);
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    adjustments,
    search,
    columnFilters,
    sortConfig,
    extractTextCol,
    formatDate,
    getTypeLabel,
    getStatusLabel,
  ]);

  const hasAnyFilterOrSort =
    search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

  const inPreview = (() => {
    if (inTaxMode === "include") {
      const grandTotal = inPrice * inQty;
      const totalDpp = (inPrice / 1.11) * inQty;
      return { dpp: totalDpp, ppn: grandTotal - totalDpp, total: grandTotal };
    }
    const totalDpp = inPrice * inQty;
    const totalPpn = totalDpp * 0.11;
    return { dpp: totalDpp, ppn: totalPpn, total: totalDpp + totalPpn };
  })();

  const opDiff = opPhyStock - opSysStock;
  const outNeedsApproval = outQty * outAvailInfo.hpp > 1000000;

  const invalidateAfterMutation = async () => {
    clearSwrCacheByPrefix("bmp_inventory_");
    clearSwrCacheByPrefix("bmp_products_");
    clearSwrCacheByPrefix("bmp_product_detail_");
    await fetchData(true);
    window.dispatchEvent(new CustomEvent("finance-updated"));
  };

  const handleOpnameSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append("date", opDate);
      fd.append("warehouse_id", opWhId);
      fd.append("product_sku", opSku);
      fd.append("physical_stock", String(opPhyStock));
      fd.append("reason", opReason);
      if (opPhoto) fd.append("evidence_photo", opPhoto);

      const res = await api.post("/inventory/adjust", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setFeedback({
        type: "success",
        msg: res.data?.message || t("invPage.opnameSuccess"),
      });
      setActiveModal(null);
      await invalidateAfterMutation();
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("invPage.errOpname")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleTransferSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await api.post("/inventory/transfer", {
        date: trDate,
        from_warehouse_id: Number(trFromWh),
        to_warehouse_id: Number(trToWh),
        product_sku: trSku,
        quantity: trQty,
        notes: trNotes,
      });
      setFeedback({
        type: "success",
        msg: res.data?.message || t("invPage.transferSuccess"),
      });
      setActiveModal(null);
      await invalidateAfterMutation();
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("invPage.errTransfer")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStockInSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!inSjFile) {
      setFeedback({ type: "error", msg: t("inv.errSjRequired") });
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append("date", inDate);
      fd.append("contact_id", inSupplierId);
      fd.append("warehouse_id", inWhId);
      fd.append("product_sku", inSku);
      fd.append("quantity", String(inQty));
      fd.append("price", String(inPrice));
      fd.append("tax_mode", inTaxMode);
      fd.append("surat_jalan", inSjFile);
      if (inNotes) fd.append("notes", inNotes);

      const res = await api.post("/inventory/stock-in", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setFeedback({
        type: "success",
        msg: res.data?.message || t("stockIn.saveSuccess"),
      });
      setActiveModal(null);
      await invalidateAfterMutation();
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("stockIn.errSave")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStockOutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await api.post("/inventory/stock-out", {
        date: outDate,
        warehouse_id: Number(outWhId),
        product_sku: outSku,
        quantity: outQty,
        purpose: outPurpose,
        reason: outReason,
      });
      setFeedback({
        type: "success",
        msg: res.data?.message || t("stockOut.saveSuccess"),
      });
      setActiveModal(null);
      await invalidateAfterMutation();
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("stockOut.errSave")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = async (id: number) => {
    if (!window.confirm(t("inv.confirmApprove"))) return;
    try {
      const res = await api.post(`/inventory/${id}/approve`);
      setFeedback({
        type: "success",
        msg: res.data?.message || t("inv.approveSuccess"),
      });
      await invalidateAfterMutation();
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("inv.errApprove")),
      });
    }
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {feedback && (
        <div
          className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${
            feedback.type === "success"
              ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
              : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
          }`}
        >
          <span>{feedback.msg}</span>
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
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <Archive className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
            {t("invPage.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("invPage.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => {
              setTrDate(todayStr());
              setTrFromWh("");
              setTrToWh("");
              setTrSku("");
              setTrQty(1);
              setTrNotes("");
              setActiveModal("transfer");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
          >
            <Repeat className="w-4 h-4" /> {t("invPage.btnTransfer")}
          </button>
          <button
            type="button"
            onClick={() => {
              setOpDate(todayStr());
              setOpWhId("");
              setOpSku("");
              setOpSysStock(0);
              setOpPhyStock(0);
              setOpReason("");
              setOpPhoto(null);
              setActiveModal("opname");
            }}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> {t("invPage.btnOpname")}
          </button>
          {/* <button
            type="button"
            onClick={() => {
              setInDate(todayStr());
              setInSupplierId("");
              setInWhId("");
              setInSku("");
              setInQty(1);
              setInPrice(0);
              setInTaxMode("include");
              setInSjFile(null);
              setInNotes("");
              setActiveModal("stockIn");
            }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
          >
            <ArrowDownCircle className="w-4 h-4" /> {t("invPage.btnStockIn")}
          </button>
          <button
            type="button"
            onClick={() => {
              setOutDate(todayStr());
              setOutPurpose("Produksi");
              setOutWhId("");
              setOutSku("");
              setOutQty(1);
              setOutReason("");
              setOutAvailInfo({ stock: 0, unit: "Unit", hpp: 0 });
              setActiveModal("stockOut");
            }}
            className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors"
          >
            <ArrowUpCircle className="w-4 h-4" /> {t("invPage.btnStockOut")}
          </button> */}
        </div>
      </div>

      {/* SEARCH & CHIP FILTER */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("invPage.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-500 font-medium text-sm"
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
              onClick={() => {
                setSearch("");
                resetAllColumnControls();
              }}
              className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {t("inv.resetFilter")}
            </button>
          )}
        </div>

        {!loading && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {t("invPage.showingCount", {
                shown: displayedAdjustments.length,
                total: adjustments.length,
              })}
            </span>

            {hasAnyFilterOrSort && (
              <div className="flex flex-wrap items-center gap-1.5">
                {ADJ_TEXT_COLS.map((col) => {
                  const f = columnFilters[col];
                  if (!f.text.trim() && !f.firstLetter) return null;
                  return (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 font-semibold"
                    >
                      {colLabels[col]}:
                      {f.firstLetter &&
                        ` ${t("inv.startsWith")} "${f.firstLetter}"`}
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
                    {t("inv.sortPrefix")} {colLabels[sortConfig.key]} (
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

      {/* TABEL RIWAYAT */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 w-32">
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
                    label={colLabels.warehouse}
                    colKey="warehouse"
                    sortConfig={sortConfig}
                    filter={columnFilters.warehouse}
                    isOpen={openFilterCol?.key === "warehouse"}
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
                <th className="p-4 text-center w-36">
                  <TextColumnHeader
                    label={colLabels.type}
                    colKey="type"
                    sortConfig={sortConfig}
                    filter={columnFilters.type}
                    isOpen={openFilterCol?.key === "type"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                    align="center"
                  />
                </th>
                <th className="p-4 text-center w-32">
                  <NumericColumnHeader
                    label={colLabels.quantity}
                    colKey="quantity"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="center"
                  />
                </th>
                <th className="p-4 text-right w-40">
                  <NumericColumnHeader
                    label={colLabels.total_value}
                    colKey="total_value"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.reason}
                    colKey="reason"
                    sortConfig={sortConfig}
                    filter={columnFilters.reason}
                    isOpen={openFilterCol?.key === "reason"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 text-center w-40">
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
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr
                    key={i}
                    className="border-b dark:border-slate-700 animate-pulse"
                  >
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : displayedAdjustments.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="p-8 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyFilterOrSort
                      ? t("invPage.emptyFiltered")
                      : t("invPage.empty")}
                  </td>
                </tr>
              ) : (
                displayedAdjustments.map((adj) => (
                  <tr
                    key={adj.id}
                    className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 text-sm font-mono text-slate-500 dark:text-slate-400">
                      {formatDate(adj.date)}
                    </td>
                    <td className="p-4 text-sm font-bold text-indigo-700 dark:text-indigo-400">
                      {adj.warehouse?.name || "-"}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                      [{adj.product_sku}] {adj.product?.name || "-"}
                    </td>
                    <td className="p-4 text-center">
                      {adj.type === "Penambahan" ? (
                        <span className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold">
                          <ArrowUpRight className="w-3 h-3" />{" "}
                          {t("invPage.typeAdd")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-2 py-1 rounded text-xs font-bold">
                          <ArrowDownRight className="w-3 h-3" />{" "}
                          {t("invPage.typeSub")}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-sm font-bold text-center">
                      {adj.quantity.toLocaleString("id-ID")}{" "}
                      {adj.product?.unit || ""}
                    </td>
                    <td className="p-4 text-sm text-right">
                      {formatRp(adj.total_value)}
                    </td>
                    <td className="p-4 text-sm text-slate-500 dark:text-slate-400 italic">
                      {adj.reason}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {adj.evidence_photo_url && (
                          <a
                            href={adj.evidence_photo_url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-1.5 rounded-lg"
                            title={t("invPage.viewEvidence")}
                          >
                            <ImageIcon className="w-4 h-4" />
                          </a>
                        )}
                        {adj.status === "Menunggu Approval" ? (
                          canApprove ? (
                            <button
                              type="button"
                              onClick={() => handleApprove(adj.id)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" />{" "}
                              {t("inv.approveBtn")}
                            </button>
                          ) : (
                            <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-[11px] font-bold">
                              {t("inv.statusWaitingBoss")}
                            </span>
                          )
                        ) : (
                          <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
                            {t("inv.statusApproved")}
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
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

      {/* MODAL 1: STOCK OPNAME */}
      {activeModal === "opname" && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-teal-600"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold">{t("invPage.opnameTitle")}</h3>
              <button type="button" onClick={() => setActiveModal(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleOpnameSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("inv.colDate")}
                  </label>
                  <input
                    type="date"
                    required
                    value={opDate}
                    onChange={(e) => setOpDate(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-indigo-800 dark:text-indigo-400 mb-1">
                    {t("invPage.opnameWh")}
                  </label>
                  <select
                    required
                    value={opWhId}
                    onChange={(e) => setOpWhId(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("inv.selectWarehouse")}
                    </option>
                    {warehouses.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.code ? `[${w.code}] ` : ""}
                        {w.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-teal-800 dark:text-teal-400 mb-1">
                  {t("invPage.opnameProduct")}
                </label>
                <select
                  required
                  value={opSku}
                  onChange={(e) => setOpSku(e.target.value)}
                  className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                >
                  <option value="" disabled>
                    {t("inv.selectProduct")}
                  </option>
                  {products.map((p) => (
                    <option key={p.sku} value={p.sku}>
                      [{p.sku}] {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3 bg-teal-50 dark:bg-teal-900/20 p-4 rounded-lg border border-teal-100 dark:border-teal-900/30">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">
                    {t("invPage.opnameSysStock")}
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={opSysStock}
                    className="w-full border bg-slate-100 dark:bg-slate-800 dark:border-slate-700 rounded-lg p-2.5 text-center font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-teal-700 dark:text-teal-300 mb-1">
                    {t("invPage.opnamePhyStock")}
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={opPhyStock}
                    onChange={(e) => setOpPhyStock(Number(e.target.value) || 0)}
                    className="w-full border-2 border-teal-500 dark:bg-slate-700 rounded-lg p-2.5 text-center font-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">
                    {t("invPage.opnameDiff")}
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={`${opDiff > 0 ? "+" : ""}${opDiff}`}
                    className={`w-full border bg-slate-100 dark:bg-slate-800 dark:border-slate-700 rounded-lg p-2.5 text-center font-black ${
                      opDiff > 0
                        ? "text-emerald-600"
                        : opDiff < 0
                        ? "text-red-600"
                        : "text-slate-500"
                    }`}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("invPage.opnamePhoto")}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setOpPhoto(e.target.files?.[0] ?? null)}
                  className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("invPage.opnameReason")}
                </label>
                <textarea
                  required
                  rows={2}
                  value={opReason}
                  onChange={(e) => setOpReason(e.target.value)}
                  placeholder={t("invPage.opnameReasonPh")}
                  className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  {t("inv.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? t("inv.saving") : t("invPage.opnameSubmit")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: MUTASI ANTAR GUDANG */}
      {activeModal === "transfer" && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-blue-50 dark:bg-blue-900/20">
              <h3 className="text-xl font-bold text-blue-900 dark:text-blue-400 flex items-center gap-2">
                <Repeat className="w-5 h-5" /> {t("invPage.transferTitle")}
              </h3>
              <button type="button" onClick={() => setActiveModal(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleTransferSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("invPage.transferDate")}
                </label>
                <input
                  type="date"
                  required
                  value={trDate}
                  onChange={(e) => setTrDate(e.target.value)}
                  className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-rose-700 dark:text-rose-400 mb-1">
                    {t("invPage.transferFrom")}
                  </label>
                  <select
                    required
                    value={trFromWh}
                    onChange={(e) => setTrFromWh(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("invPage.transferFromPh")}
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
                  <label className="block text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                    {t("invPage.transferTo")}
                  </label>
                  <select
                    required
                    value={trToWh}
                    onChange={(e) => setTrToWh(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("invPage.transferToPh")}
                    </option>
                    {warehouses.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.code ? `[${w.code}] ` : ""}
                        {w.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">
                    {t("invPage.opnameProduct")}
                  </label>
                  <select
                    required
                    value={trSku}
                    onChange={(e) => setTrSku(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("inv.selectProduct")}
                    </option>
                    {products.map((p) => (
                      <option key={p.sku} value={p.sku}>
                        [{p.sku}] {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">
                    {t("invPage.transferQty")}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={trQty}
                    onChange={(e) => setTrQty(Number(e.target.value) || 1)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 text-center font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("invPage.transferNotes")}
                </label>
                <textarea
                  rows={2}
                  value={trNotes}
                  onChange={(e) => setTrNotes(e.target.value)}
                  placeholder={t("invPage.transferNotesPh")}
                  className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  {t("inv.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
                >
                  <Repeat className="w-4 h-4" />{" "}
                  {submitting ? t("inv.saving") : t("invPage.transferSubmit")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: BARANG MASUK */}
      {activeModal === "stockIn" && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-emerald-600"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
              <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
                <ArrowDownCircle className="w-5 h-5" />{" "}
                {t("stockIn.modalTitle")}
              </h3>
              <button type="button" onClick={() => setActiveModal(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <form
              onSubmit={handleStockInSubmit}
              className="p-6 space-y-4 overflow-y-auto"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockIn.labelDate")}
                  </label>
                  <input
                    type="date"
                    required
                    value={inDate}
                    onChange={(e) => setInDate(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockIn.labelSupplier")}
                  </label>
                  <select
                    required
                    value={inSupplierId}
                    onChange={(e) => setInSupplierId(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("inv.selectSupplierPg")}
                    </option>
                    {suppliers.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockIn.labelDestWh")}
                  </label>
                  <select
                    required
                    value={inWhId}
                    onChange={(e) => setInWhId(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("inv.selectWarehouse")}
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
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockIn.labelItem")}
                  </label>
                  <select
                    required
                    value={inSku}
                    onChange={(e) => setInSku(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("inv.selectProduct")}
                    </option>
                    {products.map((p) => (
                      <option key={p.sku} value={p.sku}>
                        [{p.sku}] {p.name} ({p.unit || "Unit"})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockIn.labelQty")}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={inQty}
                    onChange={(e) => setInQty(Number(e.target.value) || 1)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockIn.labelPrice")}
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={inPrice || ""}
                    onChange={(e) => setInPrice(Number(e.target.value) || 0)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-right"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockIn.labelTaxType")}
                  </label>
                  <select
                    value={inTaxMode}
                    onChange={(e) =>
                      setInTaxMode(e.target.value as "include" | "exclude")
                    }
                    className="w-full border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-lg p-2.5 font-bold"
                  >
                    <option value="include">{t("inv.taxInclude")}</option>
                    <option value="exclude">{t("inv.taxExclude")}</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-lg border dark:border-slate-700 text-center">
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    {t("inv.totalDpp")}
                  </p>
                  <p className="text-sm font-black mt-0.5">
                    {formatRp(inPreview.dpp)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    {t("inv.totalPpn11")}
                  </p>
                  <p className="text-sm font-black text-amber-600 mt-0.5">
                    {formatRp(inPreview.ppn)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    {t("inv.grandTotal")}
                  </p>
                  <p className="text-sm font-black text-emerald-600 mt-0.5">
                    {formatRp(inPreview.total)}
                  </p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("stockIn.labelUploadSj")}
                </label>
                <input
                  type="file"
                  required
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={(e) => setInSjFile(e.target.files?.[0] ?? null)}
                  className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("stockIn.labelNotes")}
                </label>
                <textarea
                  rows={2}
                  value={inNotes}
                  onChange={(e) => setInNotes(e.target.value)}
                  className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  {t("inv.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? t("inv.saving") : t("stockIn.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: BARANG KELUAR */}
      {activeModal === "stockOut" && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
              <h3 className="text-xl font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
                <ArrowUpCircle className="w-5 h-5" />{" "}
                {t("stockOut.modalTitle")}
              </h3>
              <button type="button" onClick={() => setActiveModal(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleStockOutSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("inv.colDate")}
                  </label>
                  <input
                    type="date"
                    required
                    value={outDate}
                    onChange={(e) => setOutDate(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockOut.labelPurpose")}
                  </label>
                  <select
                    value={outPurpose}
                    onChange={(e) =>
                      setOutPurpose(
                        e.target.value as "Produksi" | "Penjualan" | "Rusak"
                      )
                    }
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold"
                  >
                    <option value="Produksi">
                      {t("inv.purposeProduction")}
                    </option>
                    <option value="Penjualan">{t("inv.purposeSales")}</option>
                    <option value="Rusak">{t("inv.purposeDamaged")}</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockOut.labelOriginWh")}
                  </label>
                  <select
                    required
                    value={outWhId}
                    onChange={(e) => setOutWhId(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("inv.selectWarehouse")}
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
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockOut.labelItem")}
                  </label>
                  <select
                    required
                    value={outSku}
                    onChange={(e) => setOutSku(e.target.value)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("inv.selectProduct")}
                    </option>
                    {products.map((p) => (
                      <option key={p.sku} value={p.sku}>
                        [{p.sku}] {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockOut.labelQty")}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={outQty}
                    onChange={(e) => setOutQty(Number(e.target.value) || 1)}
                    className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center"
                  />
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border dark:border-slate-700 text-xs">
                  <span className="text-slate-500">
                    {t("stockOut.remainingStock")}
                  </span>{" "}
                  <b className="text-sm">
                    {outAvailInfo.stock.toLocaleString("id-ID")}{" "}
                    {outAvailInfo.unit}
                  </b>
                </div>
              </div>
              {outNeedsApproval && (
                <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-lg text-xs text-amber-800 dark:text-amber-300 font-bold">
                  ⚠️ {t("inv.approvalWarning")}
                </div>
              )}
              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("stockOut.labelReason")}
                </label>
                <textarea
                  required
                  rows={2}
                  value={outReason}
                  onChange={(e) => setOutReason(e.target.value)}
                  placeholder={t("stockOut.reasonPh")}
                  className="w-full border dark:border-slate-600 dark:bg-slate-700 rounded-lg p-2.5"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2.5 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  {t("inv.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? t("inv.saving") : t("stockOut.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}